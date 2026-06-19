// PSG Legacy - Core Application Script

// -------------------------------------------------------------
// 1. Initial Mock Database Setup & LocalStorage Persistence
// -------------------------------------------------------------
const defaultDb = {
  achievements: [
    { id: 1, name: "Vigneshwaran K", department: "MCA", category: "Technical", details: "Won First Place in Smart India Hackathon (SIH) 2025 under the AI Education category.", date: "Feb 2025", approved: true },
    { id: 2, name: "Haritha R", department: "BSc Computer Science", category: "Technical", details: "Selected for Google Summer of Code (GSoC) 2025 with the Apache Software Foundation.", date: "April 2025", approved: true },
    { id: 3, name: "Adithya V", department: "BCom", category: "Sports", details: "Secured Gold Medal in South Zone Inter-University Athletics Championship (800m).", date: "Jan 2025", approved: true },
    { id: 4, name: "Nisha Sen", department: "MA English", category: "Cultural", details: "Won Best Creative Writer award at the Chennai Literary Festival 2025.", date: "March 2025", approved: true }
  ],
  experiences: [
    { id: 1, name: "Vignesh Kumar", company: "Goldman Sachs", role: "Software Analyst", text: "Three rounds: Online Coding (3 questions), Technical interview (DSA, System Design, Projects), and HR. Make sure to focus heavily on graphs, trees, and system database design.", date: "Aug 2025" },
    { id: 2, name: "Sridevi S", company: "Microsoft", role: "Support Engineer", text: "Resume screening, followed by MCQ round on OS, Networking, and DSA. Two rounds of interviews. Focus on Linux commands, TCP/IP protocols, and coding basic arrays.", date: "Sept 2025" }
  ],
  projects: [
    { id: 1, title: "Decentralized Academic Credentials", category: "MCA Project", tech: "Solidity, React, IPFS", author: "Vignesh Kumar", desc: "A secure blockchain application to verify university degrees and certificates without third-party registrars, preventing credentials fraud." },
    { id: 2, title: "AI-Powered Plant Pathologist", category: "BSc Project", tech: "Python, TensorFlow, React Native", author: "Priya Dharshini", desc: "Mobile app using convolutional neural networks (CNN) to diagnose leaf diseases from photos and suggest organic remedies in real-time." },
    { id: 3, title: "FinPredict: Market Sentiment Analyzer", category: "MCA Project", tech: "Python, NLTK, FastAPI", author: "Sanjay Rajan", desc: "Aggregates social media feeds and news articles to predict intraday stock volatility indexes using transformer NLP models." }
  ],
  webinars: [
    { id: 1, title: "Scaling AI Startups: Coimbatore to Silicon Valley", speaker: "Karthik Ramasamy (CEO, ScaleFast)", time: "June 26, 2026 - 6:30 PM IST", status: "Upcoming" },
    { id: 2, title: "Cracking FAANG System Design Interviews", speaker: "Meera Nair (Staff Engineer, Google)", time: "July 02, 2026 - 7:00 PM IST", status: "Upcoming" },
    { id: 3, title: "The Future of Sustainable Green Chemistry", speaker: "Dr. Anand Raj (Research Fellow, MIT)", time: "July 18, 2026 - 4:00 PM IST", status: "Upcoming" }
  ],
  events: [
    { id: 1, title: "Gateway '26 - National IT Symposium", host: "MCA Department", date: "June 25, 2026", venue: "GRD Memorial Auditorium", time: "09:30 AM", registered: false },
    { id: 2, title: "CASUTSAV '26 - Cultural Festival", host: "Student Union Council", date: "July 10, 2026", venue: "PSG Open Air Theatre", time: "10:00 AM", registered: false },
    { id: 3, title: "E-Cell Ideation Sandbox BootCamp", host: "E-Cell CAS", date: "August 05, 2026", venue: "PSG Innovation Center", time: "02:00 PM", registered: false }
  ],
  logs: [
    { time: "12:00:15", text: "PSG Legacy portal initialized successfully." },
    { time: "12:02:40", text: "Simulated analytics database syncing complete." }
  ],
  placementStats: {
    highestPackage: 42.5,
    avgPackage: 6.8
  }
};

// Retrieve data from localStorage or save default
let db = JSON.parse(localStorage.getItem('psg_legacy_db'));
if (!db) {
  db = defaultDb;
  localStorage.setItem('psg_legacy_db', JSON.stringify(db));
}

// System logger helper
function addLog(text) {
  const time = new Date().toTimeString().split(' ')[0];
  db.logs.unshift({ time, text });
  // Limit to last 50 logs
  if (db.logs.length > 50) db.logs.pop();
  localStorage.setItem('psg_legacy_db', JSON.stringify(db));
  renderAdminLogs();
}

// -------------------------------------------------------------
// 2. Global State & App Shell Events
// -------------------------------------------------------------
let activeTab = 'hero';
let isDarkMode = true;
let currentUserRole = 'guest';

// DOM Selectors
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIconLight = document.getElementById('theme-icon-light');
const themeIconDark = document.getElementById('theme-icon-dark');
const openSidebarBtn = document.getElementById('open-sidebar-btn');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');
const sidebar = document.getElementById('sidebar');
const tabLinks = document.querySelectorAll('.tab-link');
const tabContents = document.querySelectorAll('.tab-content');
const userRoleSelect = document.getElementById('user-role-select');
const userDisplayName = document.getElementById('user-display-name');
const userAvatarInitials = document.getElementById('user-avatar-initials');

// Initialize Lucide Icons
lucide.createIcons();

// Theme Switcher Logic
function applyTheme() {
  if (isDarkMode) {
    document.documentElement.classList.add('dark');
    themeIconLight.classList.remove('hidden');
    themeIconDark.classList.add('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    themeIconLight.classList.add('hidden');
    themeIconDark.classList.remove('hidden');
  }
}

themeToggleBtn.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  applyTheme();
  addLog(`Theme changed to ${isDarkMode ? 'Dark Mode' : 'Light Mode'}.`);
});

// Sidebar Mobile Toggle
openSidebarBtn.addEventListener('click', () => {
  sidebar.classList.remove('-translate-x-full');
});
closeSidebarBtn.addEventListener('click', () => {
  sidebar.classList.add('-translate-x-full');
});

// Navigation Controller
tabLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Hide all contents
    tabContents.forEach(content => content.classList.add('hidden'));
    tabLinks.forEach(item => item.classList.remove('active'));
    
    // Show selected
    const targetTab = link.getAttribute('data-tab');
    activeTab = targetTab;
    document.getElementById(`tab-${targetTab}`).classList.remove('hidden');
    link.classList.add('active');
    
    // Close sidebar on mobile
    if (window.innerWidth < 768) {
      sidebar.classList.add('-translate-x-full');
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addLog(`Navigated to section: ${targetTab}`);
    
    // Trigger specific charts or actions on transition
    if (targetTab === 'placements') {
      initPlacementCharts();
    } else if (targetTab === 'admin') {
      initAdminPanel();
    }
  });
});

