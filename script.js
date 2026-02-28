/**
 * SPOTIFY-INSPIRED PROFESSIONAL PORTFOLIO
 * Complete JavaScript Functionality
 * Author: Muhinda Ian
 */

// ========================================
// GLOBAL STATE
// ========================================
let currentPlayback = null;
let isPlaying = false;
let currentVolume = 70;
let currentProgress = 45;
let darkMode = false;
let userMenuOpen = false;
let contextMenuVisible = false;

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initializeProgressRings();
    setupEventListeners();
    loadUserPreferences();
});

function initializeApp() {
    console.log('🚀 Spotify Portfolio initialized by Muhinda Ian');
    
    // Animate cards on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.spotify-card, .album-card, .playlist-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
}

function initializeProgressRings() {
    document.querySelectorAll('.progress-ring').forEach(ring => {
        const progress = ring.getAttribute('data-progress') || 0;
        const degrees = (progress / 100) * 360;
        ring.style.background = `conic-gradient(var(--spotify-green) ${degrees}deg, var(--spotify-border) ${degrees}deg)`;
    });
}

function setupEventListeners() {
    // Right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        if (e.target.closest('.album-card') || e.target.closest('.spotify-card')) {
            showContextMenu(e.clientX, e.clientY);
        }
    });

    // Click outside to close context menu
    document.addEventListener('click', function() {
        document.getElementById('contextMenu').style.display = 'none';
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            togglePlayback();
        }
        if (e.code === 'ArrowRight' && e.ctrlKey) {
            nextTrack();
        }
        if (e.code === 'ArrowLeft' && e.ctrlKey) {
            previousTrack();
        }
    });

    // Volume control
    const volumeBar = document.querySelector('.volume-bar');
    if (volumeBar) {
        volumeBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            setVolume(percentage);
        });
    }

    // Progress bar seeking
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            seekProgress(percentage);
        });
    }
}

// ========================================
// PLAYBACK FUNCTIONS
// ========================================
function togglePlayback() {
    isPlaying = !isPlaying;
    const playButton = document.querySelector('.play-pause i');
    
    if (isPlaying) {
        playButton.className = 'fas fa-pause';
        startPlaybackAnimation();
        showNotification('▶️ Playing: Muhinda Ian - Portfolio', 'success');
    } else {
        playButton.className = 'fas fa-play';
        stopPlaybackAnimation();
        showNotification('⏸️ Paused', 'info');
    }
}

function playPortfolio() {
    togglePlayback();
    showNotification('🎵 Now playing: Muhinda Ian - Developer Portfolio', 'success');
}

function playSkill(skill) {
    const skillNames = {
        'html': 'HTML5 Mastery',
        'css': 'CSS3 Animations',
        'js': 'JavaScript ES6+',
        'react': 'React Components',
        'python': 'Python Backend'
    };
    
    showNotification(`🎵 Now learning: ${skillNames[skill] || skill}`, 'info');
    togglePlayback();
}

function playSkills() {
    showNotification('🎵 Playing: Top 5 Skills Mix', 'success');
    togglePlayback();
}

function nextTrack() {
    showNotification('⏭️ Next: React.js Tutorial', 'info');
    updateProgress(0);
}

function previousTrack() {
    showNotification('⏮️ Previous: HTML5 Basics', 'info');
    updateProgress(0);
}

function startPlaybackAnimation() {
    document.querySelector('.playing-animation').style.opacity = '1';
}

function stopPlaybackAnimation() {
    document.querySelector('.playing-animation').style.opacity = '0.5';
}

// ========================================
// PROGRESS AND VOLUME CONTROL
// ========================================
function updateProgress(percentage) {
    currentProgress = percentage;
    document.querySelector('.progress-filled').style.width = percentage + '%';
    document.querySelector('.current').textContent = formatTime(percentage);
}

function seekProgress(percentage) {
    updateProgress(percentage);
    showNotification(`⏩ Seeking to ${Math.round(percentage)}%`, 'info');
}

