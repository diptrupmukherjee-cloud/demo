const STORAGE_KEY = "brand-onboarding-workspace-state";

const resources = [
  {
    id: "status-tracker-us",
    title: "New Brand Onboarding - Status Tracker - US",
    url: "https://docs.google.com/spreadsheets/d/1DAWOsIEsLdOgleKUEIUfqZMszLkS0SIJgZAAZQIPb_s/edit?gid=0#gid=0",
    category: "Trackers",
    type: "Google Sheet",
    priority: "high",
    quickLaunch: true,
    description:
      "Primary US status tracker for managing the onboarding lifecycle and current progress.",
    tags: ["status", "tracker", "us", "new brand"],
  },
  {
    id: "brand-assignments-global",
    title: "Brand Assignments - Global",
    url: "https://docs.google.com/spreadsheets/d/13hXAmVQMPxBqdQDD4laKCncwXmJLSPHYJ66ex5a977Y/edit?gid=0#gid=0",
    category: "Assignments",
    type: "Google Sheet",
    priority: "high",
    quickLaunch: true,
    description:
      "Reference assignments across regions to identify brand ownership and handoff responsibilities.",
    tags: ["assignments", "global", "ownership"],
  },
  {
    id: "onboarding-guide-links",
    title: "Onboarding Guide Links",
    url: "https://docs.google.com/spreadsheets/d/14bydZgweEBIBIIy_NJ45XH07JB76nAkpdqE0qf3X8uo/edit?gid=0#gid=0",
    category: "Guides",
    type: "Google Sheet",
    priority: "high",
    quickLaunch: true,
    description:
      "Directory of supporting onboarding guides used throughout the brand setup process.",
    tags: ["guides", "links", "reference"],
  },
  {
    id: "onboarding-brand-tracker-new",
    title: "Onboarding Brand Tracker (NEW)",
    url: "https://docs.google.com/spreadsheets/d/1cTnm2I0Po-xEO71BIIajLrOXRgucCKU2yj6m47ksiZY/edit?gid=1535014722#gid=1535014722",
    category: "Trackers",
    type: "Google Sheet",
    priority: "high",
    quickLaunch: true,
    description:
      "New tracker for active brand onboarding records and milestone visibility.",
    tags: ["tracker", "new", "brand", "milestones"],
  },
  {
    id: "predict",
    title: "Predict",
    url: "https://predict.pattern.com/",
    category: "Tools",
    type: "Web App",
    priority: "medium",
    quickLaunch: true,
    description:
      "Pattern's Predict application for analysis and related onboarding decisions.",
    tags: ["predict", "tool", "analysis"],
  },
  {
    id: "loas",
    title: "LOAs - Letters of Authorization or Corporate Relationships",
    url: "https://drive.google.com/drive/folders/1vTC6CTUgrLuvRgqEKmQi7cTIAvNj6F0V",
    category: "Documents",
    type: "Google Drive",
    priority: "high",
    quickLaunch: false,
    description:
      "Repository for LOAs and corporate relationship files required for onboarding compliance.",
    tags: ["loa", "authorization", "compliance", "documents"],
  },
  {
    id: "master-file-tracker-old",
    title: "Onboarding Master File Tracker (Old)",
    url: "https://docs.google.com/spreadsheets/d/1744AEms_fbMVKthAY-PQA_0IephlVjeZWZ_zSOiGO-4/edit?gid=0#gid=0",
    category: "Trackers",
    type: "Google Sheet",
    priority: "low",
    quickLaunch: false,
    description:
      "Legacy onboarding master file tracker kept for historical context and older references.",
    tags: ["tracker", "legacy", "master file", "old"],
  },
  {
    id: "brand-board",
    title: "Brand Board",
    url: "https://app.asana.com/0/project-templates/1202211975053821/list",
    category: "Project Management",
    type: "Asana",
    priority: "high",
    quickLaunch: true,
    description:
      "Asana brand board template used to manage onboarding tasks and ownership.",
    tags: ["asana", "board", "tasks", "template"],
  },
  {
    id: "asana-board-creation",
    title: "US New Brand Asana Board Creation",
    url: "https://docs.google.com/document/d/1RMAUKyR4vC6yteAliKXnm2jNB8NttJzdGYI-CLZbelw/edit?tab=t.0",
    category: "Guides",
    type: "Google Doc",
    priority: "medium",
    quickLaunch: false,
    description:
      "Instructions for creating a US new brand board in Asana.",
    tags: ["asana", "board creation", "us", "guide"],
  },
  {
    id: "director-review-form",
    title: "Account Health / Director Review Submission Form",
    url: "https://form.asana.com/?k=HG1WVFR0Xpk0lh6YEv74_g&d=953966021734988",
    category: "Forms",
    type: "Asana Form",
    priority: "medium",
    quickLaunch: false,
    description:
      "Submission form for account health or director review during onboarding evaluation.",
    tags: ["account health", "director review", "form"],
  },
  {
    id: "india-sop",
    title: "SOP for Onboarding Team (India)",
    url: "https://docs.google.com/document/d/1BanINLYFllCJ1JTsP8cmLkdENxwp_nttB1AsyBtjScM/edit?tab=t.sdf8szyn99hd#heading=h.z3a1go1mat6l",
    category: "SOPs",
    type: "Google Doc",
    priority: "medium",
    quickLaunch: false,
    description:
      "Operational SOP for the onboarding team in India.",
    tags: ["sop", "india", "operations"],
  },
  {
    id: "ah-appeal-form",
    title: "AH Appeal Request Form",
    url: "https://form.asana.com/?k=GL17EQtglNEkEjigQLhHZg&d=953966021734988",
    category: "Forms",
    type: "Asana Form",
    priority: "medium",
    quickLaunch: false,
    description:
      "Asana form to submit account health appeal requests.",
    tags: ["appeal", "account health", "form"],
  },
  {
    id: "epm-knowledge-center",
    title: "EPM Knowledge Center",
    url: null,
    category: "SOPs",
    type: "Reference",
    priority: "low",
    quickLaunch: false,
    description:
      "Knowledge center reference listed in the source material without a direct URL.",
    tags: ["knowledge center", "epm", "reference"],
  },
  {
    id: "onboarding-sop-us",
    title: "Onboarding SOP (US)",
    url: "https://docs.google.com/document/d/1I4xWwCKFxOmaHLLChikvcCNTkTJZJNb9Ar7Z64jljlk/edit?tab=t.0",
    category: "SOPs",
    type: "Google Doc",
    priority: "high",
    quickLaunch: false,
    description:
      "US onboarding standard operating procedure for executing the process consistently.",
    tags: ["sop", "us", "standard operating procedure"],
  },
  {
    id: "cases",
    title: "Cases",
    url: "https://docs.google.com/document/d/14KwjVlpSuq-Vgtf7GX-hPxqn5VZG3pWctce4KQHXUN0/edit?usp=sharing",
    category: "SOPs",
    type: "Google Doc",
    priority: "medium",
    quickLaunch: false,
    description:
      "Cases document used as an operational reference during onboarding work.",
    tags: ["cases", "reference", "documentation"],
  },
  {
    id: "walmart-masterfile-review",
    title: "Walmart Masterfile Review Checklist",
    url: "https://docs.google.com/document/d/1nI4HAn-7cF-xf_9L5LhuZdkJQ5Gpvubjp_WRVmE5M7M/edit?usp=sharing",
    category: "Checklists",
    type: "Google Doc",
    priority: "medium",
    quickLaunch: false,
    description:
      "Checklist for Walmart masterfile review and validation steps.",
    tags: ["walmart", "masterfile", "checklist", "review"],
  },
  {
    id: "account-health-doc",
    title: "Account Health",
    url: "https://docs.google.com/document/d/1kmtfxJMSSdD2NhFTowoZhtfOe9IMfcac/edit?usp=sharing&ouid=101521159459152338109&rtpof=true&sd=true",
    category: "SOPs",
    type: "Google Doc",
    priority: "medium",
    quickLaunch: false,
    description:
      "Account health documentation supporting review and decision-making.",
    tags: ["account health", "doc", "reference"],
  },
  {
    id: "salesuite",
    title: "Salesuite",
    url: "https://sales-suite.pattern.com/",
    category: "Tools",
    type: "Web App",
    priority: "medium",
    quickLaunch: true,
    description:
      "Pattern Salesuite platform used for related brand and commercial workflows.",
    tags: ["salesuite", "tool", "platform"],
  },
  {
    id: "adding-brands-to-shelf",
    title: "Adding Brands to Shelf",
    url: "https://pattern.zoom.us/rec/share/HiwdHMAqIZk87g05VDJqFhA-v-VWhIneiw33t6PYZ8fLGVyJCOFF3cGg3vuBbdl0.ISL1FPplfqkigg4L",
    category: "Training",
    type: "Zoom Recording",
    priority: "low",
    quickLaunch: false,
    description:
      "Recorded walkthrough covering how to add brands to Shelf.",
    tags: ["shelf", "training", "recording", "zoom"],
  },
  {
    id: "terminated-brands",
    title: "Terminated Brands",
    url: "https://docs.google.com/spreadsheets/d/1VL8ZyxAaNuQ2wFbfE8bU5QL6Z3h-vtgZLPTQBfSuR24/edit?gid=0#gid=0",
    category: "Trackers",
    type: "Google Sheet",
    priority: "low",
    quickLaunch: false,
    description:
      "Tracker of terminated brands used to avoid rework and check historical status.",
    tags: ["terminated", "brands", "tracker", "status"],
  },
];