// User Role Manager
userRoleSelect.addEventListener('change', (e) => {
  currentUserRole = e.target.value;
  let initials = 'G';
  let name = 'Guest Visitor';
  
  if (currentUserRole === 'student') {
    initials = 'S';
    name = 'Sanjay Kumar (Student)';
  } else if (currentUserRole === 'alumni') {
    initials = 'A';
    name = 'Alok Sharma (Alumnus)';
  } else if (currentUserRole === 'admin') {
    initials = 'AD';
    name = 'Admin Officer';
  }
  
  userAvatarInitials.innerText = initials;
  userDisplayName.innerText = name;
  addLog(`Switched user role to: ${currentUserRole}`);
  
  // Refresh admin portal visibility
  if (activeTab === 'admin') {
    initAdminPanel();
  }
});

// -------------------------------------------------------------
// 3. Heritage Timeline Content Database
// -------------------------------------------------------------
const heritageMilestones = [
  { era: 'founding', year: '1947', title: 'Foundation Stone', desc: 'PSG College of Arts & Science is founded under the visionary PSG & Sons Charities. The college starts off with traditional core Humanities & Mathematics departments.', icon: 'landmark' },
  { era: 'founding', year: '1953', title: 'Science Streams Introduced', desc: 'Introduction of experimental laboratory programs in Physics and Chemistry. Fostered initial scientific inquiries in South India.', icon: 'flask' },
  { era: 'gold', year: '1978', title: 'Autonomous Status Granted', desc: 'PSG CAS becomes one of the earliest colleges in Tamil Nadu to receive academic autonomy from UGC, allowing it to frame specialized industry-relevant curricula.', icon: 'award' },
  { era: 'gold', year: '1999', title: 'MCA & Computer Applications Launch', desc: 'Recognizing the global tech wave, the Master of Computer Applications (MCA) and Computer Science UG courses are inaugurated.', icon: 'cpu' },
  { era: 'modern', year: '2005', title: 'GRD Memorial Library Complex', desc: 'Opening of the modern, air-conditioned library containing over 1,20,000 volumes, international science journals, and digital research gateways.', icon: 'book-open' },
  { era: 'modern', year: '2016', title: 'Incubation & E-Cell Centre', desc: 'Setting up the campus startup sandbox and technology incubator to help MCA and science graduates patent ideas and bootstrap businesses.', icon: 'rocket' },
  { era: 'modern', year: '2022', title: 'NAAC A++ Accreditation', desc: 'Accredited with A++ Grade by NAAC in the fourth cycle of evaluation, reaffirming the college\'s academic standing across India.', icon: 'shield-check' }
];

