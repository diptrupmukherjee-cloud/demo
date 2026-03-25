const resources = [
  {
    title: "New Brand Onboarding - Status Tracker - US",
    category: "Trackers",
    description: "Primary US status tracker for new brand onboarding.",
    url: "https://docs.google.com/spreadsheets/d/1DAWOsIEsLdOgleKUEIUfqZMszLkS0SIJgZAAZQIPb_s/edit?gid=0#gid=0",
  },
  {
    title: "Brand Assignments - Global",
    category: "Trackers",
    description: "Global assignment tracker for brand ownership and onboarding.",
    url: "https://docs.google.com/spreadsheets/d/13hXAmVQMPxBqdQDD4laKCncwXmJLSPHYJ66ex5a977Y/edit?gid=0#gid=0",
  },
  {
    title: "Onboarding Guide Links",
    category: "Trackers",
    description: "Central sheet linking onboarding guides and supporting material.",
    url: "https://docs.google.com/spreadsheets/d/14bydZgweEBIBIIy_NJ45XH07JB76nAkpdqE0qf3X8uo/edit?gid=0#gid=0",
  },
  {
    title: "Onboarding Brand Tracker (NEW)",
    category: "Trackers",
    description: "New consolidated tracker for onboarding brand progress.",
    url: "https://docs.google.com/spreadsheets/d/1cTnm2I0Po-xEO71BIIajLrOXRgucCKU2yj6m47ksiZY/edit?gid=1535014722#gid=1535014722",
  },
  {
    title: "Predict",
    category: "Tools",
    description: "Predict platform used in onboarding and performance workflows.",
    url: "https://predict.pattern.com/",
  },
  {
    title: "LOAs - Letters of Authorization or Corporate Relationships",
    category: "Documents",
    description: "Drive folder containing LOAs and corporate relationship files.",
    url: "https://drive.google.com/drive/folders/1vTC6CTUgrLuvRgqEKmQi7cTIAvNj6F0V",
  },
  {
    title: "Onboarding Master File Tracker (Old)",
    category: "Trackers",
    description: "Legacy onboarding master file tracker for historical reference.",
    url: "https://docs.google.com/spreadsheets/d/1744AEms_fbMVKthAY-PQA_0IephlVjeZWZ_zSOiGO-4/edit?gid=0#gid=0",
  },
  {
    title: "Brand Board",
    category: "Asana",
    description: "Asana project template used for brand board setup.",
    url: "https://app.asana.com/0/project-templates/1202211975053821/list",
  },
  {
    title: "US New Brand Asana Board Creation",
    category: "Asana",
    description: "Documentation for creating new US brand boards in Asana.",
    url: "https://docs.google.com/document/d/1RMAUKyR4vC6yteAliKXnm2jNB8NttJzdGYI-CLZbelw/edit?tab=t.0",
  },
  {
    title: "Account Health / Director Review Submission Form",
    category: "Forms",
    description: "Submission form for account health and director review requests.",
    url: "https://form.asana.com/?k=HG1WVFR0Xpk0lh6YEv74_g&d=953966021734988",
  },
  {
    title: "SOP for Onboarding Team (India)",
    category: "SOP",
    description: "Standard operating procedures for the India onboarding team.",
    url: "https://docs.google.com/document/d/1BanINLYFllCJ1JTsP8cmLkdENxwp_nttB1AsyBtjScM/edit?tab=t.sdf8szyn99hd#heading=h.z3a1go1mat6l",
  },
  {
    title: "AH Appeal Request Form",
    category: "Forms",
    description: "Asana form for account health appeal submissions.",
    url: "https://form.asana.com/?k=GL17EQtglNEkEjigQLhHZg&d=953966021734988",
  },
  {
    title: "SOP",
    category: "SOP",
    description: "General SOP reference entry provided in the source list.",
    url: "",
    note: "Link not provided in source list.",
  },
  {
    title: "EPM Knowledge Center",
    category: "SOP",
    description: "EPM Knowledge Center reference entry.",
    url: "",
    note: "Link not provided in source list.",
  },
  {
    title: "Onboarding SOP (US)",
    category: "SOP",
    description: "US onboarding standard operating procedure document.",
    url: "https://docs.google.com/document/d/1I4xWwCKFxOmaHLLChikvcCNTkTJZJNb9Ar7Z64jljlk/edit?tab=t.0",
  },
  {
    title: "Cases",
    category: "SOP",
    description: "Cases documentation for onboarding use cases and handling.",
    url: "https://docs.google.com/document/d/14KwjVlpSuq-Vgtf7GX-hPxqn5VZG3pWctce4KQHXUN0/edit?usp=sharing",
  },
  {
    title: "Walmart Masterfile Review Checklist",
    category: "SOP",
    description: "Checklist used for Walmart masterfile review process.",
    url: "https://docs.google.com/document/d/1nI4HAn-7cF-xf_9L5LhuZdkJQ5Gpvubjp_WRVmE5M7M/edit?usp=sharing",
  },
  {
    title: "Account Health",
    category: "SOP",
    description: "Account health reference document for onboarding teams.",
    url: "https://docs.google.com/document/d/1kmtfxJMSSdD2NhFTowoZhtfOe9IMfcac/edit?usp=sharing&ouid=101521159459152338109&rtpof=true&sd=true",
  },
  {
    title: "Salesuite",
    category: "Tools",
    description: "Sales Suite tool used for brand and sales workflows.",
    url: "https://sales-suite.pattern.com/",
  },
  {
    title: "Adding Brands to Shelf",
    category: "Training",
    description: "Recorded training session for adding brands to Shelf.",
    url: "https://pattern.zoom.us/rec/share/HiwdHMAqIZk87g05VDJqFhA-v-VWhIneiw33t6PYZ8fLGVyJCOFF3cGg3vuBbdl0.ISL1FPplfqkigg4L",
  },
  {
    title: "Terminated Brands",
    category: "Trackers",
    description: "Spreadsheet tracker for terminated brands.",
    url: "https://docs.google.com/spreadsheets/d/1VL8ZyxAaNuQ2wFbfE8bU5QL6Z3h-vtgZLPTQBfSuR24/edit?gid=0#gid=0",
  },
];

