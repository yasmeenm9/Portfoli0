// Global State
let allCertificates = [];
let allProjectsData = [];

// ==========================================
// 1. FETCH & RENDER PROJECTS
// ==========================================
async function fetchProjects() {
  try {
    const res = await fetch('/api/projects/proof');
    if (!res.ok) throw new Error('Failed to fetch projects');
    allProjectsData = await res.json();
    renderProjects(allProjectsData);
  } catch (err) {
    console.error("Error fetching projects:", err);
  }
}

function renderProjects(projects) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  if (!projects || projects.length === 0) {
    container.innerHTML = `<p class="text-slate-400 text-sm">No projects available.</p>`;
    return;
  }

  container.innerHTML = projects.map(proj => `
    <div class="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col justify-between hover:border-indigo-500/40 transition">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">${proj.tag || 'Project'}</span>
          ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" class="text-xs text-indigo-400 font-bold hover:underline">Live Demo ↗</a>` : ''}
        </div>
        <h3 class="text-xl font-bold text-slate-100">${proj.title}</h3>
        <p class="text-xs text-slate-400 mt-2 leading-relaxed">${proj.summary}</p>
        
        <div class="flex flex-wrap gap-1.5 mt-4">
          ${(proj.tech || []).map(t => `<span class="text-[11px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded">${t}</span>`).join('')}
        </div>
      </div>

      <button onclick="openProjectModal('${proj.id}')" class="mt-6 text-xs text-indigo-400 font-bold hover:underline text-left">
        View Details →
      </button>
    </div>
  `).join('');
}

// ==========================================
// 2. MODAL LOGIC
// ==========================================
function openProjectModal(projectId) {
  const proj = allProjectsData.find(p => p.id === projectId);
  if (!proj) return;

  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  if (modalTitle) modalTitle.innerText = proj.title;
  
  if (modalDesc) {
    modalDesc.innerHTML = `
      <div class="space-y-4 text-slate-300 text-xs text-left">
        <div>
          <h5 class="font-bold text-indigo-400 uppercase text-[10px] tracking-wider mb-1">Architecture Flow</h5>
          <p class="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-300">${proj.architecture || 'N/A'}</p>
        </div>

        <div>
          <h5 class="font-bold text-indigo-400 uppercase text-[10px] tracking-wider mb-1">Key Proof Points</h5>
          <ul class="list-disc list-inside space-y-1">
            ${(proj.highlights || []).map(h => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        ${proj.codeSnippet ? `
        <div>
          <h5 class="font-bold text-indigo-400 uppercase text-[10px] tracking-wider mb-1">Code Snippet</h5>
          <pre class="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-400 overflow-x-auto"><code>${proj.codeSnippet}</code></pre>
        </div>` : ''}

        <div class="pt-2 flex gap-3">
          ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" class="bg-slate-800 text-slate-200 px-3 py-1.5 rounded-lg font-bold hover:bg-slate-700">GitHub Repo ↗</a>` : ''}
          ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" class="bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-500">Live Application ↗</a>` : ''}
        </div>
      </div>
    `;
  }

  if (modal) modal.classList.remove('hidden');
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (modal) modal.classList.add('hidden');
}

// ==========================================
// 3. CERTIFICATES LOGIC
// ==========================================
async function fetchCertificates() {
  try {
    const res = await fetch('/api/certificates');
    if (!res.ok) throw new Error('Failed to fetch certs');
    allCertificates = await res.json();
    renderCertificates('all');
  } catch (err) {
    console.error("Error fetching certs:", err);
  }
}

function renderCertificates(filterCategory) {
  const container = document.getElementById('certs-container');
  if (!container) return;

  const filtered = filterCategory === 'all' 
    ? allCertificates 
    : allCertificates.filter(c => c.category === filterCategory);

  if (!filtered || filtered.length === 0) {
    container.innerHTML = `<p class="text-slate-400 text-sm col-span-full">No certificates found for this category.</p>`;
    return;
  }

  container.innerHTML = filtered.map(cert => {
    const isFeatured = cert.category === 'milestone';
    const cardSpan = isFeatured ? 'col-span-full bg-slate-900/90 border-indigo-500/40' : 'bg-slate-900 border-slate-800';

    return `
      <div class="${cardSpan} border p-4 rounded-xl flex flex-col justify-between hover:border-indigo-500/50 transition">
        <div>
          <span class="text-[10px] font-bold tracking-wider uppercase text-indigo-400">${cert.issuer}</span>
          <h4 class="font-semibold text-slate-100 text-sm mt-1">${cert.title}</h4>
        </div>
        <a href="${cert.driveUrl || '#'}" target="_blank" rel="noopener noreferrer" 
           class="mt-4 text-xs text-indigo-400 font-bold hover:underline inline-block">
          View Certificate ↗
        </a>
      </div>
    `;
  }).join('');
}

function filterCertCategory(category, buttonElement) {
  document.querySelectorAll('.cert-filter-btn').forEach(btn => {
    btn.classList.remove('bg-indigo-600', 'text-white');
    btn.classList.add('bg-slate-800', 'text-slate-400');
  });
  
  if (buttonElement) {
    buttonElement.classList.remove('bg-slate-800', 'text-slate-400');
    buttonElement.classList.add('bg-indigo-600', 'text-white');
  }

  renderCertificates(category);
}

// ==========================================
// 4. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  fetchProjects();
  fetchCertificates();
});