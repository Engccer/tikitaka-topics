"""상위 폴더의 주제 txt로 topics.js를, sfx/*.mp3로 sfx_data.js를 만든다.

학생 화면용이므로 `[교사용]` 예시 대화 이후는 넣지 않는다.
효과음은 file://에서도 재생되도록 base64로 묶는다.
실행: python build.py
"""
import base64
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE.parent
NAME_RE = re.compile(r"^(\d{2}) \[(.+?)\] (.+)\.txt$")
CATEGORIES = {"일상", "농담", "상상", "한국 문화", "영미권 문화", "동양 문화", "기타 문화",
              "현안 이슈", "과학·기술", "신체·액티비티"}


def fail(path: Path, why: str) -> None:
    raise SystemExit(f"[오류] {path.name}: {why}")


def parse(path: Path) -> dict:
    m = NAME_RE.match(path.name)
    if not m:
        fail(path, "파일명은 'NN [분류] 제목.txt' 형식이어야 합니다")
    num, category, _ = m.groups()
    if category not in CATEGORIES:
        fail(path, f"정해진 분류가 아닙니다: {category}")
    lines = [l.strip() for l in path.read_text(encoding="utf-8-sig").splitlines()]
    cut = [i for i, l in enumerate(lines) if l.startswith("[교사용]")]
    if len(cut) != 1:
        fail(path, "[교사용] 줄이 정확히 하나 있어야 합니다")
    # 빈 줄로 블록 나누기
    blocks, cur = [], []
    for l in lines[: cut[0]]:
        if l:
            cur.append(l)
        elif cur:
            blocks.append(cur)
            cur = []
    if cur:
        blocks.append(cur)
    heads = [b[0] for b in blocks]
    expected = ["오늘의 티키타카 주제", None, None, "Words", "Talk About It"]
    if len(blocks) != 5 or any(e and h != e for e, h in zip(expected, heads)):
        fail(path, "블록 순서는 머리말, 제목, 본문 한 단락, Words, Talk About It이고 사이는 빈 줄 하나여야 합니다")
    if len(blocks[0]) != 1 or len(blocks[1]) != 1:
        fail(path, "머리말과 제목은 각각 한 줄이어야 합니다")
    words = []
    for w in blocks[3][1:]:
        term, _, meaning = w.partition(":")
        if not term.strip() or not meaning.strip():
            fail(path, f"Words 줄은 '단어: 뜻' 형식이어야 합니다: {w}")
        words.append([term.strip(), meaning.strip()])
    questions = [re.sub(r"^\d+\.\s*", "", q) for q in blocks[4][1:]]
    if len(questions) != 3:
        fail(path, f"Talk About It 질문이 3개가 아닙니다({len(questions)}개)")
    return {
        "num": int(num),
        "category": category,
        "title": blocks[1][0],
        "paragraph": " ".join(blocks[2]),
        "words": words,
        "questions": questions,
    }


def main() -> None:
    # 두 자리 번호로 시작하는 txt만 주제 파일로 보고, 그중 형식이 틀리면 멈춘다
    files = sorted(p for p in SRC.glob("*.txt") if re.match(r"\d{2}", p.name))
    topics = [parse(p) for p in files]
    nums = [t["num"] for t in topics]
    if len(nums) != len(set(nums)):
        raise SystemExit("[오류] 주제 번호가 겹칩니다")
    out = HERE / "topics.js"
    out.write_text(
        "// build.py가 생성한다. 직접 고치지 말 것.\nvar TOPICS = "
        + json.dumps(topics, ensure_ascii=False, indent=1)
        + ";\n",
        encoding="utf-8",
    )
    print(f"{len(topics)} topics -> {out.name}")

    names = ["tick", "win", "reveal", "done", "start", "clock", "cuckoo"]
    sfx = {}
    for n in names:
        data = (HERE / "sfx" / f"{n}.mp3").read_bytes()
        sfx[n] = "data:audio/mpeg;base64," + base64.b64encode(data).decode()
    (HERE / "sfx_data.js").write_text(
        "// build.py가 생성한다. 원본은 sfx/*.mp3 (ElevenLabs).\nvar SFX = "
        + json.dumps(sfx, indent=1)
        + ";\n",
        encoding="utf-8",
    )
    print(f"{len(sfx)} sfx -> sfx_data.js")


if __name__ == "__main__":
    main()
