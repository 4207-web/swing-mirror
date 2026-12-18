"""List YouTube home-run swing videos for a hitter, mapped to team and pitcher hand.

  python -I scripts\find-candidates.py <bbref-id> "<Player Name>" <title-word> <team>:<from>-<to>:<BREF codes> [...]
  e.g. python -I scripts\find-candidates.py sosasa01 "Sammy Sosa" sosa cubs:1992-2004:CHC whitesox:1989-1991:CHW

Searches titles like "<Player> Home Run Swing Slow Motion <year>-<n>(#<HR>)" (Baseball Swingpedia),
looks up each home run's pitcher on Baseball-Reference, and prints candidates grouped by team and hand,
newest first. Needs yt-dlp on PATH."""
import html, json, re, subprocess, sys, time, urllib.request

UA = {"User-Agent": "Mozilla/5.0"}
_cache = {}

def get(url):
    if url not in _cache:
        time.sleep(3.5)  # Baseball-Reference allows about 20 requests a minute
        req = urllib.request.Request(url, headers=UA)
        _cache[url] = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    return _cache[url]

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).replace("\xa0", " ").strip()

def hr_log(pid):
    page = get(f"https://www.baseball-reference.com/players/event_hr.fcgi?id={pid}&t=b")
    out = {}
    for row in re.findall(r"<tr[^>]*>.*?</tr>", page, re.S):
        c = dict(re.findall(r'data-stat="([^"]+)"[^>]*>(.*?)</t[dh]>', row, re.S))
        date = strip(c.get("date_game", ""))
        if not re.match(r"\d{4}", date):
            continue
        link = re.search(r'href="(/players/[^"]+\.shtml)"', c.get("pitcher", ""))
        out[(date[:4], strip(c.get("year_num", "")))] = {
            "date": date, "bat": strip(c.get("batting_team_id", "")), "opp": strip(c.get("pitching_team_id", "")),
            "home": strip(c.get("homeORvis", "")) != "@", "pitcher": strip(c.get("pitcher", "")),
            "plink": link.group(1) if link else None,
        }
    return out

_hands = {}
def throws(plink):
    if not plink:
        return "?"
    if plink not in _hands:
        t = re.search(r"Throws:\s*</strong>\s*(\w+)", get("https://www.baseball-reference.com" + plink))
        _hands[plink] = t.group(1)[0] if t else "?"
    return _hands[plink]

MONTHS = {m: i for i, m in enumerate(["january", "february", "march", "april", "may", "june", "july", "august",
                                       "september", "october", "november", "december"], 1)}

def title_dates(title):
    """Dates written in a title, as YYYY-MM-DD strings."""
    out = set()
    for y, m, d in re.findall(r"\b((?:19|20)\d\d)[/.-](\d{1,2})[/.-](\d{1,2})\b", title):
        out.add(f"{y}-{int(m):02d}-{int(d):02d}")
    for m, d, y in re.findall(r"\b(\d{1,2})[/.](\d{1,2})[/.]((?:19|20)?\d\d)\b", title):
        y = int(y) + (0 if len(y) == 4 else (1900 if int(y) > 50 else 2000))
        out.add(f"{y}-{int(m):02d}-{int(d):02d}")
    for mon, d, y in re.findall(r"\b([A-Za-z]+)\.? (\d{1,2}),? ((?:19|20)\d\d)\b", title):
        if mon.lower() in MONTHS:
            out.add(f"{y}-{MONTHS[mon.lower()]:02d}-{int(d):02d}")
    return out

def search(name, spans):
    seen = {}
    queries = [f"{name} home run swing slow motion", f"{name} Baseball Swingpedia home run"]
    for tid, a, b, _ in spans:
        for y in range(a, b + 1):
            queries.append(f"{name} home run {y}")
    for q in queries:
        r = subprocess.run(["yt-dlp", "--flat-playlist", "--print", "%(id)s\t%(title)s", f"ytsearch15:{q}"],
                           capture_output=True, text=True, encoding="utf-8", errors="replace")
        for line in r.stdout.splitlines():
            if "\t" in line:
                vid, title = line.split("\t", 1)
                seen[vid] = title
    return seen

def main():
    pid, name, key, *teams = sys.argv[1:]  # key: a word that must be in the title, e.g. griffey
    spans = []
    for t in teams:  # team:from-to:BREF,CODES  e.g. athletics:1979-1998:OAK
        tid, yrs, codes = t.split(":")
        a, b = yrs.split("-")
        spans.append((tid, int(a), int(b), codes.split(",")))
    vids = search(name, spans)
    log = hr_log(pid)
    by_date = {}
    for (year, num), hr in log.items():
        by_date.setdefault(hr["date"][:10], []).append((year, num, hr))
    rows = []
    for vid, title in vids.items():
        if key.lower() not in title.lower():
            continue
        hits = []
        m = re.search(r"((?:19|20)\d\d)\s*-\s*\d+\s*\(#\s*(\d+)\)", title)
        if m and (m.group(1), m.group(2)) in log:
            hits.append((m.group(1), m.group(2), log[(m.group(1), m.group(2))]))
        else:
            for d in title_dates(title):
                hits += by_date.get(d, [])
        for year, num, hr in hits:
            team = next((tid for tid, a, b, codes in spans if a <= int(year) <= b and hr["bat"] in codes), None)
            if not team:
                continue
            rows.append({"team": team, "hand": throws(hr["plink"]), "year": int(year), "hr": int(num),
                         "pitcher": hr["pitcher"], "date": hr["date"], "opp": ("vs " if hr["home"] else "at ") + hr["opp"],
                         "multi": len(hits) > 1, "id": vid, "title": title})
    rows.sort(key=lambda r: (r["team"], r["hand"], -r["year"], r["hr"]))
    for r in rows:
        print(json.dumps(r, ensure_ascii=False))

if __name__ == "__main__":
    main()
