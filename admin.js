// =============================================
// Hostinger API Configuration
// =============================================
const API_URL = "api.php";
const AUTH_TOKEN = "JBP2026ADMIN_SECRET";

// =============================================
// Admin Password (SHA-256 hash of: 0246AL251099)
// =============================================
const VALID_HASH = "303be8fc9517019265a9b5e9cd3b268ef8165d4ab05d3810e4b6427406d19faa";

// =============================================
// DOM Elements
// =============================================
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const passwordInput = document.getElementById('admin-password');
const loginBtn = document.getElementById('login-btn');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const addForm = document.getElementById('add-project-form');
const adminProjectsList = document.getElementById('admin-projects-list');

let projects = [];

// =============================================
// API Functions
// =============================================

async function loadProjects() {
    adminProjectsList.innerHTML = '<p style="color: var(--text-muted)">⏳ Loading projects...</p>';
    try {
        const response = await fetch(API_URL, { method: 'GET' });
        const data = await response.json();
        projects = data.projects || [];
        renderAdminProjects();
    } catch (error) {
        console.error("Error loading projects:", error);
        adminProjectsList.innerHTML = '<p style="color: #f44336;">❌ Error loading projects. Check your connection.</p>';
    }
}

async function saveProjects() {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Token': AUTH_TOKEN
            },
            body: JSON.stringify({ projects: projects })
        });
        const result = await response.json();
        if (!result.success) throw new Error("Save failed");
        renderAdminProjects();
    } catch (error) {
        console.error("Error saving projects:", error);
        alert('❌ Error saving project. Please check your connection.');
    }
}

// =============================================
// Login / Logout Logic
// =============================================

if (sessionStorage.getItem('admin_logged_in') === 'true') {
    showDashboard();
}

loginBtn.addEventListener('click', () => {
    const pwd = passwordInput.value;
    const hash = CryptoJS.SHA256(pwd).toString();

    if (hash === VALID_HASH) {
        sessionStorage.setItem('admin_logged_in', 'true');
        showDashboard();
    } else {
        loginError.style.display = 'block';
    }
});

logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('admin_logged_in');
    loginSection.style.display = 'block';
    dashboardSection.style.display = 'none';
    passwordInput.value = '';
    loginError.style.display = 'none';
});

function showDashboard() {
    loginSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    loadProjects();
}

// =============================================
// Add Project
// =============================================

addForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = addForm.querySelector('button[type="submit"]');
    submitBtn.innerText = '⏳ Saving...';
    submitBtn.disabled = true;

    const newProject = {
        id: Date.now().toString(),
        name: document.getElementById('proj-name').value,
        industry: document.getElementById('proj-industry').value,
        client: document.getElementById('proj-client').value,
        link: document.getElementById('proj-link').value,
        desc: document.getElementById('proj-desc').value
    };

    projects.push(newProject);
    await saveProjects();
    addForm.reset();

    submitBtn.innerText = '✅ Project Added!';
    setTimeout(() => {
        submitBtn.innerText = 'Add Project';
        submitBtn.disabled = false;
    }, 2000);
});

// =============================================
// Delete Project
// =============================================

async function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        await saveProjects();
    }
}

// =============================================
// Render Projects in Admin Panel
// =============================================

function renderAdminProjects() {
    adminProjectsList.innerHTML = '';

    if (projects.length === 0) {
        adminProjectsList.innerHTML = '<p style="color: var(--text-muted)">No custom projects added yet.</p>';
        return;
    }

    projects.forEach(p => {
        const div = document.createElement('div');
        div.className = 'admin-project-item';
        div.innerHTML = `
            <div>
                <h4>${p.name}</h4>
                <p>Client: ${p.client} | Industry: ${p.industry}</p>
                <a href="${p.link}" target="_blank" style="color: var(--gold); font-size: 0.9rem;">View Link</a>
            </div>
            <button class="btn-delete" onclick="deleteProject('${p.id}')">Delete</button>
        `;
        adminProjectsList.appendChild(div);
    });
}
