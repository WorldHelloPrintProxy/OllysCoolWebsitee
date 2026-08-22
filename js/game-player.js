// ========================================
// OLLYSCOOLWEBSITE - GAME PLAYER SCRIPT
// ========================================
//
// This script handles loading games in an iframe and provides
// sidebar controls for fullscreen, download, and closing the game.
// ========================================

// State variables
let currentGame = null;
let gameIframe = null;
let sidebar = null;

// DOM elements
let gameFrameContainer;
let gameLoading;
let newtabBtn;
let aboutblankBtn;
let fullscreenBtn;
let downloadBtn;
let closeBtn;
let gameTitleElement;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    gameIframe = document.getElementById('game-iframe');
    sidebar = document.getElementById('game-sidebar');
    gameFrameContainer = document.getElementById('game-frame-container');
    gameLoading = document.getElementById('game-loading');
    newtabBtn = document.getElementById('newtab-btn');
    aboutblankBtn = document.getElementById('aboutblank-btn');
    fullscreenBtn = document.getElementById('fullscreen-btn');
    downloadBtn = document.getElementById('download-btn');
    closeBtn = document.getElementById('close-btn');
    gameTitleElement = document.getElementById('current-game-title');

    // Load game from sessionStorage
    loadGame();

    // Set up event listeners
    setupEventListeners();
});

// ========================================
// LOAD GAME FROM SESSION STORAGE
// ========================================
function loadGame() {
    // Get the game data stored when user clicked on the game card
    const gameData = sessionStorage.getItem('currentGame');

    if (!gameData) {
        // No game selected, redirect back to games page
        console.error('No game data found');
        alert('No game selected. Redirecting to games page.');
        window.location.href = 'index.html';
        return;
    }

    try {
        currentGame = JSON.parse(gameData);
        console.log('Loading game:', currentGame.name);

        // Update title
        gameTitleElement.textContent = currentGame.name;

        // Update author display
        const authorInfo = document.getElementById('current-game-author');
        const authorDisplay = document.getElementById('game-author-display');
        const authorRow = document.getElementById('game-author-row');

        if (currentGame.author) {
            if (authorInfo) authorInfo.textContent = `by ${currentGame.author}`;
            if (authorDisplay) authorDisplay.textContent = currentGame.author;
            if (authorRow) authorRow.style.display = 'flex';
        } else {
            if (authorInfo) authorInfo.style.display = 'none';
            if (authorRow) authorRow.style.display = 'none';
        }

        // Update game ID display
        const gameIdDisplay = document.getElementById('game-id-display');
        if (gameIdDisplay && currentGame.id) {
            gameIdDisplay.textContent = currentGame.id;
        }

        // Update tags display
        const tagsDisplay = document.getElementById('game-tags-display');
        const tagsRow = document.getElementById('game-tags-row');
        if (currentGame.tags && currentGame.tags.length > 0) {
            if (tagsDisplay) tagsDisplay.textContent = currentGame.tags.join(', ');
            if (tagsRow) tagsRow.style.display = 'flex';
        } else {
            if (tagsRow) tagsRow.style.display = 'none';
        }

        // Load game in iframe
        gameIframe.src = currentGame.htmlUrl;

        // Hide loading indicator when iframe loads
        gameIframe.addEventListener('load', function() {
            hideLoading();
        });

        // Handle iframe errors
        gameIframe.addEventListener('error', function() {
            hideLoading();
            alert('Failed to load game. Please try another game.');
        });

    } catch (error) {
        console.error('Error parsing game data:', error);
        alert('Error loading game. Redirecting to games page.');
        window.location.href = 'index.html';
    }
}

// ========================================
// SET UP EVENT LISTENERS
// ========================================
function setupEventListeners() {
    // Open in new tab button
    newtabBtn.addEventListener('click', openInNewTab);

    // about:blank cloak button
    aboutblankBtn.addEventListener('click', openInAboutBlank);

    // Fullscreen button
    fullscreenBtn.addEventListener('click', openFullscreen);

    // Download button
    downloadBtn.addEventListener('click', downloadGame);

    // Close button
    closeBtn.addEventListener('click', closeGame);

    // Listen for fullscreen changes
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
}

