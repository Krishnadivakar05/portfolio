// Render Live Backend URL Update Panniyachi!
const API_URL = 'https://portfolio-backend-2gtf.onrender.com/api/projects';

// Database-la irundhu projects-a fetch panni screen-la kaatta
async function loadProjects() {
  const container = document.getElementById('projects-container');

  try {
    const response = await fetch(API_URL);
    const projects = await response.json();

    // Data illana
    if (projects.length === 0) {
      container.innerHTML = '<p>No projects found in database. Add some via Thunder Client/Postman!</p>';
      return;
    }

    // Dynamic-ah project cards create panna
    container.innerHTML = projects.map(project => `
      <div class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    `).join('');

  } catch (error) {
    console.error('Error fetching data:', error);
    container.innerHTML = '<p style="color: #ef4444;">Failed to connect to backend server. Make sure your Render backend is active!</p>';
  }
}

// Page load aagumpodhu automatic-ah run aagum
document.addEventListener('DOMContentLoaded', loadProjects);