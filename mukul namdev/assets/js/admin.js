/**
 * Mukul Namdev — Portfolio Admin Control Center Logic
 * Full CRUD operations, JSON import/export, and real-time state synchronization
 */

document.addEventListener('DOMContentLoaded', () => {
  initAuthGate();
  initTabs();
  initSidebarToggle();
  loadAllDataIntoAdmin();
  initFormListeners();
  initBackupListeners();
  initMediaAndCvListeners();
  initSecurityListeners();
  initReviewsListeners();
});

let currentPortfolioData = null;

function loadAllDataIntoAdmin() {
  if (typeof DataStore === 'undefined') return;

  currentPortfolioData = DataStore.get();
  renderDashboardStats();
  populateProfileForm();
  populateMediaAndCv();
  renderExpertiseEditor();
  renderStatsBarEditor();
  renderProjectsTable();
  renderSkillsTable();
  renderBlogsTable();
  renderReviewsTable();
  renderMessagesTable();
}

/* ==================== 1. TAB NAVIGATION ==================== */
function initTabs() {
  const tabBtns = document.querySelectorAll('.nav-tab-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

  const targetBtn = document.querySelector(`.nav-tab-btn[data-tab="${tabId}"]`);
  const targetPanel = document.getElementById(`tab-${tabId}`);

  if (targetBtn) targetBtn.classList.add('active');
  if (targetPanel) targetPanel.classList.add('active');

  // If on mobile, close sidebar on switch
  const sidebar = document.getElementById('adminSidebar');
  if (sidebar && window.innerWidth <= 991) {
    sidebar.classList.remove('open');
  }
}
window.switchTab = switchTab;

function initSidebarToggle() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('adminSidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }
}

/* ==================== 2. DASHBOARD STATS ==================== */
function renderDashboardStats() {
  const pCount = currentPortfolioData.projects ? currentPortfolioData.projects.length : 0;
  const sCount = currentPortfolioData.skills ? currentPortfolioData.skills.length : 0;
  const bCount = currentPortfolioData.blogs ? currentPortfolioData.blogs.length : 0;
  const messages = DataStore.getMessages();
  const mCount = messages.length;
  const reviews = DataStore.getReviews ? DataStore.getReviews() : [];
  const rCount = reviews.length;

  const statProjectsCount = document.getElementById('statProjectsCount');
  const statSkillsCount = document.getElementById('statSkillsCount');
  const statBlogsCount = document.getElementById('statBlogsCount');
  const statMessagesCount = document.getElementById('statMessagesCount');
  const inboxCount = document.getElementById('inboxCount');
  const reviewsCountBadge = document.getElementById('reviewsCountBadge');

  if (statProjectsCount) statProjectsCount.textContent = pCount;
  if (statSkillsCount) statSkillsCount.textContent = sCount;
  if (statBlogsCount) statBlogsCount.textContent = bCount;
  if (statMessagesCount) statMessagesCount.textContent = mCount;
  if (inboxCount) inboxCount.textContent = mCount;
  if (reviewsCountBadge) reviewsCountBadge.textContent = rCount;
}

/* ==================== 3. PROFILE & HERO EDITOR ==================== */
function populateProfileForm() {
  const prof = currentPortfolioData.profile;
  if (!prof) return;

  const setValue = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  };

  setValue('profName', prof.name);
  setValue('profHeadline', prof.headline || prof.role);
  setValue('profBadge', prof.badge);
  setValue('profSubtitle', prof.subtitle);
  setValue('profIntro', prof.intro);

  if (prof.about) {
    setValue('profAboutLead', prof.about.lead);
    setValue('profStory1', prof.about.storyP1);
    setValue('profStory2', prof.about.storyP2);
    setValue('profQuote', prof.about.quote);
  }

  setValue('profEmail', prof.email);
  setValue('profPhone', prof.phone || '+91 95090 11612');
  setValue('profLocation', prof.location);
  setValue('profAvailability', prof.availability);
  setValue('profResponseTime', prof.responseTime);

  if (prof.social) {
    setValue('profWhatsapp', prof.social.whatsapp || 'https://wa.me/919509011612');
    setValue('profInstagram', prof.social.instagram || 'https://instagram.com');
    setValue('profGithub', prof.social.github);
    setValue('profLinkedin', prof.social.linkedin);
    setValue('profYoutube', prof.social.youtube);
    setValue('profTwitter', prof.social.twitter);
  }
}

