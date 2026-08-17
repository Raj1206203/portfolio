document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    initNavbarScroll();
    initSmoothScroll();
    initActiveNavHighlight();
    initTerminalTyping();
    initScrollReveal();
    initBackToTop();
    initDynamicYear();
    initContactFormValidation();
});

/**
 * Navbar scroll behavior: updates shadow/background on scroll
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const updateNavbar = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };
    window.addEventListener('scroll', updateNavbar);
    updateNavbar(); // check on load
}

/**
 * Smooth scrolling for anchor links with header offset
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 70;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Mobile menu auto-close
                const navbarCollapse = document.getElementById('navbarNav');
                const toggler = document.querySelector('.navbar-toggler');
                if (navbarCollapse && navbarCollapse.classList.contains('show') && toggler) {
                    if (window.getComputedStyle(toggler).display !== 'none') {
                        toggler.click();
                    }
                }
            }
        });
    });
}

/**
 * Active Navigation Highlight on Scroll
 */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Triggers in the active mid-section of the screen
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

/**
 * Typewriter effect inside the visual Terminal Mockup
 */
function initTerminalTyping() {
    const terminalBody = document.getElementById('terminal-content');
    if (!terminalBody) return;
    
    const commands = [
        { type: 'command', text: 'npx create-dev-profile --user raj-patel' },
        { type: 'output', text: 'Initializing developer environment...' },
        { type: 'output', text: '✔ Profile loaded: Raj D Patel' },
        { type: 'command', text: 'cat info.json' },
        { type: 'code', text: '{\n  "role": "Full Stack Developer",\n  "status": "Ready for Opportunities",\n  "focus": "React, Node.js, MongoDB",\n  "location": "Surat, Gujarat"\n}' }
    ];
    
    let lineIdx = 0;
    
    function typeLine() {
        if (lineIdx >= commands.length) {
            // Keep typing cursor blinking at the end of typing
            const cursorLine = document.createElement('div');
            cursorLine.className = 'terminal-line';
            cursorLine.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-cursor"></span>`;
            terminalBody.appendChild(cursorLine);
            return;
        }
        
        const commandData = commands[lineIdx];
        const lineElement = document.createElement('div');
        lineElement.className = 'terminal-line';
        
        if (commandData.type === 'command') {
            lineElement.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-command"></span><span class="terminal-cursor"></span>`;
            terminalBody.appendChild(lineElement);
            
            const commandSpan = lineElement.querySelector('.terminal-command');
            const cursorSpan = lineElement.querySelector('.terminal-cursor');
            let charIdx = 0;
            
            function typeChar() {
                if (charIdx < commandData.text.length) {
                    commandSpan.textContent += commandData.text.charAt(charIdx);
                    charIdx++;
                    setTimeout(typeChar, 40);
                } else {
                    cursorSpan.remove(); // Remove cursor from finished line
                    lineIdx++;
                    setTimeout(typeLine, 500);
                }
            }
            typeChar();
        } else if (commandData.type === 'output') {
            lineElement.innerHTML = `<span class="terminal-output">${commandData.text}</span>`;
            terminalBody.appendChild(lineElement);
            lineIdx++;
            setTimeout(typeLine, 600);
        } else if (commandData.type === 'code') {
            // Parse JSON structure to apply syntax highlighting colors
            const lines = commandData.text.split('\n');
            let blockHtml = '<pre class="terminal-code-block m-0">';
            
            lines.forEach((line, idx) => {
                let formattedLine = line;
                // Highlight keys
                formattedLine = formattedLine.replace(/(".*?"): /g, '<span class="syntax-keyword">$1</span>: ');
                // Highlight string values
                formattedLine = formattedLine.replace(/: ("[^"]*?")/g, ': <span class="syntax-string">$1</span>');
                // Highlight bracket tokens
                formattedLine = formattedLine.replace(/([\{\}\[\]])/g, '<span class="syntax-keyword">$1</span>');
                
                blockHtml += formattedLine + (idx < lines.length - 1 ? '\n' : '');
            });
            
            blockHtml += '</pre>';
            lineElement.innerHTML = `<span class="terminal-output">${blockHtml}</span>`;
            terminalBody.appendChild(lineElement);
            lineIdx++;
            setTimeout(typeLine, 800);
        }
    }
    
    // Start after small loading delay
    setTimeout(typeLine, 1000);
}

/**
 * Scroll Reveal Animations using IntersectionObserver
 */
function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal-item');
    if (revealItems.length === 0) return;
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal animation occurs once
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -80px 0px', // Triggers slightly before element enters view
        threshold: 0.05
    });
    
    revealItems.forEach(item => revealObserver.observe(item));
}

/**
 * Back to top floating button logic
 */
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Dynamic year injection in the footer
 */
function initDynamicYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
}

/**
 * Contact Form Front-End Validation and feedback
 */
function initContactFormValidation() {
    const form = document.getElementById('portfolioContactForm');
    const formResponse = document.getElementById('formResponse');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        let isValid = true;
        
        // Form Fields
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const subjectInput = document.getElementById('contactSubject');
        const messageInput = document.getElementById('contactMessage');
        
        // Helper validation function
        const setFieldState = (input, isValidField, customMessage = '') => {
            const feedback = input.nextElementSibling;
            if (isValidField) {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            } else {
                input.classList.remove('is-valid');
                input.classList.add('is-invalid');
                if (feedback && feedback.classList.contains('invalid-feedback') && customMessage) {
                    feedback.textContent = customMessage;
                }
                isValid = false;
            }
        };
        
        // 1. Name Check
        if (nameInput) {
            const val = nameInput.value.trim();
            setFieldState(nameInput, val.length > 0, "Please enter your name.");
        }
        
        // 2. Email Check
        if (emailInput) {
            const val = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (val.length === 0) {
                setFieldState(emailInput, false, "Please enter your email address.");
            } else if (!emailRegex.test(val)) {
                setFieldState(emailInput, false, "Please enter a valid email address (e.g. name@example.com).");
            } else {
                setFieldState(emailInput, true);
            }
        }
        
        // 3. Subject Check
        if (subjectInput) {
            const val = subjectInput.value.trim();
            setFieldState(subjectInput, val.length > 0, "Please enter a subject.");
        }
        
        // 4. Message Check
        if (messageInput) {
            const val = messageInput.value.trim();
            if (val.length === 0) {
                setFieldState(messageInput, false, "Please enter your message.");
            } else if (val.length < 15) {
                setFieldState(messageInput, false, `Message is too short. Please enter at least 15 characters (currently ${val.length} characters).`);
            } else {
                setFieldState(messageInput, true);
            }
        }
        
        if (isValid) {
            // Success response
            if (formResponse) {
                formResponse.innerHTML = `
                    <div class="alert alert-custom alert-custom-success alert-dismissible fade show" role="alert">
                        <strong>Thank you, ${nameInput.value.trim()}!</strong> Your message has been sent successfully. I will get back to you soon.
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Close" style="padding: 1.1rem 1rem;"></button>
                    </div>
                `;
            }
            // Reset form status styles
            form.reset();
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                if (input) {
                    input.classList.remove('is-valid');
                    input.classList.remove('is-invalid');
                }
            });
        } else {
            // Error response
            if (formResponse) {
                formResponse.innerHTML = `
                    <div class="alert alert-custom alert-custom-danger alert-dismissible fade show" role="alert">
                        <strong>Form validation failed.</strong> Please correct the errors in the highlighted fields.
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Close" style="padding: 1.1rem 1rem;"></button>
                    </div>
                `;
            }
        }
    });
}