const workflowSteps = [
  {
    id: "intake",
    step: "Step 1",
    title: "Intake and assignment",
    description:
      "Confirm ownership, intake details, and the right tracker before starting execution.",
    checkpoints: [
      "Verify whether the brand is new, returning, or needs legacy context.",
      "Confirm ownership using the global assignments sheet and establish the main point of contact.",
      "Place the brand into the active tracker so future work has a single source of truth.",
    ],
    resourceIds: [
      "status-tracker-us",
      "brand-assignments-global",
      "onboarding-brand-tracker-new",
      "brand-board",
    ],
  },
  {
    id: "documentation",
    step: "Step 2",
    title: "Documentation and compliance",
    description:
      "Gather LOAs, legacy context, and required documentation for the account.",
    checkpoints: [
      "Collect LOAs or related corporate relationship documentation.",
      "Reference prior onboarding records when the brand has existing history.",
      "Escalate any account health or approval needs before work continues.",
    ],
    resourceIds: [
      "loas",
      "master-file-tracker-old",
      "account-health-doc",
      "director-review-form",
      "ah-appeal-form",
    ],
  },
  {
    id: "setup",
    step: "Step 3",
    title: "Task setup and execution",
    description:
      "Create the board, align to SOPs, and work through operational setup activities.",
    checkpoints: [
      "Create or validate the Asana board and task structure for the onboarding effort.",
      "Follow the relevant SOPs so the team is aligned on process and quality checks.",
      "Use review checklists and cases documentation to reduce downstream rework.",
    ],
    resourceIds: [
      "asana-board-creation",
      "onboarding-sop-us",
      "india-sop",
      "cases",
      "walmart-masterfile-review",
    ],
  },
  {
    id: "activation",
    step: "Step 4",
    title: "Launch tools and final checks",
    description:
      "Use supporting systems and training materials to validate readiness for activation.",
    checkpoints: [
      "Validate commercial and launch readiness using Predict and Salesuite.",
      "Review training or recordings for platform-specific setup tasks such as Shelf.",
      "Check terminated or historical brand status before final activation.",
    ],
    resourceIds: [
      "predict",
      "salesuite",
      "adding-brands-to-shelf",
      "terminated-brands",
      "onboarding-guide-links",
    ],
  },
];