function saveProfileFromForm() {
  const getValue = (id) => document.getElementById(id)?.value?.trim() || '';

  currentPortfolioData.profile.name = getValue('profName');
  currentPortfolioData.profile.headline = getValue('profHeadline');
  currentPortfolioData.profile.role = getValue('profHeadline');
  currentPortfolioData.profile.badge = getValue('profBadge');
  currentPortfolioData.profile.subtitle = getValue('profSubtitle');
  currentPortfolioData.profile.intro = getValue('profIntro');

  currentPortfolioData.profile.about = currentPortfolioData.profile.about || {};
  currentPortfolioData.profile.about.lead = getValue('profAboutLead');
  currentPortfolioData.profile.about.storyP1 = getValue('profStory1');
  currentPortfolioData.profile.about.storyP2 = getValue('profStory2');
  currentPortfolioData.profile.about.quote = getValue('profQuote');

  currentPortfolioData.profile.email = getValue('profEmail');
  currentPortfolioData.profile.phone = getValue('profPhone') || '+91 95090 11612';
  currentPortfolioData.profile.location = getValue('profLocation');
  currentPortfolioData.profile.availability = getValue('profAvailability');
  currentPortfolioData.profile.responseTime = getValue('profResponseTime');

  currentPortfolioData.profile.social = {
    whatsapp: getValue('profWhatsapp') || 'https://wa.me/919509011612',
    instagram: getValue('profInstagram') || 'https://instagram.com',
    github: getValue('profGithub'),
    linkedin: getValue('profLinkedin'),
    youtube: getValue('profYoutube'),
    twitter: getValue('profTwitter')
  };

  commitSave('Profile and hero configuration updated successfully!');
}

/* ==================== 4. EXPERTISE CARDS EDITOR ==================== */
function renderExpertiseEditor() {
  const container = document.getElementById('expertiseEditorList');
  if (!container || !currentPortfolioData.expertise) return;

  container.innerHTML = currentPortfolioData.expertise.map((exp, idx) => `
    <div class="card-editor-item" data-idx="${idx}">
      <h4 style="color: var(--accent-orange); margin-bottom: 1rem;">Card ${exp.number || ('0' + (idx + 1))}: ${exp.title}</h4>
      <div class="form-grid-2">
        <div class="admin-form-group">
          <label>Card Title</label>
          <input type="text" class="admin-input exp-title" value="${exp.title || ''}" required>
        </div>
        <div class="admin-form-group">
          <label>Subtitle / Lead</label>
          <input type="text" class="admin-input exp-lead" value="${exp.lead || ''}" required>
        </div>
      </div>
      <div class="admin-form-group">
        <label>Description Body</label>
        <textarea class="admin-input admin-textarea exp-body" rows="3" required>${exp.body || ''}</textarea>
      </div>
      <div class="admin-form-group">
        <label>Tags (Comma separated)</label>
        <input type="text" class="admin-input exp-tags" value="${(exp.tags || []).join(', ')}">
      </div>
    </div>
  `).join('');
}

function saveExpertiseCards() {
  const items = document.querySelectorAll('.card-editor-item');
  const updated = [];

  items.forEach((item, idx) => {
    const title = item.querySelector('.exp-title').value.trim();
    const lead = item.querySelector('.exp-lead').value.trim();
    const body = item.querySelector('.exp-body').value.trim();
    const tagsRaw = item.querySelector('.exp-tags').value.trim();
    const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

    updated.push({
      id: currentPortfolioData.expertise[idx]?.id || ('exp-' + (idx + 1)),
      number: '0' + (idx + 1),
      title,
      lead,
      body,
      tags
    });
  });

  currentPortfolioData.expertise = updated;
  commitSave('Expertise cards updated successfully!');
}

/* ==================== 4.5 STATS STRIP BAR (Image 3 Style) ==================== */
function renderStatsBarEditor() {
  const container = document.getElementById('statsBarEditorContainer');
  if (!container || !currentPortfolioData) return;

  const stats = currentPortfolioData.statsBar || [
    { icon: "</>", value: "15+", label: "Projects Completed" },
    { icon: "🛒", value: "5+", label: "E-Commerce Websites" },
    { icon: "💻", value: "2+", label: "MERN Projects" },
    { icon: "🎓", value: "BCA", label: "JNVU Student" }
  ];

  container.innerHTML = stats.map((item, idx) => `
    <div class="card-editor-item" data-stat-idx="${idx}">
      <h4 style="color: var(--accent-cyan); margin-bottom: 1rem;">Stat Item 0${idx + 1}</h4>
      <div class="form-grid-2">
        <div class="admin-form-group">
          <label>Symbol / Icon (Text or Emoji)</label>
          <input type="text" class="admin-input stat-icon" value="${item.icon || ''}" placeholder="e.g. </> or 🛒" required>
        </div>
        <div class="admin-form-group">
          <label>Value / Number</label>
          <input type="text" class="admin-input stat-val" value="${item.value || ''}" placeholder="e.g. 15+ or BCA" required>
        </div>
      </div>
      <div class="admin-form-group">
        <label>Label / Title</label>
        <input type="text" class="admin-input stat-lbl" value="${item.label || ''}" placeholder="e.g. Projects Completed" required>
      </div>
    </div>
  `).join('');
}

