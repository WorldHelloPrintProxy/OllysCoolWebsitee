// ========================================
// OLLYSCOOLWEBSITE - CONFIGURATION FILE
// ========================================
//
// This file contains all the URLs and settings for the website.
// Change these URLs if you want to use different game repositories.
// ========================================

const CONFIG = {
    // GitHub repository URLs for games
    GAMES_REPO: 'https://api.github.com/repos/gn-math/html/contents',
    COVERS_REPO: 'https://raw.githubusercontent.com/gn-math/covers/main',
    ASSETS_REPO: 'https://raw.githubusercontent.com/gn-math/assets/main',

    // Use githack to serve HTML files properly (bypasses X-Frame-Options)
    // githack serves files with correct content-type and allows embedding
    GAMES_RAW_URL: 'https://raw.githack.com/gn-math/html/main',

    // Alternative proxies if githack doesn't work:
    // GAMES_RAW_URL: 'https://rawcdn.githack.com/gn-math/html/main',
    // GAMES_RAW_URL: 'https://combinatronics.io/gn-math/html/main',

    // Grid settings - CUSTOMIZE THESE
    GAMES_PER_ROW: 5,           // Number of game cards per row
    DEFAULT_COVER: 'assets/default-game-cover.png', // Fallback image if cover not found

    // Display settings
    SHOW_LOADING_ANIMATION: true,
    GAME_TITLE_MAX_LENGTH: 30   // Maximum characters for game title
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
