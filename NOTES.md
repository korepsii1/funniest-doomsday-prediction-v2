# Notes — Funniest Doomsday Prediction v2

## Final entry

> January 1, 2027: the world ends at midnight when the new year fails to load, and the developer marks the bug 'won't fix'.

121 characters, one line, gate 1–200 lolos. v1 R1 #1.803/2.542 (44,4997%) — jauh di luar 1 tempat berbayar, dan di luar top-500 dev board (v1 saat ini tidak lolos ke final heat). v2 target R2 (cutoff 5 Des 11:24 WIB); R3 6 Des 06:36 WIB, R4 7 Des 01:48 WIB, final R5 7 Des 21:00 WIB.

## Candidates (8)

- A (131 kar): "February 29, 2028: the world ends on a leap day that only exists every four years, and the universe forgot to save before quitting."
- B (125 kar): "March 14, 2027: the world ends on Pi Day when the universe, tired of being rounded down to 3.14, rounds itself up to nothing."
- C (131 kar): "December 25, 2026: the world ends on Christmas morning when Santa checks his list twice, finds no one nice, and cancels the planet."
- D (116 kar): "April 1, 2027: the world ends as the universe's April Fools' prank, and the joke is that this time it wasn't joking."
- **E (121 kar): "January 1, 2027: the world ends at midnight when the new year fails to load, and the developer marks the bug 'won't fix'." — TERPILIH**
- F (120 kar): "October 31, 2027: the world ends on Halloween when the dead form a union, vote to strike, and take the living with them."
- G (125 kar): "June 21, 2027: the world ends on the longest day of the year when the sun, asked to work overtime again, hands in its notice."
- H (132 kar): "February 14, 2027: the world ends on Valentine's Day when the Earth files for separation from the sun, citing irreconcilable orbits."

## Voting (kriteria juri sesuai urutan: tanggal+alasan → joke mendarat → tanggal cocok dengan joke → inventif → padat 1 baris)

| Penasihat | #1 | #2 | #3 |
|---|---|---|---|
| **Nvidia z-ai/glm-5.3-flash (model juri, penentu)** | **E** | F | G |
| Groq | F | C | H |
| OpenRouter (ernie free) | G | B | F |
| Cloudflare | B | C | D |
| Cohere | C | B | E |
| OVHcloud | — (429 rate-limited Qwen + DeepSeek fallback, tidak voting) | | |

Borda (5 penasihat): F 30, B 28, C 27, G 25, E 24. E #1 di Nvidia tapi konsensusnya terbagi (Groq #5, OpenRouter #4, Cloudflare #8, Cohere #3) — karena itu pemenang diputuskan lewat head-to-head di model juri (rute juri OpenRouter glm-5.3-flash, sama dengan juri asli).

## Head-to-head di model juri (OpenRouter glm-5.3-flash, 2 call bolak-balik)

- **E vs v1: E MENANG 2–0 (margin 3, 3).** "A's 'won't fix' kicker surprises where B reaches for the familiar tax-day gag."
- **E vs F: E MENANG 2–0 (margin 2, 2).** "B's punchline lands harder... the dead-union strike is a more familiar comic move."

E mengalahkan v1 DAN rival terkuat (F, #1 Groq + #1 Borda) di model juri — submit dibenarkan, bukan paksaan.

## Neighbors R1 v1 (#1798–1808, 44,45–44,52%)

Mayoritas judul polos ("The End Is Nigh", "Elegant Gradient", "Acute Corona") + satu one-liner "The world ends on a Monday — the apocalypse took one look at the week ahead" (44,5077%). Field tengah sangat padat; kandidat baru butuh lompatan komedi yang jelas, bukan variasi judul — E memberi itu lewat dua ketukan (gagal load → won't fix).