function saveStatsBar() {
  const items = document.querySelectorAll('#statsBarEditorContainer .card-editor-item');
  const updated = [];

  items.forEach((item) => {
    const icon = item.querySelector('.stat-icon')?.value?.trim() || '</>';
    const value = item.querySelector('.stat-val')?.value?.trim() || '';
    const label = item.querySelector('.stat-lbl')?.value?.trim() || '';
    updated.push({ icon, value, label });
  });

  currentPortfolioData.statsBar = updated;
  commitSave('Stats Strip Bar updated successfully!');
}

/* ==================== 5. PROJECTS MANAGER (Image 1 Direct Link Style) ==================== */
function renderProjectsTable() {
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody || !currentPortfolioData.projects) return;

  tbody.innerHTML = currentPortfolioData.projects.map((proj) => {
    const thumb = proj.thumbnailUrl
      ? `<img src="${proj.thumbnailUrl}" style="width: 48px; height: 32px; object-fit: cover; border-radius: 4px; border: 1px solid rgba(255,255,255,0.1);">`
      : `<span style="font-size: 0.75rem; color: var(--accent-cyan); font-family: monospace;">No Image</span>`;

    const liveLink = proj.link
      ? `<a href="${proj.link}" target="_blank" style="color: var(--accent-cyan); text-decoration: underline; font-size: 0.82rem;">${proj.link.length > 28 ? proj.link.slice(0, 28) + '...' : proj.link} &nearr;</a>`
      : `<span style="color: var(--text-muted); font-size: 0.82rem;">None</span>`;

    return `
      <tr>
        <td>${thumb}</td>
        <td><strong>${proj.title}</strong></td>
        <td><span class="tag-badge badge-cyan">${proj.tech || proj.category || 'Web App'}</span></td>
        <td>${liveLink}</td>
        <td style="text-align: right;">
          <div class="action-btns">
            <button class="btn-icon" onclick="openEditProjectModal('${proj.id}')">Edit</button>
            <button class="btn-icon delete" onclick="deleteProject('${proj.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openAddProjectModal() {
  openItemModal('Add New Project', getProjectFormHtml({}));
  attachProjectFormSubmit(null);
}
window.openAddProjectModal = openAddProjectModal;

function openEditProjectModal(id) {
  const project = currentPortfolioData.projects.find(p => p.id === id);
  if (!project) return;

  openItemModal(`Edit Project: ${project.title}`, getProjectFormHtml(project));
  attachProjectFormSubmit(id);
}
window.openEditProjectModal = openEditProjectModal;

function getProjectFormHtml(p) {
  return `
    <form id="projectModalForm" class="admin-form">
      <div class="admin-form-group">
        <label>Project Title * (e.g. LPT Store, Blinkit)</label>
        <input type="text" id="mProjTitle" class="admin-input" value="${p.title || ''}" placeholder="e.g. LPT Store" required>
      </div>

      <div class="admin-form-group">
        <label>Tech Stack / Subtitle * (e.g. PHP & MySQL, MERN Stack)</label>
        <input type="text" id="mProjTech" class="admin-input" value="${p.tech || p.category || ''}" placeholder="e.g. PHP & MySQL" required>
      </div>

      <div class="admin-form-group">
        <label>Live Project URL / Direct Link *</label>
        <input type="url" id="mProjLink" class="admin-input" value="${p.link || ''}" placeholder="https://example.com" required>
      </div>

      <div class="admin-form-group">
        <label>Upload Thumbnail Screenshot (PNG, JPG, WebP)</label>
        <input type="file" id="mProjFileInput" accept="image/*" class="admin-input file-input">
      </div>

      <div class="admin-form-group">
        <label>Or Thumbnail Image URL / Path</label>
        <input type="text" id="mProjThumbUrl" class="admin-input" value="${p.thumbnailUrl || ''}" placeholder="assets/images/projects/preview.jpg">
      </div>

      <div class="media-preview-box" style="height: 140px; margin-top: 0.5rem;">
        <img id="mProjPreview" src="${p.thumbnailUrl || ''}" alt="Preview" style="display: ${p.thumbnailUrl ? 'block' : 'none'};">
        <span id="mProjNoPreview" style="display: ${p.thumbnailUrl ? 'none' : 'block'}; color: var(--text-muted); font-size: 0.85rem;">No Thumbnail Selected</span>
      </div>

      <button type="submit" class="btn btn-primary btn-block" style="margin-top: 1.25rem;">Save Project</button>
    </form>
  `;
}

function attachProjectFormSubmit(existingId) {
  const form = document.getElementById('projectModalForm');
  const fileInput = document.getElementById('mProjFileInput');
  const thumbUrlInput = document.getElementById('mProjThumbUrl');
  const previewImg = document.getElementById('mProjPreview');
  const noPreviewText = document.getElementById('mProjNoPreview');

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target.result;
        if (thumbUrlInput) thumbUrlInput.value = base64;
        if (previewImg) {
          previewImg.src = base64;
          previewImg.style.display = 'block';
        }
        if (noPreviewText) noPreviewText.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  }

  if (thumbUrlInput) {
    thumbUrlInput.addEventListener('input', () => {
      const val = thumbUrlInput.value.trim();
      if (val && previewImg) {
        previewImg.src = val;
        previewImg.style.display = 'block';
        if (noPreviewText) noPreviewText.style.display = 'none';
      }
    });
  }

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('mProjTitle').value.trim();
    const tech = document.getElementById('mProjTech').value.trim();
    const link = document.getElementById('mProjLink').value.trim();
    const thumbnailUrl = document.getElementById('mProjThumbUrl').value.trim();

    if (existingId) {
      const idx = currentPortfolioData.projects.findIndex(p => p.id === existingId);
      if (idx !== -1) {
        currentPortfolioData.projects[idx] = {
          ...currentPortfolioData.projects[idx],
          title, tech, link, thumbnailUrl
        };
      }
    } else {
      const id = 'proj_' + Date.now();
      currentPortfolioData.projects.push({
        id, title, tech, link, thumbnailUrl
      });
    }

    closeItemModal();
    renderProjectsTable();
    renderDashboardStats();
    commitSave('Project saved successfully!');
  });
}

function deleteProject(id) {
  if (!confirm('Are you sure you want to delete this project?')) return;
  currentPortfolioData.projects = currentPortfolioData.projects.filter(p => p.id !== id);
  renderProjectsTable();
  renderDashboardStats();
  commitSave('Project deleted.');
}
window.deleteProject = deleteProject;

/* ==================== 6. SKILLS MANAGER ==================== */
function renderSkillsTable() {
  const tbody = document.getElementById('skillsTableBody');
  if (!tbody || !currentPortfolioData.skills) return;

  tbody.innerHTML = currentPortfolioData.skills.map((skill, idx) => `
    <tr>
      <td><strong>${skill.name}</strong></td>
      <td><span class="tag-badge">${skill.category}</span></td>
      <td><span class="tag-badge badge-cyan">${skill.level}</span></td>
      <td>${(skill.tags || []).slice(0, 3).map(t => `<span class="tag-badge">${t}</span>`).join('')}</td>
      <td style="text-align: right;">
        <div class="action-btns">
          <button class="btn-icon" onclick="openEditSkillModal(${idx})">Edit</button>
          <button class="btn-icon delete" onclick="deleteSkill(${idx})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddSkillModal() {
  openItemModal('Add New Skill', getSkillFormHtml({}));
  attachSkillFormSubmit(null);
}
window.openAddSkillModal = openAddSkillModal;

function openEditSkillModal(index) {
  const skill = currentPortfolioData.skills[index];
  if (!skill) return;

  openItemModal(`Edit Skill: ${skill.name}`, getSkillFormHtml(skill));
  attachSkillFormSubmit(index);
}
window.openEditSkillModal = openEditSkillModal;

function getSkillFormHtml(s) {
  return `
    <form id="skillModalForm" class="admin-form">
      <div class="form-grid-2">
        <div class="admin-form-group">
          <label>Skill / Model Name *</label>
          <input type="text" id="mSkillName" class="admin-input" value="${s.name || ''}" required>
        </div>
        <div class="admin-form-group">
          <label>Category *</label>
          <select id="mSkillCategory" class="admin-input">
            <option value="core" ${s.category === 'core' ? 'selected' : ''}>Prompt & Reasoning (Core)</option>
            <option value="models" ${s.category === 'models' ? 'selected' : ''}>Foundation LLMs</option>
            <option value="tech" ${s.category === 'tech' ? 'selected' : ''}>Code & Automation</option>
          </select>
        </div>
        <div class="admin-form-group">
          <label>Proficiency Badge *</label>
          <input type="text" id="mSkillLevel" class="admin-input" value="${s.level || 'Expert'}" required>
        </div>
        <div class="admin-form-group">
          <label>Tags (comma separated)</label>
          <input type="text" id="mSkillTags" class="admin-input" value="${(s.tags || []).join(', ')}">
        </div>
      </div>
      <div class="admin-form-group">
        <label>Summary Description *</label>
        <textarea id="mSkillSummary" class="admin-input admin-textarea" rows="3" required>${s.summary || ''}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Save Skill</button>
    </form>
  `;
}

function attachSkillFormSubmit(index) {
  const form = document.getElementById('skillModalForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('mSkillName').value.trim();
    const category = document.getElementById('mSkillCategory').value;
    const level = document.getElementById('mSkillLevel').value.trim();
    const summary = document.getElementById('mSkillSummary').value.trim();
    const tagsRaw = document.getElementById('mSkillTags').value.trim();
    const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

    const skillObj = { name, category, level, summary, tags };

    if (index !== null) {
      currentPortfolioData.skills[index] = skillObj;
    } else {
      currentPortfolioData.skills.push(skillObj);
    }

    closeItemModal();
    renderSkillsTable();
    renderDashboardStats();
    commitSave('Skill saved successfully!');
  });
}