function setVolume(percentage) {
    currentVolume = Math.max(0, Math.min(100, percentage));
    document.querySelector('.volume-progress').style.width = currentVolume + '%';
    
    const volumeIcon = document.querySelector('.fa-volume-up').parentElement;
    if (currentVolume === 0) {
        volumeIcon.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else if (currentVolume < 30) {
        volumeIcon.innerHTML = '<i class="fas fa-volume-down"></i>';
    } else {
        volumeIcon.innerHTML = '<i class="fas fa-volume-up"></i>';
    }
}

function formatTime(percentage) {
    const totalSeconds = 225; // 3:45 total
    const currentSeconds = Math.floor((percentage / 100) * totalSeconds);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// ========================================
// NAVIGATION & UI
// ========================================
function toggleUserMenu() {
    const dropdown = document.querySelector('.user-dropdown');
    if (!dropdown) {
        createUserDropdown();
    }
    document.querySelector('.user-dropdown').classList.toggle('show');
    userMenuOpen = !userMenuOpen;
}

function createUserDropdown() {
    const dropdown = document.createElement('div');
    dropdown.className = 'user-dropdown';
    dropdown.innerHTML = `
        <ul>
            <li onclick="viewProfile()"><i class="fas fa-user"></i> Profile</li>
            <li onclick="viewSettings()"><i class="fas fa-cog"></i> Settings</li>
            <li onclick="viewAccount()"><i class="fas fa-id-card"></i> Account</li>
            <hr>
            <li onclick="logout()"><i class="fas fa-sign-out-alt"></i> Log out</li>
        </ul>
    `;
    document.querySelector('.top-bar-right').appendChild(dropdown);
}

function toggleUserDropdown() {
    const dropdown = document.querySelector('.user-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function showSearch() {
    showNotification('🔍 Search feature coming soon!', 'info');
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        showNotification('📺 Entering fullscreen mode', 'info');
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            showNotification('📺 Exiting fullscreen mode', 'info');
        }
    }
}

// ========================================
// PROJECT & CARD INTERACTIONS
// ========================================
function openProject(project) {
    const projects = {
        'ecommerce': {
            name: 'E-Commerce Platform',
            description: 'Full-stack e-commerce solution with React and Node.js'
        },
        'dashboard': {
            name: 'Analytics Dashboard',
            description: 'Real-time data visualization dashboard'
        },
        'mobile': {
            name: 'Fitness Tracker App',
            description: 'Mobile app for tracking workouts and nutrition'
        },
        'portfolio': {
            name: 'Creative Portfolio',
            description: '3D interactive portfolio with animations'
        }
    };
    
    const projectInfo = projects[project] || { name: 'Project', description: '' };
    showNotification(`📁 Opening: ${projectInfo.name}`, 'success');
}

function openStory(story) {
    const stories = {
        'journey': 'My coding journey from Kigali to global projects',
        'philosophy': 'Clean code, creative solutions, continuous learning',
        'achievements': '45+ projects delivered with 25+ happy clients'
    };
    
    showNotification(`📖 ${stories[story] || 'Loading story...'}`, 'info');
    setTimeout(() => {
        window.location.href = 'story.html';
    }, 1000);
}

function showSkillDetail(skill) {
    showNotification(`📊 Viewing details for: ${skill}`, 'info');
}

function showRecent(item) {
    const items = {
        'blog': 'Modern CSS Techniques - Blog Post',
        'tutorial': 'React Hooks Deep Dive - Tutorial',
        'podcast': 'Interview with Senior Developer - Podcast'
    };
    
    showNotification(`📌 Opening: ${items[item] || 'Recent item'}`, 'info');
}

// ========================================
// FOLLOW & LIKE FUNCTIONS
// ========================================
function followDeveloper() {
    const followBtn = document.querySelector('.btn-secondary i');
    if (followBtn.classList.contains('far')) {
        followBtn.className = 'fas fa-heart';
        showNotification('✅ You are now following Muhinda Ian', 'success');
    } else {
        followBtn.className = 'far fa-heart';
        showNotification('❌ Unfollowed', 'info');
    }
}

function showMoreOptions() {
    showNotification('📋 More options coming soon!', 'info');
}

// ========================================
// CONTEXT MENU
// ========================================
function showContextMenu(x, y) {
    const menu = document.getElementById('contextMenu');
    menu.style.display = 'block';
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    contextMenuVisible = true;
}

function addToPlaylist() {
    showNotification('➕ Added to playlist', 'success');
    document.getElementById('contextMenu').style.display = 'none';
}

function shareProject() {
    showNotification('🔗 Link copied to clipboard!', 'success');
    document.getElementById('contextMenu').style.display = 'none';
}

function copyLink() {
    showNotification('📋 Link copied! Share it with your network', 'success');
    document.getElementById('contextMenu').style.display = 'none';
}

function openInNewTab() {
    showNotification('🔄 Opening in new tab', 'info');
    document.getElementById('contextMenu').style.display = 'none';
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// DARK MODE
// ========================================
function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    
    const icon = document.querySelector('.icon-btn .fa-moon, .icon-btn .fa-sun');
    if (darkMode) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
        showNotification('🌙 Dark mode enabled', 'success');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
        showNotification('☀️ Light mode enabled', 'success');
    }
}

// ========================================
// USER PREFERENCES
// ========================================
function loadUserPreferences() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        darkMode = true;
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('.icon-btn i');
        if (icon) icon.className = 'fas fa-sun';
    }
    
    const volume = localStorage.getItem('volume');
    if (volume) {
        setVolume(parseInt(volume));
    }
}

// ========================================
// USER ACTIONS
// ========================================
function viewProfile() {
    showNotification('👤 Opening profile settings', 'info');
    document.querySelector('.user-dropdown').classList.remove('show');
}

function viewSettings() {
    showNotification('⚙️ Opening settings', 'info');
    document.querySelector('.user-dropdown').classList.remove('show');
}

function viewAccount() {
    showNotification('📋 Opening account details', 'info');
    document.querySelector('.user-dropdown').classList.remove('show');
}

function logout() {
    showNotification('👋 Logging out...', 'info');
    document.querySelector('.user-dropdown').classList.remove('show');
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

// ========================================
// SHOW ALL FUNCTIONS
// ========================================
function showAllSkills() {
    showNotification('📚 Loading all skills...', 'info');
}

function showAllProjects() {
    showNotification('📁 Loading all projects...', 'info');
}

// ========================================
// ANALYTICS & TRACKING
// ========================================
function trackEvent(eventName, eventData) {
    console.log('📊 Event tracked:', eventName, eventData);
    // Here you would send to analytics
}

// Track page views
trackEvent('page_view', { page: window.location.pathname });

// ========================================
// ERROR HANDLING
// ========================================
window.onerror = function(msg, url, lineNo, columnNo, error) {
    console.error('🚨 Error:', { msg, url, lineNo, columnNo, error });
    showNotification('Something went wrong. Please try again.', 'error');
    return false;
};

// ========================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ========================================
// All functions are already global through function declarations