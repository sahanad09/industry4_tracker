const API_URL = 'http://localhost:3000/api/ideas';

// Check auth
const token = localStorage.getItem('token');
if (!token) {
    window.location.href = 'index.html';
}

const authHeaders = {
    'Authorization': `Bearer ${token}`
};

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

// Load Dashboard Data
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch(`${API_URL}/analytics`, { headers: authHeaders });
        
        if (res.status === 401) {
            localStorage.removeItem('token');
            window.location.href = 'index.html';
            return;
        }

        const data = await res.json();
        
        // Update Total Count
        document.getElementById('totalIdeasCount').innerText = data.totalIdeas;

        // Render Chart
        renderChart(data.categoryCounts);

    } catch (err) {
        console.error('Failed to load analytics', err);
    }
});

function renderChart(categoryCounts) {
    const ctx = document.getElementById('categoryChart').getContext('2d');
    
    const labels = Object.keys(categoryCounts);
    const dataValues = Object.values(categoryCounts);

    if (labels.length === 0) {
        document.getElementById('categoryChart').parentElement.innerHTML = '<p style="text-align:center;">No data to display. Add some ideas first!</p>';
        return;
    }

    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                label: 'Ideas by Category',
                data: dataValues,
                backgroundColor: [
                    '#0056b3',
                    '#28a745',
                    '#17a2b8',
                    '#ffc107',
                    '#dc3545',
                    '#6c757d'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}
