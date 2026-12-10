# Disneyland Guest Reviews Dashboard

An interactive dashboard of 42,656 Disneyland guest reviews, built with HTML, CSS, JavaScript, and Chart.js.

**Live site:** https://sburbo42.github.io/disneyland-reviews-dashboard/

![Screenshot of the Disneyland Guest Reviews Dashboard](screenshot.png)

## Features

- Bar chart ranking average guest rating by park
- Line chart of ratings by month for each park, with a clickable legend to show or hide parks
- Grouped bar chart comparing how often topics appear in low and high rated reviews
- Hover tooltips with exact values on every chart
- A short written finding under each chart

## Built With

- HTML
- CSS
- JavaScript (fetch, Object methods, array methods)
- [Chart.js](https://www.chartjs.org/)
- Python and pandas for the original analysis

## How It Works

The data comes from my [Disneyland Guest Reviews Analysis](https://github.com/sburbo42/disneyland-reviews-analysis), where I cleaned and analyzed the reviews in Python. The results are saved in `chart-data.json`, which the page loads with `fetch`. Each chart is created with Chart.js from that data, using `Object.keys`, `Object.values`, and `Object.entries` to turn the JSON into the labels and datasets Chart.js expects.

## What I Learned

- Using a JavaScript library by reading its documentation and working with its settings object
- Converting data between shapes with `Object.keys`, `Object.values`, `Object.entries`, and destructuring
- Choosing chart scales on purpose: starting the park chart at 0 to keep the comparison honest, and zooming the month chart to show the seasonal pattern
- Using callbacks to customize tooltips

## Data

[Disneyland Reviews on Kaggle](https://www.kaggle.com/datasets/arushchillar/disneyland-reviews)