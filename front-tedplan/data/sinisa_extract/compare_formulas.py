#!/usr/bin/env python3
import re
import json
from pathlib import Path

OUT = Path("/home/janio/tedplan_new/volumes/front-tedplan/data/sinisa_extract")


def load_ts_formulas(path: str):
    s = Path(path).read_text(encoding="utf-8")
    m = re.search(
        r"export const FORMULAS_[A-Z_]+\s*[:=][^=]*\{([\s\S]*?)\n\};", s
    )
    if not m:
        return {}
    return dict(re.findall(r'([A-Z0-9]+)\s*:\s*"([^"]+)"', m.group(1)))


def extract_better(text: str, code_prefixes):
    pairs = {}
    prefix_alt = "|".join(code_prefixes)
    for m in re.finditer(rf"\b({prefix_alt})(\d{{3,4}})\b", text):
        code = m.group(1) + m.group(2)
        after = re.sub(r"\s+", " ", text[m.end() : m.end() + 400])
        found = None
        patterns = [
            r"(\([^)]{3,160}\)\s*[x×X]\s*\d+[.,]?\d*)",
            r"(\[[^\]]{3,160}\]\s*/\s*(?:\[[^\]]+\]|[A-Z0-9]+)\s*(?:[x×X]\s*\d+)?)",
            r"((?:[A-Z]{2,}[A-Z0-9]*)\s*/\s*(?:[A-Z]{2,}[A-Z0-9]*)(?:\s*[x×X]\s*\d+[.,]?\d*)?)",
            r"((?:[A-Z]{2,}[A-Z0-9]*)\s*/\s*\([^)]+\))",
            r"(\([^)]{3,160}\))",
        ]
        for p in patterns:
            fm = re.search(p, after)
            if not fm:
                continue
            cand = fm.group(1).strip()
            low = cand.lower()
            if "percentual" in low or "r$" in low or "hab" in low:
                continue
            found = cand
            break
        if not found:
            continue
        found = found.replace("×", "x")
        found = re.sub(r"\s*[xX]\s*", " x ", found)
        found = re.sub(r"\s*/\s*", " / ", found)
        found = re.sub(r"\s*\+\s*", " + ", found)
        found = re.sub(r"\s+", " ", found).strip()
        found = re.sub(r"([A-Z0-9]+)\)\s*/", r"\1 /", found)
        if code not in pairs:
            pairs[code] = found
    return pairs


def norm(f: str) -> str:
    if not f:
        return ""
    f = f.replace("×", "x")
    f = re.sub(r"\s*[xX]\s*", " x ", f)
    f = re.sub(r"\s*/\s*", " / ", f)
    f = re.sub(r"\s*\+\s*", " + ", f)
    f = re.sub(r"\s*-\s*", " - ", f)
    f = re.sub(r"\s*\(\s*", "(", f)
    f = re.sub(r"\s*\)\s*", ")", f)
    f = re.sub(r"\s+", " ", f).strip().lower()
    f = f.replace("1.000", "1000").replace("1,000", "1000")
    f = f.replace(".", "").replace(",", "")
    return f


def similar(a, b):
    if not a or not b:
        return "MISSING"
    return "OK" if norm(a) == norm(b) else "DIFF"


files = {
    "drenagem": OUT / "drenagem.txt",
    "esgoto": OUT / "esgoto.txt",
    "residuos": OUT / "residuos.txt",
    "agua": OUT / "agua.txt",
}

pdf_maps = {
    "drenagem": extract_better(
        files["drenagem"].read_text(encoding="utf-8", errors="ignore"),
        ["IFAP", "IAP", "IGR", "IGE"],
    ),
    "esgoto": extract_better(
        files["esgoto"].read_text(encoding="utf-8", errors="ignore"),
        ["IN", "IES"],
    ),
    "residuos": extract_better(
        files["residuos"].read_text(encoding="utf-8", errors="ignore"),
        ["IN"],
    ),
    "agua": extract_better(
        files["agua"].read_text(encoding="utf-8", errors="ignore"),
        ["IN", "IAA"],
    ),
}

ts_maps = {
    "drenagem": load_ts_formulas(
        "/home/janio/tedplan_new/volumes/front-tedplan/src/utils/formulasAguasPluviais.ts"
    ),
    "esgoto": load_ts_formulas(
        "/home/janio/tedplan_new/volumes/front-tedplan/src/utils/formulasEsgotamentoSanitario.ts"
    ),
    "residuos": load_ts_formulas(
        "/home/janio/tedplan_new/volumes/front-tedplan/src/utils/formulasResiduosSolidos.ts"
    ),
    "agua": {},
}

print("PDF counts:", {k: len(v) for k, v in pdf_maps.items()})
print("TS counts:", {k: len(v) for k, v in ts_maps.items()})

results = {}
for eixo in ["agua", "drenagem", "esgoto", "residuos"]:
    pdfm = pdf_maps[eixo]
    tsm = ts_maps[eixo]
    codes = sorted(
        set(pdfm) | set(tsm),
        key=lambda x: (re.sub(r"\d+", "", x), int(re.sub(r"\D+", "", x) or 0)),
    )
    rows = []
    for c in codes:
        pf, tf = pdfm.get(c), tsm.get(c)
        if pf and tf:
            st = similar(pf, tf)
        elif pf and not tf:
            st = "MISSING_IN_CODE"
        elif tf and not pf:
            st = "EXTRA_IN_CODE"
        else:
            st = "?"
        rows.append({"codigo": c, "pdf": pf, "ts": tf, "status": st})
    results[eixo] = rows
    print(f"\n=== {eixo.upper()} ===")
    for r in rows:
        if r["status"] != "OK":
            print(
                f"{r['status']:16} {r['codigo']:8} PDF={r['pdf']!s} || TS={r['ts']}"
            )
    ok = sum(1 for r in rows if r["status"] == "OK")
    print(f"Summary: {ok}/{len(rows)} OK")

(OUT / "compare.json").write_text(
    json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8"
)

print("\nAGUA PDF formulas (all extracted):")
for r in results["agua"]:
    print(f"  {r['codigo']}: {r['pdf']}")