function renderTimeline(eraFilter = 'all') {
  const container = document.getElementById('timeline-container');
  container.innerHTML = '';
  
  const filtered = heritageMilestones.filter(m => eraFilter === 'all' || m.era === eraFilter);
  
  filtered.forEach((m, index) => {
    const isLeft = index % 2 === 0;
    const cardHtml = `
      <div class="flex flex-col md:flex-row items-center justify-between relative md:even:flex-row-reverse animate-scale">
        <div class="hidden md:block w-5/12"></div>
        <!-- Center node -->
        <div class="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-psg-blue dark:bg-psg-gold border-4 border-slate-200 dark:border-slate-800 z-10 flex items-center justify-center text-white dark:text-slate-900 shadow">
          <i data-lucide="${m.icon}" class="w-4 h-4"></i>
        </div>
        <!-- Card content -->
        <div class="w-full md:w-5/12 ml-12 md:ml-0 glass p-6 rounded-2xl border border-slate-200/50 dark:border-white/5 hover:border-psg-gold/30 transition-all shadow-md">
          <span class="font-outfit font-black text-xl text-psg-blue dark:text-psg-gold">${m.year}</span>
          <h4 class="font-outfit font-bold text-base text-slate-800 dark:text-white mt-1">${m.title}</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">${m.desc}</p>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHtml);
  });
  lucide.createIcons();
}

document.querySelectorAll('.era-filter').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.era-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTimeline(btn.getAttribute('data-era'));
  });
});

// Render initially
renderTimeline();

// -------------------------------------------------------------
// 4. Culture & Values Slider
// -------------------------------------------------------------
const testimonials = [
  { text: "My years at PSG CAS not only provided an outstanding academic syllabus, but the strict cultural discipline and focus on community work laid the core ethical values of my corporate career.", author: "Rajesh Subramanian", role: "Executive VP, Corporate Operations | Class of 1994", avatar: "R" },
  { text: "Teaching at the MCA department is highly collaborative. We mentor students to build real-world software packages, publish engineering research publications, and pursue startup incubations.", author: "Dr. R. Kannan", role: "Professor & Head, Computer Applications", avatar: "K" },
  { text: "Being a part of the Coding Club and representing the college at national hackathons shaped my engineering mindset. The ecosystem here pushes you to excel daily.", author: "Sanjay Kumar", role: "Student, MCA Department | Class of 2026", avatar: "S" }
];
let activeTestimonialIdx = 0;

function renderTestimonial() {
  const container = document.getElementById('testimonial-slider-container');
  const t = testimonials[activeTestimonialIdx];
  container.innerHTML = `
    <div class="space-y-4 animate-scale w-full">
      <p class="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed italic">
        "${t.text}"
      </p>
      <div class="flex items-center gap-3 pt-2">
        <div class="w-10 h-10 rounded-full bg-psg-blue text-white font-bold flex items-center justify-center text-sm border border-psg-gold shadow-md">
          <span>${t.avatar}</span>
        </div>
        <div>
          <h5 class="font-outfit font-bold text-xs text-slate-800 dark:text-white leading-none">${t.author}</h5>
          <span class="text-[10px] text-slate-400 font-medium mt-1 inline-block">${t.role}</span>
        </div>
      </div>
    </div>
  `;
}

document.getElementById('prev-testimonial').addEventListener('click', () => {
  activeTestimonialIdx = (activeTestimonialIdx - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});
document.getElementById('next-testimonial').addEventListener('click', () => {
  activeTestimonialIdx = (activeTestimonialIdx + 1) % testimonials.length;
  renderTestimonial();
});

renderTestimonial();

// -------------------------------------------------------------
// 5. Placement Hub & Charts
// -------------------------------------------------------------
let trendChart = null;

function initPlacementCharts() {
  const ctx = document.getElementById('placement-trend-chart');
  if (!ctx) return;
  
  if (trendChart) {
    trendChart.destroy();
  }
  
  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 51, 102, 0.05)';
  const labelColor = isDark ? '#94a3b8' : '#64748b';
  
  trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2021', '2022', '2023', '2024', '2025 (Projected)'],
      datasets: [
        {
          label: 'Highest Salary Package',
          data: [22.0, 28.5, 36.0, 40.0, db.placementStats.highestPackage],
          borderColor: '#D4AF37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 3
        },
        {
          label: 'Average Salary Package',
          data: [5.2, 5.8, 6.2, 6.5, db.placementStats.avgPackage],
          borderColor: '#00509d',
          backgroundColor: 'transparent',
          tension: 0.4,
          borderWidth: 2,
          borderDash: [5, 5]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: labelColor, font: { family: 'Outfit', size: 11 } }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: labelColor, font: { family: 'Inter', size: 10 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: labelColor, font: { family: 'Inter', size: 10 } }
        }
      }
    }
  });
}

function renderExperiences() {
  const feed = document.getElementById('experiences-feed');
  if (!feed) return;
  
  feed.innerHTML = '';
  db.experiences.forEach(exp => {
    feed.insertAdjacentHTML('beforeend', `
      <div class="glass p-4 rounded-xl space-y-2 border border-slate-200/50 dark:border-white/5 hover:border-psg-gold/20 transition-all">
        <div class="flex justify-between items-start">
          <div>
            <h5 class="font-outfit font-bold text-xs text-slate-800 dark:text-white">${exp.name}</h5>
            <span class="text-[9px] text-slate-400 font-semibold uppercase">${exp.company} • ${exp.role}</span>
          </div>
          <span class="text-[9px] text-slate-400">${exp.date}</span>
        </div>
        <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">${exp.text}</p>
      </div>
    `);
  });
}

// Experience Add Modal Simulator
document.getElementById('add-experience-btn')?.addEventListener('click', () => {
  const name = prompt("Enter your name:");
  if (!name) return;
  const company = prompt("Enter recruiting company:");
  const role = prompt("Enter role designation:");
  const text = prompt("Describe your interview rounds & advice:");
  
  if (name && company && role && text) {
    db.experiences.unshift({
      id: Date.now(),
      name,
      company,
      role,
      text,
      date: "Recent"
    });
    localStorage.setItem('psg_legacy_db', JSON.stringify(db));
    renderExperiences();
    addLog(`New interview experience review added for ${company}.`);
  }
});

// Placement Readiness Calculator
document.getElementById('calculate-readiness-btn')?.addEventListener('click', () => {
  const gpaVal = parseFloat(document.getElementById('readiness-gpa').value);
  const projVal = parseInt(document.getElementById('readiness-projects').value);
  const track = document.getElementById('readiness-track').value;
  
  if (isNaN(gpaVal) || isNaN(projVal)) {
    alert("Please fill out both GPA and Projects fields to check score.");
    return;
  }
  
  // Calculate weighted mock readiness score out of 100
  let gpaComponent = (gpaVal / 10) * 50; // Max 50
  let projectComponent = Math.min((projVal / 4) * 30, 30); // Max 30
  let baseScore = Math.round(gpaComponent + projectComponent + 20); // Base + aptitude buffer
  let finalScore = Math.min(baseScore, 100);
  
  const resultsContainer = document.getElementById('readiness-results-container');
  resultsContainer.classList.remove('hidden');
  
  let resultText = "";
  let badgeColor = "";
  if (finalScore >= 85) {
    resultText = "Excellent Standings! You are ready for high-tier corporate hackathons and premium recruiter intakes.";
    badgeColor = "text-green-500";
  } else if (finalScore >= 65) {
    resultText = "Good Standing. Refine your DSA concepts and write 1 additional full-stack project to reach premium tiers.";
    badgeColor = "text-amber-500";
  } else {
    resultText = "Action Required. Build standard programming skills and complete fundamental portfolio workloads.";
    badgeColor = "text-rose-500";
  }
  
  resultsContainer.innerHTML = `
    <div class="flex flex-col items-center justify-center text-center space-y-4 animate-scale">
      <h5 class="text-xs uppercase tracking-widest font-bold text-slate-400">Analysis Complete</h5>
      <div class="w-24 h-24 rounded-full border-4 border-dashed border-psg-gold flex items-center justify-center">
        <span class="text-3xl font-outfit font-black ${badgeColor}">${finalScore}%</span>
      </div>
      <div>
        <h4 class="font-outfit font-bold text-sm text-slate-700 dark:text-white">Track Profile: ${track.toUpperCase()}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md leading-relaxed">${resultText}</p>
      </div>
      <div class="w-full text-left space-y-2 mt-2 border-t border-slate-200/50 dark:border-white/5 pt-4 text-[11px]">
        <p class="font-bold text-slate-700 dark:text-slate-300">Recommended Next Steps:</p>
        <ul class="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
          <li>Complete the Placement Prep Roadmap Phase ${finalScore < 65 ? '1' : finalScore < 85 ? '2' : '3'}.</li>
          <li>Register for upcoming mock coding webinars inside the Alumni portal.</li>
        </ul>
      </div>
    </div>
  `;
  addLog(`Placement readiness checker calculated profile score: ${finalScore}%`);
});

// Render Placements feed initially
renderExperiences();

// -------------------------------------------------------------
// 6. Alumni Network Directories
// -------------------------------------------------------------
const alumniData = [
  { name: "Karthik Ramasamy", cat: "entrepreneur", role: "CEO & Co-founder", company: "ScaleFast AI", loc: "Coimbatore / SF", desc: "Builds automation platforms handling millions of cloud requests. Actively incubates PSG MCA student models.", image: "K" },
  { name: "Meera Nair", cat: "tech", role: "Staff Software Engineer", company: "Google", loc: "San Francisco", desc: "Leads engineering for next-gen Search backend pipelines. Expert in distributed computing systems.", image: "M" },
  { name: "Dr. Anand Raj", cat: "tech", role: "Scientist & PostDoc Fellow", company: "MIT Chemical Sciences", loc: "Boston", desc: "Researching biodegradable graphene battery structures. Multiple international publications.", image: "A" },
  { name: "Gautham Vasudev", cat: "art", role: "Film Director & Lyricist", company: "South India Cinema", loc: "Chennai", desc: "Acclaimed filmmaker known for romantic dramas and crime thrillers. Alumnus of Commerce department.", image: "G" },
  { name: "Suresh Pillai", cat: "corporate", role: "Managing Director", company: "ICICI Bank Operations", loc: "Mumbai", desc: "Manages consumer banking portfolio systems. Leads global fintech partnerships.", image: "S" }
];

function renderAlumni(filterCat = 'all', searchVal = '') {
  const grid = document.getElementById('alumni-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const filtered = alumniData.filter(al => {
    const matchesCat = filterCat === 'all' || al.cat === filterCat;
    const matchesSearch = al.name.toLowerCase().includes(searchVal.toLowerCase()) || 
                          al.company.toLowerCase().includes(searchVal.toLowerCase()) ||
                          al.role.toLowerCase().includes(searchVal.toLowerCase());
    return matchesCat && matchesSearch;
  });
  
  filtered.forEach(al => {
    grid.insertAdjacentHTML('beforeend', `
      <div class="glass p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-psg-gold/30 transition-all animate-scale">
        <div class="space-y-2">
          <div class="flex justify-between items-start">
            <div class="w-10 h-10 rounded-full bg-psg-blue text-white font-bold flex items-center justify-center text-xs border border-psg-gold">
              <span>${al.image}</span>
            </div>
            <span class="text-[9px] uppercase font-bold tracking-widest text-psg-gold bg-psg-blue/15 px-2 py-0.5 rounded-full">${al.loc}</span>
          </div>
          <div>
            <h4 class="font-outfit font-extrabold text-sm text-slate-800 dark:text-white leading-tight">${al.name}</h4>
            <p class="text-[10px] text-slate-400 font-semibold mt-0.5">${al.role} • ${al.company}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">${al.desc}</p>
          </div>
        </div>
        
        <div class="flex gap-2 pt-2 border-t border-slate-200/50 dark:border-white/5">
          <button onclick="alert('Successfully booked webinar attendance!')" class="flex-1 bg-psg-blue hover:bg-psg-lightblue text-white text-[10px] py-2 rounded-xl transition-all font-semibold">Book Webinar</button>
          <button onclick="alert('Mentorship match requested! We will pair you shortly.')" class="flex-1 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-[10px] py-2 rounded-xl transition-all border border-slate-200 dark:border-white/5">Request Mentoring</button>
        </div>
      </div>
    `);
  });
}

document.querySelectorAll('.alumni-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.alumni-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAlumni(btn.getAttribute('data-alumni-cat'), document.getElementById('alumni-search-input').value);
  });
});

document.getElementById('alumni-search-input')?.addEventListener('input', (e) => {
  const activeCat = document.querySelector('.alumni-filter.active').getAttribute('data-alumni-cat');
  renderAlumni(activeCat, e.target.value);
});

function renderWebinars() {
  const feed = document.getElementById('webinars-feed');
  if (!feed) return;
  
  feed.innerHTML = '';
  db.webinars.forEach(w => {
    feed.insertAdjacentHTML('beforeend', `
      <div class="glass p-3 rounded-xl border border-slate-200/50 dark:border-white/5 flex justify-between items-center gap-3">
        <div>
          <h5 class="font-outfit font-bold text-xs text-slate-800 dark:text-white leading-tight">${w.title}</h5>
          <p class="text-[9px] text-slate-400 mt-0.5">${w.speaker} • <span class="text-psg-gold font-semibold">${w.time}</span></p>
        </div>
        <button onclick="alert('Registered successfully!')" class="bg-psg-blue/10 dark:bg-white/5 hover:bg-psg-blue hover:text-white text-psg-blue dark:text-psg-gold text-[10px] font-bold px-3 py-1.5 rounded-lg border border-psg-gold/15 shrink-0 transition-colors">Join</button>
      </div>
    `);
  });
}

document.getElementById('mentorship-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const topic = document.getElementById('mentor-topic').value;
  const year = document.getElementById('student-year').value;
  const details = document.getElementById('mentor-details').value;
  
  if (!details) {
    alert("Please provide short details for your mentorship request.");
    return;
  }
  
  alert(`Mentorship matching request submitted! You will be notified when an alumnus mentor in the ${topic} field reviews your request.`);
  addLog(`New student mentorship request filed: Topic=${topic}, Year=${year}.`);
  document.getElementById('mentorship-form').reset();
});

// Render Alumni initially
renderAlumni();
renderWebinars();

// -------------------------------------------------------------
// 7. Faculty & Research Databases
// -------------------------------------------------------------
const facultyPublications = [
  { title: "Optimizing cloud workload distributions using multi-layered heuristic nodes clustering", journal: "IEEE Transactions on Cloud Services, 2024", author: "Dr. R. Kannan", field: "cloud computing AI workload nodes" },
  { title: "Green synthesis of super-capacitor carbon sheets using coconut shell biomass", journal: "Journal of Sustainable Chemistry, 2025", author: "Dr. S. Priya", field: "chemistry bio-tech green energy biomass" },
  { title: "Sentiment indexing volatility correlation models on FinTech consumer wallets in South India", journal: "Asian Banking Journal, 2023", author: "Prof. V. Ashok", field: "commerce finance consumer fintech" }
];

function renderFacultyResearch(searchVal = '') {
  const container = document.getElementById('faculty-publications-list');
  if (!container) return;
  
  container.innerHTML = '';
  
  const filtered = facultyPublications.filter(pub => {
    return pub.title.toLowerCase().includes(searchVal.toLowerCase()) || 
           pub.author.toLowerCase().includes(searchVal.toLowerCase()) ||
           pub.field.toLowerCase().includes(searchVal.toLowerCase());
  });
  
  filtered.forEach(pub => {
    container.insertAdjacentHTML('beforeend', `
      <div class="glass p-4 rounded-xl border border-slate-200/50 dark:border-white/5 space-y-2 hover:border-psg-gold/20 transition-all animate-scale">
        <span class="text-[9px] font-bold text-psg-gold uppercase tracking-wider">${pub.journal}</span>
        <h5 class="font-outfit font-extrabold text-xs text-slate-800 dark:text-white leading-snug">${pub.title}</h5>
        <div class="flex justify-between items-center text-[10px] text-slate-400">
          <span>Author: <span class="font-semibold text-slate-700 dark:text-slate-300">${pub.author}</span></span>
          <button onclick="alert('Loading document preview (Simulator)...')" class="text-psg-blue dark:text-psg-gold font-semibold flex items-center gap-0.5">Read Paper <i data-lucide="chevron-right" class="w-3 h-3"></i></button>
        </div>
      </div>
    `);
  });
  lucide.createIcons();
}

document.getElementById('faculty-search')?.addEventListener('input', (e) => {
  renderFacultyResearch(e.target.value);
});

document.getElementById('faculty-connect-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const prof = document.getElementById('connect-prof').value;
  const topic = document.getElementById('connect-topic').value;
  const date = document.getElementById('connect-date').value;
  const time = document.getElementById('connect-time').value;
  
  if (!topic || !date) {
    alert("Please fill out all fields to schedule appointment.");
    return;
  }
  
  alert(`Appointment scheduled with ${prof} for ${date} at ${time}. Status: PENDING FACULTY CONFIRMATION.`);
  addLog(`Appointment request booked with ${prof} on topic: ${topic}.`);
  document.getElementById('faculty-connect-form').reset();
});

renderFacultyResearch();

// -------------------------------------------------------------
// 8. Achievements Wall & Certificate Engine
// -------------------------------------------------------------
function renderAchievementsWall() {
  const grid = document.getElementById('achievement-wall-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  // Show only approved achievements
  const approved = db.achievements.filter(ac => ac.approved);
  
  approved.forEach(ac => {
    grid.insertAdjacentHTML('beforeend', `
      <div class="glass p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-psg-gold/30 transition-all animate-scale">
        <div class="space-y-2">
          <div class="flex justify-between items-center">
            <span class="text-[9px] bg-psg-blue/15 text-psg-blue dark:text-psg-gold px-2 py-0.5 rounded font-bold uppercase">${ac.category}</span>
            <span class="text-[10px] text-slate-400">${ac.date}</span>
          </div>
          <h4 class="font-outfit font-extrabold text-sm text-slate-800 dark:text-white leading-tight">${ac.name}</h4>
          <span class="text-[9px] text-slate-400 font-bold uppercase block">${ac.department} Department</span>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">${ac.details}</p>
        </div>
      </div>
    `);
  });
}

document.getElementById('add-achievement-btn')?.addEventListener('click', () => {
  const name = prompt("Enter student name:");
  if (!name) return;
  const department = prompt("Enter department name:");
  const category = prompt("Enter category (e.g. Technical, Sports, Research, Cultural):");
  const details = prompt("Provide complete achievement details:");
  
  if (name && department && category && details) {
    // Add to database as PENDING (approved: false)
    db.achievements.unshift({
      id: Date.now(),
      name,
      department,
      category,
      details,
      date: "Recent",
      approved: false
    });
    localStorage.setItem('psg_legacy_db', JSON.stringify(db));
    alert("Achievement submitted successfully! It has been sent to the Admin approval queue.");
    addLog(`New student achievement submitted by ${name} (Pending approval).`);
    
    // Refresh admin queue if visible
    if (activeTab === 'admin') {
      initAdminPanel();
    }
  }
});

// Certificate Generator Logic
document.getElementById('generate-certificate-btn')?.addEventListener('click', () => {
  const nameInput = document.getElementById('certificate-name').value;
  const areaInput = document.getElementById('certificate-area').value;
  
  if (!nameInput) {
    alert("Please enter a name to generate the certificate.");
    return;
  }
  
  document.getElementById('cert-out-name').innerText = nameInput.toUpperCase();
  document.getElementById('cert-out-area').innerText = areaInput;
  
  document.getElementById('certificate-print-area').classList.remove('hidden');
  document.getElementById('certificate-print-trigger-container').classList.remove('hidden');
  
  addLog(`Digital certificate generated for: ${nameInput}`);
});

renderAchievementsWall();

// -------------------------------------------------------------
// 9. Innovation, Startups & MCA Project Repository
// -------------------------------------------------------------
function renderProjects(searchVal = '') {
  const container = document.getElementById('projects-list-feed');
  if (!container) return;
  
  container.innerHTML = '';
  
  const filtered = db.projects.filter(proj => {
    return proj.title.toLowerCase().includes(searchVal.toLowerCase()) || 
           proj.tech.toLowerCase().includes(searchVal.toLowerCase()) || 
           proj.desc.toLowerCase().includes(searchVal.toLowerCase());
  });
  
  filtered.forEach(proj => {
    container.insertAdjacentHTML('beforeend', `
      <div class="glass p-4 rounded-xl border border-slate-200/50 dark:border-white/5 space-y-2 hover:border-psg-gold/20 transition-all animate-scale">
        <div class="flex justify-between items-center">
          <span class="text-[9px] bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded font-bold uppercase">${proj.category}</span>
          <span class="text-[10px] text-slate-400 font-semibold">Author: ${proj.author}</span>
        </div>
        <h5 class="font-outfit font-extrabold text-sm text-slate-800 dark:text-white leading-snug">${proj.title}</h5>
        <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">${proj.desc}</p>
        <div class="flex justify-between items-center text-[10px] pt-1">
          <span class="font-mono text-psg-gold font-bold">${proj.tech}</span>
          <button onclick="alert('Loading full project repository (Simulator)...')" class="text-psg-blue dark:text-psg-gold font-semibold flex items-center gap-0.5">Explore Repo <i data-lucide="github" class="w-3 h-3"></i></button>
        </div>
      </div>
    `);
  });
  lucide.createIcons();
}

document.getElementById('project-repo-search')?.addEventListener('input', (e) => {
  renderProjects(e.target.value);
});

document.getElementById('project-upload-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('upload-title').value;
  const category = document.getElementById('upload-category').value;
  const tech = document.getElementById('upload-tech').value;
  const summary = document.getElementById('upload-summary').value;
  
  if (!title || !tech || !summary) {
    alert("Please fill out all project publication form fields.");
    return;
  }
  
  // Directly append to database for simulator demo
  db.projects.unshift({
    id: Date.now(),
    title,
    category,
    tech,
    author: currentUserRole === 'student' ? 'Sanjay Kumar' : 'Guest Student',
    desc: summary
  });
  localStorage.setItem('psg_legacy_db', JSON.stringify(db));
  
  alert("Project publication request received! It has been successfully processed and added to the repository database.");
  addLog(`New project uploaded: ${title}`);
  renderProjects();
  document.getElementById('project-upload-form').reset();
});

renderProjects();

// -------------------------------------------------------------
// 10. Campus Life & Event Registration Tickets
// -------------------------------------------------------------
function renderEvents() {
  const container = document.getElementById('events-calendar-list');
  if (!container) return;
  
  container.innerHTML = '';
  db.events.forEach(evt => {
    container.insertAdjacentHTML('beforeend', `
      <div class="glass p-4 rounded-xl border border-slate-200/50 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-psg-gold/20 transition-all animate-scale">
        <div>
          <span class="text-[9px] font-bold text-psg-gold uppercase tracking-wider">${evt.host}</span>
          <h5 class="font-outfit font-extrabold text-sm text-slate-800 dark:text-white leading-tight mt-0.5">${evt.title}</h5>
          <p class="text-[10px] text-slate-400 mt-1 flex items-center gap-2">
            <span>Date: ${evt.date}</span>
            <span>•</span>
            <span>Venue: ${evt.venue}</span>
            <span>•</span>
            <span>Time: ${evt.time}</span>
          </p>
        </div>
        <button onclick="claimEventTicket(${evt.id})" class="bg-psg-blue hover:bg-psg-lightblue text-white text-[10px] font-bold px-4 py-2 rounded-xl transition-all shadow-md shrink-0 border border-white/10">
          Claim Ticket
        </button>
      </div>
    `);
  });
}

function claimEventTicket(eventId) {
  const evt = db.events.find(e => e.id === eventId);
  if (!evt) return;
  
  const holderName = currentUserRole === 'guest' ? 'Guest Visitor' : currentUserRole === 'student' ? 'Sanjay Kumar' : 'Alok Sharma';
  
  document.getElementById('ticket-event-name').innerText = evt.title;
  document.getElementById('ticket-event-date').innerText = `${evt.date} | ${evt.venue}`;
  document.getElementById('ticket-holder').innerText = holderName;
  document.getElementById('ticket-id').innerText = `#PSG-EVT-${Math.floor(1000 + Math.random() * 9000)}`;
  
  document.getElementById('event-ticket-display').classList.remove('hidden');
  document.getElementById('ticket-help-text').classList.add('hidden');
  
  alert(`Ticket booked for ${evt.title}! Your entrance pass barcode has been generated below.`);
  addLog(`Event ticket generated for event: ${evt.title}`);
}

renderEvents();

// -------------------------------------------------------------
// 11. PSG Impact World Map Nodes
// -------------------------------------------------------------
const mapNodeData = {
  "Coimbatore": { count: "25,000+", sector: "Education, Manufacturing & Tech", startups: "45+", story: "The cradle of the institution, fostering thousands of researchers, local corporate leaders, and leading government officers in Tamil Nadu." },
  "San Francisco": { count: "5,000+", sector: "AI/ML, SaaS Platforms & VC", startups: "30+", story: "Over 5k graduates working in major Silicon Valley tech corporations or bootstrapping global automation projects." },
  "London": { count: "3,500+", sector: "Fintech, Investment Banking & Law", startups: "12+", story: "Graduates managing investment portfolios in London stock centers and advising multinational commercial legal firms." },
  "Singapore": { count: "2,800+", sector: "Global Supply Chain & Tech", startups: "15+", story: "A thriving alumni chapter managing logistics nodes and tech infrastructure hubs in Southeast Asia." },
  "Sydney": { count: "1,200+", sector: "Software Engineering & Telecom", startups: "8+", story: "Connecting researchers in universities and lead telecom software engineers in Australia." }
};

document.querySelectorAll('.map-node').forEach(node => {
  node.addEventListener('click', () => {
    const city = node.getAttribute('data-city');
    const info = mapNodeData[city];
    if (!info) return;
    
    document.getElementById('map-details-city').innerText = city;
    document.getElementById('map-details-count').innerText = info.count;
    document.getElementById('map-details-sector').innerText = info.sector;
    document.getElementById('map-details-startups').innerText = info.startups;
    document.getElementById('map-details-story').innerText = `"${info.story}"`;
    
    addLog(`Clicked world map node: ${city}`);
  });
});

// -------------------------------------------------------------
// 12. AI Suite - Career Mentor & chat logic
// -------------------------------------------------------------
const aiMentorResponses = [
  "Welcome! I am your PSG CAS AI Career Mentor. I specialize in placement recommendations and tech roadmap development. What are your career interests?",
  "For software placements, focus heavily on DSA (Graphs, Dynamic Programming) and database design. Have you built any full-stack React projects yet?",
  "If you are looking at finance, study financial analysis models, SQL queries, and basic statistical data visualization using Python.",
  "Outstanding choice! For academic research, Dr. R. Kannan is currently hosting research projects in cloud systems. Check out his spotlight profile in the Faculty portal."
];

let careerMentorLog = [
  { sender: 'ai', text: "Hello! I am your simulated AI Career Mentor. Tell me your major or key technology interest to generate career path recommendations." }
];

function renderAIChatLogs() {
  const container = document.getElementById('ai-chat-logs');
  if (!container) return;
  
  container.innerHTML = '';
  careerMentorLog.forEach(msg => {
    const isAi = msg.sender === 'ai';
    const bubbleClass = isAi 
      ? 'bg-psg-blue/15 dark:bg-white/5 text-slate-700 dark:text-slate-200 self-start mr-10 rounded-2xl rounded-tl-none border border-slate-200/50 dark:border-white/5' 
      : 'bg-psg-blue text-white self-end ml-10 rounded-2xl rounded-tr-none';
    
    container.insertAdjacentHTML('beforeend', `
      <div class="flex flex-col ${isAi ? 'items-start' : 'items-end'}">
        <div class="p-3 ${bubbleClass} max-w-[90%] leading-relaxed">
          <p>${msg.text}</p>
        </div>
      </div>
    `);
  });
  
  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

document.getElementById('ai-chat-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  const text = input.value.trim();
  if (!text) return;
  
  // Add user text
  careerMentorLog.push({ sender: 'user', text });
  input.value = '';
  renderAIChatLogs();
  
  // Mock AI response delay
  setTimeout(() => {
    let reply = "I see you're interested in that! Based on our curriculum history, I recommend talking to the Alumni webinar mentors or exploring the project repository to see past tech architectures.";
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('react') || lowerText.includes('frontend') || lowerText.includes('web')) {
      reply = "For React development, learn: JavaScript ES6 fundamentals, state hooks, routing, and Tailwind. Study 'Decentralized Academic Credentials' project in the Innovation Hub.";
    } else if (lowerText.includes('dsa') || lowerText.includes('placement') || lowerText.includes('interview')) {
      reply = "Goldman Sachs and Microsoft visit campus regularly. Practice: 1. Trees and graphs. 2. System design basics. 3. SQL indices. Solve questions on LeetCode/HackerRank.";
    } else if (lowerText.includes('research') || lowerText.includes('chemistry') || lowerText.includes('phd')) {
      reply = "Dr. S. Priya is doing research on biomass supercapacitors. I recommend booking an appointment slot in the Faculty Excellence portal to discuss collaborations.";
    }
    
    careerMentorLog.push({ sender: 'ai', text: reply });
    renderAIChatLogs();
    addLog(`AI Career Mentor processed query: "${text.substring(0,25)}..."`);
  }, 800);
});

// Render AI Mentor initially
renderAIChatLogs();

// Success Path Predictor Game Logic
const predictorSteps = {
  start: {
    question: "Select your primary interest sector:",
    choices: [
      { text: "Writing code & building web applications", next: "tech" },
      { text: "Managing businesses & founding startups", next: "business" },
      { text: "Scientific papers & discovery research", next: "research" }
    ]
  },
  tech: {
    question: "Do you prefer backend databases or frontend layouts?",
    choices: [
      { text: "Fast backend servers & database modeling", next: "backend_path" },
      { text: "Stunning user interface interactions & CSS layouts", next: "frontend_path" }
    ]
  },
  business: {
    question: "Do you have a product development background?",
    choices: [
      { text: "Yes, I build software prototypes", next: "startup_founder" },
      { text: "No, I focus on market analysis and finance", next: "corporate_manager" }
    ]
  },
  research: {
    question: "Which domain interests you most?",
    choices: [
      { text: "Bio-Sciences and Chemistry research", next: "phd_bio" },
      { text: "Computer engineering and AI/ML algorithms", next: "phd_ai" }
    ]
  },
  // Paths results
  backend_path: { isResult: true, title: "Backend Systems Architect", desc: "Recommended MCA or MSc Computer Science path. Target databases (MySQL, MongoDB) and API development. Reach out to Meera Nair (Google) for mentorship." },
  frontend_path: { isResult: true, title: "UI/UX & Frontend Engineer", desc: "Focus on React.js, Tailwind, and graphic wireframing. Participate in technical club website design campaigns." },
  startup_founder: { isResult: true, title: "Tech Co-founder (Startup Incubator)", desc: "Build prototype models, submit to the E-cell Sandbox bootcamp, and apply for the ₹25 Lakhs pre-seed incubation program." },
  corporate_manager: { isResult: true, title: "Fintech Business Analyst", desc: "Recommended BCom / MCom or Management streams. Study portfolio charts and financial analytics." },
  phd_bio: { isResult: true, title: "Biological Research Scientist", desc: "Connect with Dr. S. Priya to collaborate on supercapacitor biomass papers. Prepare for CSIR NET examinations." },
  phd_ai: { isResult: true, title: "AI/ML Algorithm Researcher", desc: "Focus on neural networks, linear algebra, and data clustering models. Read publications from Dr. R. Kannan." }
};

let currentPredictorNode = "start";

function renderPredictorStep() {
  const container = document.getElementById('predictor-game-container');
  if (!container) return;
  
  const step = predictorSteps[currentPredictorNode];
  
  if (step.isResult) {
    container.innerHTML = `
      <div class="space-y-4 animate-scale">
        <div class="w-12 h-12 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mx-auto border border-green-500/20">
          <i data-lucide="check" class="w-6 h-6"></i>
        </div>
        <div>
          <h4 class="font-outfit font-black text-lg text-slate-800 dark:text-white">${step.title}</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">${step.desc}</p>
        </div>
        <button id="reset-predictor-btn" class="bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-semibold px-4 py-2 rounded-xl transition-all border border-slate-200 dark:border-white/5 mt-4">Restart Predictor</button>
      </div>
    `;
    
    document.getElementById('reset-predictor-btn').addEventListener('click', () => {
      currentPredictorNode = "start";
      renderPredictorStep();
    });
  } else {
    let choicesHtml = step.choices.map((c, i) => `
      <button class="predictor-choice-btn w-full text-left bg-white/50 dark:bg-white/5 hover:bg-psg-blue hover:text-white border border-slate-200 dark:border-white/10 rounded-xl p-3 text-xs transition-colors font-medium text-slate-700 dark:text-slate-200" data-next="${c.next}">
        ${c.text}
      </button>
    `).join('');
    
    container.innerHTML = `
      <div class="space-y-4 animate-scale">
        <h5 class="text-xs font-bold uppercase tracking-wider text-slate-400">Path Analyzer</h5>
        <h4 class="font-outfit font-bold text-sm text-slate-700 dark:text-white leading-relaxed mb-4">${step.question}</h4>
        <div class="space-y-2">
          ${choicesHtml}
        </div>
      </div>
    `;
    
    document.querySelectorAll('.predictor-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPredictorNode = btn.getAttribute('data-next');
        renderPredictorStep();
      });
    });
  }
  lucide.createIcons();
}