function deleteSkill(index) {
  if (!confirm('Delete this skill?')) return;
  currentPortfolioData.skills.splice(index, 1);
  renderSkillsTable();
  renderDashboardStats();
  commitSave('Skill removed.');
}
window.deleteSkill = deleteSkill;

/* ==================== 7. BLOG MANAGER ==================== */
function renderBlogsTable() {
  const tbody = document.getElementById('blogsTableBody');
  if (!tbody || !currentPortfolioData.blogs) return;

  tbody.innerHTML = currentPortfolioData.blogs.map((b) => `
    <tr>
      <td><strong>${b.title}</strong></td>
      <td><span class="tag-badge badge-cyan">${b.badge || 'Article'}</span></td>
      <td>${b.date || '2026'}</td>
      <td style="text-align: right;">
        <div class="action-btns">
          <button class="btn-icon" onclick="openEditBlogModal('${b.id}')">Edit</button>
          <button class="btn-icon delete" onclick="deleteBlog('${b.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddBlogModal() {
  openItemModal('Write New Article', getBlogFormHtml({}));
  attachBlogFormSubmit(null);
}
window.openAddBlogModal = openAddBlogModal;

function openEditBlogModal(id) {
  const blog = currentPortfolioData.blogs.find(b => b.id === id);
  if (!blog) return;

  openItemModal(`Edit Article: ${blog.title}`, getBlogFormHtml(blog));
  attachBlogFormSubmit(id);
}
window.openEditBlogModal = openEditBlogModal;

function getBlogFormHtml(b) {
  return `
    <form id="blogModalForm" class="admin-form">
      <div class="form-grid-2">
        <div class="admin-form-group">
          <label>Article Title *</label>
          <input type="text" id="mBlogTitle" class="admin-input" value="${b.title || ''}" required>
        </div>
        <div class="admin-form-group">
          <label>Badge / Category *</label>
          <input type="text" id="mBlogBadge" class="admin-input" value="${b.badge || 'Prompt Architecture'}" required>
        </div>
        <div class="admin-form-group">
          <label>Date & Read Time (e.g. Nov 2026 • 6 min read)</label>
          <input type="text" id="mBlogDate" class="admin-input" value="${b.date || 'Nov 2026 • 5 min read'}" required>
        </div>
      </div>
      <div class="admin-form-group">
        <label>Short Excerpt *</label>
        <textarea id="mBlogExcerpt" class="admin-input admin-textarea" rows="2" required>${b.excerpt || ''}</textarea>
      </div>
      <div class="admin-form-group">
        <label>Full Article Body (HTML supported) *</label>
        <textarea id="mBlogBody" class="admin-input admin-textarea" rows="5" required>${b.body || ''}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Save Article</button>
    </form>
  `;
}

function attachBlogFormSubmit(existingId) {
  const form = document.getElementById('blogModalForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('mBlogTitle').value.trim();
    const badge = document.getElementById('mBlogBadge').value.trim();
    const date = document.getElementById('mBlogDate').value.trim();
    const excerpt = document.getElementById('mBlogExcerpt').value.trim();
    const body = document.getElementById('mBlogBody').value.trim();

    if (existingId) {
      const idx = currentPortfolioData.blogs.findIndex(b => b.id === existingId);
      if (idx !== -1) {
        currentPortfolioData.blogs[idx] = {
          ...currentPortfolioData.blogs[idx],
          title, badge, date, excerpt, body
        };
      }
    } else {
      const id = 'blog_' + Date.now();
      currentPortfolioData.blogs.push({ id, title, badge, date, excerpt, body });
    }

    closeItemModal();
    renderBlogsTable();
    renderDashboardStats();
    commitSave('Article saved successfully!');
  });
}

function deleteBlog(id) {
  if (!confirm('Delete this article?')) return;
  currentPortfolioData.blogs = currentPortfolioData.blogs.filter(b => b.id !== id);
  renderBlogsTable();
  renderDashboardStats();
  commitSave('Article deleted.');
}
window.deleteBlog = deleteBlog;

/* ==================== 7.5 CUSTOMER REVIEWS MANAGER ==================== */
function renderReviewsTable() {
  const tbody = document.getElementById('reviewsTableBody');
  const badge = document.getElementById('reviewsCountBadge');
  if (!tbody || typeof DataStore === 'undefined') return;

  const reviews = DataStore.getReviews ? DataStore.getReviews() : [];
  if (badge) badge.textContent = reviews.length;

  if (reviews.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2.5rem;">
          No customer reviews submitted yet. When visitors post testimonials on your website, they appear here live.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = reviews.map((r) => {
    const starCount = Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5));
    const stars = '⭐'.repeat(starCount);

    return `
      <tr>
        <td><strong>${r.name || 'Anonymous'}</strong></td>
        <td>${r.role || 'Client'}</td>
        <td style="color: #FBBF24;">${stars}</td>
        <td style="font-family: monospace; font-size: 0.8rem; color: var(--text-muted);">${r.date || 'Recent'}</td>
        <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${r.message}</td>
        <td style="text-align: right;">
          <button class="btn-icon delete" onclick="deleteCustomerReview('${r.id}')">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

function deleteCustomerReview(id) {
  if (!confirm('Permanently delete this customer review?')) return;
  if (typeof DataStore !== 'undefined') {
    DataStore.deleteReview(id);
    renderReviewsTable();
    showToast('Customer review deleted.');
  }
}
window.deleteCustomerReview = deleteCustomerReview;

function initReviewsListeners() {
  const clearBtn = document.getElementById('clearAllReviewsBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Permanently delete all customer reviews?')) {
        if (typeof DataStore !== 'undefined') {
          DataStore.clearAllReviews();
          renderReviewsTable();
          showToast('All customer reviews cleared.');
        }
      }
    });
  }
}

