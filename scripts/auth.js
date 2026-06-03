// ─── AUTH.JS — Central user management for StaminaGym ───

// ── Storage keys ──
const USERS_KEY   = 'sg_users';
const SESSION_KEY = 'sg_current';

// ── Get all registered users ──
function getAllUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// ── Save all users ──
function saveAllUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ── Get currently logged in user (full object) ──
function getCurrentUser() {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  return getAllUsers().find(u => u.email === email) || null;
}

// ── Log in ──
function loginUser(email, password) {
  const users = getAllUsers();
  const user  = users.find(u => u.email === email && u.password === password);
  if (!user) return false;
  localStorage.setItem(SESSION_KEY, email);
  return true;
}

// ── Register new user ──
function registerUser(data) {
  const users = getAllUsers();
  if (users.find(u => u.email === data.email)) return false; // already exists
  const today = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  users.push({
    name:        data.name,
    email:       data.email,
    password:    data.password,
    plan:        data.plan,
    goal:        data.goal,
    phone:       data.phone,
    location:    data.location,
    memberSince: today
  });
  saveAllUsers(users);
  // Create empty data profile for user
  saveUserData(data.email, { bookings: [], purchases: [], workout: [] });
  return true;
}

// ── Log out ──
function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

// ── Get user-specific data (bookings, purchases, workout) ──
function getUserData(email) {
  const key = 'sg_data_' + email;
  return JSON.parse(localStorage.getItem(key)) || { bookings: [], purchases: [], workout: [] };
}

// ── Save user-specific data ──
function saveUserData(email, data) {
  localStorage.setItem('sg_data_' + email, JSON.stringify(data));
}

// ── Add a booking for current user ──
function addBooking(booking) {
  const user = getCurrentUser();
  if (!user) return false;
  const data = getUserData(user.email);
  booking.id = Date.now();
  data.bookings.push(booking);
  saveUserData(user.email, data);
  return true;
}

// ── Remove a booking ──
function removeBooking(bookingId) {
  const user = getCurrentUser();
  if (!user) return;
  const data = getUserData(user.email);
  data.bookings = data.bookings.filter(b => b.id !== bookingId);
  saveUserData(user.email, data);
}

// ── Get bookings for current user ──
function getMyBookings() {
  const user = getCurrentUser();
  if (!user) return [];
  return getUserData(user.email).bookings;
}

// ── Add a purchase for current user ──
function addPurchase(item) {
  const user = getCurrentUser();
  if (!user) return false;
  const data = getUserData(user.email);
  item.id        = Date.now();
  item.purchasedAt = new Date().toLocaleDateString();
  data.purchases.push(item);
  saveUserData(user.email, data);
  return true;
}

// ── Get purchases for current user ──
function getMyPurchases() {
  const user = getCurrentUser();
  if (!user) return [];
  return getUserData(user.email).purchases;
}

// ── Require login — redirects to dashboard if not logged in ──
function requireLogin(message) {
  if (!getCurrentUser()) {
    alert(message || '⚠️ Please log in to use this feature.');
    window.location.href = 'dashboard.html';
    return false;
  }
  return true;
}

// ── Update navbar on every page based on login state ──
function initNavAuth() {
  const user    = getCurrentUser();
  const navJoin = document.getElementById('nav-join');
  const navUser = document.getElementById('nav-user');
  const navName = document.getElementById('nav-username');

  if (user && navJoin && navUser) {
    navJoin.style.display = 'none';
    navUser.style.display = 'flex';
    if (navName) navName.textContent = user.name.split(' ')[0];
  }
}