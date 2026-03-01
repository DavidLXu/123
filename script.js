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

// App view mapping
const appViews = {
    camera: 'cameraView',
    photos: 'photosView',
    safari: 'safariView',
    settings: 'settingsView',
    clock: 'clockView',
    notes: 'notesView',
    weather: 'weatherView',
    reminders: 'remindersView'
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
    const viewId = appViews[appName];
    if (!viewId) return;

    const homeScreen = document.querySelector('.home-screen');
    const appView = document.getElementById(viewId);

    // Hide all app views
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.remove('active');
    });

    homeScreen.classList.remove('active');
    appView.classList.add('active');

    triggerHaptic();
}

// Close app
function closeApp() {
    const homeScreen = document.querySelector('.home-screen');

    // Hide all app views
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.remove('active');
    });

    homeScreen.classList.add('active');
    triggerHaptic();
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

// Interactive elements
document.querySelectorAll('.web-card, .note-item, .reminder-item, .settings-item').forEach(element => {
    element.addEventListener('click', triggerHaptic);
});

// Photo item interaction
document.querySelectorAll('.photo-item').forEach(photo => {
    photo.addEventListener('click', function() {
        triggerHaptic();
        this.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Update clock times
function updateClockTimes() {
    const now = new Date();

    // San Francisco (UTC-7)
    const sfTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
    const sfHours = sfTime.getHours() % 12 || 12;
    const sfMinutes = String(sfTime.getMinutes()).padStart(2, '0');
    const sfAMPM = sfTime.getHours() >= 12 ? 'PM' : 'AM';

    // London (UTC+0)
    const londonTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }));
    const londonHours = londonTime.getHours() % 12 || 12;
    const londonMinutes = String(londonTime.getMinutes()).padStart(2, '0');
    const londonAMPM = londonTime.getHours() >= 12 ? 'PM' : 'AM';

    // Tokyo (UTC+9)
    const tokyoTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }));
    const tokyoHours = tokyoTime.getHours() % 12 || 12;
    const tokyoMinutes = String(tokyoTime.getMinutes()).padStart(2, '0');
    const tokyoAMPM = tokyoTime.getHours() >= 12 ? 'PM' : 'AM';
    const dayName = tokyoTime.toLocaleDateString('en-US', { weekday: 'short' }).substring(0, 3);

    // Update DOM
    const clockItems = document.querySelectorAll('.clock-item');
    if (clockItems[0]) {
        clockItems[0].querySelector('p').textContent = `${sfHours}:${sfMinutes} ${sfAMPM}`;
    }
    if (clockItems[1]) {
        clockItems[1].querySelector('p').textContent = `${londonHours}:${londonMinutes} ${londonAMPM}`;
    }
    if (clockItems[2]) {
        clockItems[2].querySelector('p').textContent = `${tokyoHours}:${tokyoMinutes} ${tokyoAMPM} (${dayName})`;
    }
}

// Update clock times on load and every minute
updateClockTimes();
setInterval(updateClockTimes, 60000);