// ========================================
// OPEN IN NEW TAB FUNCTIONALITY
// ========================================
function openInNewTab() {
    if (!currentGame) {
        alert('No game loaded');
        return;
    }

    console.log('Opening game in new tab:', currentGame.name);

    // Open the game URL in a new tab
    window.open(currentGame.htmlUrl, '_blank');
}

// ========================================
// ABOUT:BLANK CLOAK FUNCTIONALITY
// ========================================
function openInAboutBlank() {
    if (!currentGame) {
        alert('No game loaded');
        return;
    }

    console.log('Opening game in about:blank:', currentGame.name);

    // Create an about:blank window with the game embedded
    const aboutBlankWindow = window.open('about:blank', '_blank');

    if (aboutBlankWindow) {
        aboutBlankWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${currentGame.name}</title>
                <style>
                    body, html {
                        margin: 0;
                        padding: 0;
                        width: 100%;
                        height: 100%;
                        overflow: hidden;
                    }
                    iframe {
                        width: 100%;
                        height: 100%;
                        border: none;
                    }
                </style>
            </head>
            <body>
                <iframe src="${currentGame.htmlUrl}"></iframe>
            </body>
            </html>
        `);
        aboutBlankWindow.document.close();
    } else {
        alert('Failed to open about:blank window. Please allow popups for this site.');
    }
}

// ========================================
// FULLSCREEN FUNCTIONALITY
// ========================================
function openFullscreen() {
    const element = gameFrameContainer;

    if (!element) {
        console.error('Game container not found');
        return;
    }

    try {
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) {
            // Safari
            element.webkitRequestFullscreen();
        } else if (element.mozRequestFullScreen) {
            // Firefox
            element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
            // IE/Edge
            element.msRequestFullscreen();
        } else {
            alert('Fullscreen not supported on this browser');
        }
    } catch (error) {
        console.error('Error entering fullscreen:', error);
        alert('Could not enter fullscreen mode');
    }
}

function handleFullscreenChange() {
    const isFullscreen = document.fullscreenElement ||
                        document.webkitFullscreenElement ||
                        document.mozFullScreenElement;

    if (isFullscreen) {
        console.log('Entered fullscreen mode');
        // Optional: Hide sidebar in fullscreen
        // sidebar.style.display = 'none';
    } else {
        console.log('Exited fullscreen mode');
        // sidebar.style.display = 'flex';
    }
}

// ========================================
// DOWNLOAD GAME FUNCTIONALITY
// ========================================
async function downloadGame() {
    if (!currentGame) {
        alert('No game loaded');
        return;
    }

    try {
        console.log('Downloading game:', currentGame.name);

        // Show loading state
        downloadBtn.disabled = true;
        downloadBtn.innerHTML = '<span>Downloading...</span>';

        // Fetch the game HTML
        const response = await fetch(currentGame.htmlUrl);

        if (!response.ok) {
            throw new Error('Failed to fetch game file');
        }

        const htmlContent = await response.text();

        // Create a blob and download link
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = `${currentGame.fileName}`;

        // Trigger download
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

        // Clean up
        URL.revokeObjectURL(url);

        console.log('Download complete');

        // Reset button
        setTimeout(() => {
            downloadBtn.disabled = false;
            downloadBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download as HTML</span>
            `;
        }, 2000);

    } catch (error) {
        console.error('Error downloading game:', error);
        alert('Failed to download game. Please try again.');

        // Reset button
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Download as HTML</span>
        `;
    }
}

// ========================================
// CLOSE GAME FUNCTIONALITY
// ========================================
function closeGame() {
    // Clear session storage
    sessionStorage.removeItem('currentGame');

    // Redirect back to games page
    window.location.href = 'index.html';
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function hideLoading() {
    gameLoading.style.display = 'none';
}

function showLoading() {
    gameLoading.style.display = 'flex';
}
