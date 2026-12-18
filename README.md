# ServiceHub – Responsive Service Booking Demo

## 1. Project summary
This is a fictional service-booking website created for the SWYNEX Technologies Web Development Internship Task 01: **Build responsive pages**. It displays service records from the supplied synthetic `practice-data.csv` dataset. It does not make real bookings or process payments.

## 2. Tools
- HTML5 for page structure
- CSS3 for responsive layout and visual design
- JavaScript for rendering, searching, filtering and basic validation
- CSV for the original input data

## 3. Files
- `index.html` – accessible page structure
- `styles.css` – responsive styling
- `services.js` – supplied data and page behaviour
- `practice-data.csv` – unchanged original input copy
- `data-dictionary.csv` – field descriptions
- `validation-results.csv` – three validation cases and observed results
- `TEST-EVIDENCE.txt` – reproducible test notes
- `README.md` – this report

## 4. Data fields and units
| Field | Meaning / unit |
|---|---|
| `service_id` | Synthetic identifier; preserve as text |
| `name` | Fictional service name |
| `duration_min` | Duration in minutes |
| `price` | Fictional price; currency is not specified in the supplied dictionary, so the UI labels it with ₹ as a documented presentation assumption |
| `available_slot` | Available time in 24-hour `HH:MM` format |

The supplied data contains 24 records and 5 fields. The original CSV is retained unchanged.

## 5. Setup and run
1. Extract the project ZIP.
2. Open `index.html` in a modern browser (Chrome, Edge or Firefox).
3. Search by service name or ID.
4. Filter by available time.
5. Select a service to view the demo confirmation.
No server, account, API key or external dependency is required.

## 6. Implementation steps
1. Read `practice-data.csv` and `data-dictionary.csv`.
2. Keep the original input file unchanged and make a separate working copy.
3. Use the five supplied fields without renaming them.
4. Render each valid record as a service card.
5. Add search and time filtering.
6. Add responsive CSS for desktop, tablet and mobile layouts.
7. Add keyboard-accessible navigation, labels, focus styles, skip link and dialog.
8. Validate normal, missing and constraint-violation cases.
9. Record expected and observed results in `validation-results.csv`.

## 7. Assumptions and constraints
- The supplied records are fictional practice data.
- The supplied dictionary does not specify a currency; the rupee symbol is a presentation assumption for this demo and should be changed if the reviewer specifies another currency.
- `duration_min` must be a positive number.
- `price` must be a number greater than or equal to zero.
- `available_slot` must use 24-hour `HH:MM` format.
- `service_id` and `name` must be non-empty text.
- Missing values are not silently replaced; invalid records are excluded from display.
- The Select service action is only a demonstration. There is no backend, database, login, payment or real reservation.

## 8. Limitations
- Static front-end only; no server-side storage.
- No real-time availability updates.
- No authentication or payment integration.
- Data is embedded in `services.js` for a self-contained local demo; the original CSV is included separately for traceability.

## 9. Validation
See `validation-results.csv` and `TEST-EVIDENCE.txt`. The three required cases are normal input, missing/empty input, and a constraint violation. Tests are marked PASS only where the observed behaviour matches the expected behaviour.

## 10. Original-to-output workflow
`practice-data.csv` (original) → review field meanings in `data-dictionary.csv` → create working copy → validate records → render responsive service cards in browser → run test cases → save evidence and report.
