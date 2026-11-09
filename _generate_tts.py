"""topics.js의 주제 단락을 Gemini TTS(Kore)로 낭독해 audio/topic_NN.wav·.mp3를 만든다.

이미 있는 mp3는 건너뛴다(주제를 고쳤으면 해당 wav·mp3를 지우고 다시 실행).
실행: python build.py && python _generate_tts.py
"""
import json
import os
import subprocess
import sys
import time
import wave
from pathlib import Path

from google import genai
from google.genai import types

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

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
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
            r = client.models.generate_content(
                model=MODEL,
                contents=text,  # 지시문을 붙이면 지시문까지 읽어 버린다
                config=types.GenerateContentConfig(
                    response_modalities=["AUDIO"],
                    speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(
                        prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Kore"))),
                ),
            )
            data = r.candidates[0].content.parts[0].inline_data.data
            with wave.open(str(wav), "wb") as wf:
                wf.setnchannels(1)
                wf.setsampwidth(2)
                wf.setframerate(24000)
                wf.writeframes(data)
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
