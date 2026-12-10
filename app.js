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

    new Chart(document.getElementById("month-chart"), {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: Object.entries(data.byMonth).map(([park, ratings]) => ({
                label: park,
                data: ratings,
            })),
        },
    });

        new Chart(document.getElementById("topics-chart"), {
      type: "bar",
      data: {
        labels: data.topics.labels,
        datasets: [
          {
            label: "Low (1-2 stars)",
            data: data.topics.low,
          },
          {
            label: "High (4-5 stars)",
            data: data.topics.high,
          },
        ],
      },
      options: {
        indexAxis: "y",
      },
    });
  });