renderPredictorStep();

// -------------------------------------------------------------
// 13. Prospective Portal Department Matching
// -------------------------------------------------------------
const matchesData = {
  "coding": { course: "MCA / MSc Computer Science / BSc IT", details: "Best fit for tech placements, code competitions, startup sandbox bootcamps, and joining the Coding Club." },
  "finance": { course: "BCom Financial Technology / BBA / MBA", details: "Excellent for careers in banking, stock analytics, asset management, corporate audits, and business planning." },
  "science": { course: "BSc Biotechnology / BSc Chemistry / MSc Physics", details: "Ideal for laboratory research, environmental chemistry, bio-tech research publications, and patent planning." },
  "arts": { course: "BA Literature / MA Journalism / BFA", details: "Fosters creative journalism, advertising copywriting, editorial leadership, literature debate championships." }
};

function renderDepartmentMatch(matchKey = 'coding') {
  const container = document.getElementById('matched-results-container');
  if (!container) return;
  
  const m = matchesData[matchKey];
  container.innerHTML = `
    <div class="space-y-3 animate-scale">
      <h4 class="font-outfit font-black text-lg text-psg-blue dark:text-psg-gold">${m.course}</h4>
      <p class="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">${m.details}</p>
      <div class="pt-3 flex justify-center gap-3">
        <button onclick="alert('Program syllabus download simulation initiated.')" class="bg-psg-blue hover:bg-psg-lightblue text-white text-[11px] font-semibold px-4 py-2 rounded-xl transition-all shadow-md">Download Syllabus</button>
        <button onclick="document.querySelector('[data-tab=ai]').click();" class="bg-white/10 text-slate-600 dark:text-white hover:bg-white/20 border border-slate-200 dark:border-white/20 text-[11px] font-semibold px-4 py-2 rounded-xl transition-all">Ask AI Mentor</button>
      </div>
    </div>
  `;
}

