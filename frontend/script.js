const API_URL = 'http://localhost:3000/api/ideas';

// Check if logged in
const token = localStorage.getItem('token');
if (!token) {
    alert('Please login first!');
    window.location.href = 'index.html';
}

// Global Headers for Fetch API
const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

// Elements
const ideaForm = document.getElementById('ideaForm');
const ideasContainer = document.getElementById('ideasContainer');

// Load ideas on startup
document.addEventListener('DOMContentLoaded', fetchIdeas);

// Add Idea
ideaForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;

    try {
        const response = await fetch(`${API_URL}/add`, {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ title, category, description })
        });

        if (response.ok) {
            alert('Idea added successfully!');
            ideaForm.reset();
            fetchIdeas(); // Reload ideas
        } else {
            const data = await response.json();
            alert(data.message || 'Failed to add idea.');
        }
    } catch (error) {
        console.error('Error:', error);
    }
});

// Fetch Ideas
async function fetchIdeas() {
    try {
        const response = await fetch(`${API_URL}/all`, {
            headers: authHeaders
        });

        if (!response.ok) {
            if (response.status === 401) {
                alert('Session expired. Please login again.');
                localStorage.removeItem('token');
                window.location.href = 'index.html';
            }
            return;
        }

        const ideas = await response.json();
        ideasContainer.innerHTML = ''; 

        if (ideas.length === 0) {
            ideasContainer.innerHTML = '<p>No ideas found. Start adding some!</p>';
            return;
        }

        ideas.forEach(idea => {
            const card = document.createElement('div');
            card.className = 'idea-card';
            card.innerHTML = `
                <h3>${idea.title}</h3>
                <span class="category-badge">${idea.category}</span>
                <p>${idea.description}</p>
                <button class="delete-btn" onclick="deleteIdea('${idea._id}')">Delete</button>
            `;
            ideasContainer.appendChild(card);
        });
    } catch (error) {
        console.error('Error:', error);
    }
}

// Delete Idea
window.deleteIdea = async function(id) {
    if (!confirm('Are you sure you want to delete this idea?')) return;

    try {
        const response = await fetch(`${API_URL}/delete/${id}`, {
            method: 'DELETE',
            headers: authHeaders
        });

        if (response.ok) {
            fetchIdeas(); 
        } else {
            alert('Failed to delete idea.');
        }
    } catch (error) {
        console.error('Error:', error);
    }
};
