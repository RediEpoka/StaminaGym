// auth.js — Thin bridge between JS and ASP.NET Identity

// Check if user is logged in by calling a lightweight API endpoint
async function getCurrentUser() {
    try {
        const res = await fetch('/api/auth/me');
        if (!res.ok) return null;
        return await res.json(); // { email, name }
    } catch {
        return null;
    }
}

// Require login — redirects to Identity login if not authenticated
async function requireLogin(message) {
    const user = await getCurrentUser();
    if (!user) {
        alert(message || '⚠️ Please log in to use this feature.');
        window.location.href = '/Identity/Account/Login';
        return false;
    }
    return true;
}

// Add a booking via API
async function addBooking(booking) {
    const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
    });
    return res.ok;
}

// Get bookings for current user
async function getMyBookings() {
    const res = await fetch('/api/bookings');
    if (!res.ok) return [];
    return await res.json();
}

// Add a purchase via API
async function addPurchase(item) {
    const res = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
    });
    return res.ok;
}

// Get purchases for current user
async function getMyPurchases() {
    const res = await fetch('/api/purchases');
    if (!res.ok) return [];
    return await res.json();
}

// initNavAuth is no longer needed — _Layout.cshtml handles it
function initNavAuth() { }