"""First pass at IGCSE decks: reuse the site's AQA GCSE key-term cards wherever the term is named in the IGCSE board's own
specification text for a topic. Hand-written cards (boards/<section>/<subject>/decks_extra.json) are merged on top.
python3 scripts/adapt_decks.py [--report]"""
import json, glob, re, sys, pathlib, collections
BAD = re.compile(r"AQA|Combined|Trilogy|[Ss]eparate|[Hh]igher tier|\bHT\b|[Rr]equired practical|\bRP\d|equation sheet|data sheet|foundation|GCSE|specification", re.I)
def norm(t): return re.sub(r"[^a-z0-9 ]+", " ", t.lower().replace("-", " "))
def variants(term):
    t = norm(re.sub(r"\(.*?\)", "", term)).strip()
    v = {t}
    if t.endswith("s") and len(t) > 4: v.add(t[:-1])
    else: v.add(t + "s")
    return [x for x in v if len(x) > 3]
# Reused AQA cards that landed on the wrong topic or are not in that board's content (checked by reading the list, 1 Dec 2026)
DROP = {
 ("igcse-edexcel", "biology"): {"Metabolism", "Coronary heart disease", "Evolution", "Adaptation"},
 ("igcse-cambridge", "biology"): {"Adaptation", "Fossil", "Dialysis", "Protein synthesis", "Nucleotide"},
 ("igcse-edexcel", "chemistry"): {"Displacement", "Metal", "Atom", "Le Chatelier's principle", "Saturated", "Small molecules"},
 ("igcse-cambridge", "chemistry"): {"Metal", "Concentrated", "Corrosion", "Atom", "Cell", "Melting point", "Sulfur dioxide"},
 ("igcse-edexcel", "physics"): {"System", "Joule", "Constant temperature", "Microphone"},
 ("igcse-cambridge", "physics"): {"System", "Environmental impact", "Constant temperature", "Precautions", "Atmospheric pressure"},
}
report = "--report" in sys.argv
for sec in ("igcse-edexcel", "igcse-cambridge"):
    for sub in ("biology", "chemistry", "physics"):
        B = pathlib.Path(f"boards/{sec}/{sub}")
        topics = json.load(open(B / "data/topics.json"))
        text = {t["slug"]: " " + norm(t["name"] + " " + " ".join(t["statementText"].values())) + " " for t in topics}
        cards = [c for f in sorted(glob.glob(f"boards/{sub}/decks/*.json")) for c in json.load(open(f))["terms"]]
        decks = collections.defaultdict(list); seen = set()
        for c in cards:
            best, score = None, 0
            for slug, tx in text.items():
                n = sum(tx.count(" " + v + " ") for v in variants(c["term"]))
                if n > score: best, score = slug, n
            if not best or c["term"].lower() in seen or c["term"] in DROP[(sec, sub)]: continue
            seen.add(c["term"].lower())
            tip = c.get("examiner", "")
            if BAD.search(c["definition"]): continue
            decks[best].append({"term": c["term"], "definition": c["definition"], "examiner": "" if BAD.search(tip) else tip})
        import importlib.util
        spec = importlib.util.spec_from_file_location(sub, f"scripts/igcse_cards/{sub}.py"); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        by_code = {t["code"].split(",")[-1].strip(): t["slug"] for t in topics}
        for e, c, term, definition, tip in mod.CARDS:
            code = e if sec == "igcse-edexcel" else c
            if not code: continue
            assert code in by_code, (sec, sub, code, term)
            slug = by_code[code]
            for k in decks: decks[k] = [x for x in decks[k] if x["term"].lower() != term.lower()]      # the hand-written card wins
            decks[slug].append({"term": term, "definition": definition, "examiner": tip})
        out = B / "decks"; out.mkdir(exist_ok=True)
        for f in out.glob("*.json"): f.unlink()
        name = {t["slug"]: t["name"] for t in topics}
        for slug, items in decks.items():
            if len(items) >= 2: json.dump({"topic": slug, "name": name[slug], "checked": False, "studies": [], "terms": items}, open(out / f"{slug}.json", "w"), indent=1, ensure_ascii=False)
        n = sum(len(v) for v in decks.values() if len(v) >= 2)
        thin = [(t["slug"], len(decks[t["slug"]]), t["parts"]) for t in topics if len(decks[t["slug"]]) < 3]
        print(sec, sub, "AQA cards", len(cards), "-> cards", n, "decks", sum(1 for v in decks.values() if len(v) >= 2), "of", len(topics), "| thin:", len(thin))
        if report: print("   ", " ".join(f"{s}:{k}" for s, k, p in thin))