/* ==================== 8. MESSAGES INBOX ==================== */
function renderMessagesTable() {
  const tbody = document.getElementById('messagesTableBody');
  if (!tbody) return;

  const messages = DataStore.getMessages();

  if (messages.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-dim); padding: 2rem;">No messages received yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = messages.map(m => `
    <tr>
      <td><strong>${m.name}</strong></td>
      <td><a href="mailto:${m.email}" style="color: var(--accent-cyan);">${m.email}</a></td>
      <td>${m.subject}</td>
      <td style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">${m.date}</td>
      <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${m.message}</td>
      <td style="text-align: right;">
        <button class="btn-icon delete" onclick="deleteMessageItem('${m.id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function deleteMessageItem(id) {
  DataStore.deleteMessage(id);
  renderMessagesTable();
  renderDashboardStats();
  showToast('Message deleted.');
}
window.deleteMessageItem = deleteMessageItem;

/* ==================== 9. BACKUP & RESTORE ==================== */
function initBackupListeners() {
  const exportBtn = document.getElementById('exportDataBtn');
  const importBtn = document.getElementById('importDataBtn');
  const importInput = document.getElementById('importFileInput');
  const resetBtn = document.getElementById('resetDefaultsBtn');
  const clearMsgBtn = document.getElementById('clearAllMessagesBtn');

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const jsonStr = JSON.stringify(currentPortfolioData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mukul_namdev_portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Portfolio data exported successfully!');
    });
  }

  if (importBtn && importInput) {
    importBtn.addEventListener('click', () => importInput.click());

    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (parsed && parsed.profile) {
            DataStore.save(parsed);
            currentPortfolioData = parsed;
            loadAllDataIntoAdmin();
            showToast('Portfolio data restored from backup!');
          } else {
            showToast('Invalid backup file structure.', true);
          }
        } catch (err) {
          showToast('Failed to parse backup JSON file.', true);
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('CRITICAL ACTION: Reset all portfolio settings to initial defaults?')) {
        currentPortfolioData = DataStore.reset();
        loadAllDataIntoAdmin();
        showToast('Reset all data to defaults.');
      }
    });
  }

  if (clearMsgBtn) {
    clearMsgBtn.addEventListener('click', () => {
      if (confirm('Clear all received messages in the inbox?')) {
        DataStore.clearAllMessages();
        renderMessagesTable();
        renderDashboardStats();
        showToast('All inbox messages cleared.');
      }
    });
  }
}

