"""topics.js의 주제 단락을 Gemini TTS(Kore)로 낭독해 audio/topic_NN.wav·.mp3를 만든다.

이미 있는 mp3는 건너뛴다(주제를 고쳤으면 해당 wav·mp3를 지우고 다시 실행).
실행: python build.py && python _generate_tts.py
"""
import base64
import json
import os
import subprocess
import sys
import time
from pathlib import Path

from google import genai

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

HERE = Path(__file__).resolve().parent
AUDIO = HERE / "audio"
MODEL = "gemini-3.8-flash-tts"
TRIES = 6

js = (HERE / "topics.js").read_text(encoding="utf-8")
topics = json.loads(js[js.index("["): js.rindex("]") + 1])
script = {f"topic_{t['num']:02d}": t["paragraph"] for t in topics}
(HERE / "_tts_script.json").write_text(json.dumps(script, ensure_ascii=False, indent=2), encoding="utf-8")

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"], http_options={"api_version": "v1beta"})
AUDIO.mkdir(exist_ok=True)
log = open(HERE / "_tts.log", "a", encoding="utf-8")
failed = []
for key, text in script.items():
    mp3 = AUDIO / f"{key}.mp3"
    if mp3.exists():
        continue
    wav = AUDIO / f"{key}.wav"
    for attempt in range(1, TRIES + 1):
        try:
            r = client.interactions.create(
                model=MODEL,
                input=[{"type": "user_input", "content": [{"type": "text", "text": text}]}],
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": "Kore"}]},
            )
            data = base64.b64decode(r.output_audio.data)  # 완성된 WAV 파일
            wav.write_bytes(data)
            subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(wav),
                            "-ac", "1", "-b:a", "64k", str(mp3)], check=True)
            print(f"OK    {key} ({len(data)} bytes)", file=log, flush=True)
            print(f"OK    {key}")
            break
        except Exception as e:  # noqa: BLE001
            print(f"FAIL {key} attempt {attempt}: {e}", file=log, flush=True)
            print(f"FAIL {key} attempt {attempt}: {e}")
            time.sleep(15 if "429" in str(e) else 3)
    else:
        failed.append(key)
    time.sleep(7)
print(f"FAILED keys: {failed}", file=log, flush=True)
print(f"FAILED keys: {failed}")