document.querySelectorAll('.match-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.match-chip').forEach(b => b.classList.remove('active', 'bg-psg-blue', 'text-white'));
    btn.classList.add('active');
    renderDepartmentMatch(btn.getAttribute('data-match'));
  });
});

renderDepartmentMatch('coding');

// -------------------------------------------------------------
// 14. Admin Panel & Analytics Dashboard
// -------------------------------------------------------------
let engagementChart = null;

function initAdminPanel() {
  const permissionBlock = document.getElementById('admin-permission-block');
  const mainDashboard = document.getElementById('admin-main-dashboard');
  const userRoleLabel = document.getElementById('current-user-role-label');
  
  userRoleLabel.innerText = currentUserRole.toUpperCase();
  
  if (currentUserRole !== 'admin') {
    permissionBlock.classList.remove('hidden');
    mainDashboard.classList.add('hidden');
    return;
  }
  
  permissionBlock.classList.add('hidden');
  mainDashboard.classList.remove('hidden');
  
  renderAdminAchievementsQueue();
  renderAdminLogs();
  initEngagementChart();
}

function initEngagementChart() {
  const ctx = document.getElementById('admin-engagement-chart');
  if (!ctx) return;
  
  if (engagementChart) {
    engagementChart.destroy();
  }
  
  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 51, 102, 0.05)';
  const labelColor = isDark ? '#94a3b8' : '#64748b';
  
  engagementChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['MCA', 'BSc CS', 'Chemistry', 'Commerce', 'Literature'],
      datasets: [
        {
          label: 'Student Projects Published',
          data: [18, 14, 8, 5, 4],
          backgroundColor: '#00509d',
          borderRadius: 8
        },
        {
          label: 'Alumni Webinars Conducted',
          data: [12, 10, 5, 8, 3],
          backgroundColor: '#D4AF37',
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: labelColor, font: { family: 'Outfit', size: 10 } }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: labelColor, font: { family: 'Inter', size: 10 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: labelColor, font: { family: 'Inter', size: 10 } }
        }
      }
    }
  });
}

