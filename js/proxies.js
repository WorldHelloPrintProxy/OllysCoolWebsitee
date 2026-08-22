// ========================================
// OLLYSCOOLWEBSITE - PROXIES SCRIPT
// ========================================
//
// This script handles proxy button clicks.
// Add your proxy URLs in the PROXY_URLS object below.
// ========================================

// PROXY CONFIGURATION
// ========================================
// Add your actual proxy URLs here
const PROXY_URLS = {
    space: '', // Add Space Proxy URL here (e.g., 'https://your-space-proxy.com')
    interstellar: '' // Add Interstellar Proxy URL here (e.g., 'https://your-interstellar-proxy.com')
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    setupProxyButtons();
});

// ========================================
// SET UP PROXY BUTTON CLICK HANDLERS
// ========================================
function setupProxyButtons() {
    const proxyButtons = document.querySelectorAll('.proxy-button');

    proxyButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();

            const proxyType = this.getAttribute('data-proxy');
            const proxyUrl = PROXY_URLS[proxyType];

            if (proxyUrl && proxyUrl !== '') {
                // Open proxy in current window
                window.location.href = proxyUrl;

                // OR open in new tab (uncomment the line below and comment the line above)
                // window.open(proxyUrl, '_blank');
            } else {
                // No URL configured yet
                alert(`${capitalize(proxyType)} Proxy URL not configured yet.\n\nPlease add the URL in js/proxies.js file.`);
            }
        });

        // Add hover effect with info
        button.addEventListener('mouseenter', function() {
            const proxyType = this.getAttribute('data-proxy');
            console.log(`Hovering over ${capitalize(proxyType)} Proxy`);
        });
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ========================================
// OPTIONAL: Add keyboard navigation
// ========================================
document.addEventListener('keydown', function(event) {
    // Press '1' for Space Proxy
    if (event.key === '1') {
        const spaceButton = document.querySelector('[data-proxy="space"]');
        if (spaceButton) spaceButton.click();
    }

    // Press '2' for Interstellar Proxy
    if (event.key === '2') {
        const interstellarButton = document.querySelector('[data-proxy="interstellar"]');
        if (interstellarButton) interstellarButton.click();
    }
});