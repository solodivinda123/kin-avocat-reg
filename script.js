// Global variables
let currentFormStep = 0;
let formData = {};

// QR Scanner Function
function openQRScanner() {
    // Check if the device supports camera access
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showMessage('Votre navigateur ne supporte pas l\'accès à la caméra pour le scan QR.', 'error');
        return;
    }
    
    // Create QR scanner modal
    const modal = document.createElement('div');
    modal.className = 'modal qr-scanner-modal';
    modal.innerHTML = `
        <div class="modal-content qr-scanner-content">
            <div class="modal-header">
                <h2>Scanner le Code QR</h2>
                <span class="close" onclick="closeQRScanner()">&times;</span>
            </div>
            <div class="qr-scanner-body">
                <div class="qr-video-container">
                    <video id="qr-video" autoplay playsinline></video>
                    <div class="qr-overlay">
                        <div class="qr-frame"></div>
                    </div>
                </div>
                <div class="qr-instructions">
                    <p>Placez le code QR dans le cadre pour le scanner</p>
                </div>
                <div class="qr-result" id="qr-result" style="display: none;">
                    <h3>Résultat du scan:</h3>
                    <p id="qr-result-text"></p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Initialize QR scanner
    initializeQRScanner();
}

function closeQRScanner() {
    const modal = document.querySelector('.qr-scanner-modal');
    if (modal) {
        // Stop video stream
        const video = document.getElementById('qr-video');
        if (video && video.srcObject) {
            const tracks = video.srcObject.getTracks();
            tracks.forEach(track => track.stop());
        }
        
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function initializeQRScanner() {
    const video = document.getElementById('qr-video');
    
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then(function(stream) {
            video.srcObject = stream;
            video.play();
            
            // Simulate QR code detection (in a real implementation, you'd use a QR library)
            setTimeout(() => {
                simulateQRDetection();
            }, 2000);
        })
        .catch(function(err) {
            console.error('Erreur d\'accès à la caméra:', err);
            showMessage('Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.', 'error');
            closeQRScanner();
        });
}

function simulateQRDetection() {
    const resultDiv = document.getElementById('qr-result');
    const resultText = document.getElementById('qr-result-text');
    
    // Simulate QR code data
    const qrData = {
        name: 'Jean-Pierre Mukeba',
        id: 'AV-2025-001',
        status: 'Actif',
        specialization: 'Droit Civil',
        expiry: '2026-12-31'
    };
    
    resultText.innerHTML = `
        <strong>Nom:</strong> ${qrData.name}<br>
        <strong>ID:</strong> ${qrData.id}<br>
        <strong>Statut:</strong> ${qrData.status}<br>
        <strong>Spécialisation:</strong> ${qrData.specialization}<br>
        <strong>Expire le:</strong> ${qrData.expiry}
    `;
    
    resultDiv.style.display = 'block';
    
    // Auto-close after 5 seconds
    setTimeout(() => {
        closeQRScanner();
        showMessage('Code QR scanné avec succès!', 'success');
    }, 5000);
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    // Add smooth scrolling
    addSmoothScrolling();
    
    // Initialize form validation
    initializeFormValidation();
    
    // Add mobile menu functionality
    initializeMobileMenu();
    
    // Add search functionality
    initializeSearch();
    
    // Add loading states
    addLoadingStates();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize hero slides
    initializeHeroSlides();
}

// Modal Functions
function showRegistrationForm() {
    const modal = document.getElementById('registrationModal');
    modal.style.display = 'block';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    document.getElementById('registrationForm').reset();
    currentFormStep = 0;
    formData = {};
    
    // Add form progress indicator
    addFormProgress();
}

function showProcessForm() {
    const modal = document.getElementById('processModal');
    modal.style.display = 'block';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    
    // Clear any error messages
    clearMessages();
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                closeModal(modal.id);
            }
        });
    }
});

// Form Validation
function initializeFormValidation() {
    const registrationForm = document.getElementById('registrationForm');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleFormSubmission);
        
        // Add real-time validation
        addRealTimeValidation();
        
        // Add file upload validation
        addFileUploadValidation();
    }
}

function addRealTimeValidation() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Remove existing error
    clearFieldError(event);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ce champ est obligatoire');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer une adresse e-mail valide');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer un numéro de téléphone valide');
            return false;
        }
    }
    
    // Date validation
    if (field.type === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        const minDate = new Date('1900-01-01');
        
        if (selectedDate > today) {
            showFieldError(field, 'La date ne peut pas être dans le futur');
            return false;
        }
        
        if (selectedDate < minDate) {
            showFieldError(field, 'Veuillez entrer une date valide');
            return false;
        }
    }
    
    // Number validation
    if (field.type === 'number' && value) {
        const min = field.getAttribute('min');
        const max = field.getAttribute('max');
        
        if (min && parseInt(value) < parseInt(min)) {
            showFieldError(field, `La valeur minimale est ${min}`);
            return false;
        }
        
        if (max && parseInt(value) > parseInt(max)) {
            showFieldError(field, `La valeur maximale est ${max}`);
            return false;
        }
    }
    
    return true;
}

function showFieldError(field, message) {
    // Remove existing error
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.color = '#dc2626';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#dc2626';
}

function clearFieldError(event) {
    const field = event.target;
    const errorDiv = field.parentNode.querySelector('.field-error');
    
    if (errorDiv) {
        errorDiv.remove();
    }
    
    field.style.borderColor = '#e5e7eb';
}

function addFileUploadValidation() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                validateFile(file, input);
            }
        });
    });
}

function validateFile(file, input) {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = input.accept.split(',');
    
    // Check file size
    if (file.size > maxSize) {
        showFieldError(input, 'Le fichier est trop volumineux (max 5MB)');
        input.value = '';
        return false;
    }
    
    // Check file type
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    const isValidType = allowedTypes.some(type => {
        if (type.startsWith('.')) {
            return fileExtension === type;
        } else if (type.includes('/')) {
            return file.type === type;
        }
        return false;
    });
    
    if (!isValidType) {
        showFieldError(input, 'Type de fichier non autorisé');
        input.value = '';
        return false;
    }
    
    return true;
}

// Form Submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    // Validate all fields
    const form = event.target;
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showMessage('Veuillez corriger les erreurs dans le formulaire', 'error');
        return;
    }
    
    // Collect form data
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        if (key === 'specialization') {
            if (!data[key]) data[key] = [];
            data[key].push(value);
        } else {
            data[key] = value;
        }
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showMessage('Votre demande a été soumise avec succès! Nous vous contacterons bientôt.', 'success');
        
        // Close modal after delay
        setTimeout(() => {
            closeModal('registrationModal');
        }, 3000);
        
        // Log form data (in real app, this would be sent to server)
        console.log('Form data:', data);
        
    }, 2000);
}

// Message System
function showMessage(message, type = 'info') {
    // Remove existing messages
    clearMessages();
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Add to modal
    const modal = document.querySelector('.modal.show');
    if (modal) {
        const modalContent = modal.querySelector('.modal-content');
        modalContent.insertBefore(messageDiv, modalContent.firstChild);
    }
}

function clearMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => msg.remove());
}

// Form Progress
function addFormProgress() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    const progressContainer = document.createElement('div');
    progressContainer.className = 'form-progress';
    progressContainer.style.marginBottom = '2rem';
    
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    
    const progressFill = document.createElement('div');
    progressFill.className = 'progress-fill';
    progressFill.style.width = '0%';
    
    progressBar.appendChild(progressFill);
    progressContainer.appendChild(progressBar);
    
    form.insertBefore(progressContainer, form.firstChild);
    
    // Update progress on scroll
    updateFormProgress();
}

function updateFormProgress() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    const sections = form.querySelectorAll('.form-section');
    const progressFill = form.querySelector('.progress-fill');
    
    if (!progressFill) return;
    
    const formRect = form.getBoundingClientRect();
    const formHeight = formRect.height;
    const scrollTop = form.scrollTop;
    const progress = Math.min((scrollTop / formHeight) * 100, 100);
    
    progressFill.style.width = `${progress}%`;
}

// Mobile Menu
function initializeMobileMenu() {
    const menuIcon = document.querySelector('.menu-icon');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuIcon && navMenu) {
        menuIcon.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-active');
            menuIcon.classList.toggle('active');
        });
    }
}

// Search Functionality
function initializeSearch() {
    const searchIcon = document.querySelector('.search-icon');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const searchTerm = prompt('Entrez votre recherche:');
            if (searchTerm) {
                // In a real app, this would search the website
                alert(`Recherche pour: "${searchTerm}"\nCette fonctionnalité sera implémentée prochainement.`);
            }
        });
    }
}

// Smooth Scrolling
function addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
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
}

// Loading States
function addLoadingStates() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
}

// Tooltips
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(event) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = event.target.getAttribute('data-tooltip');
    tooltip.style.cssText = `
        position: absolute;
        background: #1f2937;
        color: white;
        padding: 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Sidebar Navigation
function initializeSidebarNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            sidebarLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // In a real app, this would load different content
            console.log('Navigating to:', this.textContent.trim());
        });
    });
}

// Initialize sidebar navigation
document.addEventListener('DOMContentLoaded', function() {
    initializeSidebarNavigation();
});

// Form Auto-save
function initializeFormAutoSave() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Save to localStorage
            const formData = new FormData(form);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            localStorage.setItem('registrationFormData', JSON.stringify(data));
        });
    });
    
    // Load saved data
    const savedData = localStorage.getItem('registrationFormData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        Object.keys(data).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
            }
        });
    }
}

// Initialize form auto-save
document.addEventListener('DOMContentLoaded', function() {
    initializeFormAutoSave();
});

// Accessibility Enhancements
function enhanceAccessibility() {
    // Add keyboard navigation for modals
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        const focusableElements = modal.querySelectorAll('button, input, select, textarea, a');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    });
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', function() {
    enhanceAccessibility();
});

// Performance Optimization
function optimizePerformance() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    optimizePerformance();
    addSidebarInteractiveEffects();
});

// Add interactive effects to sidebar links
function addSidebarInteractiveEffects() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link:not(.sidebar-link.active)');
    const activeSidebarLink = document.querySelector('.sidebar-link.active');
    
    sidebarLinks.forEach(link => {
        // Touch events for mobile
        link.addEventListener('touchstart', function() {
            this.style.color = '#ff6b35';
            this.style.transform = 'scale(1.02)';
        });
        
        link.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.color = '';
                this.style.transform = '';
            }, 200);
        });
        
        // Mouse events for desktop
        link.addEventListener('mousedown', function() {
            this.style.color = '#ff6b35';
            this.style.transform = 'scale(1.02)';
        });
        
        link.addEventListener('mouseup', function() {
            setTimeout(() => {
                this.style.color = '';
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Special handling for active sidebar link
    if (activeSidebarLink) {
        // Touch events for mobile
        activeSidebarLink.addEventListener('touchstart', function() {
            this.style.color = '#ff6b35';
            this.style.transform = 'scale(1.02)';
        });
        
        activeSidebarLink.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.color = 'white';
                this.style.transform = '';
            }, 200);
        });
        
        // Mouse events for desktop
        activeSidebarLink.addEventListener('mousedown', function() {
            this.style.color = '#ff6b35';
            this.style.transform = 'scale(1.02)';
        });
        
        activeSidebarLink.addEventListener('mouseup', function() {
            setTimeout(() => {
                this.style.color = 'white';
                this.style.transform = '';
            }, 200);
        });
    }
}

