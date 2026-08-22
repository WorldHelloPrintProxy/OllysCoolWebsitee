// ========================================
// OLLYSCOOLWEBSITE - GAMES LOADER
// ========================================
//
// This script fetches games from GitHub and displays them in a grid.
// It uses a zones.json metadata file for proper game names and info.
// ========================================

// State management
let allGames = [];
let filteredGames = [];
let gamesMetadata = {}; // Store game metadata from zones.json

// DOM Elements
let gamesGrid;
let loadingIndicator;
let errorMessage;
let searchInput;
let sortSelect;
let gameCountElement;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    gamesGrid = document.getElementById('games-grid');
    loadingIndicator = document.getElementById('loading-indicator');
    errorMessage = document.getElementById('error-message');
    searchInput = document.getElementById('game-search');
    sortSelect = document.getElementById('sort-options');
    gameCountElement = document.getElementById('game-count');

    // Set up search functionality
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Set up sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }

    // Load games from GitHub
    loadGames();
});

// ========================================
// FETCH GAMES FROM GITHUB REPOSITORY
// ========================================
async function loadGames() {
    try {
        showLoading(true);

        // First, try to fetch the zones.json metadata file
        // This contains proper game names, authors, and other metadata
        try {
            const metadataResponse = await fetch('https://raw.githack.com/gn-math/assets/main/zones.json');
            if (metadataResponse.ok) {
                const metadata = await metadataResponse.json();
                // Convert array to object keyed by ID for easy lookup
                metadata.forEach(game => {
                    gamesMetadata[game.id] = game;
                });
                console.log(`Loaded metadata for ${Object.keys(gamesMetadata).length} games`);
            }
        } catch (error) {
            console.warn('Could not load game metadata, using filenames instead:', error);
        }

        // Fetch the list of files from the GitHub repository
        const response = await fetch(CONFIG.GAMES_REPO);

        if (!response.ok) {
            throw new Error(`GitHub API returned status ${response.status}`);
        }

        const files = await response.json();

        // Filter only HTML files and map to game objects
        allGames = files
            .filter(file => file.name.endsWith('.html'))
            .map(file => {
                const gameId = extractGameId(file.name);
                const metadata = gamesMetadata[gameId];

                return {
                    id: gameId,
                    name: metadata ? metadata.name : formatGameName(file.name),
                    fileName: file.name,
                    htmlUrl: `${CONFIG.GAMES_RAW_URL}/${file.name}`,
                    coverUrl: getCoverUrl(file.name, gameId),
                    author: metadata ? metadata.author : null,
                    tags: metadata ? metadata.special : []
                };
            });

        filteredGames = [...allGames];

        if (allGames.length === 0) {
            throw new Error('No games found in repository');
        }

        // Display the games
        displayGames(filteredGames);
        updateGameCount();
        showLoading(false);

        console.log(`Successfully loaded ${allGames.length} games`);

    } catch (error) {
        console.error('Error loading games:', error);
        showError(true);
        showLoading(false);
    }
}

// ========================================
// DISPLAY GAMES IN GRID
// ========================================
function displayGames(games) {
    // Clear existing content
    gamesGrid.innerHTML = '';

    if (games.length === 0) {
        gamesGrid.innerHTML = '<p class="no-results">No games found matching your search.</p>';
        return;
    }

    // Create a game card for each game
    games.forEach(game => {
        const gameCard = createGameCard(game);
        gamesGrid.appendChild(gameCard);
    });
}

// ========================================
// CREATE INDIVIDUAL GAME CARD
// ========================================
function createGameCard(game) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'game-card';
    card.setAttribute('data-game-name', game.name.toLowerCase());
    card.setAttribute('data-game-id', game.id);

    // Add click event to launch game
    card.addEventListener('click', () => launchGame(game));

    // Create cover image
    const cover = document.createElement('div');
    cover.className = 'game-cover';

    const img = document.createElement('img');
    img.src = game.coverUrl;
    img.alt = game.name;
    img.loading = 'lazy';

    // Fallback to default image if cover fails to load
    img.onerror = function() {
        this.src = CONFIG.DEFAULT_COVER;
    };

    cover.appendChild(img);

    // Create title section (NO author here - it goes in sidebar)
    const title = document.createElement('div');
    title.className = 'game-title';
    title.textContent = truncateTitle(game.name);
    title.setAttribute('title', game.name); // Full name on hover

    // Assemble card
    card.appendChild(cover);
    card.appendChild(title);

    return card;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Extract game ID from filename (e.g., "123.html" -> "123")
function extractGameId(fileName) {
    const match = fileName.match(/^(\d+)/);
    return match ? match[1] : fileName.replace('.html', '');
}

// Format filename into readable game name (fallback)
function formatGameName(fileName) {
    // Remove .html extension and any numbers at start
    let name = fileName.replace(/^\d+[-.]?/, '').replace('.html', '');

    // Replace hyphens and underscores with spaces
    name = name.replace(/[-_]/g, ' ');

    // Capitalize first letter of each word
    name = name.replace(/\b\w/g, char => char.toUpperCase());

    return name || 'Unnamed Game';
}

// Generate cover image URL from game filename
function getCoverUrl(fileName, gameId) {
    // Try using game ID first for cover
    if (gameId) {
        return `${CONFIG.COVERS_REPO}/${gameId}.png`;
    }
    // Fallback to filename-based cover
    const coverName = fileName.replace('.html', '.png');
    return `${CONFIG.COVERS_REPO}/${coverName}`;
}

// Truncate title if too long
function truncateTitle(title) {
    if (title.length > CONFIG.GAME_TITLE_MAX_LENGTH) {
        return title.substring(0, CONFIG.GAME_TITLE_MAX_LENGTH) + '...';
    }
    return title;
}

// Show/hide loading indicator
function showLoading(show) {
    loadingIndicator.style.display = show ? 'flex' : 'none';
}

// Show/hide error message
function showError(show) {
    errorMessage.style.display = show ? 'block' : 'none';
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();

    if (searchTerm === '') {
        filteredGames = [...allGames];
    } else {
        filteredGames = allGames.filter(game =>
            game.name.toLowerCase().includes(searchTerm) ||
            (game.author && game.author.toLowerCase().includes(searchTerm)) ||
            (game.tags && game.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
        );
    }

    displayGames(filteredGames);
    updateGameCount();
}

// ========================================
// SORT FUNCTIONALITY
// ========================================
function handleSort() {
    const sortValue = sortSelect.value;

    switch(sortValue) {
        case 'name-asc':
            filteredGames.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredGames.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'newest':
            filteredGames.sort((a, b) => parseInt(b.id) - parseInt(a.id));
            break;
        case 'oldest':
            filteredGames.sort((a, b) => parseInt(a.id) - parseInt(b.id));
            break;
    }

    displayGames(filteredGames);
}

// ========================================
// UPDATE GAME COUNT DISPLAY
// ========================================
function updateGameCount() {
    if (gameCountElement) {
        const total = allGames.length;
        const showing = filteredGames.length;

        if (showing === total) {
            gameCountElement.textContent = `Showing ${total} game${total !== 1 ? 's' : ''}`;
        } else {
            gameCountElement.textContent = `Showing ${showing} of ${total} games`;
        }
    }
}

// ========================================
// LAUNCH GAME (Temporary - Phase 3 will expand this)
// ========================================
function launchGame(game) {
    console.log('Launching game:', game.name);

    // For now, store game data in sessionStorage and navigate to player
    sessionStorage.setItem('currentGame', JSON.stringify(game));

    // Navigate to game player
    window.location.href = 'player.html';
}
