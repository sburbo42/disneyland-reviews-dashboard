fetch("chart-data.json")
  .then((response) => response.json())
  .then((data) => {
    const totalReviews = document.getElementById("total-reviews");
    totalReviews.textContent = data.totalReviews.toLocaleString();
  });