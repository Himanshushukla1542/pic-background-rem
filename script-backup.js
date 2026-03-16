// ========================================
// Background Remover Website JavaScript
// With Login/Signup Functionality
// ========================================

console.log('%c🎨 PicBackground Remover Loading...', 'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-size: 16px; padding: 10px;');

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOM Loaded');
    
    // DOM Elements
    const uploadBox = document.getElementById('uploadBox');
    const fileInput = document.getElementById('fileInput');
    const previewContainer = document.getElementById('previewContainer');
    const loadingContainer = document.getElementById('loadingContainer');
    const originalImage = document.getElementById('originalImage');
    const processedImage = document.getElementById('processedImage');
    const removeBtn = document.getElementById('removeBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    
    // Auth Elements
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeSignupModal = document.getElementById('closeSignupModal');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const userMenu = document.getElementById('userMenu');
    const userAvatar = document.getElementById('userAvatar');
    const userAvatarText = document.getElementById('userAvatarText');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const logoutBtn = document.getElementById('logoutBtn');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    // Navbar buttons
    const getStartedBtn = document.getElementById('getStartedBtn');
    
    let originalFile = null;
    let processedBlob = null;
    let currentUser = null;
    
    console.log('📦 Elements loaded:', {
        uploadBox: !!uploadBox,
        loginBtn: !!loginBtn,
        loginModal: !!loginModal,
        removeBtn: !!removeBtn
    });
    
    // Check authentication on load
    checkAuth();

    // ========================================
    // Authentication Functions
    // ========================================
    async function checkAuth() {
        try {
            const response = await fetch('/api/check-auth');
            const data = await response.json();
            
            if (data.authenticated) {
                currentUser = data.user;
                showUserMenu();
            } else {
                hideUserMenu();
            }
        } catch (error) {
            console.error('Auth check error:', error);
            hideUserMenu();
        }
    }
    
    function showUserMenu() {
        if (!currentUser) return;
        
        loginBtn.style.display = 'none';
        userMenu.style.display = 'block';
        userAvatarText.textContent = currentUser.username.charAt(0).toUpperCase();
        userName.textContent = currentUser.username;
        userEmail.textContent = currentUser.email;
    }
    
    function hideUserMenu() {
        loginBtn.style.display = 'block';
        userMenu.style.display = 'none';
    }
    
    // Login Modal Handlers
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginModal.classList.add('active');
        });
    }
    
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });
    }
    
    // Signup Modal Handlers
    if (showSignup) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.remove('active');
            signupModal.classList.add('active');
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.classList.remove('active');
            loginModal.classList.add('active');
        });
    }
    
    if (closeSignupModal) {
        closeSignupModal.addEventListener('click', () => {
            signupModal.classList.remove('active');
        });
    }
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
        if (e.target === signupModal) {
            signupModal.classList.remove('active');
        }
        if (dropdownMenu && !e.target.closest('.user-menu')) {
            dropdownMenu.classList.remove('active');
        }
    });
    
    // User Avatar Dropdown
    if (userAvatar) {
        userAvatar.addEventListener('click', () => {
            dropdownMenu.classList.toggle('active');
        });
    }
    
    // Logout Handler
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await fetch('/api/logout', { method: 'POST' });
                currentUser = null;
                hideUserMenu();
                showNotification('Logged out successfully!', 'success');
                dropdownMenu.classList.remove('active');
            } catch (error) {
                showNotification('Logout failed', 'error');
            }
        });
    }
    
    // Login Form Submit
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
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
                    loginModal.classList.remove('active');
                    showNotification(data.message, 'success');
                    loginForm.reset();
                } else {
                    showNotification(data.error || 'Login failed', 'error');
                }
            } catch (error) {
                showNotification('Login failed. Please try again.', 'error');
            }
        });
    }
    
    // Signup Form Submit
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const username = document.getElementById('signupUsername').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            // Validation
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
                    signupModal.classList.remove('active');
                    showNotification(data.message, 'success');
                    signupForm.reset();
                } else {
                    showNotification(data.error || 'Signup failed', 'error');
                }
            } catch (error) {
                showNotification('Signup failed. Please try again.', 'error');
            }
        });
    }
    
    // Password Strength Indicator
    const signupPassword = document.getElementById('signupPassword');
    const strengthBar = document.querySelector('.strength-bar');
    
    if (signupPassword && strengthBar) {
        signupPassword.addEventListener('input', () => {
            const value = signupPassword.value;
            let strength = 0;
            
            if (value.length >= 6) strength++;
            if (value.length >= 10) strength++;
            if (/[a-z]/.test(value) && /[A-Z]/.test(value)) strength++;
            if (/\d/.test(value)) strength++;
            if (/[^a-zA-Z0-9]/.test(value)) strength++;
            
            strengthBar.className = 'strength-bar';
            if (strength <= 2) {
                strengthBar.classList.add('weak');
            } else if (strength <= 4) {
                strengthBar.classList.add('medium');
            } else {
                strengthBar.classList.add('strong');
            }
        });
    }

    // ========================================
    // Get Started Button
    // ========================================
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            const uploadSection = document.querySelector('.upload-container');
            if (uploadSection) {
                uploadSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    }

    // ========================================
    // Upload Handling
    // ========================================
    console.log('📤 Setting up upload handlers...');
    
    if (uploadBox) {
        uploadBox.addEventListener('click', () => {
            console.log('🖱️ Upload box clicked');
            fileInput.click();
        });

        uploadBox.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadBox.style.borderColor = 'var(--primary)';
            uploadBox.style.transform = 'translateY(-5px)';
            uploadBox.classList.add('active');
        });

        uploadBox.addEventListener('dragleave', () => {
            uploadBox.style.borderColor = 'rgba(99, 102, 241, 0.5)';
            uploadBox.style.transform = 'translateY(0)';
            uploadBox.classList.remove('active');
        });

        uploadBox.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadBox.style.borderColor = 'rgba(99, 102, 241, 0.5)';
            uploadBox.style.transform = 'translateY(0)';
            uploadBox.classList.remove('active');

            console.log('📥 Files dropped:', e.dataTransfer.files.length);
            
            if (e.dataTransfer.files.length > 0) {
                const file = e.dataTransfer.files[0];
                console.log('📄 File:', file.name, file.type, file.size);
                
                if (file.type.startsWith('image/')) {
                    handleFile(file);
                } else {
                    showNotification('Please drop a valid image file (PNG, JPG, etc.)', 'error');
                }
            } else {
                showNotification('No files detected', 'error');
            }
        });
    } else {
        console.error('❌ Upload box not found!');
    }
    
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            console.log('📂 File input changed:', e.target.files.length);
            if (e.target.files.length > 0) {
                handleFile(e.target.files[0]);
            }
        });
    } else {
        console.error('❌ File input not found!');
    }

    // ========================================
    // File Handling
    // ========================================
    function handleFile(file) {
        console.log('🖼️ Handling file:', file.name, file.size, file.type);
        
        if (!uploadBox || !previewContainer || !originalImage) {
            console.error('❌ Required elements not found for file handling');
            showNotification('Upload system not initialized. Please refresh the page.', 'error');
            return;
        }
        
        originalFile = file;

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            showNotification('File size should be less than 10MB', 'error');
            console.error('❌ File too large:', file.size);
            return;
        }
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
            showNotification('Please select a valid image file', 'error');
            console.error('❌ Invalid file type:', file.type);
            return;
        }

        console.log('✅ File validated, reading...');

        // Display original image
        const reader = new FileReader();
        
        reader.onloadstart = () => {
            console.log('📖 Reading file...');
        };
        
        reader.onload = (e) => {
            console.log('✅ File loaded, displaying...');
            originalImage.src = e.target.result;
            processedImage.src = '';
            
            // Show preview container
            uploadBox.style.display = 'none';
            previewContainer.style.display = 'grid';
            if (downloadBtn) downloadBtn.disabled = true;
            
            console.log('✅ Preview displayed');
            showNotification('Image loaded successfully! Click "Remove Background" to process.', 'success');
        };
        
        reader.onerror = () => {
            console.error('❌ Error reading file:', reader.error);
            showNotification('Error reading file. Please try again.', 'error');
        };
        
        reader.readAsDataURL(file);
    }

    // ========================================
    // Background Removal
    // ========================================
    removeBtn.addEventListener('click', async () => {
        if (!originalFile) {
            showNotification('Please select an image first', 'error');
            return;
        }
        
        // Check if user is logged in
        if (!currentUser) {
            showNotification('Please login to remove backgrounds', 'error');
            // Open login modal
            if (loginModal) {
                loginModal.classList.add('active');
            }
            return;
        }

        // Show loading state
        previewContainer.style.display = 'none';
        loadingContainer.style.display = 'block';

        try {
            // Create FormData for upload
            const formData = new FormData();
            formData.append('image', originalFile);

            // Call the Python backend API (use relative URL)
            const response = await fetch('/remove-background', {
                method: 'POST',
                body: formData,
                credentials: 'same-origin'  // Include cookies for session
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                if (response.status === 401 || errorData.login_required) {
                    throw new Error('Please login to continue');
                }
                throw new Error(errorData.error || 'Failed to remove background');
            }

            // Get the processed image
            processedBlob = await response.blob();
            const imageUrl = URL.createObjectURL(processedBlob);

            processedImage.src = imageUrl;

            // Hide loading, show preview
            loadingContainer.style.display = 'none';
            previewContainer.style.display = 'grid';
            downloadBtn.disabled = false;

            // Update user stats
            if (currentUser) {
                currentUser.images_processed = (currentUser.images_processed || 0) + 1;
                const imagesProcessedEl = document.getElementById('imagesProcessed');
                if (imagesProcessedEl) {
                    imagesProcessedEl.textContent = currentUser.images_processed;
                }
            }

            showNotification('Background removed successfully!', 'success');

        } catch (error) {
            console.error('Error:', error);
            loadingContainer.style.display = 'none';
            previewContainer.style.display = 'grid';
            
            if (error.message.includes('login')) {
                showNotification('Please login to remove backgrounds', 'error');
                if (loginModal) {
                    loginModal.classList.add('active');
                }
            } else {
                showNotification(error.message || 'Failed to remove background', 'error');
            }
        }
    });

    // ========================================
    // Download Handler
    // ========================================
    downloadBtn.addEventListener('click', () => {
        if (!processedBlob) {
            showNotification('No image to download', 'error');
            return;
        }

        const link = document.createElement('a');
        link.href = URL.createObjectURL(processedBlob);
        link.download = `picbackground-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('Image downloaded successfully!', 'success');
    });

    // ========================================
    // Notification System
    // ========================================
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--secondary)' : 'var(--primary)'};
            color: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;

        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // ========================================
    // Smooth Scrolling
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // ========================================
    // Animation on Scroll
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and pricing cards
    document.querySelectorAll('.feature-card, .pricing-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // ========================================
    // Demo Mode (for testing without backend)
    // ========================================
    window.enableDemoMode = () => {
        removeBtn.addEventListener('click', () => {
            if (!originalFile) return;

            previewContainer.style.display = 'none';
            loadingContainer.style.display = 'block';

            // Simulate processing
            setTimeout(() => {
                // In demo mode, just show the original image with a filter
                processedImage.src = originalImage.src;
                processedImage.style.filter = 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.5))';

                loadingContainer.style.display = 'none';
                previewContainer.style.display = 'grid';
                downloadBtn.disabled = false;

                showNotification('Demo mode: Connect backend for real background removal', 'info');
            }, 2000);
        });
    };

    // Uncomment to enable demo mode for testing UI without backend
    // enableDemoMode();
});

// ========================================
// Global Functions (for HTML onclick)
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

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        if (input.type === 'password') {
            input.type = 'text';
        } else {
            input.type = 'password';
        }
    }
}
