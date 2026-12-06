from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from concurrent.futures import ThreadPoolExecutor, as_completed
import re

urls = set()

for path in Path("src/data/resources").glob("*.ts"):
    source = path.read_text()
    urls.update(re.findall(r'url:\s*"([^"]+)"', source))

def check(url):
    try:
        request = Request(
            url,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; CurriculumLinkAudit/1.0)",
                "Range": "bytes=0-0",
            },
        )
        with urlopen(request, timeout=15) as response:
            return url, response.status, response.geturl(), ""
    except HTTPError as error:
        return url, error.code, error.geturl(), str(error.reason)
    except (URLError, TimeoutError, OSError) as error:
        return url, "ERROR", url, str(error)

print(f"Checking {len(urls)} unique URLs...\n")

results = []
with ThreadPoolExecutor(max_workers=5) as executor:
    futures = [executor.submit(check, url) for url in sorted(urls)]
    for future in as_completed(futures):
        results.append(future.result())

results.sort(key=lambda x: str(x[1]))

for url, status, final_url, error in results:
    if status in (200, 206):
        continue

    label = (
        "REDIRECT" if isinstance(status, int) and 300 <= status < 400
        else "RECHECK" if status in (403, 429)
        else "POTENTIAL ISSUE"
    )

    print(f"[{label}] {status}: {url}")
    if final_url != url:
        print(f"  Final URL: {final_url}")
    if error:
        print(f"  Detail: {error}")

working = sum(s in (200, 206) for _, s, _, _ in results)

print("\n=== LINK AUDIT SUMMARY ===")
print(f"Unique URLs: {len(results)}")
print(f"Directly accessible: {working}")
print(f"Other responses: {len(results) - working}")
print("403/429 and timeouts require manual verification.")
