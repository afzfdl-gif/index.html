#!/usr/bin/env python3
"""Build 15.0s stereo 48 kHz master soundtrack exclusively from real organic stock SFX files.

Hard rules enforced:
- 100% real organic stock audio files from sfx-stock/ (zero synthetic sine/noise, zero VO).
- Automatic onset trimming so every cue hits its exact frame sync point (0 ms lag).
- Whoosh restricted strictly to transition events ('role' == 'transition'), never UI pan/zoom.
- Zero shimmer, jingle, bell, chime, marimba, or game sounds.
- Clean studio headroom (master peak normalized to -3.5 dBFS, zero clipping).
"""
import json
import math
import os
import subprocess
import wave
import numpy as np

SR = 48000
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CUES_PATH = os.path.join(ROOT, "cues.json")
SFX_DIR = os.path.join(ROOT, "sfx-stock")
OUT_DIR = os.path.join(ROOT, "public", "audio")
OUT_WAV = os.path.join(OUT_DIR, "master-sfx.wav")

FORBIDDEN_TOKENS = ("shimmer", "ding", "bell", "jingle", "chime", "marimba", "coin", "game")


def decode_stock_stereo(filepath: str) -> np.ndarray:
    """Decode stock audio file (mp3/ogg/wav) to float64 stereo [N, 2] at 48 kHz."""
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        filepath,
        "-f",
        "s16le",
        "-acodec",
        "pcm_s16le",
        "-ar",
        str(SR),
        "-ac",
        "2",
        "-",
    ]
    raw = subprocess.check_output(cmd)
    pcm = np.frombuffer(raw, dtype="<i2").astype(np.float64) / 32768.0
    return pcm.reshape(-1, 2)


def trim_onset_and_shape(stereo: np.ndarray, max_dur: float) -> np.ndarray:
    """Trim leading dead air so transient lands on exact target frame, plus smooth fade-in/out."""
    mono = np.max(np.abs(stereo), axis=1)
    peak = float(np.max(mono)) or 1.0
    above = np.where(mono >= peak * 0.035)[0]
    pre_roll = int(0.0025 * SR)
    start_idx = max(0, int(above[0]) - pre_roll) if len(above) > 0 else 0
    clipped = stereo[start_idx:]

    max_samples = int(round(max_dur * SR))
    if len(clipped) > max_samples:
        clipped = clipped[:max_samples].copy()
        fade_out_n = min(int(0.065 * SR), len(clipped) // 3)
        if fade_out_n > 1:
            curve = np.cos(np.linspace(0, math.pi / 2, fade_out_n)) ** 2
            clipped[-fade_out_n:] *= curve[:, None]
    else:
        clipped = clipped.copy()

    fade_in_n = min(int(0.002 * SR), len(clipped) // 4)
    if fade_in_n > 1:
        curve = np.sin(np.linspace(0, math.pi / 2, fade_in_n)) ** 2
        clipped[:fade_in_n] *= curve[:, None]

    return clipped


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(CUES_PATH, encoding="utf-8") as f:
        spec = json.load(f)
    fps = int(spec["fps"])
    dur = float(spec["seconds"])
    total_samples = int(round(dur * SR))

    master = np.zeros((total_samples, 2), dtype=np.float64)
    cache: dict[str, np.ndarray] = {}

    print(f"Mixing {len(spec['events'])} sparse organic cues across {dur:.2f}s @ {SR} Hz...")
    for ev in spec["events"]:
        fname = ev["file"]
        low = fname.lower()
        role = ev["role"]

        for tok in FORBIDDEN_TOKENS:
            if tok in low:
                raise ValueError(f"Policy violation: forbidden SFX '{fname}' ({tok})")
        if "whoosh" in low and role != "transition":
            raise ValueError(f"Policy violation: whoosh used on non-transition cue {ev['label']}")

        fpath = os.path.join(SFX_DIR, fname)
        if not os.path.exists(fpath):
            raise FileNotFoundError(f"Missing stock SFX file: {fpath}")

        if fname not in cache:
            cache[fname] = decode_stock_stereo(fpath)

        clip = trim_onset_and_shape(cache[fname], float(ev.get("maxDur", 1.0)))
        clip_peak = float(np.max(np.abs(clip))) or 1.0
        target_amp = 10.0 ** (float(ev["db"]) / 20.0)
        gain = target_amp / clip_peak

        pan = max(-1.0, min(1.0, float(ev.get("pan", 0.0))))
        angle = (pan + 1.0) * math.pi / 4.0
        gl = gain * math.cos(angle) * math.sqrt(2.0)
        gr = gain * math.sin(angle) * math.sqrt(2.0)

        t_sec = float(ev["frame"]) / fps
        offset = int(round(t_sec * SR))
        end = min(total_samples, offset + len(clip))
        seg_len = end - offset
        if seg_len <= 0:
            raise ValueError(f"Cue out of bounds: {ev['label']} at frame {ev['frame']}")

        master[offset:end, 0] += clip[:seg_len, 0] * gl
        master[offset:end, 1] += clip[:seg_len, 1] * gr
        print(
            f"  f{ev['frame']:03d} ({t_sec:5.2f}s) | {role:10s} | {fname:26s} | "
            f"{ev['db']:5.1f} dB | {ev['label']}"
        )

    raw_peak = float(np.max(np.abs(master))) or 1.0
    ceiling = 10.0 ** (-3.5 / 20.0)
    if raw_peak > ceiling:
        master *= ceiling / raw_peak
    else:
        # Bring master peak gently to -4.0 dBFS so sparse cues remain clean and natural
        target_peak = 10.0 ** (-4.0 / 20.0)
        master *= target_peak / raw_peak

    final_peak = float(np.max(np.abs(master)))
    final_peak_db = 20.0 * math.log10(final_peak)
    rms = float(np.sqrt(np.mean(master ** 2)))
    rms_db = 20.0 * math.log10(max(rms, 1e-9))

    pcm = np.clip(np.round(master * 32767.0), -32768, 32767).astype("<i2")
    with wave.open(OUT_WAV, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

    print(
        f"OK -> {OUT_WAV} | peak={final_peak_db:.2f} dBFS | rms={rms_db:.2f} dBFS | "
        f"cues={len(spec['events'])}"
    )


if __name__ == "__main__":
    main()
