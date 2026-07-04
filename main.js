import { siteData } from "./data.js";

const profileCard = document.querySelector("#profile-card");
const heroContent = document.querySelector("#hero-content");
const publicationsContent = document.querySelector("#publications-content");
const contactContent = document.querySelector("#contact-content");
const footerNote = document.querySelector("#footer-note");

const createLinkAttrs = (href) =>
  href.startsWith("mailto:") || href.startsWith("#") ? "" : 'target="_blank" rel="noreferrer"';

const renderProfileCard = () => {
  const facts = siteData.profile.quickFacts
    .map(
      (fact) => `
        <div class="fact-card">
          <span class="fact-value">${fact.value}</span>
          <span class="fact-label">${fact.label}</span>
        </div>
      `
    )
    .join("");

  const links = siteData.profile.links
    .map(
      (link) => `
        <a class="profile-link" href="${link.href}" ${createLinkAttrs(link.href)}>${link.label}</a>
      `
    )
    .join("");

  profileCard.innerHTML = `
    <div class="profile-badge">
      <span>Academic Homepage</span>
    </div>
    <div class="profile-avatar">
      <img src="./assets/images/avatar.jpg" alt="Portrait of Ruixi Zou" />
    </div>
    <h1>${siteData.profile.name}</h1>
    <p class="profile-role">${siteData.profile.role}</p>
    <p class="profile-affiliation">${siteData.profile.affiliation}</p>
    <div class="profile-meta">
      <span>${siteData.profile.location}</span>
      <span>${siteData.profile.tagline}</span>
    </div>
    <div class="fact-grid">${facts}</div>
    <div class="profile-links">${links}</div>
  `;
};

const renderHero = () => {
  const summary = siteData.profile.summary.map((paragraph) => `<p>${paragraph}</p>`).join("");
  const milestones = siteData.profile.milestones
    .map(
      (milestone) => `
        <article class="milestone-item">
          <span class="milestone-date">${milestone.date}</span>
          <h3>${milestone.title}</h3>
          <p>${milestone.note}</p>
        </article>
      `
    )
    .join("");

  heroContent.innerHTML = `
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="eyebrow accent">Public Academic Profile</p>
        ${summary}
      </div>
      <div class="hero-side">
        <div class="signal-card">
          <p class="signal-label">Research Direction</p>
          <p class="signal-text">${siteData.profile.researchDirection}</p>
        </div>
        <div class="milestone-card">
          <div class="milestone-header">
            <p class="signal-label">News and Updates</p>
            <span>${siteData.profile.milestonesRange}</span>
          </div>
          <div class="milestone-list">${milestones}</div>
        </div>
      </div>
    </div>
  `;
};

const renderPublicationLinks = (links) => {
  if (!links.length) {
    return `<p class="inline-note">No public manuscript link is attached for this item yet.</p>`;
  }

  return `
    <div class="publication-links">
      ${links
        .map(
          (link) => `
            <a class="link-pill" href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>
          `
        )
        .join("")}
    </div>
  `;
};

const renderPublicationGroup = (title, intro, items) => `
  <section class="publication-group">
    <div class="publication-group-header">
      <h3>${title}</h3>
      ${intro ? `<p>${intro}</p>` : ""}
    </div>
    <div class="publication-list">
      ${items
        .map(
          (item) => `
            <article class="publication-item">
              <h4>${item.title}</h4>
              <p class="publication-status">${item.status}</p>
              <p class="publication-citation">${item.citation}</p>
              <p>${item.summary}</p>
              ${renderPublicationLinks(item.links)}
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderPublications = () => {
  publicationsContent.innerHTML = `
    <div class="publication-layout">
      ${renderPublicationGroup(
        "Authored Publications",
        "Works where I am listed as an author or coauthor, with links directed to stable public paper pages.",
        siteData.publications.authored
      )}
      ${renderPublicationGroup(
        "Acknowledged Research Contribution",
        "",
        siteData.publications.contributions
      )}
      ${renderPublicationGroup(
        "Selected Accepted Work",
        "",
        siteData.publications.ongoing
      )}
    </div>
  `;
};

const renderContact = () => {
  contactContent.innerHTML = `
    <div class="contact-panel">
      <p class="signal-label">Contact</p>
      <h3>Email</h3>
      <a class="contact-email" href="mailto:${siteData.contact.email}">${siteData.contact.email}</a>
      <p>${siteData.contact.message}</p>
      <h3>GitHub</h3>
      <a class="contact-email" href="${siteData.contact.github}" target="_blank" rel="noreferrer">
        ${siteData.contact.github.replace("https://", "")}
      </a>
    </div>
  `;

  footerNote.textContent = siteData.contact.footer;
};

const setupScrollSpy = () => {
  const links = [...document.querySelectorAll(".topnav a")];
  const sectionMap = new Map(
    links.map((link) => [link.getAttribute("href")?.slice(1), link])
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute("id");
        if (!id) {
          return;
        }

        const link = sectionMap.get(id);
        if (entry.isIntersecting) {
          links.forEach((item) => item.classList.remove("active"));
          link?.classList.add("active");
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
  );

  sectionMap.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) {
      observer.observe(section);
    }
  });
};

const setupReveal = () => {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
};

const init = () => {
  renderProfileCard();
  renderHero();
  renderPublications();
  renderContact();
  setupScrollSpy();
  setupReveal();
};

init();
