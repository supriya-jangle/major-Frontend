// Authentication JavaScript

// DOM Elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const phoneForm = document.getElementById('phoneForm');
const phoneModal = document.getElementById('phoneModal');

// Password Toggle Function
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.classList.remove('fa-eye');
        button.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        button.classList.remove('fa-eye-slash');
        button.classList.add('fa-eye');
    }
}

// Password Strength Checker
function checkPasswordStrength(password) {
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthFill || !strengthText) return;
    
    let strength = 0;
    let feedback = '';
    
    // Length check
    if (password.length >= 8) strength += 25;
    else feedback = 'Use at least 8 characters';
    
    // Lowercase check
    if (/[a-z]/.test(password)) strength += 25;
    else feedback = feedback || 'Add lowercase letters';
    
    // Uppercase check
    if (/[A-Z]/.test(password)) strength += 25;
    else feedback = feedback || 'Add uppercase letters';
    
    // Number check
    if (/\d/.test(password)) strength += 25;
    else feedback = feedback || 'Add numbers';
    
    // Special character check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 25;
    else feedback = feedback || 'Add special characters';
    
    // Update UI
    strengthFill.className = 'strength-fill';
    if (strength <= 25) {
        strengthFill.classList.add('weak');
        strengthText.textContent = 'Weak password';
    } else if (strength <= 50) {
        strengthFill.classList.add('fair');
        strengthText.textContent = 'Fair password';
    } else if (strength <= 75) {
        strengthFill.classList.add('good');
        strengthText.textContent = 'Good password';
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = 'Strong password';
    }
}

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

function validatePassword(password) {
    return password.length >= 8;
}

function validateForm(formData) {
    const errors = [];
    
    if (formData.email && !validateEmail(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (formData.phone && !validatePhone(formData.phone)) {
        errors.push('Please enter a valid phone number');
    }
    
    if (formData.password && !validatePassword(formData.password)) {
        errors.push('Password must be at least 8 characters long');
    }
    
    if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
        errors.push('Passwords do not match');
    }
    
    if (formData.birthDate) {
        const birthDate = new Date(formData.birthDate);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (age < 13) {
            errors.push('You must be at least 13 years old to register');
        }
    }
    
    return errors;
}

// Show Message
function showMessage(message, type = 'error') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    
    // Insert at the top of the form
    const form = document.querySelector('.auth-form');
    form.insertBefore(messageDiv, form.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Login Form Handler
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        const errors = validateForm(data);
        if (errors.length > 0) {
            showMessage(errors[0]);
            return;
        }
        
        // Show loading state
        const submitBtn = loginForm.querySelector('.auth-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading"></div> Signing in...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Simulate successful login
            showMessage('Login successful! Redirecting...', 'success');
            
            // Redirect to main page after 2 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
            
        } catch (error) {
            showMessage('Login failed. Please check your credentials.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Register Form Handler
if (registerForm) {
    // Password strength checker
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', (e) => {
            checkPasswordStrength(e.target.value);
        });
    }
    
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        const errors = validateForm(data);
        if (errors.length > 0) {
            showMessage(errors[0]);
            return;
        }
        
        // Show loading state
        const submitBtn = registerForm.querySelector('.auth-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading"></div> Creating account...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Simulate successful registration
            showMessage('Account created successfully! Redirecting...', 'success');
            
            // Redirect to main page after 2 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
            
        } catch (error) {
            showMessage('Registration failed. Please try again.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Phone Modal Functions
function showPhoneLogin() {
    if (phoneModal) {
        phoneModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closePhoneModal() {
    if (phoneModal) {
        phoneModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Phone Form Handler
if (phoneForm) {
    phoneForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(phoneForm);
        const phone = formData.get('phone');
        
        if (!validatePhone(phone)) {
            showMessage('Please enter a valid phone number');
            return;
        }
        
        // Show loading state
        const submitBtn = phoneForm.querySelector('.auth-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading"></div> Sending code...';
        submitBtn.disabled = true;
        
        try {
            // Simulate sending verification code
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            showMessage('Verification code sent to your phone!', 'success');
            closePhoneModal();
            
        } catch (error) {
            showMessage('Failed to send verification code. Please try again.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Social Media Login
function socialLogin(provider) {
    const providers = {
        google: {
            name: 'Google',
            color: '#db4437',
            url: 'https://accounts.google.com/oauth/authorize'
        },
        facebook: {
            name: 'Facebook',
            color: '#4267B2',
            url: 'https://www.facebook.com/v18.0/dialog/oauth'
        },
        apple: {
            name: 'Apple',
            color: '#000000',
            url: 'https://appleid.apple.com/auth/authorize'
        }
    };
    
    const providerInfo = providers[provider];
    if (!providerInfo) return;
    
    showMessage(`Redirecting to ${providerInfo.name}...`, 'success');
    
    // Simulate social login
    setTimeout(() => {
        showMessage(`${providerInfo.name} login successful! Redirecting...`, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 1500);
}

function socialRegister(provider) {
    socialLogin(provider); // Same functionality for registration
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === phoneModal) {
        closePhoneModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && phoneModal.style.display === 'block') {
        closePhoneModal();
    }
});

// Form field animations
document.querySelectorAll('.input-wrapper input, .input-wrapper select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Auto-format phone number
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
}

// Remember me functionality
const rememberCheckbox = document.getElementById('remember');
if (rememberCheckbox) {
    rememberCheckbox.addEventListener('change', function() {
        if (this.checked) {
            localStorage.setItem('rememberUser', 'true');
        } else {
            localStorage.removeItem('rememberUser');
        }
    });
}

// Check if user should be remembered
window.addEventListener('load', function() {
    if (localStorage.getItem('rememberUser') === 'true') {
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.value = localStorage.getItem('savedEmail') || '';
        }
    }
});

// Save email when user types
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('input', function() {
        if (rememberCheckbox && rememberCheckbox.checked) {
            localStorage.setItem('savedEmail', this.value);
        }
    });
}

// Newsletter subscription
const newsletterCheckbox = document.getElementById('newsletter');
if (newsletterCheckbox) {
    newsletterCheckbox.addEventListener('change', function() {
        if (this.checked) {
            localStorage.setItem('newsletterSubscribed', 'true');
        } else {
            localStorage.removeItem('newsletterSubscribed');
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to auth card
    const authCard = document.querySelector('.auth-card');
    if (authCard) {
        authCard.classList.add('fade-in');
    }
    
    // Add slide-in animation to floating shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        setTimeout(() => {
            shape.style.opacity = '1';
            shape.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Export functions for global access
window.togglePassword = togglePassword;
window.showPhoneLogin = showPhoneLogin;
window.closePhoneModal = closePhoneModal;
window.socialLogin = socialLogin;
window.socialRegister = socialRegister;