// Hero Slides Functionality
let currentSlide = 0;
let slideInterval;

function initializeHeroSlides() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Auto-advance slides every 8 seconds
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 8000);
    
    // Pause auto-advance on hover
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        heroSection.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 8000);
        });
    }
    
    // Initialize zoom animation on the first active slide
    if (slides.length > 0) {
        const firstSlide = slides[0];
        if (firstSlide.classList.contains('active')) {
            firstSlide.style.animation = 'slowZoom 20s ease-in-out infinite';
        }
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remove active class and zoom animation from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    slides[currentSlide].style.animation = 'none';
    
    // Calculate new slide index
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Trigger zoom animation on the new active slide
    const activeSlide = slides[currentSlide];
    activeSlide.style.animation = 'none';
    activeSlide.offsetHeight; // Trigger reflow
    activeSlide.style.animation = 'slowZoom 20s ease-in-out infinite';
}

function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0 || slideIndex < 0 || slideIndex >= slides.length) return;
    
    // Remove active class and zoom animation from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    slides[currentSlide].style.animation = 'none';
    
    // Set new current slide
    currentSlide = slideIndex;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Trigger zoom animation on the new active slide
    const activeSlide = slides[currentSlide];
    activeSlide.style.animation = 'none';
    activeSlide.offsetHeight; // Trigger reflow
    activeSlide.style.animation = 'slowZoom 20s ease-in-out infinite';
}

