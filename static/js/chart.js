// Line Chart Initialization
const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
            label: 'Admissions',
            data: [15, 25, 20, 40, 35],
            borderColor: '#0d6efd',
            fill: true,
            backgroundColor: 'rgba(13, 110, 253, 0.1)'
        }]
    }
});

// Pie Chart Initialization
const pieCtx = document.getElementById('pieChart').getContext('2d');
new Chart(pieCtx, {
    type: 'doughnut',
    data: {
        labels: ['Hot', 'Warm', 'Cold'],
        datasets: [{
            data: [40, 35, 25],
            backgroundColor: ['#dc3545', '#ffc107', '#0dcaf0']
        }]
    }
});