/* ==================== 10. MODAL UTILITIES ==================== */
function openItemModal(title, contentHtml) {
  const modal = document.getElementById('itemModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = contentHtml;

  modal.classList.add('is-active');
  modal.setAttribute('aria-hidden', 'false');

  if (closeBtn) closeBtn.onclick = closeItemModal;
  modal.onclick = (e) => { if (e.target === modal) closeItemModal(); };
}

function closeItemModal() {
  const modal = document.getElementById('itemModal');
  if (modal) {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
  }
}

/* ==================== 11. GENERAL LISTENERS & SAVING ==================== */
function initFormListeners() {
  const profileForm = document.getElementById('profileForm');
  const saveExpertiseBtn = document.getElementById('saveExpertiseBtn');
  const saveAllTopBtn = document.getElementById('saveAllTopBtn');

  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveProfileFromForm();
    });
  }

  if (saveExpertiseBtn) {
    saveExpertiseBtn.addEventListener('click', () => saveExpertiseCards());
  }

  const saveStatsBarBtn = document.getElementById('saveStatsBarBtn');
  if (saveStatsBarBtn) {
    saveStatsBarBtn.addEventListener('click', () => saveStatsBar());
  }

  if (saveAllTopBtn) {
    saveAllTopBtn.addEventListener('click', () => {
      // Save current active tab changes
      const activeTab = document.querySelector('.tab-panel.active')?.getAttribute('id');
      if (activeTab === 'tab-profile') saveProfileFromForm();
      else if (activeTab === 'tab-expertise') saveExpertiseCards();
      else {
        commitSave('All changes synchronized with local store!');
      }
    });
  }
}

