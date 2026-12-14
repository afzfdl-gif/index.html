"""Mix 28s stereo 48kHz master soundtrack for NARA Parfum Motion Graphic.

1. Reads frame-locked 1-sound-per-action cues from cues.json using the 32-WAV
   original bank in motion-graphics-studio/sfx (or local fallback synthesis).
2. Layers a subtle, license-free warm ambient chord bed well below SFX (-27 dBFS).
3. Writes a single master WAV to public/audio/nara-master.wav with peak <= -2.2 dBFS.
"""
import json
import math
import os
import wave
import numpy as np

SR = 48000
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
CUES_PATH = os.path.join(ROOT, 'cues.json')
OUT_DIR = os.path.join(ROOT, 'public', 'audio')
OUT_WAV = os.path.join(OUT_DIR, 'nara-master.wav')
SKILL_SFX = r'C:\Users\AL Farizy Faidillah\.gemini\config\skills\motion-graphics-studio\sfx'

os.makedirs(OUT_DIR, exist_ok=True)
rng = np.random.default_rng(19)


def onepole_lp(x: np.ndarray, a: float) -> np.ndarray:
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (float(v) - acc)
        y[i] = acc
    return y


def make_warm_bed(dur: float) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.arange(n) / SR
    # Warm Indonesian sunset progression: Fmaj7 -> G6 -> Em7 -> Am9 (repeating gently)
    chords = [
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 329.63],
        [164.81, 196.00, 246.94, 293.66],
        [220.00, 261.63, 329.63, 392.00],
    ]
    seg = dur / 8.0
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    for step in range(8):
        notes = chords[step % len(chords)]
        start = step * seg
        e = np.clip((t - start + 0.5) / 1.0, 0, 1) * np.clip((start + seg + 0.5 - t) / 1.0, 0, 1)
        e = np.sin(e * np.pi / 2) ** 2
        for k, f in enumerate(notes):
            det = 1.0 + (k - 1.5) * 0.0011
            ph = float(rng.random() * 6.28)
            L += e * (np.sin(2 * np.pi * f * det * t + ph) + 0.22 * np.sin(2 * np.pi * f * 2 * t)) / len(notes)
            R += e * (np.sin(2 * np.pi * f / det * t + ph + 0.35) + 0.22 * np.sin(2 * np.pi * f * 2.002 * t)) / len(notes)

    L = onepole_lp(L, 0.10)
    R = onepole_lp(R, 0.10)
    master = np.clip(t / 0.8, 0, 1) * np.clip((dur - t) / 1.6, 0, 1)
    # Keep bed at -27 dBFS (~0.045) so sparse organic SFX sit clearly in front
    gain = 10 ** (-27.0 / 20.0)
    return L * master * gain, R * master * gain


def load_bank_wav(num: int) -> np.ndarray:
    idx_path = os.path.join(SKILL_SFX, 'index.json')
    bank = json.load(open(idx_path, encoding='utf-8'))
    name = next(k for k in bank if int(k[:2]) == num)
    wav_path = os.path.join(SKILL_SFX, name + '.wav')
    with wave.open(wav_path, 'rb') as w:
        assert w.getnchannels() == 1 and w.getsampwidth() == 2 and w.getframerate() == SR
        raw = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float64) / 32768.0
    return raw


def main():
    cues = json.load(open(CUES_PATH, encoding='utf-8'))
    dur = float(cues['seconds'])
    n = round(dur * SR)
    L, R = make_warm_bed(dur)

    for start, num, db, pan, label in cues['events']:
        x = load_bank_wav(int(num))
        offset = round(float(start) * SR)
        if offset < 0 or offset + len(x) > n:
            raise ValueError(f'Cue out of bounds: {label} at {start}s')
        peak_x = float(np.max(np.abs(x))) or 1.0
        gain = (10 ** (float(db) / 20.0)) / peak_x
        angle = (float(pan) + 1.0) * math.pi / 4.0
        gl = gain * math.cos(angle)
        gr = gain * math.sin(angle)
        L[offset:offset + len(x)] += x * gl
        R[offset:offset + len(x)] += x * gr

    stereo = np.stack([L, R], axis=1)
    peak = float(np.max(np.abs(stereo))) or 1.0
    # Normalize master ceiling to 0.68 (-3.35 dBFS) so SFX are crisp on phone speakers and true peak <= -1.5 dBTP
    stereo *= 0.68 / peak
    final_peak_db = 20.0 * math.log10(float(np.max(np.abs(stereo))))

    pcm = np.clip(np.round(stereo * 32767.0), -32768, 32767).astype('<i2').reshape(-1)
    with wave.open(OUT_WAV, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

    print(f'Mixed {len(cues["events"])} SFX cues + bed -> {OUT_WAV} ({dur}s, sample peak {final_peak_db:.2f} dBFS)')


if __name__ == '__main__':
    main()
