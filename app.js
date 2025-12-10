// Disease and Symptom Data
const diseases = [
    {
        name: "Common Cold",
        symptoms: ["runny_nose", "sneezing", "sore_throat", "cough", "mild_fever", "congestion", "fatigue", "headache"],
        description: "A viral infection of the upper respiratory tract, primarily affecting the nose and throat.",
        severity: "Mild",
        treatment: "Rest, fluids, over-the-counter cold medications",
        when_to_see_doctor: "If symptoms persist beyond 10 days or worsen"
    },
    {
        name: "Influenza (Flu)",
        symptoms: ["high_fever", "body_aches", "fatigue", "headache", "cough", "sore_throat", "chills", "sweating"],
        description: "A contagious respiratory illness caused by influenza viruses.",
        severity: "Moderate to Severe",
        treatment: "Rest, fluids, antiviral medications if prescribed",
        when_to_see_doctor: "If high fever persists or difficulty breathing occurs"
    },
    {
        name: "COVID-19",
        symptoms: ["fever", "dry_cough", "fatigue", "loss_of_taste", "loss_of_smell", "shortness_of_breath", "body_aches", "sore_throat"],
        description: "An infectious disease caused by the SARS-CoV-2 virus.",
        severity: "Moderate to Severe",
        treatment: "Isolate, rest, monitor symptoms, seek medical care if severe",
        when_to_see_doctor: "If experiencing difficulty breathing or persistent chest pain"
    },
    {
        name: "Allergies",
        symptoms: ["sneezing", "runny_nose", "itchy_eyes", "congestion", "watery_eyes", "itching", "skin_rash"],
        description: "An immune system response to a foreign substance that's not typically harmful.",
        severity: "Mild to Moderate",
        treatment: "Antihistamines, avoid allergens, nasal sprays",
        when_to_see_doctor: "If symptoms interfere with daily life or don't respond to treatment"
    },
    {
        name: "Asthma",
        symptoms: ["wheezing", "shortness_of_breath", "chest_tightness", "cough", "difficulty_breathing"],
        description: "A chronic condition affecting airways, causing breathing difficulties.",
        severity: "Moderate to Severe",
        treatment: "Inhalers, avoid triggers, follow asthma action plan",
        when_to_see_doctor: "Regular monitoring required, immediate care for severe attacks"
    },
    {
        name: "Pneumonia",
        symptoms: ["high_fever", "cough_with_phlegm", "chest_pain", "shortness_of_breath", "fatigue", "sweating", "chills"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Bronchitis",
        symptoms: ["persistent_cough", "phlegm", "fatigue", "chest_discomfort", "mild_fever", "shortness_of_breath"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Strep Throat",
        symptoms: ["severe_sore_throat", "difficulty_swallowing", "fever", "swollen_lymph_nodes", "red_tonsils", "headache"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Sinusitis",
        symptoms: ["facial_pain", "nasal_congestion", "thick_nasal_discharge", "reduced_sense_of_smell", "headache", "cough"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Migraine",
        symptoms: ["severe_headache", "nausea", "vomiting", "sensitivity_to_light", "sensitivity_to_sound", "visual_disturbances"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Tension Headache",
        symptoms: ["dull_headache", "pressure_around_head", "neck_pain", "shoulder_pain", "fatigue"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Gastroenteritis",
        symptoms: ["diarrhea", "nausea", "vomiting", "abdominal_cramps", "fever", "loss_of_appetite", "dehydration"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Food Poisoning",
        symptoms: ["nausea", "vomiting", "diarrhea", "abdominal_pain", "fever", "weakness"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Acid Reflux (GERD)",
        symptoms: ["heartburn", "chest_pain", "difficulty_swallowing", "regurgitation", "sour_taste", "chronic_cough"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Urinary Tract Infection",
        symptoms: ["burning_urination", "frequent_urination", "cloudy_urine", "pelvic_pain", "fever", "strong_urine_odor"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Diabetes Type 2",
        symptoms: ["increased_thirst", "frequent_urination", "increased_hunger", "fatigue", "blurred_vision", "slow_healing_wounds"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Hypertension",
        symptoms: ["headache", "dizziness", "chest_pain", "shortness_of_breath", "nosebleeds", "fatigue"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Anemia",
        symptoms: ["fatigue", "weakness", "pale_skin", "shortness_of_breath", "dizziness", "cold_hands_and_feet", "irregular_heartbeat"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Arthritis",
        symptoms: ["joint_pain", "stiffness", "swelling", "reduced_range_of_motion", "redness", "warmth_around_joints"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    },
    {
        name: "Anxiety Disorder",
        symptoms: ["excessive_worry", "restlessness", "fatigue", "difficulty_concentrating", "irritability", "muscle_tension", "sleep_disturbance"],
        description: "A medical condition that requires proper diagnosis and treatment.",
        severity: "Varies",
        treatment: "Consult healthcare provider for appropriate treatment",
        when_to_see_doctor: "If symptoms persist or worsen"
    }
];

const symptoms = [
    { code: "runny_nose", name: "Runny Nose", category: "respiratory", icon: "fa-wind" },
    { code: "sneezing", name: "Sneezing", category: "respiratory", icon: "fa-head-side-cough" },
    { code: "sore_throat", name: "Sore Throat", category: "respiratory", icon: "fa-throat" },
    { code: "cough", name: "Cough", category: "respiratory", icon: "fa-lungs" },
    { code: "mild_fever", name: "Mild Fever", category: "general", icon: "fa-temperature-low" },
    { code: "congestion", name: "Congestion", category: "respiratory", icon: "fa-head-side-mask" },
    { code: "fatigue", name: "Fatigue", category: "general", icon: "fa-bed" },
    { code: "headache", name: "Headache", category: "pain", icon: "fa-head-side-virus" },
    { code: "high_fever", name: "High Fever", category: "general", icon: "fa-temperature-high" },
    { code: "body_aches", name: "Body Aches", category: "pain", icon: "fa-person-rays" },
    { code: "chills", name: "Chills", category: "general", icon: "fa-snowflake" },
    { code: "sweating", name: "Sweating", category: "general", icon: "fa-droplet" },
    { code: "fever", name: "Fever", category: "general", icon: "fa-thermometer" },
    { code: "dry_cough", name: "Dry Cough", category: "respiratory", icon: "fa-lungs-virus" },
    { code: "loss_of_taste", name: "Loss Of Taste", category: "sensory", icon: "fa-utensils" },
    { code: "loss_of_smell", name: "Loss Of Smell", category: "sensory", icon: "fa-spray-can" },
    { code: "shortness_of_breath", name: "Shortness Of Breath", category: "respiratory", icon: "fa-lungs" },
    { code: "itchy_eyes", name: "Itchy Eyes", category: "sensory", icon: "fa-eye" },
    { code: "watery_eyes", name: "Watery Eyes", category: "sensory", icon: "fa-eye-dropper" },
    { code: "itching", name: "Itching", category: "general", icon: "fa-hand-dots" },
    { code: "skin_rash", name: "Skin Rash", category: "general", icon: "fa-virus" },
    { code: "wheezing", name: "Wheezing", category: "respiratory", icon: "fa-wind" },
    { code: "chest_tightness", name: "Chest Tightness", category: "pain", icon: "fa-heart-pulse" },
    { code: "difficulty_breathing", name: "Difficulty Breathing", category: "respiratory", icon: "fa-lungs" },
    { code: "cough_with_phlegm", name: "Cough With Phlegm", category: "respiratory", icon: "fa-lungs-virus" },
    { code: "chest_pain", name: "Chest Pain", category: "pain", icon: "fa-heart-crack" },
    { code: "persistent_cough", name: "Persistent Cough", category: "respiratory", icon: "fa-lungs" },
    { code: "phlegm", name: "Phlegm", category: "respiratory", icon: "fa-droplet" },
    { code: "chest_discomfort", name: "Chest Discomfort", category: "pain", icon: "fa-heart" },
    { code: "severe_sore_throat", name: "Severe Sore Throat", category: "respiratory", icon: "fa-head-side-cough" },
    { code: "difficulty_swallowing", name: "Difficulty Swallowing", category: "general", icon: "fa-tablets" },
    { code: "swollen_lymph_nodes", name: "Swollen Lymph Nodes", category: "general", icon: "fa-circle-nodes" },
    { code: "red_tonsils", name: "Red Tonsils", category: "respiratory", icon: "fa-mouth-open" },
    { code: "facial_pain", name: "Facial Pain", category: "pain", icon: "fa-face-frown" },
    { code: "nasal_congestion", name: "Nasal Congestion", category: "respiratory", icon: "fa-head-side-mask" },
    { code: "thick_nasal_discharge", name: "Thick Nasal Discharge", category: "respiratory", icon: "fa-wind" },
    { code: "reduced_sense_of_smell", name: "Reduced Sense Of Smell", category: "sensory", icon: "fa-nose" },
    { code: "severe_headache", name: "Severe Headache", category: "pain", icon: "fa-head-side-virus" },
    { code: "nausea", name: "Nausea", category: "digestive", icon: "fa-face-dizzy" },
    { code: "vomiting", name: "Vomiting", category: "digestive", icon: "fa-toilet" },
    { code: "sensitivity_to_light", name: "Sensitivity To Light", category: "sensory", icon: "fa-sun" },
    { code: "sensitivity_to_sound", name: "Sensitivity To Sound", category: "sensory", icon: "fa-volume-high" },
    { code: "visual_disturbances", name: "Visual Disturbances", category: "sensory", icon: "fa-glasses" },
    { code: "dull_headache", name: "Dull Headache", category: "pain", icon: "fa-head-side" },
    { code: "pressure_around_head", name: "Pressure Around Head", category: "pain", icon: "fa-circle-dot" },
    { code: "neck_pain", name: "Neck Pain", category: "pain", icon: "fa-person-harassing" },
    { code: "shoulder_pain", name: "Shoulder Pain", category: "pain", icon: "fa-person-falling" },
    { code: "diarrhea", name: "Diarrhea", category: "digestive", icon: "fa-toilet-paper" },
    { code: "abdominal_cramps", name: "Abdominal Cramps", category: "digestive", icon: "fa-hand-holding-medical" },
    { code: "loss_of_appetite", name: "Loss Of Appetite", category: "digestive", icon: "fa-utensils-slash" },
    { code: "dehydration", name: "Dehydration", category: "general", icon: "fa-glass-water" },
    { code: "abdominal_pain", name: "Abdominal Pain", category: "digestive", icon: "fa-stomach" },
    { code: "weakness", name: "Weakness", category: "general", icon: "fa-person-walking" },
    { code: "heartburn", name: "Heartburn", category: "digestive", icon: "fa-fire" },
    { code: "regurgitation", name: "Regurgitation", category: "digestive", icon: "fa-arrow-up" },
    { code: "sour_taste", name: "Sour Taste", category: "sensory", icon: "fa-lemon" },
    { code: "chronic_cough", name: "Chronic Cough", category: "respiratory", icon: "fa-lungs" },
    { code: "burning_urination", name: "Burning Urination", category: "general", icon: "fa-fire-flame-curved" },
    { code: "frequent_urination", name: "Frequent Urination", category: "general", icon: "fa-restroom" },
    { code: "cloudy_urine", name: "Cloudy Urine", category: "general", icon: "fa-flask" },
    { code: "pelvic_pain", name: "Pelvic Pain", category: "pain", icon: "fa-person" },
    { code: "strong_urine_odor", name: "Strong Urine Odor", category: "general", icon: "fa-spray-can-sparkles" },
    { code: "increased_thirst", name: "Increased Thirst", category: "general", icon: "fa-glass-water" },
    { code: "increased_hunger", name: "Increased Hunger", category: "digestive", icon: "fa-utensils" },
    { code: "blurred_vision", name: "Blurred Vision", category: "sensory", icon: "fa-eye-low-vision" },
    { code: "slow_healing_wounds", name: "Slow Healing Wounds", category: "general", icon: "fa-bandage" },
    { code: "dizziness", name: "Dizziness", category: "general", icon: "fa-dizzy" },
    { code: "nosebleeds", name: "Nosebleeds", category: "general", icon: "fa-droplet" },
    { code: "pale_skin", name: "Pale Skin", category: "general", icon: "fa-user" },
    { code: "cold_hands_and_feet", name: "Cold Hands And Feet", category: "general", icon: "fa-hand" },
    { code: "irregular_heartbeat", name: "Irregular Heartbeat", category: "general", icon: "fa-heart-pulse" },
    { code: "joint_pain", name: "Joint Pain", category: "pain", icon: "fa-bone" },
    { code: "stiffness", name: "Stiffness", category: "pain", icon: "fa-person-walking-with-cane" },
    { code: "swelling", name: "Swelling", category: "general", icon: "fa-hand-dots" },
    { code: "reduced_range_of_motion", name: "Reduced Range Of Motion", category: "pain", icon: "fa-wheelchair" },
    { code: "redness", name: "Redness", category: "general", icon: "fa-circle" },
    { code: "warmth_around_joints", name: "Warmth Around Joints", category: "pain", icon: "fa-temperature-arrow-up" },
    { code: "excessive_worry", name: "Excessive Worry", category: "general", icon: "fa-brain" },
    { code: "restlessness", name: "Restlessness", category: "general", icon: "fa-running" },
    { code: "difficulty_concentrating", name: "Difficulty Concentrating", category: "general", icon: "fa-book-open" },
    { code: "irritability", name: "Irritability", category: "general", icon: "fa-face-angry" },
    { code: "muscle_tension", name: "Muscle Tension", category: "pain", icon: "fa-dumbbell" },
    { code: "sleep_disturbance", name: "Sleep Disturbance", category: "general", icon: "fa-bed-pulse" }
];

// State Management
let selectedSymptoms = [];
let currentCategory = 'all';
let searchQuery = '';

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderSymptoms();
    setupEventListeners();
    setupNavigation();
}

// Setup Event Listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderSymptoms();
    });

    // Category filters
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderSymptoms();
        });
    });

    // Analyze button
    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.addEventListener('click', analyzeSymptoms);
}

// Setup Navigation
function setupNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Sticky navbar
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Render Symptoms
function renderSymptoms() {
    const symptomsGrid = document.getElementById('symptomsGrid');
    
    let filteredSymptoms = symptoms.filter(symptom => {
        const matchesCategory = currentCategory === 'all' || symptom.category === currentCategory;
        const matchesSearch = symptom.name.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredSymptoms.length === 0) {
        symptomsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No symptoms found</p>';
        return;
    }

    symptomsGrid.innerHTML = filteredSymptoms.map(symptom => `
        <div class="symptom-card ${selectedSymptoms.includes(symptom.code) ? 'selected' : ''}" 
             data-symptom="${symptom.code}"
             onclick="toggleSymptom('${symptom.code}')">
            <i class="fas ${symptom.icon}"></i>
            <div class="symptom-name">${symptom.name}</div>
        </div>
    `).join('');
}

// Toggle Symptom Selection
function toggleSymptom(symptomCode) {
    const index = selectedSymptoms.indexOf(symptomCode);
    
    if (index > -1) {
        selectedSymptoms.splice(index, 1);
    } else {
        selectedSymptoms.push(symptomCode);
    }
    
    updateSelectedCount();
    renderSymptoms();
}

// Update Selected Count
function updateSelectedCount() {
    const selectedCount = document.getElementById('selectedCount');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    selectedCount.querySelector('span').textContent = 
        `${selectedSymptoms.length} symptom${selectedSymptoms.length !== 1 ? 's' : ''} selected`;
    
    // Enable/disable analyze button
    if (selectedSymptoms.length >= 2) {
        analyzeBtn.disabled = false;
    } else {
        analyzeBtn.disabled = true;
    }
}

// Analyze Symptoms
function analyzeSymptoms() {
    if (selectedSymptoms.length < 2) {
        showToast('Please select at least 2 symptoms');
        return;
    }

    // Show loading overlay
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.classList.add('active');

    // Simulate analysis delay
    setTimeout(() => {
        const results = calculateMatches();
        displayResults(results);
        loadingOverlay.classList.remove('active');
        scrollToSection('results');
    }, 2000);
}

// Calculate Disease Matches
function calculateMatches() {
    const results = [];

    diseases.forEach(disease => {
        const matchingSymptoms = disease.symptoms.filter(s => selectedSymptoms.includes(s));
        
        if (matchingSymptoms.length > 0) {
            // Calculate match percentage
            const matchPercentage = (matchingSymptoms.length / disease.symptoms.length) * 100;
            const relevanceScore = (matchingSymptoms.length / selectedSymptoms.length) * 100;
            
            // Combined score
            const finalScore = (matchPercentage * 0.6 + relevanceScore * 0.4);
            
            if (finalScore >= 30) {
                results.push({
                    disease: disease,
                    matchPercentage: Math.round(finalScore),
                    matchingSymptoms: matchingSymptoms.length,
                    totalSymptoms: disease.symptoms.length
                });
            }
        }
    });

    // Sort by match percentage
    results.sort((a, b) => b.matchPercentage - a.matchPercentage);
    
    return results;
}

// Display Results
function displayResults(results) {
    const resultsSection = document.getElementById('results');
    const resultsGrid = document.getElementById('resultsGrid');
    
    if (results.length === 0) {
        resultsGrid.innerHTML = `
            <div style="text-align: center; padding: 3rem; grid-column: 1/-1;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No matches found</h3>
                <p style="color: var(--text-light);">Try selecting different symptoms or consult a healthcare professional.</p>
            </div>
        `;
    } else {
        resultsGrid.innerHTML = results.map((result, index) => {
            const isTopMatch = index === 0;
            const severityClass = getSeverityClass(result.disease.severity);
            
            return `
                <div class="result-card ${isTopMatch ? 'top-match' : ''}" data-index="${index}">
                    <div class="result-header">
                        <h3 class="result-title">${result.disease.name}</h3>
                        <span class="severity-badge ${severityClass}">${result.disease.severity}</span>
                    </div>
                    
                    <div class="match-percentage">
                        <div class="match-label">
                            <span>Match Confidence</span>
                            <span class="match-value">${result.matchPercentage}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${result.matchPercentage}%"></div>
                        </div>
                    </div>
                    
                    <p class="result-description">${result.disease.description}</p>
                    
                    <div class="result-details" id="details-${index}">
                        <div class="detail-item">
                            <h4><i class="fas fa-pills"></i> Treatment</h4>
                            <p>${result.disease.treatment}</p>
                        </div>
                        <div class="detail-item">
                            <h4><i class="fas fa-hospital"></i> When to See a Doctor</h4>
                            <p>${result.disease.when_to_see_doctor}</p>
                        </div>
                        <div class="detail-item">
                            <h4><i class="fas fa-check-circle"></i> Matching Symptoms</h4>
                            <p>${result.matchingSymptoms} out of ${result.totalSymptoms} symptoms match</p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    resultsSection.style.display = 'block';
}

// Get Severity Class
function getSeverityClass(severity) {
    const lowerSeverity = severity.toLowerCase();
    if (lowerSeverity.includes('mild')) return 'severity-mild';
    if (lowerSeverity.includes('moderate')) return 'severity-moderate';
    if (lowerSeverity.includes('severe')) return 'severity-severe';
    return 'severity-moderate';
}

// Reset Checker
function resetChecker() {
    selectedSymptoms = [];
    currentCategory = 'all';
    searchQuery = '';
    
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });
    
    updateSelectedCount();
    renderSymptoms();
    
    document.getElementById('results').style.display = 'none';
    
    scrollToSection('symptom-checker');
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}