function renderAdminAchievementsQueue() {
  const container = document.getElementById('admin-achievements-queue');
  if (!container) return;
  
  container.innerHTML = '';
  
  // Show only unapproved achievements
  const pending = db.achievements.filter(ac => !ac.approved);
  
  if (pending.length === 0) {
    container.innerHTML = '<div class="text-xs text-slate-400 italic text-center py-4">No pending achievements in queue.</div>';
    return;
  }
  
  pending.forEach(ac => {
    container.insertAdjacentHTML('beforeend', `
      <div class="glass p-3 rounded-xl border border-slate-200/50 dark:border-white/5 flex justify-between items-start gap-4">
        <div class="space-y-1.5 flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-[9px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-bold uppercase">${ac.category}</span>
            <span class="text-[10px] text-slate-700 dark:text-slate-300 font-bold truncate">${ac.name}</span>
          </div>
          <p class="text-[10px] text-slate-500 dark:text-slate-400 leading-normal truncate">${ac.details}</p>
        </div>
        <div class="flex gap-1 shrink-0">
          <button onclick="approveAchievement(${ac.id})" class="bg-green-500 hover:bg-green-600 text-white text-[9px] font-bold px-2.5 py-1.5 rounded-lg">Approve</button>
          <button onclick="rejectAchievement(${ac.id})" class="bg-rose-500 hover:bg-rose-600 text-white text-[9px] font-bold px-2.5 py-1.5 rounded-lg">Reject</button>
        </div>
      </div>
    `);
  });
}