const checklistItems = [
  {
    id: "confirm-tracker-owner",
    title: "Confirm tracker coverage and ownership",
    copy:
      "Start by reviewing the current US tracker, the global assignments sheet, and the new onboarding tracker so the brand is in the correct workflow with a clear owner.",
    resourceIds: [
      "status-tracker-us",
      "brand-assignments-global",
      "onboarding-brand-tracker-new",
    ],
  },
  {
    id: "collect-documents",
    title: "Collect required documentation",
    copy:
      "Gather LOAs or corporate relationship files and pull historical records when the brand already exists in older trackers.",
    resourceIds: ["loas", "master-file-tracker-old", "terminated-brands"],
  },
  {
    id: "setup-project-plan",
    title: "Set up the project workspace",
    copy:
      "Use the brand board and board-creation guide to establish execution tasks, owners, and review points.",
    resourceIds: ["brand-board", "asana-board-creation"],
  },
  {
    id: "work-sops",
    title: "Work through SOPs and review materials",
    copy:
      "Consult the US and India SOPs, case references, and the Walmart review checklist as work progresses.",
    resourceIds: [
      "onboarding-sop-us",
      "india-sop",
      "cases",
      "walmart-masterfile-review",
    ],
  },
  {
    id: "resolve-approvals",
    title: "Resolve approvals and account health issues",
    copy:
      "Use the director review form, appeal request form, and account health documentation whenever escalation or approval is required.",
    resourceIds: [
      "director-review-form",
      "ah-appeal-form",
      "account-health-doc",
    ],
  },
  {
    id: "final-launch-check",
    title: "Complete final launch checks",
    copy:
      "Validate launch readiness in Predict, Salesuite, onboarding guide links, and any Shelf training material before activation.",
    resourceIds: [
      "predict",
      "salesuite",
      "onboarding-guide-links",
      "adding-brands-to-shelf",
    ],
  },
];

