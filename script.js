// Update time every minute
function updateTime() {
    const timeElement = document.getElementById('time');
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    timeElement.textContent = `${hours}:${minutes}`;
}

// Update time on load and every minute
updateTime();
setInterval(updateTime, 60000);

// App content
const appContent = {
    camera: {
        title: 'Camera',
        content: '<p>📷 Camera app is ready to capture photos and videos.</p><p>This is a mockup of the Camera application interface.</p>'
    },
    photos: {
        title: 'Photos',
        content: '<p>🖼️ Your photo library is here.</p><p>Tap to view your recent photos, albums, and memories.</p>'
    },
    safari: {
        title: 'Safari',
        content: '<p>🌐 Browse the web with Safari.</p><p>Fast, secure, and intelligent web browsing experience.</p>'
    },
    settings: {
        title: 'Settings',
        content: '<p>⚙️ Adjust your device settings.</p><p>Includes Wi-Fi, Bluetooth, Display, Sounds & Haptics, and more.</p>'
    },
    clock: {
        title: 'Clock',
        content: '<p>⏰ Manage your time with Clock.</p><p>World Clock, Alarm, Stopwatch, and Timer functions available.</p>'
    },
    notes: {
        title: 'Notes',
        content: '<p>📝 Take and organize your notes.</p><p>Create lists, sketches, and share notes with others.</p>'
    },
    weather: {
        title: 'Weather',
        content: '<p>🌤️ Check current conditions and forecast.</p><p>Hourly and 10-day weather forecasts with detailed information.</p>'
    },
    reminders: {
        title: 'Reminders',
        content: '<p>✓ Create and manage your reminders.</p><p>Stay organized with lists, recurring reminders, and notifications.</p>'
    }
};

// Handle app icon clicks
document.querySelectorAll('.app-icon').forEach(icon => {
    icon.addEventListener('click', function() {
        const appName = this.dataset.app;
        openApp(appName);
    });
});

// Open app
function openApp(appName) {
    const appData = appContent[appName];
    if (!appData) return;

    const homeScreen = document.querySelector('.home-screen');
    const appDetail = document.getElementById('appDetail');
    const appTitle = document.getElementById('appTitle');
    const appContentDiv = document.getElementById('appContent');

    appTitle.textContent = appData.title;
    appContentDiv.innerHTML = appData.content;

    homeScreen.classList.remove('active');
    appDetail.classList.add('active');
}

// Close app
function closeApp() {
    const homeScreen = document.querySelector('.home-screen');
    const appDetail = document.getElementById('appDetail');

    appDetail.classList.remove('active');
    homeScreen.classList.add('active');
}

// Handle back button on phones (for browser back)
window.addEventListener('popstate', closeApp);

// Prevent page scrolling outside of scrollable content
document.addEventListener('touchmove', function(e) {
    if (e.target.closest('.app-content') || e.target.closest('.home-screen')) {
        return;
    }
    e.preventDefault();
}, { passive: false });

// Add haptic feedback on iOS
function triggerHaptic() {
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

document.querySelectorAll('.app-icon, .dock-app, .back-btn').forEach(element => {
    element.addEventListener('click', triggerHaptic);
});

// Hide address bar on mobile
window.addEventListener('load', function() {
    window.scrollTo(0, 1);
});

// Install PWA functionality
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

// Prevent user zooming
document.addEventListener('touchstart', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('wheel', function(e) {
    if (e.ctrlKey) {
        e.preventDefault();
    }
}, { passive: false });
