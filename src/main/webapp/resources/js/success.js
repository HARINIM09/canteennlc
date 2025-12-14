document.addEventListener('DOMContentLoaded', () => {
    // Guard: if user is not logged in, bounce back to login
    const loggedIn = sessionStorage.getItem('cm_logged_in') === 'true';
    if (!loggedIn) {
        window.location.href = 'index.html';
        return;
    }

    // Optional focus management for accessibility
    const homeLink = document.getElementById('homeLink');
    if (homeLink) {
        homeLink.focus();
    }
});

