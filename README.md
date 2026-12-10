# CSI205TC Q2 — Wen Haoxuan and Taicang Campus

This independent student site has three existing GitHub Pages routes: Home (About Me), Middle (Campus Overview) and Large (Campus Life). Campus information is attributed to official XJTLU sources.

## Frozen first-load budget

| Route | HTML | CSS | JS | PNG | Total resources | Raw body bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 1 | 1 | 1 | 0 | 3 | 4,727 |
| `/middle/` | 1 | 1 | 1 | 4 | 7 | 27,123 |
| `/large/` | 1 | 2 | 2 | 12 | 17 | 38,782 |

The baseline is commit `fb4d1330c39dacc18beda139166acdd4c70be2b6`. All 27 baseline fingerprints match the archived CSI205TC resource manifest. The table sums raw resource bodies without HTTP headers or compression; it is not a promise that historical transferred-byte or load-time results repeat for the redesign. Keep visual-change measurements separate from the earlier report. The Middle PNGs are illustrations. The Large PNGs are compressed photographs; an ancillary PNG metadata field brings the raw first-load totals to the exact baseline without adding requests.

On Large, twelve local thumbnails load initially. Full-size supplied files load only when a visitor selects a card, and are excluded from the first-load profile, as is the linked photo credits page. The credits identify the sources and note where a photographer could not be independently identified. Middle retains its click-to-load official photo links.

To check all routes, resource budgets and release fingerprints:

```sh
python tools/check_q2_budget.py
```

If making intentional edits, preserve the profile before recording new resource fingerprints with `--record`. To rerun the existing coursework benchmark against the redesign, use a **separate** copy of the coursework project: put this site snapshot in its `Question2/website/` and generate a matching manifest there using `python tools/check_q2_budget.py --coursework-manifest <path-to-Question2/page_resource_manifest.json>`. Do not overwrite the original experiment files or report results.