// Submit registration and redirect to payment
function submitRegistrationAndPay() {
    // Get the submit button
    const submitButton = document.querySelector('button[onclick="submitRegistrationAndPay()"]');
    
    // Show loading state immediately
    if (submitButton) {
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
        submitButton.disabled = true;
    }
    
    // Simulate form processing and redirect
    setTimeout(() => {
        // Close the modal
        closeModal('registrationModal');
        
        // Redirect to payment page
        window.location.href = 'pay.html';
    }, 1500);
}

// Download process PDF
function downloadProcessPDF() {
    // Show loading state
    const pdfBtn = document.querySelector('.btn-primary[onclick="downloadProcessPDF()"]');
    const originalText = pdfBtn.innerHTML;
    pdfBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Génération PDF...';
    pdfBtn.disabled = true;

    // Simulate PDF generation
    setTimeout(() => {
        // Create PDF content (this would be replaced with actual PDF generation)
        const pdfContent = `
            PROCESSU D'INSCRIPTION AU BARREAU DE KINSHASA
            ===============================================

            1. PRÉREQUIS
            -------------
            • Diplôme en droit (Licence, Master ou Doctorat)
            • Examen du barreau réussi
            • Casier judiciaire vierge
            • Nationalité congolaise ou autorisation de travail

            2. DOCUMENTS REQUIS
            -------------------
            • Formulaire d'inscription complété
            • Copie du diplôme légalisée
            • Copie de la carte d'identité
            • Photo d'identité récente
            • CV détaillé
            • Attestation de réussite à l'examen du barreau
            • Certificat de bonne conduite

            3. PROCÉDURE D'INSCRIPTION
            --------------------------
            Étape 1: Soumission du formulaire en ligne
            Étape 2: Vérification des documents
            Étape 3: Entretien avec le conseil
            Étape 4: Validation finale
            Étape 5: Délivrance de la carte d'avocat

            4. FRAIS D'INSCRIPTION
            ----------------------
            • Frais de dossier: 50 USD
            • Frais d'inscription: 50 USD
            • Frais de carte d'identité: 50 USD
            Total: 150 USD

            5. DURÉE DE TRAITEMENT
            ----------------------
            • Dossier complet: 3 jours-1 semaine
            • Dossier incomplet: 2-4 semaines

            6. CONTACT
            ----------
            Email: contact@barreau-kinshasa.cd
            Téléphone: +243 XXX XXX XXX
            Adresse: Kinshasa, RDC

            Date de génération: ${new Date().toLocaleDateString('fr-FR')}
        `;

        // Create a blob with the PDF content (simulated)
        const blob = new Blob([pdfContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        
        // Create download link
        const a = document.createElement('a');
        a.href = url;
        a.download = 'processus-inscription-barreau-kinshasa.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        // Show success message
        showMessage('PDF du processus d\'inscription téléchargé avec succès !', 'success');
        
        // Reset button
        pdfBtn.innerHTML = originalText;
        pdfBtn.disabled = false;
    }, 2000);
}

function validateRegistrationForm() {
    const form = document.getElementById('registrationForm');
    const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            showMessage(`Veuillez remplir le champ "${field.previousElementSibling.textContent.replace('*', '')}"`, 'error');
            field.focus();
            return false;
        }
    }
    
    // Additional validation for email
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            showMessage('Veuillez entrer une adresse email valide', 'error');
            emailField.focus();
            return false;
        }
    }
    
    // Additional validation for phone
    const phoneField = form.querySelector('input[type="tel"]');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
        if (!phoneRegex.test(phoneField.value)) {
            showMessage('Veuillez entrer un numéro de téléphone valide', 'error');
            phoneField.focus();
            return false;
        }
    }
    
    return true;
}

// Export functions for global access
window.showRegistrationForm = showRegistrationForm;
window.showProcessForm = showProcessForm;
window.closeModal = closeModal;
window.changeSlide = changeSlide;
window.goToSlide = goToSlide;
window.submitRegistrationAndPay = submitRegistrationAndPay;
window.downloadProcessPDF = downloadProcessPDF;
