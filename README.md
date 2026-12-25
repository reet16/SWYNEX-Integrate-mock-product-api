# SWYNEX Task 3 — Integrate Mock Product API

Simulated retail storefront project demonstrating mock JSON API integration with **loading**, **empty**, and **error** UI states.

## Input Files
- `data/practice-data.csv` — 24 fictional product records, 5 fields
- `data/data-dictionary.csv` — Field definitions (`product_id`, `name`, `category`, `price`, `stock`)
- `data/mock-input.json` — JSON equivalent of `practice-data.csv` loaded via `fetch()`

## Assumptions & Notes
- `product_id` values repeat across rows (`PRODUCT-001` to `PRODUCT-008`, 3 times each) in the supplied practice dataset, so all 24 records are rendered individually instead of deduplicating by `product_id`.
- Record `PRODUCT-005` (Office) has `stock: 0` and is displayed with an **Out of stock (0)** indicator.
- Missing fields are never silently replaced; invalid records are filtered out and logged to the console.
- A 600 ms artificial delay is added inside `mockFetchProducts()` so the loading state is clearly observable.

## How to Run Locally
Because `fetch()` requires an HTTP server (not `file://`), run from the project root in PowerShell:

```powershell
python -m http.server 5500