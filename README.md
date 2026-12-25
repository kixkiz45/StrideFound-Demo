# StrideFound · Matching demo

**[Try the interactive demo](https://kixkiz45.github.io/stridefound-demo/)** · [Original Pace University team project](https://github.com/kixkiz45/Stridefound) · [Matching rules](https://github.com/kixkiz45/Stridefound/blob/main/docs/matching/README.md)

**Pace University Software Engineering Studio team** · Josephine Chan, Kissinger Kissi, Mostafa Omar, and Justin Tom

Our team built StrideFound to help people find lost belongings on campus. Kissinger Kissi developed the matching feature and adapted it for this JavaScript demo using fictional reports.

![A lost black wallet and three ranked reports with the leading match expanded](preview.jpg)

## Try the wallet example

The first result scores **86 out of 100**. Expand any card to see how the score breaks down.

| Factor | Points | Why |
| --- | ---: | --- |
| Category | 30/30 | Both reports describe wallets. |
| Description | 14/25 | The reports share three keywords after removing filler words. |
| Color | 15/15 | Both are black. |
| Date | 12/15 | The wallet was found a day later. |
| Location | 15/15 | Both reports name the NYC Library. |

Change the date to September 11, 2026 to see the first score rise to 89. Switch categories to load a different example, or switch to **Found** to search lost reports. **Reset** restores the original comparison.

## Scope

The demo ranks fictional reports from other users on the opposite side. It shows the five highest scores at or above 35. Ties favor closer dates, then newer reports. A match score measures similarity and cannot confirm ownership.

The original application uses React and Spring Boot. This demo runs entirely in the browser with HTML, CSS and JavaScript. It has no login, database, live reports or submission service. To run offline, download and extract the ZIP and open `index.html`.
