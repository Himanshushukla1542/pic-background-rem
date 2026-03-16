// ========================================
// PicBackground Remover - Fixed Upload Script
// ========================================

console.log('%c🎨 PicBackground Remover Loading...', 'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-size: 16px; padding: 10px;');

// Global variables
let originalFile = null;
let processedBlob = null;
let currentUser = null;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM Loaded - Starting initialization...');
    
    // Initialize all components
    initAuth();
    initUpload();
    initModals();
    initButtons();
    
    console.log('✅ Initialization complete!');
});

// ========================================
// Upload Functions - FIXED
// ========================================
function initUpload() {
    console.log('📤 Initializing upload system...');
    
    const uploadBox = document.getElementById('uploadBox');
    const fileInput = document.getElementById('fileInput');
    
    if (!uploadBox) {
        console.error('❌ uploadBox element not found!');
        return;
    }
    
    if (!fileInput) {
        console.error('❌ fileInput element not found!');
        return;
    }
    
    console.log('✅ Upload elements found');
    
    // Make sure cursor shows it's clickable
    uploadBox.style.cursor = 'pointer';
    
    // Click handler - FIXED
    uploadBox.addEventListener('click', function(e) {
        console.log('🖱️ Upload box clicked!');
        e.preventDefault();
        e.stopPropagation();
        
        // Trigger file input click
        if (fileInput) {
            fileInput.click();
            console.log('✅ File input triggered');
        }
    });
    
    // Drag over handler
    uploadBox.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadBox.style.borderColor = '#6366f1';
        uploadBox.style.backgroundColor = 'rgba(99, 102, 241, 0.1)';
        console.log('📥 Dragging over...');
    });
    
    // Drag leave handler
    uploadBox.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadBox.style.borderColor = 'rgba(99, 102, 241, 0.5)';
        uploadBox.style.backgroundColor = 'transparent';
    });
    
    // Drop handler - FIXED
    uploadBox.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        uploadBox.style.borderColor = 'rgba(99, 102, 241, 0.5)';
        uploadBox.style.backgroundColor = 'transparent';
        
        const files = e.dataTransfer.files;
        console.log('📥 Files dropped:', files.length);
        
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    });
    
    // File input change handler - FIXED
    fileInput.addEventListener('change', function(e) {
        console.log('📂 File input changed');
        
        if (this.files && this.files.length > 0) {
            handleFile(this.files[0]);
        }
    });
    
    console.log('✅ Upload handlers attached');
}

// ========================================
// Handle File Upload - FIXED
// ========================================
function handleFile(file) {
    console.log('🖼️ Handling file:', file.name, file.type, file.size);
    
    if (!file) {
        console.error('❌ No file provided');
        showNotification('No file selected', 'error');
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        console.error('❌ Invalid file type:', file.type);
        showNotification('Please select an image file (PNG, JPG, etc.)', 'error');
        return;
    }
    
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
        console.error('❌ File too large:', file.size);
        showNotification('File size must be less than 10MB', 'error');
        return;
    }
    
    console.log('✅ File validation passed');
    originalFile = file;
    
    // Read and display file
    const reader = new FileReader();
    
    reader.onload = function(e) {
        console.log('✅ File loaded successfully');
        
        const originalImage = document.getElementById('originalImage');
        const processedImage = document.getElementById('processedImage');
        const uploadBox = document.getElementById('uploadBox');
        const previewContainer = document.getElementById('previewContainer');
        
        if (!originalImage || !previewContainer) {
            console.error('❌ Preview elements not found');
            showNotification('Display error - please refresh the page', 'error');
            return;
        }
        
        // Set image source
        originalImage.src = e.target.result;
        processedImage.src = '';
        
        // Show preview, hide upload box
        uploadBox.style.display = 'none';
        previewContainer.style.display = 'grid';
        
        // Disable download button
        const downloadBtn = document.getElementById('downloadBtn');
        if (downloadBtn) {
            downloadBtn.disabled = true;
        }
        
        console.log('✅ Preview displayed');
        showNotification('Image loaded! Click "Remove Background" to process', 'success');
    };
    
    reader.onerror = function() {
        console.error('❌ Error reading file:', reader.error);
        showNotification('Error reading file', 'error');
    };
    
    reader.readAsDataURL(file);
}

// ========================================
// Authentication Functions
// ========================================
function initAuth() {
    console.log('🔐 Initializing authentication...');
    checkAuth();
}

async function checkAuth() {
    try {
        const response = await fetch('/api/check-auth');
        const data = await response.json();
        
        if (data.authenticated) {
            currentUser = data.user;
            showUserMenu();
            console.log('✅ User authenticated:', currentUser.username);
        } else {
            console.log('ℹ️ Not authenticated');
        }
    } catch (error) {
        console.error('Auth check failed:', error);
    }
}

function showUserMenu() {
    if (!currentUser) return;
    
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    
    if (loginBtn) loginBtn.style.display = 'none';
    if (userMenu) userMenu.style.display = 'block';
    
    const userAvatarText = document.getElementById('userAvatarText');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    
    if (userAvatarText) userAvatarText.textContent = currentUser.username.charAt(0).toUpperCase();
    if (userName) userName.textContent = currentUser.username;
    if (userEmail) userEmail.textContent = currentUser.email;
}

function hideUserMenu() {
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    
    if (loginBtn) loginBtn.style.display = 'block';
    if (userMenu) userMenu.style.display = 'none';
}

