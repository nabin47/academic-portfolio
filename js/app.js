document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    loadPublications();
    loadExperience();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
});

async function loadProfile() {
    try {
        const response = await fetch('data/profile.json');
        const data = await response.json();

        document.getElementById('nav-name').textContent = data.name;
        document.getElementById('profile-name').textContent = data.name;
        document.getElementById('profile-title').textContent = data.title;
        document.getElementById('profile-tagline').textContent = data.tagline;
        document.getElementById('profile-about').textContent = data.about;
        document.getElementById('profile-image').src = data.avatar;

        const emailLink = document.getElementById('contact-email');
        emailLink.href = `mailto:${data.email}`;
        emailLink.textContent = data.email;

        // Render Social Links
        const socialContainer = document.getElementById('social-links');
        let socialHtml = '';
        for (const [platform, url] of Object.entries(data.social)) {
            socialHtml += `<a href="${url}" target="_blank" class="secondary" style="margin-right: 1rem; text-transform: capitalize;">${platform}</a>`;
        }
        socialContainer.innerHTML = socialHtml;

    } catch (error) {
        console.error('Error loading profile:', error);
        if (window.location.protocol === 'file:') {
            document.getElementById('profile-name').innerHTML = '<span style="color: var(--pico-del-color)">⚠ Local File Error</span>';
            document.getElementById('profile-title').innerHTML = 'Browsers block data loading from local files for security.<br>Please use <strong>VS Code Live Server</strong> or host on <strong>GitHub Pages</strong>.';
        }
    }
}

async function loadPublications() {
    try {
        const response = await fetch('data/publications.json');
        const data = await response.json();
        const container = document.getElementById('publications-list');

        container.innerHTML = data.map(pub => `
            <div class="publication-item">
                <a href="${pub.link}" class="publication-title" target="_blank">${pub.title}</a>
                <div class="publication-authors">${pub.authors.join(', ')}</div>
                <div class="publication-venue">${pub.venue} • ${pub.year}</div>
                <div style="margin-top: 0.5rem;">
                    <a href="${pub.link}" role="button" class="outline contrast" style="padding: 0.2rem 0.6rem; font-size: 0.75rem;">PDF</a>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading publications:', error);
    }
}

async function loadExperience() {
    try {
        const response = await fetch('data/experience.json');
        const data = await response.json();
        const container = document.getElementById('experience-list');

        container.innerHTML = data.map(exp => `
            <article>
                <hgroup>
                    <h4>${exp.role}</h4>
                    <p>${exp.institution}</p>
                </hgroup>
                <p>${exp.description}</p>
                <footer><small>${exp.period}</small></footer>
            </article>
        `).join('');
    } catch (error) {
        console.error('Error loading experience:', error);
    }
}