function approveAchievement(id) {
  const idx = db.achievements.findIndex(ac => ac.id === id);
  if (idx !== -1) {
    db.achievements[idx].approved = true;
    localStorage.setItem('psg_legacy_db', JSON.stringify(db));
    alert("Achievement approved successfully! Added to glory wall.");
    addLog(`Approved student achievement: ID=${id}`);
    renderAdminAchievementsQueue();
    renderAchievementsWall();
  }
}

function rejectAchievement(id) {
  const idx = db.achievements.findIndex(ac => ac.id === id);
  if (idx !== -1) {
    const name = db.achievements[idx].name;
    db.achievements.splice(idx, 1);
    localStorage.setItem('psg_legacy_db', JSON.stringify(db));
    alert("Achievement rejected and deleted.");
    addLog(`Rejected/Deleted student achievement from queue: Name=${name}`);
    renderAdminAchievementsQueue();
  }
}

function renderAdminLogs() {
  const container = document.getElementById('admin-system-logs');
  if (!container) return;
  
  container.innerHTML = '';
  db.logs.forEach(log => {
    container.insertAdjacentHTML('beforeend', `
      <div class="flex gap-2">
        <span class="text-slate-500 select-none">[${log.time}]</span>
        <span>${log.text}</span>
      </div>
    `);
  });
}

