/**
 * MindDetox - Main JavaScript
 * Global functionality for all pages
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('MindDetox App Initialized');

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Generic Form Submit Handlers
    document.querySelectorAll('form').forEach(form => {
        if (!form.hasAttribute('onsubmit')) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                showToast('Form submitted successfully!');
            });
        }
    });

    // Generic Button Click Feedback
    document.querySelectorAll('button:not([onclick])').forEach(button => {
        if (button.type !== 'submit' && !button.closest('form')) {
            button.addEventListener('click', function () {
                const text = this.textContent.trim();
                if (text.includes('View') || text.includes('Details')) {
                    showToast('Loading details...');
                } else if (text.includes('Edit') || text.includes('Update')) {
                    showToast('Edit mode activated');
                } else if (text.includes('Delete') || text.includes('Remove')) {
                    if (confirm('Are you sure you want to proceed?')) {
                        showToast('Item removed');
                    }
                } else if (text.includes('Add') || text.includes('Create')) {
                    showToast('Creating new item...');
                } else if (text.includes('Save')) {
                    showToast('Changes saved successfully!');
                }
            });
        }
    });
});

// Toast Notification System
function showToast(message, duration = 3000) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #2D3748;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 0.95rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Navigation Helper Functions
function navigateTo(role) {
    const paths = {
        'admin': 'pages/admin/dashboard.html',
        'counsellor': 'pages/counsellor/dashboard.html',
        'patient': 'pages/patient/dashboard.html'
    };
    if (paths[role]) {
        window.location.href = paths[role];
    }
}

function goBack() {
    window.history.back();
}

// Modal Helper Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'block';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

// Global click handler for modal close on outside click
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

// Mood logging function for patient dashboard
function logMood(mood) {
    const moodNames = {
        'great': 'Great 😊',
        'good': 'Good 🙂',
        'okay': 'Okay 😐',
        'notgood': 'Not Good 😔',
        'terrible': 'Terrible 😢'
    };
    const displayName = moodNames[mood] || mood;
    showToast(`Mood logged as: ${displayName}. Keep tracking!`);
}

// Book appointment function
function bookAppointment() {
    showToast('Appointment booking form would open here.');
}

// Generic action confirmations
function confirmAction(action, callback) {
    if (confirm(`Are you sure you want to ${action}?`)) {
        if (callback) callback();
        showToast(`${action} completed successfully.`);
    }
}