const state = loadState();

const quickLaunchGrid = document.getElementById("quick-launch-grid");
const workflowGrid = document.getElementById("workflow-grid");
const resourceGrid = document.getElementById("resource-grid");
const resultsSummary = document.getElementById("results-summary");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const typeFilter = document.getElementById("type-filter");
const favoritesOnlyToggle = document.getElementById("favorites-only");
const activeFilters = document.getElementById("active-filters");
const checklistContainer = document.getElementById("checklist-items");
const checklistProgress = document.getElementById("checklist-progress");
const notesInput = document.getElementById("notes-input");
const totalResources = document.getElementById("total-resources");
const totalCategories = document.getElementById("total-categories");
const totalSteps = document.getElementById("total-steps");
const savedTotal = document.getElementById("saved-total");
const resetStateButton = document.getElementById("reset-state-button");
const clearNotesButton = document.getElementById("clear-notes-button");
const toast = document.getElementById("toast");

init();

function init() {
  notesInput.value = state.notes;
  searchInput.value = state.filters.search;
  favoritesOnlyToggle.checked = state.filters.savedOnly;

  populateSelect(
    categoryFilter,
    "All categories",
    uniqueValues(resources.map((resource) => resource.category))
  );
  populateSelect(
    typeFilter,
    "All types",
    uniqueValues(resources.map((resource) => resource.type))
  );

  categoryFilter.value = state.filters.category;
  typeFilter.value = state.filters.type;

  renderOverview();
  renderQuickLaunch();
  renderWorkflow();
  renderChecklist();
  renderResources();
  attachEvents();
}