document.getElementById('admin-placement-stat-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const highest = parseFloat(document.getElementById('admin-highest-package').value);
  const avg = parseFloat(document.getElementById('admin-avg-package').value);
  
  if (isNaN(highest) || isNaN(avg)) {
    alert("Please fill out correct numerical stats.");
    return;
  }
  
  db.placementStats.highestPackage = highest;
  db.placementStats.avgPackage = avg;
  localStorage.setItem('psg_legacy_db', JSON.stringify(db));
  
  alert("Placement statistics updated! Check placement charts in the Placements tab.");
  addLog(`Updated placement statistics overrides: Highest=${highest} LPA, Avg=${avg} LPA.`);
  
  // Reload placements chart if visible
  if (activeTab === 'placements') {
    initPlacementCharts();
  }
});

// Initialize logs initially
renderAdminLogs();

// -------------------------------------------------------------
// 15. FLOATING AI CHAT BOT WIDGET LOGIC
// -------------------------------------------------------------
const chatbotResponses = {
  welcome: "Hello! I'm your PSG CAS Campus Assistant. How can I help you regarding courses, placements, departments, or history today?",
  default: "That's a great question! For detailed program fees, courses syllabuses, or exam schedules, please visit the prospective portal or talk to the AI Career Mentor in the main panel.",
  placements: "PSG College of Arts & Science holds an exceptional placement record with 96.8% placement rate. Companies like Microsoft, Amazon, Goldman Sachs, TCS, and Cognizant recruit from our campus. The highest salary package reached 42.5 LPA.",
  mca: "The Master of Computer Applications (MCA) is a premier 2-year program famous for high hackathon participation, startup incubations, and great placements. Head of Department is Dr. R. Kannan.",
  history: "PSG CAS was established in 1947 in Coimbatore, and has been nurturing change-makers for 79 years. It received academic autonomy in 1978 and NAAC A++ accreditation in 2022.",
  alumni: "We have over 80,000+ alumni globally, including CEOs of major banks, actors, novelists, and scientists at MIT. Explore the Alumni tab to connect with mentors."
};

let chatbotMessages = [
  { sender: 'ai', text: chatbotResponses.welcome }
];

const toggleChatbotBtn = document.getElementById('toggle-chatbot-btn');
const chatbotBox = document.getElementById('chatbot-box');
const closeChatbotBtn = document.getElementById('close-chatbot-btn');
const chatbotLogs = document.getElementById('chatbot-logs');
const chatbotInputForm = document.getElementById('chatbot-input-form');
const chatbotInput = document.getElementById('chatbot-input');

toggleChatbotBtn.addEventListener('click', () => {
  chatbotBox.classList.toggle('hidden');
  renderChatbotLogs();
  addLog("Toggled floating chatbot widget");
});

closeChatbotBtn.addEventListener('click', () => {
  chatbotBox.classList.add('hidden');
});

function renderChatbotLogs() {
  chatbotLogs.innerHTML = '';
  chatbotMessages.forEach(msg => {
    const isAi = msg.sender === 'ai';
    const bubbleClass = isAi 
      ? 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 self-start mr-8 rounded-2xl rounded-tl-none border border-slate-200/50 dark:border-white/5' 
      : 'bg-psg-blue text-white self-end ml-8 rounded-2xl rounded-tr-none';
    
    chatbotLogs.insertAdjacentHTML('beforeend', `
      <div class="flex flex-col ${isAi ? 'items-start' : 'items-end'}">
        <div class="p-2.5 ${bubbleClass} leading-normal">
          <p>${msg.text}</p>
        </div>
      </div>
    `);
  });
  chatbotLogs.scrollTop = chatbotLogs.scrollHeight;
}

chatbotInputForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatbotInput.value.trim();
  if (!text) return;
  
  chatbotMessages.push({ sender: 'user', text });
  chatbotInput.value = '';
  renderChatbotLogs();
  
  setTimeout(() => {
    let reply = chatbotResponses.default;
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('placement') || lowerText.includes('salary') || lowerText.includes('package') || lowerText.includes('recru')) {
      reply = chatbotResponses.placements;
    } else if (lowerText.includes('mca') || lowerText.includes('computer')) {
      reply = chatbotResponses.mca;
    } else if (lowerText.includes('history') || lowerText.includes('establish') || lowerText.includes('1947') || lowerText.includes('year')) {
      reply = chatbotResponses.history;
    } else if (lowerText.includes('alumni') || lowerText.includes('mentor') || lowerText.includes('network')) {
      reply = chatbotResponses.alumni;
    }
    
    chatbotMessages.push({ sender: 'ai', text: reply });
    renderChatbotLogs();
    addLog(`Chatbot processed query: "${text.substring(0, 20)}..."`);
  }, 600);
});

// Render chatbot log initially
renderChatbotLogs();

// -------------------------------------------------------------
// 16. BACKGROUND FLOATING PARTICLES VISUALS
// -------------------------------------------------------------
function generateParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;
  
  const count = window.innerWidth < 768 ? 10 : 25;
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 4 + 2;
    const top = Math.random() * 100;
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.top = `${top}%`;
    p.style.left = `${left}%`;
    p.style.animation = `float ${duration}s ease-in-out infinite`;
    
    container.appendChild(p);
  }
}
generateParticles();
addLog("Visual background nodes loaded.");