function commitSave(successMsg) {
  if (typeof DataStore !== 'undefined') {
    DataStore.save(currentPortfolioData);
  }
  showToast(successMsg || 'Saved successfully!');
}

function showToast(message, isError = false) {
  const toast = document.getElementById('adminToast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = isError ? 'admin-toast error' : 'admin-toast success';
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 3200);
}

/* ==================== 12. AUTHENTICATION & LOGIN GATE ==================== */
function initAuthGate() {
  const authOverlay = document.getElementById('adminAuthOverlay');
  const loginForm = document.getElementById('adminLoginForm');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const errorMsg = document.getElementById('loginErrorMsg');

  if (typeof DataStore === 'undefined') return;

  // Check login state
  if (DataStore.isLoggedIn()) {
    if (authOverlay) authOverlay.classList.add('hidden');
  } else {
    if (authOverlay) authOverlay.classList.remove('hidden');
  }

  // Handle Login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('loginUsername')?.value?.trim();
      const pass = document.getElementById('loginPassword')?.value?.trim();

      if (!user || !pass) {
        if (errorMsg) {
          errorMsg.textContent = 'Please enter both username and password.';
          errorMsg.style.display = 'block';
        }
        return;
      }

      if (DataStore.login(user, pass)) {
        if (authOverlay) authOverlay.classList.add('hidden');
        if (errorMsg) errorMsg.style.display = 'none';
        showToast(`Authenticated successfully. Welcome ${user}!`);
        loadAllDataIntoAdmin();
      } else {
        if (errorMsg) {
          errorMsg.textContent = 'Invalid credentials. Please verify your username and password.';
          errorMsg.style.display = 'block';
        }
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Lock Admin Control Center and sign out?')) {
        DataStore.logout();
        if (authOverlay) authOverlay.classList.remove('hidden');
        showToast('Signed out successfully.');
      }
    });
  }
}

/* ==================== 13. VISUAL ASSETS & CV MANAGEMENT ==================== */
function populateMediaAndCv() {
  const prof = currentPortfolioData?.profile;
  if (!prof) return;

  const heroImg = document.getElementById('heroPhotoPreview');
  const heroUrlInput = document.getElementById('heroPhotoUrlInput');
  const aboutImg = document.getElementById('aboutPhotoPreview');
  const aboutUrlInput = document.getElementById('aboutPhotoUrlInput');

  const cvUrlInput = document.getElementById('cvUrlInput');
  const cvFilenameInput = document.getElementById('cvFilenameInput');
  const currentCvDisplay = document.getElementById('currentCvDisplay');
  const testDownloadCvBtn = document.getElementById('testDownloadCvBtn');

  const heroSrc = prof.heroPhotoUrl || 'assets/images/mukul-namdev.jpg';
  const aboutSrc = prof.aboutPhotoUrl || prof.heroPhotoUrl || 'assets/images/mukul-namdev.jpg';

  if (heroImg) heroImg.src = heroSrc;
  if (heroUrlInput) heroUrlInput.value = heroSrc;
  if (aboutImg) aboutImg.src = aboutSrc;
  if (aboutUrlInput) aboutUrlInput.value = aboutSrc;

  const cvUrl = prof.cvUrl || 'assets/docs/mukul-namdev-cv.doc';
  const cvFilename = prof.cvFilename || 'Mukul-Namdev-CV.doc';

  if (cvUrlInput) cvUrlInput.value = cvUrl;
  if (cvFilenameInput) cvFilenameInput.value = cvFilename;
  if (currentCvDisplay) currentCvDisplay.textContent = cvFilename || cvUrl;
  if (testDownloadCvBtn) {
    testDownloadCvBtn.href = cvUrl;
    testDownloadCvBtn.setAttribute('download', cvFilename);
  }
}