function attachEvents() {
  searchInput.addEventListener("input", (event) => {
    state.filters.search = event.target.value;
    persistState();
    renderResources();
  });

  categoryFilter.addEventListener("change", (event) => {
    state.filters.category = event.target.value;
    persistState();
    renderResources();
  });

  typeFilter.addEventListener("change", (event) => {
    state.filters.type = event.target.value;
    persistState();
    renderResources();
  });

  favoritesOnlyToggle.addEventListener("change", (event) => {
    state.filters.savedOnly = event.target.checked;
    persistState();
    renderResources();
  });

  notesInput.addEventListener("input", (event) => {
    state.notes = event.target.value;
    persistState();
  });

  clearNotesButton.addEventListener("click", () => {
    state.notes = "";
    notesInput.value = "";
    persistState();
    showToast("Notes cleared.");
  });

  resetStateButton.addEventListener("click", () => {
    state.saved = [];
    state.notes = "";
    state.checklist = [];
    state.filters = {
      search: "",
      category: "All categories",
      type: "All types",
      savedOnly: false,
    };
    notesInput.value = "";
    searchInput.value = "";
    categoryFilter.value = "All categories";
    typeFilter.value = "All types";
    favoritesOnlyToggle.checked = false;
    persistState();
    renderOverview();
    renderQuickLaunch();
    renderChecklist();
    renderResources();
    showToast("Saved state reset.");
  });
}

function renderOverview() {
  totalResources.textContent = resources.length;
  totalCategories.textContent = uniqueValues(
    resources.map((resource) => resource.category)
  ).length;
  totalSteps.textContent = workflowSteps.length;
  savedTotal.textContent = state.saved.length;
}

function renderQuickLaunch() {
  const quickLaunchItems = resources.filter((resource) => resource.quickLaunch);
  quickLaunchGrid.innerHTML = quickLaunchItems
    .map(
      (resource) => `
        <article class="quick-launch-card">
          <div class="resource-card-header">
            <span class="meta-pill">${escapeHtml(resource.category)}</span>
            <span class="status-pill${
              resource.url ? "" : " status-missing"
            }">${resource.url ? "Ready to open" : "Link missing"}</span>
          </div>
          <div>
            <h3>${escapeHtml(resource.title)}</h3>
            <p class="resource-description">${escapeHtml(
              resource.description
            )}</p>
          </div>
          <div class="quick-launch-footer">
            <span class="domain-pill">${escapeHtml(
              getResourceDomain(resource)
            )}</span>
            ${renderActionLinks(resource)}
          </div>
        </article>
      `
    )
    .join("");

  bindSaveToggleListeners(quickLaunchGrid);
}

