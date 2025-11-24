// Dashboard chart using Chart.js
const ctx = document.getElementById('progressChart').getContext('2d');

new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Completed', 'Remaining'],
    datasets: [{
      data: [76, 24], // Example progress
      backgroundColor: ['#00bfff', '#ddd']
    }]
  },
  options: {
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }
});
