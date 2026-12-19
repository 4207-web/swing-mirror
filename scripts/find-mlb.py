"""Find short broadcast home-run clips (MLB-style uploads) for a hitter, mapped to team and pitcher hand.

  python -I scripts\\find-mlb.py <bbref-id> "<Player Name>" <title-word> <team>:<from>-<to>:<BREF codes> [...] [-q "extra query" ...]

Unlike find-candidates.py (Swingpedia slow-motion titles), this reads each video's description for the
game date, so it finds the official MLB clips ("7/1/18: Judge belts a solo homer ..."). It skips
Baseball Swingpedia and long videos, and prints height and fps so choppy or low-res sources can be
passed over. One JSON line per candidate, grouped by team and hand, newest first."""
import json, re, subprocess, sys
sys.path.insert(0, __file__.rsplit("\\", 1)[0].rsplit("/", 1)[0])
from importlib import util
spec = util.spec_from_file_location("fc", __file__.replace("find-mlb.py", "find-candidates.py"))
fc = util.module_from_spec(spec); spec.loader.exec_module(fc)

def run_search(q, n=20):
    r = subprocess.run(["yt-dlp", "-j", "--no-warnings", "--match-filter", "duration<180", f"ytsearch{n}:{q}"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    for line in r.stdout.splitlines():
        try:
            yield json.loads(line)
        except ValueError:
            pass

def main():
    args = sys.argv[1:]
    extra = []
    while "-q" in args:
        i = args.index("-q"); extra.append(args[i + 1]); del args[i:i + 2]
    pid, name, key, *teams = args
    spans = []
    for t in teams:
        tid, yrs, codes = t.split(":")
        a, b = yrs.split("-")
        spans.append((tid, int(a), int(b), codes.split(",")))
    queries = [f"{name} homers", f"{name} home run", f"{name} solo homer", f"{name} two-run homer"] + extra
    vids = {}
    for q in queries:
        for v in run_search(q):
            vids.setdefault(v["id"], v)
    log = fc.hr_log(pid)
    by_date = {}
    for (year, num), hr in log.items():
        by_date.setdefault(hr["date"][:10], []).append((year, num, hr))
    rows = []
    for vid, v in vids.items():
        title, desc = v.get("title", ""), (v.get("description") or "")[:300]
        if key.lower() not in (title + desc).lower() or "swingpedia" in (title + v.get("channel", "")).lower():
            continue
        hits = []
        for d in fc.title_dates(title) | fc.title_dates(desc):
            hits += by_date.get(d, [])
        for year, num, hr in hits:
            team = next((tid for tid, a, b, codes in spans if a <= int(year) <= b and hr["bat"] in codes), None)
            if not team:
                continue
            rows.append({"team": team, "hand": fc.throws(hr["plink"]), "year": int(year), "hr": int(num),
                         "pitcher": hr["pitcher"], "date": hr["date"], "opp": ("vs " if hr["home"] else "at ") + hr["opp"],
                         "multi": len(hits) > 1, "id": vid, "dur": v.get("duration"), "h": v.get("height"),
                         "fps": v.get("fps"), "channel": v.get("channel"), "title": title})
    rows.sort(key=lambda r: (r["team"], r["hand"], -r["year"], r["hr"]))
    for r in rows:
        print(json.dumps(r, ensure_ascii=False))

if __name__ == "__main__":
    main()
