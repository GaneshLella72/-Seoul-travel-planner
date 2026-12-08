# 🇰🇷 Seoul Travel Planner

A simple, no-install web app for planning a trip to Seoul. Pick places and food, build a day-by-day itinerary, track your budget in KRW (with a home-currency estimate), and tick off a packing list.

Built with plain **HTML, CSS and JavaScript**: no frameworks, no build step, no backend.

## Features

- **Trip setup**: start date, number of days (1 to 14), travellers, total budget
- **Budget tracker**: planned spending, remaining budget, per-person cost, and a progress bar that turns amber and then red
- **Currency estimate**: INR, USD, EUR or GBP with an editable exchange rate
- **Explore Seoul**: 16 places and 12 foods with tips and rough prices, with search and filters
- **Day-by-day itinerary**: add items to any day, set times, reorder, remove, and add your own custom stops
- **Packing checklist**: ready-made list you can edit, with progress count
- **Download or print** your itinerary as a text file
- **Auto-save**: everything is stored in your browser's `localStorage`
- Responsive design that works on phone and desktop

## Run it locally

No setup needed. Download or clone the repo and open `index.html` in your browser.

```bash
git clone https://github.com/<your-username>/seoul-travel-planner.git
cd seoul-travel-planner
# then just double-click index.html
```

## Publish it with GitHub Pages

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute your site will be live at `https://<your-username>.github.io/seoul-travel-planner/`.

## Project structure

```
seoul-travel-planner/
├── index.html   # page structure
├── style.css    # styling (responsive + print)
├── script.js    # data, state, rendering and events
├── README.md
└── LICENSE
```

## Customise it

- Add or edit places and food in the `PLACES` and `FOODS` arrays at the top of `script.js`.
- Change the default packing list in `DEFAULT_PACKING`.
- Update default exchange rates in `CURRENCY_DEFAULT_RATES`.
- Change colours in the `:root` block of `style.css`.

## Notes

- Prices are rough per-person estimates and can change. Check official websites for opening hours and ticket prices.
- Exchange rates are placeholders, so edit the rate field to match the current rate.

## Ideas for improvement

- Add a map view using Leaflet and OpenStreetMap
- Add a live exchange rate API
- Export to PDF or share via link
- Add more cities (Busan, Jeju) with a city switcher

## License

MIT, see [LICENSE](LICENSE).