const searchInput = document.querySelector("#resource-search");
const resourceGrid = document.querySelector("#resource-grid");
const cardTemplate = document.querySelector("#resource-card-template");
const resultsCount = document.querySelector("#results-count");

function formatCount(count) {
  return `${count} resource${count === 1 ? "" : "s"}`;
}

function normalizedValue(value) {
  return value.toLowerCase().trim();
}

function buildSearchText(resource) {
  return normalizedValue(
    `${resource.title} ${resource.category} ${resource.description} ${resource.note || ""}`
  );
}

function matchesQuery(resource, query) {
  if (!query) {
    return true;
  }
  return buildSearchText(resource).includes(query);
}

function createResourceCard(resource) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const titleEl = card.querySelector(".resource-title");
  const categoryEl = card.querySelector(".resource-category");
  const descriptionEl = card.querySelector(".resource-description");
  const linkEl = card.querySelector(".resource-link");
  const noteEl = card.querySelector(".resource-note");

  titleEl.textContent = resource.title;
  categoryEl.textContent = resource.category;
  descriptionEl.textContent = resource.description;

  if (resource.url) {
    linkEl.href = resource.url;
    linkEl.textContent = "Open resource";
  } else {
    linkEl.removeAttribute("href");
    linkEl.setAttribute("aria-disabled", "true");
    linkEl.classList.add("is-disabled");
    linkEl.textContent = "No link available";
  }

  if (resource.note) {
    noteEl.hidden = false;
    noteEl.textContent = resource.note;
  }

  return card;
}

function renderResources(queryText = "") {
  const query = normalizedValue(queryText);
  const filtered = resources.filter((resource) => matchesQuery(resource, query));

  resourceGrid.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No resources match your search.";
    resourceGrid.append(empty);
  } else {
    const fragment = document.createDocumentFragment();
    filtered.forEach((resource) => {
      fragment.append(createResourceCard(resource));
    });
    resourceGrid.append(fragment);
  }

  resultsCount.textContent = formatCount(filtered.length);
}

searchInput.addEventListener("input", (event) => {
  renderResources(event.target.value);
});

renderResources();
