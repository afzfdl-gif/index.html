Reference frames from the @faiqarsa23 "Vela Health" motion-graphics video (screen recording crops).
Each ref-N.b64.txt is a base64-encoded JPG. Decode on Windows PowerShell:
  [IO.File]::WriteAllBytes("ref-3.jpg", [Convert]::FromBase64String((Get-Content ref-3.b64.txt -Raw)))
Scenes: ref-3 = dark scene giant number (42 MIN); ref-5 = pill highlight sentence; ref-7 = patient intake card;
ref-11 = ROI stat cards rail (-68%, 3.2x, 0+); ref-15 = closing logo "More care. Less clicks. Vela Health".
