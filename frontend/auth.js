const API_URL = 'http://localhost:3000/api/auth';

const loginTabBtn = document.getElementById('loginTabBtn');
const signupTabBtn = document.getElementById('signupTabBtn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Tab Switching
loginTabBtn.addEventListener('click', () => {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginTabBtn.classList.add('active-tab');
    signupTabBtn.classList.remove('active-tab');
});

signupTabBtn.addEventListener('click', () => {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    signupTabBtn.classList.add('active-tab');
    loginTabBtn.classList.remove('active-tab');
});

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok) {
            // Save JWT token in localStorage
            localStorage.setItem('token', data.token);
            alert('Login successful!');
            window.location.href = 'tracker.html'; // Redirect to tracker
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (err) {
        alert('Server error connecting to backend.');
    }
});

// Sign Up
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const password = document.getElementById('signupPassword').value;

    try {
        const res = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok) {
            alert('Signup successful! Please login.');
            loginTabBtn.click(); // Switch to login tab
        } else {
            alert(data.message || 'Signup failed');
        }
    } catch (err) {
        alert('Server error connecting to backend.');
    }
});

// If already logged in, redirect to tracker
if (localStorage.getItem('token')) {
    window.location.href = 'tracker.html';
}