// ========================================
// Modal Functions
// ========================================
function initModals() {
    console.log('🎭 Initializing modals...');
    
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeSignupModal = document.getElementById('closeSignupModal');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    
    // Login button
    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', function() {
            loginModal.classList.add('active');
        });
    }
    
    // Close buttons
    if (closeLoginModal && loginModal) {
        closeLoginModal.addEventListener('click', function() {
            loginModal.classList.remove('active');
        });
    }
    
    if (closeSignupModal && signupModal) {
        closeSignupModal.addEventListener('click', function() {
            signupModal.classList.remove('active');
        });
    }
    
    // Switch modals
    if (showSignup && loginModal && signupModal) {
        showSignup.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.classList.remove('active');
            signupModal.classList.add('active');
        });
    }
    
    if (showLogin && loginModal && signupModal) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.remove('active');
            loginModal.classList.add('active');
        });
    }
    
    // Close on outside click
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
        if (e.target === signupModal) {
            signupModal.classList.remove('active');
        }
    });
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // User avatar dropdown
    const userAvatar = document.getElementById('userAvatar');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (userAvatar && dropdownMenu) {
        userAvatar.addEventListener('click', function() {
            dropdownMenu.classList.toggle('active');
        });
    }
    
    console.log('✅ Modals initialized');
}

// ========================================
// Button Functions
// ========================================
function initButtons() {
    console.log('🔘 Initializing buttons...');
    
    // Get Started button
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            const uploadSection = document.querySelector('.upload-container');
            if (uploadSection) {
                uploadSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    }
    
    // Remove Background button
    const removeBtn = document.getElementById('removeBtn');
    if (removeBtn) {
        removeBtn.addEventListener('click', handleRemoveBackground);
    }
    
    // Download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', handleDownload);
    }
    
    console.log('✅ Buttons initialized');
}

// ========================================
// Login Handler
// ========================================
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            currentUser = data.user;
            showUserMenu();
            
            const loginModal = document.getElementById('loginModal');
            if (loginModal) loginModal.classList.remove('active');
            
            showNotification(data.message, 'success');
            e.target.reset();
        } else {
            showNotification(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        showNotification('Login failed. Please try again.', 'error');
    }
}

// ========================================
// Signup Handler
// ========================================
async function handleSignup(e) {
    e.preventDefault();
    
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            currentUser = data.user;
            showUserMenu();
            
            const signupModal = document.getElementById('signupModal');
            if (signupModal) signupModal.classList.remove('active');
            
            showNotification(data.message, 'success');
            e.target.reset();
        } else {
            showNotification(data.error || 'Signup failed', 'error');
        }
    } catch (error) {
        showNotification('Signup failed. Please try again.', 'error');
    }
}

// ========================================
// Logout Handler
// ========================================
async function handleLogout(e) {
    e.preventDefault();
    
    try {
        await fetch('/api/logout', { method: 'POST' });
        currentUser = null;
        hideUserMenu();
        showNotification('Logged out successfully', 'success');
        
        const dropdownMenu = document.querySelector('.dropdown-menu');
        if (dropdownMenu) dropdownMenu.classList.remove('active');
    } catch (error) {
        showNotification('Logout failed', 'error');
    }
}

// ========================================
// Remove Background Handler
// ========================================
async function handleRemoveBackground() {
    console.log('🎨 Remove background clicked');
    
    if (!originalFile) {
        showNotification('Please select an image first', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to remove backgrounds', 'error');
        const loginModal = document.getElementById('loginModal');
        if (loginModal) loginModal.classList.add('active');
        return;
    }
    
    const previewContainer = document.getElementById('previewContainer');
    const loadingContainer = document.getElementById('loadingContainer');
    
    if (previewContainer) previewContainer.style.display = 'none';
    if (loadingContainer) loadingContainer.style.display = 'block';
    
    try {
        const formData = new FormData();
        formData.append('image', originalFile);
        
        const response = await fetch('/remove-background', {
            method: 'POST',
            body: formData,
            credentials: 'same-origin'
        });
        
        if (!response.ok) {
            throw new Error('Failed to remove background');
        }
        
        processedBlob = await response.blob();
        const imageUrl = URL.createObjectURL(processedBlob);
        
        const processedImage = document.getElementById('processedImage');
        if (processedImage) processedImage.src = imageUrl;
        
        if (previewContainer) previewContainer.style.display = 'grid';
        if (loadingContainer) loadingContainer.style.display = 'none';
        
        const downloadBtn = document.getElementById('downloadBtn');
        if (downloadBtn) downloadBtn.disabled = false;
        
        showNotification('Background removed successfully!', 'success');
    } catch (error) {
        console.error('Error:', error);
        
        if (previewContainer) previewContainer.style.display = 'grid';
        if (loadingContainer) loadingContainer.style.display = 'none';
        
        showNotification('Error: ' + error.message, 'error');
    }
}

// ========================================
// Download Handler
// ========================================
function handleDownload() {
    if (!processedBlob) {
        showNotification('No image to download', 'error');
        return;
    }
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(processedBlob);
    link.download = 'picbackground-' + Date.now() + '.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Image downloaded!', 'success');
}

// ========================================
// Notification Function
// ========================================
function showNotification(message, type = 'info') {
    console.log('📢 Notification:', message, type);
    
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Style based on type
    let bgColor = '#6366f1'; // info
    if (type === 'success') bgColor = '#22c55e';
    if (type === 'error') bgColor = '#ec4899';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${bgColor};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add animation if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) notification.remove();
    }, 5000);
}

// ========================================
// Toggle Password Visibility
// ========================================
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.type = input.type === 'password' ? 'text' : 'password';
    }
}

// ========================================
// Scroll to Upload (Global)
// ========================================
function scrollToUpload() {
    const uploadSection = document.querySelector('.upload-container');
    if (uploadSection) {
        uploadSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}