function renderWorkflow() {
  workflowGrid.innerHTML = workflowSteps
    .map((step) => {
      const linkedResources = step.resourceIds
        .map((resourceId) => resources.find((resource) => resource.id === resourceId))
        .filter(Boolean);

      return `
        <article class="workflow-card">
          <span class="workflow-step">${escapeHtml(step.step)}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p class="workflow-description">${escapeHtml(step.description)}</p>
          <ul class="workflow-list">
            ${step.checkpoints
              .map((checkpoint) => `<li>${escapeHtml(checkpoint)}</li>`)
              .join("")}
          </ul>
          <div class="workflow-card-footer">
            <span class="progress-pill">${linkedResources.length} linked resources</span>
            <div class="resource-links">
            ${linkedResources
              .map(
                (resource) => `
                  <a
                    class="resource-link-chip"
                    href="${resource.url || "#resource-library"}"
                    ${resource.url ? 'target="_blank" rel="noreferrer"' : ""}
                  >
                    ${escapeHtml(resource.title)}
                  </a>
                `
              )
              .join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderChecklist() {
  const completedCount = state.checklist.length;
  checklistProgress.textContent = `${completedCount} / ${checklistItems.length}`;

  checklistContainer.innerHTML = checklistItems
    .map((item, index) => {
      const checked = state.checklist.includes(index);
      const linkedResources = item.resourceIds
        .map((resourceId) => getResourceById(resourceId))
        .filter(Boolean);
      return `
        <article class="checklist-card ${checked ? "is-complete" : ""}">
          <label class="checklist-label">
            <input
              type="checkbox"
              ${checked ? "checked" : ""}
              data-checklist-index="${index}"
            />
            <span>
              <span class="checklist-title">${escapeHtml(item.title)}</span>
              <span class="checklist-copy">${escapeHtml(item.copy)}</span>
            </span>
          </label>
          <div class="checklist-links">
            ${linkedResources
              .map(
                (resource) => `
                  <a
                    class="resource-link-chip"
                    href="${resource.url || "#resource-library"}"
                    ${resource.url ? 'target="_blank" rel="noreferrer"' : ""}
                  >
                    ${escapeHtml(resource.title)}
                  </a>
                `
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  checklistContainer
    .querySelectorAll("input[type='checkbox']")
    .forEach((checkbox) => {
      checkbox.addEventListener("change", (event) => {
        const index = Number(event.target.dataset.checklistIndex);
        if (event.target.checked) {
          if (!state.checklist.includes(index)) {
            state.checklist.push(index);
          }
        } else {
          state.checklist = state.checklist.filter((value) => value !== index);
        }
        state.checklist.sort((left, right) => left - right);
        persistState();
        renderChecklist();
      });
    });
}

function renderResources() {
  const filteredResources = getFilteredResources();
  const plural = filteredResources.length === 1 ? "" : "s";
  const hasFilters =
    Boolean(state.filters.search.trim()) ||
    state.filters.category !== "All categories" ||
    state.filters.type !== "All types" ||
    state.filters.savedOnly;
  resultsSummary.textContent = hasFilters
    ? `Showing ${filteredResources.length} resource${plural} from ${resources.length} total entries.`
    : `${resources.length} resources available across all onboarding sources.`;

  activeFilters.innerHTML = renderActiveFilters();

  if (!filteredResources.length) {
    resourceGrid.innerHTML = `
      <article class="empty-state">
        <h3>No resources matched your filters.</h3>
        <p class="empty-copy">
          Try clearing one or more filters or searching with a broader term.
        </p>
      </article>
    `;
    return;
  }

  resourceGrid.innerHTML = filteredResources
    .map((resource) => {
      const isSaved = state.saved.includes(resource.id);
      const relatedSteps = getRelatedSteps(resource.id);

      return `
        <article class="resource-card">
          <div class="resource-card-header">
            <div class="resource-card-title-group">
              <div class="resource-links">
                <span class="meta-pill">${escapeHtml(resource.category)}</span>
                <span class="meta-pill">${escapeHtml(resource.type)}</span>
                <span class="meta-pill">${capitalize(resource.priority)} priority</span>
              </div>
              <h3>${escapeHtml(resource.title)}</h3>
            </div>
            <button
              class="button button-ghost button-small saved-toggle ${
                isSaved ? "is-saved" : ""
              }"
              type="button"
              data-save-id="${resource.id}"
              aria-pressed="${isSaved}"
            >
              ${isSaved ? "Saved" : "Save"}
            </button>
          </div>

          <div class="resource-card-body">
            <p class="resource-description">${escapeHtml(
              resource.description
            )}</p>
            <div class="resource-links">
              <span class="domain-pill">${escapeHtml(
                getResourceDomain(resource)
              )}</span>
              <span class="status-pill${
                resource.url ? "" : " status-missing"
              }">${resource.url ? "Direct link available" : "No direct URL provided"}</span>
              ${
                relatedSteps.length
                  ? `<span class="meta-pill">Used in ${escapeHtml(
                      relatedSteps.join(", ")
                    )}</span>`
                  : ""
              }
            </div>
            <div class="resource-tags">
              ${resource.tags
                .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </div>

          <div class="resource-card-actions">
            ${
              resource.url
                ? `<a class="button button-primary button-small" href="${resource.url}" target="_blank" rel="noreferrer">Open resource</a>`
                : `<span class="status-pill status-missing">No URL in source list</span>`
            }
            <a class="button button-secondary button-small" href="#workflow">See workflow</a>
          </div>
        </article>
      `;
    })
    .join("");

  bindSaveToggleListeners(resourceGrid);
}

function renderActionLinks(resource) {
  const isSaved = state.saved.includes(resource.id);

  return `
    <div class="resource-card-actions">
      ${
        resource.url
          ? `<a class="button button-primary button-small" href="${resource.url}" target="_blank" rel="noreferrer">Open</a>`
          : `<span class="status-pill status-missing">Link missing</span>`
      }
      <button
        class="button button-secondary button-small saved-toggle ${
          isSaved ? "is-saved" : ""
        }"
        type="button"
        data-save-id="${resource.id}"
        aria-pressed="${isSaved}"
      >
        ${isSaved ? "Saved" : "Save"}
      </button>
    </div>
  `;
}

function getFilteredResources() {
  return resources.filter((resource) => {
    const searchTerm = state.filters.search.trim().toLowerCase();
    const matchesSearch =
      !searchTerm ||
      [resource.title, resource.description, resource.category, resource.type]
        .concat(resource.tags)
        .some((value) => value.toLowerCase().includes(searchTerm));

    const matchesCategory =
      state.filters.category === "All categories" ||
      resource.category === state.filters.category;

    const matchesType =
      state.filters.type === "All types" || resource.type === state.filters.type;

    const matchesSavedOnly =
      !state.filters.savedOnly || state.saved.includes(resource.id);

    return matchesSearch && matchesCategory && matchesType && matchesSavedOnly;
  });
}

function renderActiveFilters() {
  const filters = [];

  if (state.filters.search.trim()) {
    filters.push(`Search: ${escapeHtml(state.filters.search.trim())}`);
  }
  if (state.filters.category !== "All categories") {
    filters.push(`Category: ${escapeHtml(state.filters.category)}`);
  }
  if (state.filters.type !== "All types") {
    filters.push(`Type: ${escapeHtml(state.filters.type)}`);
  }
  if (state.filters.savedOnly) {
    filters.push("Saved only");
  }

  if (!filters.length) {
    return `<span class="filter-pill">Showing all resources</span>`;
  }

  return filters
    .map((filter) => `<span class="filter-pill">${filter}</span>`)
    .join("");
}

function populateSelect(select, allLabel, values) {
  select.innerHTML = [allLabel]
    .concat(values)
    .map(
      (value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`
    )
    .join("");
}

function toggleSave(resourceId) {
  if (state.saved.includes(resourceId)) {
    state.saved = state.saved.filter((id) => id !== resourceId);
    showToast("Resource removed from saved list.");
  } else {
    state.saved.push(resourceId);
    state.saved.sort();
    showToast("Resource saved for quick access.");
  }

  persistState();
  renderOverview();
  renderResources();
  renderQuickLaunch();
}

function persistState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Ignore storage failures so the dashboard still works during the session.
  }
}

function loadState() {
  const initialState = {
    saved: [],
    checklist: [],
    notes: "",
    filters: {
      search: "",
      category: "All categories",
      type: "All types",
      savedOnly: false,
    },
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialState;
    }

    const parsed = JSON.parse(raw);
    return {
      ...initialState,
      ...parsed,
      saved: Array.isArray(parsed.saved) ? parsed.saved : initialState.saved,
      checklist: Array.isArray(parsed.checklist)
        ? parsed.checklist
        : initialState.checklist,
      filters: {
        ...initialState.filters,
        ...(parsed.filters || {}),
      },
    };
  } catch (error) {
    return initialState;
  }
}

function uniqueValues(values) {
  return [...new Set(values)].sort((left, right) => left.localeCompare(right));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function bindSaveToggleListeners(container) {
  container.querySelectorAll("[data-save-id]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSave(button.dataset.saveId);
    });
  });
}

function getResourceById(resourceId) {
  return resources.find((resource) => resource.id === resourceId);
}

function getRelatedSteps(resourceId) {
  return workflowSteps
    .filter((step) => step.resourceIds.includes(resourceId))
    .map((step) => step.step);
}

function getResourceDomain(resource) {
  if (!resource.url) {
    return "No link provided";
  }

  try {
    const { hostname } = new URL(resource.url);
    return hostname.replace(/^www\./, "");
  } catch (error) {
    return resource.type;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
