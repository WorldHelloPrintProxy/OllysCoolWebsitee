// ========================================
// OLLYSCOOLWEBSITE - MAIN JAVASCRIPT
// ========================================
//
// This file handles basic interactions for the main landing page.
// Currently minimal, but ready for future enhancements.
// ========================================

// Wait for the DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    console.log('OllysCoolWebsite loaded successfully!');

    // Add smooth hover animations
    const buttons = document.querySelectorAll('.menu-button');

    buttons.forEach(button => {
        // Add ripple effect on click (optional enhancement)
        button.addEventListener('click', function(e) {
            console.log(`Navigating to: ${this.getAttribute('href')}`);
        });
    });

    // You can add more interactivity here later, such as:
    // - Loading animations
    // - Sound effects on button clicks
    // - Dynamic content loading
});

// Example: Function to add click sound (uncomment and add sound file to use)
/*
function playClickSound() {
    const audio = new Audio('assets/click.mp3');
    audio.play();
}
*/
