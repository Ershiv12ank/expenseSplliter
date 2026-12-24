# SplitJourney — Group Expense Manager

A responsive, dependency-free HTML, CSS and JavaScript expense splitter.

## Start locally

1. Extract the ZIP file.
2. Open the SplitJourney folder in VS Code.
3. Open `index.html` in a browser, or serve the folder with a local server:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

On Windows use `py -m http.server 8000` if the python command is unavailable. You can also use VS Code's Live Server extension.

## Deploy

Upload the contents of this folder to any static web host; configure `index.html` as the entry page. No build command, npm packages, API keys or database are required.

## Features

- Create separate groups, add participants and choose a currency.
- Add expenses with one or multiple payers.
- Split equally, by exact amounts, percentages or weighted shares among selected people.
- Automatically calculate individual balances and suggested transfers; record completed or partial settlements.
- Export CSV reports and JSON backups; import backups on other devices.
- Responsive mobile and desktop interface.

## Storage and calculation

All records are saved in localStorage for the current browser and origin. There is no cloud database, account synchronization or real money transfer. Export backups before clearing browser data or changing devices.

Money is calculated in integer minor units. Each balance equals amount paid minus amount owed plus settlements sent minus settlements received. The settlement engine matches debtors with creditors to reduce unnecessary transfers.

## Files

- index.html: page shell
- styles.css: responsive interface
- app.js: group, expense and payment management
- engine.js: allocation and settlement logic
- test.js: calculation checks (`node test.js`)
