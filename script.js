const pricingMatrix = {
    starter: { INR: 1000, USD: 12, EUR: 11 },
    pro: { INR: 3000, USD: 35, EUR: 32 },
    enterprise: { INR: 8000, USD: 95, EUR: 88 }
};

function calculatePrice(tier, currency, isAnnual) {
    let price = pricingMatrix[tier][currency];
    if (isAnnual) {
        price = price * 0.8;
    }
    return price;
}

const basePricingMatrix = {
    starter: { USD: 19, INR: 1599, EUR: 18 },
    pro: { USD: 49, INR: 4199, EUR: 46 },
    enterprise: { USD: 149, INR: 12499, EUR: 139 }
};

const currencySymbols = {
    USD: "$",
    INR: "₹",
    EUR: "€"
};

let currentCurrency = "USD";
let isAnnualBilling = false;
let activePlan = "pro";

function selectPlan(planTier) {
    console.log("Plan clicked:", planTier); 
    activePlan = planTier;

    const starterCard = document.getElementById('card-starter');
    const proCard = document.getElementById('card-pro');
    const enterpriseCard = document.getElementById('card-enterprise');

    if (!starterCard || !proCard || !enterpriseCard) {
        console.error("Error: One or more pricing card elements could not be found in the DOM.");
        return;
    }

    starterCard.className = "pricing-card bg-[#114C5A] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between interactive-transition cursor-pointer";
    proCard.className = "pricing-card bg-[#114C5A] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between interactive-transition cursor-pointer";
    enterpriseCard.className = "pricing-card bg-[#114C5A] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between interactive-transition cursor-pointer";

    if (planTier === 'starter') {
        starterCard.className = "pricing-card bg-[#114C5A] border-2 border-[#FFC801] rounded-2xl p-8 flex flex-col justify-between relative shadow-xl shadow-[#FFC801]/10 interactive-transition cursor-pointer";
    } else if (planTier === 'pro') {
        proCard.className = "pricing-card bg-[#114C5A] border-2 border-[#FFC801] rounded-2xl p-8 flex flex-col justify-between relative shadow-xl shadow-[#FFC801]/10 interactive-transition cursor-pointer";
    } else if (planTier === 'enterprise') {
        enterpriseCard.className = "pricing-card bg-[#114C5A] border-2 border-[#FFC801] rounded-2xl p-8 flex flex-col justify-between relative shadow-xl shadow-[#FFC801]/10 interactive-transition cursor-pointer";
    }

    document.getElementById('terminal-active-plan').innerText = `"${planTier.toUpperCase()}"`;

    const metaDescriptions = {
        starter: "Get started with Nexus Core Starter. Perfect for individual developers managing small automated pipeline engines.",
        pro: "Scale production arrays with Nexus Core Pro. Advanced multi-dimensional configurations with 100% state isolation.",
        enterprise: "Deploy Nexus Core Enterprise. Ultimate structural isolation scaling arrays automatically for large teams."
    };

    document.title = `Nexus Core | ${planTier.charAt(0).toUpperCase() + planTier.slice(1)} Systems`;

    let metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) {
        metaDescTag.setAttribute("content", metaDescriptions[planTier]);
    }
}

function setBillingCycle(isAnnual) {
    isAnnualBilling = isAnnual;

    const monthlyBtn = document.getElementById('btn-monthly');
    const annualBtn = document.getElementById('btn-annual');

    if (isAnnualBilling) {
        annualBtn.className = "px-4 py-1.5 rounded-lg text-sm font-medium interactive-transition bg-[#FFC801] text-[#172836]";
        monthlyBtn.className = "px-4 py-1.5 rounded-lg text-sm font-medium interactive-transition text-[#D9E8E2] hover:text-[#F1F6F4]";
    } else {
        monthlyBtn.className = "px-4 py-1.5 rounded-lg text-sm font-medium interactive-transition bg-[#FFC801] text-[#172836]";
        annualBtn.className = "px-4 py-1.5 rounded-lg text-sm font-medium interactive-transition text-[#D9E8E2] hover:text-[#F1F6F4]";
    }

    recalculatePrices();
}

function updateCurrency(selectedCurrency) {
    currentCurrency = selectedCurrency;
    recalculatePrices();
}

function recalculatePrices() {
    const tiers = ['starter', 'pro', 'enterprise'];
    const suffix = isAnnualBilling ? '/yr' : '/mo';

    for (let i = 0; i < tiers.length; i++) {
        const currentTier = tiers[i];
        let calculatedPrice = basePricingMatrix[currentTier][currentCurrency];

        if (isAnnualBilling) {
            calculatedPrice = Math.round(calculatedPrice * 0.8);
        }

        document.getElementById(`price-symbol-${currentTier}`).innerText = currencySymbols[currentCurrency];
        document.getElementById(`price-val-${currentTier}`).innerText = calculatedPrice;
        document.getElementById(`price-period-${currentTier}`).innerText = suffix;
    }
}

let activeFeatureContextIndex = 0;

function updateActiveIndex(index) {
    activeFeatureContextIndex = index;

    const nodes = document.getElementsByClassName('bento-node');
    for (let i = 0; i < nodes.length; i++) {
        if (i === index) {
            nodes[i].classList.add('border-indigo-500');
            nodes[i].classList.remove('border-gray-800');
        } else {
            nodes[i].classList.remove('border-indigo-500');
            nodes[i].classList.add('border-gray-800');
        }
    }

    const featureTitles = [
        "Neural Pipeline Engine Alpha",
        "Predictive Latency Throttling",
        "Isolated Matrix Array Structures"
    ];
    const featureDesc = [
        "Processing localized automation threads at sub-500ms intervals.",
        "Eliminating UI layout updates completely via execution sandboxing.",
        "Full operational fault tolerance mapped to regional cloud clusters."
    ];

    const mainTitleNode = document.getElementById('bento-main-title');
    const mainDescNode = document.getElementById('bento-main-desc');

    if (mainTitleNode && mainDescNode) {
        mainTitleNode.innerText = featureTitles[index];
        mainDescNode.innerText = featureDesc[index];
    }
}

function toggleAccordionItem(index) {
    if (activeFeatureContextIndex === index) {
        activeFeatureContextIndex = -1;
    } else {
        activeFeatureContextIndex = index;
    }
    renderAccordionLayoutState();
}

function renderAccordionLayoutState() {
    for (let i = 0; i < 3; i++) {
        const panel = document.getElementById(`panel-${i}`);
        const chevron = document.getElementById(`chevron-${i}`);

        if (i === activeFeatureContextIndex) {
            panel.style.maxHeight = "200px";
            panel.style.opacity = "1";
            chevron.style.transform = "rotate(180deg)";
        } else {
            panel.style.maxHeight = "0px";
            panel.style.opacity = "0";
            chevron.style.transform = "rotate(0deg)";
        }
    }
}

window.addEventListener('resize', function () {
    if (window.innerWidth < 768) {
        renderAccordionLayoutState();
    }
});

window.selectPlan = selectPlan;
window.setBillingCycle = setBillingCycle;
window.updateCurrency = updateCurrency;
window.updateActiveIndex = updateActiveIndex;
window.toggleAccordionItem = toggleAccordionItem;

recalculatePrices();
updateActiveIndex(0);