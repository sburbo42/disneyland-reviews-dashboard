fetch("chart-data.json")
  .then((response) => response.json())
  .then((data) => {
    const totalReviews = document.getElementById("total-reviews");
    totalReviews.textContent = data.totalReviews.toLocaleString();

    Chart.defaults.color = "#0208a1";

    const parkColors = {
      California: "#113ccf",
      "Hong Kong": "#f28c28",
      Paris: "#8e44ad",
    };

    new Chart(document.getElementById("park-chart"), {
      type: "bar",
      data: {
        labels: Object.keys(data.byPark).reverse(),
        datasets: [
          {
            label: "Average Rating",
            data: Object.values(data.byPark).reverse(),
            backgroundColor: "#113ccf",
          },
        ],
      },
      options: {
        indexAxis: "y",
        aspectRatio: 3,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            min: 0,
            max: 5,
            title: { display: true, text: "Average Rating (out of 5)" },
          },
        },
      },
    });

    new Chart(document.getElementById("month-chart"), {
      type: "line",
      data: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        datasets: Object.entries(data.byMonth).map(([park, ratings]) => ({
          label: park,
          data: ratings,
          borderColor: parkColors[park],
          backgroundColor: parkColors[park],
        })),
      },
      options: {
        scales: {
          y: {
            title: { display: true, text: "Average Rating (out of 5)" },
          },
        },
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
            backgroundColor: "#e8505b",
          },
          {
            label: "High (4-5 stars)",
            data: data.topics.high,
            backgroundColor: "#113ccf",
          },
        ],
      },
      options: {
        indexAxis: "y",
        scales: {
          x: {
            display: true,
            title: { display: true, text: "% of Reviews Mentioning Topic" },
          },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: (context) =>
                `${context.dataset.label}: ${context.parsed.x}%`,
            },
          },
        },
      },
    });
  });
