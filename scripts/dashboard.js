// ─── DASHBOARD.JS ───

let authScreen, dashboardScreen, loginError, signupError;

window.addEventListener('DOMContentLoaded', () => {
  authScreen      = document.getElementById('auth-screen');
  dashboardScreen = document.getElementById('dashboard-screen');
  loginError      = document.getElementById('login-error');
  signupError     = document.getElementById('signup-error');

  initNavAuth();

  const user = getCurrentUser();
  if (user) showDashboard(user);
});

function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('form-login').style.display  = isLogin ? 'flex' : 'none';
  document.getElementById('form-signup').style.display = isLogin ? 'none' : 'flex';
  document.getElementById('tab-login').classList.toggle('active', isLogin);
  document.getElementById('tab-signup').classList.toggle('active', !isLogin);
  loginError.style.display  = 'none';
  signupError.style.display = 'none';
}

function handleSignup(e) {
  e.preventDefault();
  const name     = document.getElementById('signup-name').value.trim();
  const email    = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const plan     = document.getElementById('signup-plan').value;
  const goal     = document.getElementById('signup-goal').value;
  const phone    = document.getElementById('signup-phone').value.trim();
  const location = document.getElementById('signup-location').value.trim();

  if (name.length < 2)                          return showError(signupError, '❌ Please enter your full name.');
  if (!email.includes('@') || !email.includes('.')) return showError(signupError, '❌ Please enter a valid email.');
  if (password.length < 6)                      return showError(signupError, '❌ Password must be at least 6 characters.');
  if (!/[A-Z]/.test(password))                  return showError(signupError, '❌ Password must contain an uppercase letter.');
  if (!/[0-9]/.test(password))                  return showError(signupError, '❌ Password must contain a number.');
  if (!plan)                                    return showError(signupError, '❌ Please select a membership plan.');
  if (!goal)                                    return showError(signupError, '❌ Please select a fitness goal.');
  if (phone.length < 6)                         return showError(signupError, '❌ Please enter a valid phone number.');
  if (location.length < 2)                      return showError(signupError, '❌ Please enter your location.');

  const success = registerUser({ name, email, password, plan, goal, phone, location });
  if (!success) return showError(signupError, '❌ This email is already registered.');

  switchTab('login');
  loginError.style.display = 'block';
  loginError.style.color   = '#4ade80';
  loginError.textContent   = '✅ Account created! Sign in now.';
  document.getElementById('login-email').value = email;
}

function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!loginUser(email, password)) {
    return showError(loginError, '❌ Invalid email or password.');
  }
  showDashboard(getCurrentUser());
}

function showDashboard(user) {
  authScreen.style.display      = 'none';
  dashboardScreen.style.display = 'flex';

  // Navbar
  const navJoin = document.getElementById('nav-join');
  const navUser = document.getElementById('nav-user');
  const navName = document.getElementById('nav-username');
  if (navJoin) navJoin.style.display = 'none';
  if (navUser) navUser.style.display = 'flex';
  if (navName) navName.textContent   = user.name.split(' ')[0];

  // Profile
  document.getElementById('profile-name').textContent     = user.name;
  document.getElementById('profile-email').textContent    = user.email;
  document.getElementById('profile-email-2').textContent  = user.email;
  document.getElementById('profile-goal').textContent     = user.goal     || 'Not set';
  document.getElementById('profile-plan').textContent     = user.plan     || 'Basic';
  document.getElementById('profile-since').textContent    = user.memberSince || 'N/A';
  document.getElementById('profile-badge').textContent    = user.plan     || 'Member';
  document.getElementById('profile-phone').textContent    = user.phone    || 'Not set';
  document.getElementById('profile-location').textContent = user.location || 'Not set';
  document.getElementById('profile-initials').textContent = user.name.split(' ').map(w => w[0]).join('').toUpperCase();

  // Membership
  document.getElementById('membership-plan').textContent  = user.plan     || 'Basic';
  document.getElementById('membership-since').textContent = user.memberSince || 'N/A';

  // Load user's actual data
  renderBookings();
  renderPurchases();
  renderWorkoutPlan();
  renderProgress();
  document.getElementById('profile-classes-attended').textContent = getMyBookings().length;
}

