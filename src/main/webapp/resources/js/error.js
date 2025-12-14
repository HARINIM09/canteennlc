document.addEventListener('DOMContentLoaded', () => {
    // Clear any stale login flag on error to enforce fresh login
    sessionStorage.removeItem('cm_logged_in');

    // Focus the back-to-login link for quick retry
    const backLink = document.getElementById('backLoginLink');
    if (backLink) {
        backLink.focus();
    }
});




