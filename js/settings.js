// ========================================
// OLLYSCOOLWEBSITE - SETTINGS MANAGER
// ========================================
//
// This script handles all settings functionality including
// saving/loading preferences and stats tracking.
// ========================================

// Default settings
const DEFAULT_SETTINGS = {
    darkMode: true,
    animations: true,
    defaultGameAction: 'iframe',
    autoFullscreen: false,
    gamesPerRow: 5,
    saveHistory: true
};

// Default stats
const DEFAULT_STATS = {
    gamesPlayed: 0,
    timeSpent: 0, // in minutes
    visits: 0
};

// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem('siteSettings');
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
}

// Save settings to localStorage
function saveSettings(settings) {
    localStorage.setItem('siteSettings', JSON.stringify(settings));
}

// Load stats from localStorage
function loadStats() {
    const saved = localStorage.getItem('siteStats');
    return saved ? { ...DEFAULT_STATS, ...JSON.parse(saved) } : DEFAULT_STATS;
}

// Save stats to localStorage
function saveStats(stats) {
    localStorage.setItem('siteStats', JSON.stringify(stats));
}

// Update stat display
function updateStatsDisplay() {
    const stats = loadStats();

    document.getElementById('games-played-stat').textContent = stats.gamesPlayed;

    const hours = Math.floor(stats.timeSpent / 60);
    const minutes = stats.timeSpent % 60;
    document.getElementById('time-spent-stat').textContent =
        hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    document.getElementById('visits-stat').textContent = stats.visits;
}

// Initialize settings page
document.addEventListener('DOMContentLoaded', function() {
    const settings = loadSettings();

    // Set up dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.checked = settings.darkMode;
    darkModeToggle.addEventListener('change', function() {
        settings.darkMode = this.checked;
        saveSettings(settings);
        setTheme(this.checked ? 'dark' : 'light');
    });

    // Set up animations toggle
    const animationsToggle = document.getElementById('animations-toggle');
    animationsToggle.checked = settings.animations;
    animationsToggle.addEventListener('change', function() {
        settings.animations = this.checked;
        saveSettings(settings);
        document.body.style.setProperty('--transition-normal', this.checked ? '0.3s ease' : '0s');
    });

    // Set up default game action
    const defaultGameAction = document.getElementById('default-game-action');
    defaultGameAction.value = settings.defaultGameAction;
    defaultGameAction.addEventListener('change', function() {
        settings.defaultGameAction = this.value;
        saveSettings(settings);
    });

    // Set up auto fullscreen toggle
    const autoFullscreenToggle = document.getElementById('auto-fullscreen-toggle');
    autoFullscreenToggle.checked = settings.autoFullscreen;
    autoFullscreenToggle.addEventListener('change', function() {
        settings.autoFullscreen = this.checked;
        saveSettings(settings);
    });

    // Set up games per row
    const gamesPerRow = document.getElementById('games-per-row');
    gamesPerRow.value = settings.gamesPerRow;
    gamesPerRow.addEventListener('change', function() {
        settings.gamesPerRow = parseInt(this.value);
        saveSettings(settings);
    });

    // Set up save history toggle
    const saveHistoryToggle = document.getElementById('save-history-toggle');
    saveHistoryToggle.checked = settings.saveHistory;
    saveHistoryToggle.addEventListener('change', function() {
        settings.saveHistory = this.checked;
        saveSettings(settings);
    });

    // Set up clear data button
    const clearDataBtn = document.getElementById('clear-data-btn');
    clearDataBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.clear();
            sessionStorage.clear();
            alert('All data has been cleared!');
            location.reload();
        }
    });

    // Update stats display
    updateStatsDisplay();

    // Increment visit counter
    const stats = loadStats();
    stats.visits++;
    saveStats(stats);
    updateStatsDisplay();
});

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadSettings, saveSettings, loadStats, saveStats };
}