function handleLogout() {
  logoutUser();
  authScreen.style.display      = 'flex';
  dashboardScreen.style.display = 'none';
  const navJoin = document.getElementById('nav-join');
  const navUser = document.getElementById('nav-user');
  if (navJoin) navJoin.style.display = 'block';
  if (navUser) navUser.style.display = 'none';
}

function showSection(name, btn) {
  document.querySelectorAll('.dash-main > div').forEach(s => s.style.display = 'none');
  document.getElementById('section-' + name).style.display = 'block';
  document.querySelectorAll('.dash-nav-item').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ── Bookings ──
function renderBookings() {
  const list     = document.getElementById('bookings-list');
  if (!list) return;
  const bookings = getMyBookings();

  if (bookings.length === 0) {
    list.innerHTML = '<p style="color:var(--color-text-muted); padding:20px;">No bookings yet. Book a class or trainer session to get started!</p>';
    return;
  }

  list.innerHTML = bookings.map(b => `
    <div class="booking-card" id="booking-${b.id}">
      <div class="booking-info">
        <h4>${b.name}</h4>
        <p>${b.day} at ${b.time} &nbsp;·&nbsp; Trainer: ${b.trainer}</p>
      </div>
      <button class="btn-cancel" onclick="cancelBooking(${b.id})">Cancel</button>
    </div>
  `).join('');
}

function cancelBooking(id) {
  removeBooking(id);
  renderBookings();
}

// ── Purchases ──
function renderPurchases() {
  const list = document.getElementById('purchases-list');
  if (!list) return;
  const purchases = getMyPurchases();

  if (purchases.length === 0) {
    list.innerHTML = '<p style="color:var(--color-text-muted); padding:20px;">No purchases yet. Visit the store to get started!</p>';
    return;
  }

  list.innerHTML = purchases.map(p => `
    <div class="purchase-card">
      <div class="purchase-info">
        <h4>${p.name}</h4>
        <p>$${p.price} &nbsp;·&nbsp; ${p.purchasedAt}</p>
      </div>
    </div>
  `).join('');
}

function showError(el, msg) {
  el.textContent   = msg;
  el.style.display = 'block';
  el.style.color   = '#f97373';
}

// ── Render workout plan in dashboard ──
function renderWorkoutPlan() {
  const user = getCurrentUser();
  if (!user) return;

  const data  = getUserData(user.email);
  const plans = data.workoutPlans || [];

  const emptyEl    = document.getElementById('workout-empty');
  const selectorEl = document.getElementById('workout-selector');
  const selectEl   = document.getElementById('plan-select');
  const displayEl  = document.getElementById('dashboard-plan-display');

  if (!emptyEl || !displayEl) return;

  // No plans saved yet
  if (plans.length === 0) {
    emptyEl.style.display    = 'block';
    selectorEl.style.display = 'none';
    displayEl.innerHTML      = '';
    return;
  }

  emptyEl.style.display = 'none';

  // Populate dropdown if more than one plan
  if (plans.length > 1) {
    selectorEl.style.display = 'block';
    selectEl.innerHTML = plans.map((plan, i) =>
      `<option value="${i}">${plan.name} (${plan.date})</option>`
    ).join('');
    // Default to most recent
    selectEl.value = plans.length - 1;
  } else {
    selectorEl.style.display = 'none';
  }

  // Show most recent plan by default
  displayEl.innerHTML = plans[plans.length - 1].content;
}

// ── Load a specific plan from the dropdown ──
function loadSelectedPlan() {
  const user = getCurrentUser();
  if (!user) return;

  const data     = getUserData(user.email);
  const plans    = data.workoutPlans || [];
  const index    = parseInt(document.getElementById('plan-select').value);
  const displayEl = document.getElementById('dashboard-plan-display');

  if (plans[index]) displayEl.innerHTML = plans[index].content;
}

// ── Render all progress bars ──
function renderProgress() {
  const user = getCurrentUser();
  if (!user) return;

  const data      = getUserData(user.email);
  const bookings  = getMyBookings().length;
  const plans     = (data.workoutPlans || []).length;
  const purchases = (data.purchases   || []).length;

  // Plain stat counters
  document.getElementById('stat-classes').textContent   = bookings;
  document.getElementById('stat-plans').textContent     = plans;
  document.getElementById('stat-purchases').textContent = purchases;

  // Weight goal bar
  const wg = data.weightGoal;
  if (wg && wg.start && wg.current && wg.target) {
    const totalNeeded = wg.start - wg.target;
    const achieved    = wg.start - wg.current;
    const pct = totalNeeded <= 0 ? 100
              : Math.min(100, Math.max(0, Math.round((achieved / totalNeeded) * 100)));
    document.getElementById('prog-weight-bar').style.width = pct + '%';
    document.getElementById('prog-weight-pct').textContent = pct + '%';
    document.getElementById('prog-weight-sub').textContent = `${wg.current}kg → ${wg.target}kg`;
    document.getElementById('goal-weight-start').value     = wg.start;
    document.getElementById('goal-weight-current').value   = wg.current;
    document.getElementById('goal-weight-target').value    = wg.target;
  }

  // Strength goal bar
  const sg = data.strengthGoal;
  if (sg && sg.current && sg.target) {
    const pct = Math.min(100, Math.round((sg.current / sg.target) * 100));
    document.getElementById('prog-strength-bar').style.width = pct + '%';
    document.getElementById('prog-strength-pct').textContent = pct + '%';
    document.getElementById('prog-strength-sub').textContent =
      `${sg.exercise || 'Lift'}: ${sg.current}kg → ${sg.target}kg`;
    document.getElementById('goal-strength-exercise').value = sg.exercise || '';
    document.getElementById('goal-strength-current').value  = sg.current;
    document.getElementById('goal-strength-target').value   = sg.target;
  }
}

// ── Save weight goal ──
function saveWeightGoal() {
  const user = getCurrentUser();
  if (!user) return;

  const start   = parseFloat(document.getElementById('goal-weight-start').value);
  const current = parseFloat(document.getElementById('goal-weight-current').value);
  const target  = parseFloat(document.getElementById('goal-weight-target').value);
  const msg     = document.getElementById('weight-goal-msg');

  if (!start || !current || !target) {
    msg.textContent = '❌ Please fill in all three fields.';
    msg.style.color = 'red';
    return;
  }

  if (target >= start) {
    msg.textContent = '❌ Target weight must be lower than starting weight.';
    msg.style.color = 'red';
    return;
  }

  if (current > start) {
    msg.textContent = '❌ Current weight cannot be higher than starting weight.';
    msg.style.color = 'red';
    return;
  }

  const data      = getUserData(user.email);
  data.weightGoal = { start, current, target };
  saveUserData(user.email, data);

  msg.textContent = '✅ Weight goal saved!';
  msg.style.color = '#4ade80';
  renderProgress();
}

// ── Save strength goal ──
function saveStrengthGoal() {
  const user = getCurrentUser();
  if (!user) return;

  const exercise = document.getElementById('goal-strength-exercise').value.trim();
  const current  = parseFloat(document.getElementById('goal-strength-current').value);
  const target   = parseFloat(document.getElementById('goal-strength-target').value);
  const msg      = document.getElementById('strength-goal-msg');

  if (!current || !target) {
    msg.textContent = '❌ Please enter current and target 1RM.';
    msg.style.color = 'red';
    return;
  }

  if (current >= target) {
    msg.textContent = '❌ Target 1RM must be higher than your current 1RM.';
    msg.style.color = 'red';
    return;
  }

  const data        = getUserData(user.email);
  data.strengthGoal = { exercise, current, target };
  saveUserData(user.email, data);

  msg.textContent = '✅ Strength goal saved!';
  msg.style.color = '#4ade80';
  renderProgress();
}