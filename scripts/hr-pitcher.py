"""Look up pitcher + handedness for specific home runs from Baseball-Reference.
Usage: python -I hrlookup.py bbrefid:year:yearnum [...]"""
import re, sys, time, html, urllib.request

UA = {"User-Agent": "Mozilla/5.0"}
cache = {}

def get(url):
    if url in cache:
        return cache[url]
    time.sleep(3.5)  # BR allows ~20 req/min
    req = urllib.request.Request(url, headers=UA)
    data = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    cache[url] = data
    return data

def cells(row):
    out = {}
    for m in re.finditer(r'data-stat="([^"]+)"[^>]*>(.*?)</t[dh]>', row, re.S):
        out[m.group(1)] = m.group(2)
    return out

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).replace("\xa0", " ").strip()

for arg in sys.argv[1:]:
    pid, year, num = arg.split(":")
    page = get(f"https://www.baseball-reference.com/players/event_hr.fcgi?id={pid}&t=b")
    found = False
    for row in re.findall(r"<tr[^>]*>.*?</tr>", page, re.S):
        c = cells(row)
        if not strip(c.get("date_game", "")).startswith(year) or strip(c.get("year_num", "")) != num:
            continue
        link = re.search(r'href="(/players/[^"]+\.shtml)"', c.get("pitcher", ""))
        throws = "?"
        if link:
            pp = get("https://www.baseball-reference.com" + link.group(1))
            t = re.search(r"Throws:\s*</strong>\s*(\w+)", pp)
            throws = t.group(1) if t else "?"
        print(f"{pid} {year} #{num}: {strip(c['date_game'])} {strip(c['batting_team_id'])} {strip(c.get('homeORvis',''))} {strip(c['pitching_team_id'])} | pitcher {strip(c['pitcher'])} throws {throws}")
        found = True
        break
    if not found:
        print(f"{pid} {year} #{num}: not found")
