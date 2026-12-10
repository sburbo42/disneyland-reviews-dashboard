fetch("chart-data.json")
  .then((response) => response.json())
  .then((data) => {
    const totalReviews = document.getElementById("total-reviews");
    totalReviews.textContent = data.totalReviews.toLocaleString();

    new Chart(document.getElementById("park-chart"), {
      type: "bar",
      data: {
        labels: Object.keys(data.byPark),
        datasets: [
          {
            label: "Average Rating",
            data: Object.values(data.byPark),
          },
        ],
      },
      options: {
        indexAxis: "y",
        scales: {
          x: { min: 0, max: 5 },
        },
      },
    });
  });