function initMediaAndCvListeners() {
  // 1. Hero Photo File Upload
  const heroFileInput = document.getElementById('heroPhotoFileInput');
  const heroUrlInput = document.getElementById('heroPhotoUrlInput');
  const heroPreview = document.getElementById('heroPhotoPreview');
  const saveHeroBtn = document.getElementById('saveHeroPhotoBtn');
  const resetHeroBtn = document.getElementById('resetHeroPhotoBtn');

  if (heroFileInput) {
    heroFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target.result;
        if (heroPreview) heroPreview.src = base64;
        if (heroUrlInput) heroUrlInput.value = base64;
        showToast('Hero photo loaded from file. Click "Save Hero Photo" to publish.');
      };
      reader.readAsDataURL(file);
    });
  }

  if (saveHeroBtn) {
    saveHeroBtn.addEventListener('click', () => {
      const newUrl = heroUrlInput?.value?.trim() || 'assets/images/mukul-namdev.jpg';
      currentPortfolioData.profile.heroPhotoUrl = newUrl;
      commitSave('Hero Profile Photo updated successfully!');
    });
  }

  if (resetHeroBtn) {
    resetHeroBtn.addEventListener('click', () => {
      const def = 'assets/images/mukul-namdev.jpg';
      if (heroUrlInput) heroUrlInput.value = def;
      if (heroPreview) heroPreview.src = def;
      currentPortfolioData.profile.heroPhotoUrl = def;
      commitSave('Hero Photo reset to default original photo!');
    });
  }

  // 2. About Photo File Upload
  const aboutFileInput = document.getElementById('aboutPhotoFileInput');
  const aboutUrlInput = document.getElementById('aboutPhotoUrlInput');
  const aboutPreview = document.getElementById('aboutPhotoPreview');
  const saveAboutBtn = document.getElementById('saveAboutPhotoBtn');
  const resetAboutBtn = document.getElementById('resetAboutPhotoBtn');

  if (aboutFileInput) {
    aboutFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target.result;
        if (aboutPreview) aboutPreview.src = base64;
        if (aboutUrlInput) aboutUrlInput.value = base64;
        showToast('About photo loaded from file. Click "Save About Photo" to publish.');
      };
      reader.readAsDataURL(file);
    });
  }

  if (saveAboutBtn) {
    saveAboutBtn.addEventListener('click', () => {
      const newUrl = aboutUrlInput?.value?.trim() || 'assets/images/mukul-namdev.jpg';
      currentPortfolioData.profile.aboutPhotoUrl = newUrl;
      commitSave('About Section Photo updated successfully!');
    });
  }

  if (resetAboutBtn) {
    resetAboutBtn.addEventListener('click', () => {
      const def = 'assets/images/mukul-namdev.jpg';
      if (aboutUrlInput) aboutUrlInput.value = def;
      if (aboutPreview) aboutPreview.src = def;
      currentPortfolioData.profile.aboutPhotoUrl = def;
      commitSave('About Photo reset to default original photo!');
    });
  }

  // 3. CV Upload & Configuration
  const cvFileInput = document.getElementById('cvFileInput');
  const cvUrlInput = document.getElementById('cvUrlInput');
  const cvFilenameInput = document.getElementById('cvFilenameInput');
  const saveCvBtn = document.getElementById('saveCvBtn');
  const resetCvBtn = document.getElementById('resetCvBtn');

  if (cvFileInput) {
    cvFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target.result;
        if (cvUrlInput) cvUrlInput.value = base64;
        if (cvFilenameInput) cvFilenameInput.value = file.name;
        showToast(`Document loaded: ${file.name}. Click "Save CV Configuration" to activate.`);
      };
      reader.readAsDataURL(file);
    });
  }

  if (saveCvBtn) {
    saveCvBtn.addEventListener('click', () => {
      const url = cvUrlInput?.value?.trim() || 'assets/docs/mukul-namdev-cv.doc';
      const name = cvFilenameInput?.value?.trim() || 'Mukul-Namdev-CV.doc';
      currentPortfolioData.profile.cvUrl = url;
      currentPortfolioData.profile.cvFilename = name;
      populateMediaAndCv();
      commitSave('Curriculum Vitae (CV) updated successfully!');
    });
  }

  if (resetCvBtn) {
    resetCvBtn.addEventListener('click', () => {
      currentPortfolioData.profile.cvUrl = 'assets/docs/mukul-namdev-cv.doc';
      currentPortfolioData.profile.cvFilename = 'Mukul-Namdev-CV.doc';
      populateMediaAndCv();
      commitSave('CV restored to original Mukul Namdev document!');
    });
  }
}

/* ==================== 14. SECURITY & CREDENTIALS ==================== */
function initSecurityListeners() {
  const secForm = document.getElementById('securityForm');
  const secCurrentUsername = document.getElementById('secCurrentUsername');
  const secNewUsername = document.getElementById('secNewUsername');

  if (typeof DataStore !== 'undefined') {
    const auth = DataStore.getAuth();
    if (secCurrentUsername) secCurrentUsername.value = auth.username;
    if (secNewUsername) secNewUsername.value = auth.username;
  }

  if (secForm) {
    secForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newUser = document.getElementById('secNewUsername')?.value?.trim();
      const currentPass = document.getElementById('secCurrentPass')?.value?.trim();
      const newPass = document.getElementById('secNewPass')?.value?.trim();
      const confirmPass = document.getElementById('secConfirmPass')?.value?.trim();

      const auth = DataStore.getAuth();
      if (currentPass !== auth.password) {
        showToast('Current password incorrect! Verification failed.', true);
        return;
      }

      if (newPass !== confirmPass) {
        showToast('New passwords do not match!', true);
        return;
      }

      if (newPass.length < 6) {
        showToast('New password must be at least 6 characters long!', true);
        return;
      }

      DataStore.setAuth(newUser, newPass);
      if (secCurrentUsername) secCurrentUsername.value = newUser;
      document.getElementById('secCurrentPass').value = '';
      document.getElementById('secNewPass').value = '';
      document.getElementById('secConfirmPass').value = '';

      showToast('Login credentials updated successfully!');
    });
  }
}
