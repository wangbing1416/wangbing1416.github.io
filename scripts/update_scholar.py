"""Refresh the public Google Scholar citation snapshot used by the homepage."""
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup


PROFILE = "uqXWZBYAAAAJ"
SNAPSHOT = Path(__file__).resolve().parents[1] / "scholar-citations.json"


def read_public_profile():
    query = urlencode({"user": PROFILE, "hl": "en"})
    request = Request(f"https://scholar.google.com/citations?{query}",
                      headers={"User-Agent": "BingWangHomepage/1.0 (+https://wangbing1416.github.io/)"})
    with urlopen(request, timeout=25) as response:
        soup = BeautifulSoup(response.read(), "html.parser")
    name = soup.select_one("#gsc_prf_in")
    if not name or "bing wang" not in name.get_text(" ", strip=True).casefold():
        raise ValueError("Expected author profile missing")
    for row in soup.select("#gsc_rsb_st tr"):
        cells = row.find_all("td", recursive=False)
        if len(cells) >= 2 and cells[0].get_text(strip=True) == "Citations":
            total = cells[1].get_text(strip=True)
            if re.fullmatch(r"(?:\d+|\d{1,3}(?:,\d{3})+)", total):
                return int(total.replace(",", ""))
    raise ValueError("All-time Citations cell missing or invalid")


def read_author_api(key):
    query = urlencode({"engine": "google_scholar_author", "author_id": PROFILE,
                       "hl": "en", "api_key": key})
    # Do not propagate request URLs containing the API key into workflow logs.
    try:
        with urlopen("https://serpapi.com/search.json?" + query, timeout=45) as response:
            result = json.load(response)
        if result["search_parameters"]["author_id"] != PROFILE:
            raise ValueError
        for row in result["cited_by"]["table"]:
            if "citations" in row:
                count = row["citations"]["all"]
                if type(count) is int and count >= 0:
                    return count
    except (URLError, OSError, ValueError, KeyError, TypeError):
        pass
    raise RuntimeError("No valid Google Scholar author total from SerpApi")


def is_transient(error):
    if isinstance(error, HTTPError):
        return error.code in (403, 408, 429) or 500 <= error.code < 600
    return isinstance(error, OSError)


def main():
    try:
        count = read_public_profile()
    except (URLError, OSError, ValueError) as exc:
        key = os.getenv("SERPAPI_KEY")
        print(f"Scholar fetch failed ({exc}).")
        count = None
        if key:
            try:
                count = read_author_api(key)
            except RuntimeError as api_error:
                print(api_error)
        if count is None:
            print("Prior snapshot retained.")
            # Exit 75 requests a delayed retry on a temporary fetch failure.
            raise SystemExit(75 if is_transient(exc) else 1)
    today = datetime.now(timezone.utc).date().isoformat()
    payload = {"profile": PROFILE, "citations": count, "as_of": today}
    temp = SNAPSHOT.with_suffix(".tmp")
    temp.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8", newline="\n")
    temp.replace(SNAPSHOT)
    print(f"Google Scholar: {count} citations on {today}")


if __name__ == "__main__":
    main()
