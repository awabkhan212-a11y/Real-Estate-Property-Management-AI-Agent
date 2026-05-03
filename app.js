/**
 * PropelAI - Rule-based AI Property Agent Logic
 */

const properties = [
    { id: 1, title: "Skyline Studio", price: 450000, location: "Downtown", type: "Studio", beds: 1, baths: 1, sqft: 600, img: "https://images.unsplash.com/photo-1536376074432-a72a56e432df?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "Urban Oasis Apt", price: 850000, location: "Downtown", type: "Apartment", beds: 2, baths: 2, sqft: 1100, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "Modern Penthouse", price: 2500000, location: "Downtown", type: "Penthouse", beds: 3, baths: 3.5, sqft: 2800, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400" },
    { id: 4, title: "Suburban Family House", price: 950000, location: "Suburbs", type: "House", beds: 4, baths: 3, sqft: 2400, img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=400" },
    { id: 5, title: "Garden View Cottage", price: 650000, location: "Suburbs", type: "House", beds: 3, baths: 2, sqft: 1600, img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=400" },
    { id: 6, title: "Coastal Luxury Villa", price: 4200000, location: "Coastal", type: "House", beds: 5, baths: 6, sqft: 5500, img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=400" },
    { id: 7, title: "Ocean Breeze Apt", price: 720000, location: "Coastal", type: "Apartment", beds: 2, baths: 2, sqft: 950, img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=400" },
    { id: 8, title: "Tech District Loft", price: 580000, location: "Tech District", type: "Apartment", beds: 1, baths: 1, sqft: 800, img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=400" },
    { id: 9, title: "Smart Home Complex", price: 1200000, location: "Tech District", type: "House", beds: 3, baths: 3, sqft: 2100, img: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&q=80&w=400" },
    { id: 10, title: "Compact Hub Studio", price: 350000, location: "Tech District", type: "Studio", beds: 1, baths: 1, sqft: 450, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=400" }
];

const form = document.getElementById('agent-form');
const consoleEl = document.getElementById('agent-console');
const resultsArea = document.getElementById('results-area');
const emptyState = document.getElementById('empty-state');
const propertyList = document.getElementById('property-list');
const intentContainer = document.getElementById('intent-container');
const decisionText = document.getElementById('decision-text');
const actionList = document.getElementById('action-list');

// Log helper
function log(msg, type = 'info') {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.innerHTML = `<span>></span> <span>${msg}</span>`;
    consoleEl.appendChild(line);
    consoleEl.scrollTop = consoleEl.scrollHeight;
}

// Clear log
function clearLog() {
    consoleEl.innerHTML = '';
}

// Format Currency
function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
}

// Main Execution
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const budget = parseFloat(document.getElementById('budget').value);
    const location = document.getElementById('location').value;
    const type = document.getElementById('type').value;

    // Reset UI
    emptyState.style.display = 'none';
    resultsArea.style.display = 'none';
    clearLog();
    
    // 1. Input Agent
    log("Input Agent: Processing user requirements...", "agent");
    await sleep(800);
    log(`Validated: Budget $${budget}, Location ${location}, Type ${type}`, "success");
    await sleep(500);

    // 2. Qualification Agent
    log("Qualification Agent: Analyzing buyer profile...", "agent");
    await sleep(1000);
    let intent = "Low";
    if (budget >= 1000000) intent = "High";
    else if (budget >= 500000) intent = "Medium";
    
    log(`Classification: ${intent} Intent Buyer identified.`, "success");
    await sleep(500);

    // 3. Recommendation Agent
    log("Recommendation Agent: Searching properties...", "agent");
    await sleep(1200);
    const matches = properties.filter(p => {
        const withinBudget = p.price <= budget * 1.1; // Allow 10% over
        const locationMatch = p.location === location;
        const typeMatch = p.type === type;
        return withinBudget && (locationMatch || typeMatch);
    }).sort((a, b) => b.price - a.price).slice(0, 3);

    log(`Found ${matches.length} matching properties in market.`, "success");
    await sleep(500);

    // 4. Decision Agent
    log("Decision Agent: Evaluating match quality...", "agent");
    await sleep(1000);
    let reasoning = "";
    if (matches.length === 0) {
        reasoning = "Current market conditions show no direct matches. Selected budget might be restrictive for the preferred location.";
    } else if (matches.some(m => m.location === location && m.type === type)) {
        reasoning = `The proposed options align perfectly with your ${location} preference. Your budget of ${formatCurrency(budget)} provides strong leverage for ${type} listings in this area.`;
    } else {
        reasoning = `While exact matches are limited, these properties in ${location} offer high value within your range. High demand in this sector suggests quick decision making is advised.`;
    }
    log("Decision reasoning generated.", "success");
    await sleep(500);

    // 5. Action Agent
    log("Action Agent: Formulating next steps...", "agent");
    await sleep(800);
    const actions = [];
    if (intent === "High") {
        actions.push("Schedule Private Tour", "Request VIP Brochure", "Speak with Mortgage Advisor");
    } else if (intent === "Medium") {
        actions.push("View Similar Areas", "Download Market Report", "Contact Agent");
    } else {
        actions.push("Increase Budget Range", "Broaden Search Filters", "Sign up for Alerts");
    }
    log("Strategy ready for review.", "info");

    // Render Everything
    renderResults(intent, matches, reasoning, actions);
});

function renderResults(intent, matches, reasoning, actions) {
    // Render Intent Badge
    intentContainer.innerHTML = `<span class="intent-badge intent-${intent.toLowerCase()}">${intent} Intent</span>`;

    // Render Properties
    propertyList.innerHTML = '';
    if (matches.length === 0) {
        propertyList.innerHTML = '<div style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--text-muted);">No direct matches found. Try increasing your budget or changing location.</div>';
    } else {
        matches.forEach(p => {
            const card = document.createElement('div');
            card.className = 'property-card fade-in';
            card.innerHTML = `
                <div class="property-image" style="background-image: url('${p.img}'); background-size: cover; background-position: center;">
                    <div class="property-price">${formatCurrency(p.price)}</div>
                </div>
                <div class="property-info">
                    <div class="property-title">${p.title}</div>
                    <div class="property-meta">
                        <span><i data-lucide="map-pin" style="width: 14px; vertical-align: middle;"></i> ${p.location}</span>
                        <span><i data-lucide="home" style="width: 14px; vertical-align: middle;"></i> ${p.type}</span>
                    </div>
                    <div class="property-meta" style="font-size: 0.75rem;">
                        <span>${p.beds} Beds</span> • <span>${p.baths} Baths</span> • <span>${p.sqft} sqft</span>
                    </div>
                </div>
            `;
            propertyList.appendChild(card);
        });
    }

    // Render Decision
    decisionText.innerHTML = `<strong>Agent Insight:</strong> ${reasoning}`;

    // Render Actions
    actionList.innerHTML = '';
    actions.forEach(a => {
        const chip = document.createElement('div');
        chip.className = 'action-chip';
        chip.textContent = a;
        actionList.appendChild(chip);
    });

    // Show Results
    resultsArea.style.display = 'block';
    lucide.createIcons();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
