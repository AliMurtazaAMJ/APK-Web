document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const darkModeBtn = document.getElementById('darkModeBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const faqItems = document.querySelectorAll('.faq-item');
    const body = document.body;
    
    console.log("Script loaded");
    console.log("Dark mode button:", darkModeBtn);
    
    // Theme functions
    function toggleDarkMode() {
        console.log("Toggle dark mode called");
        if (body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    }
    
    function initTheme() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        console.log("Init theme - Dark mode from storage:", isDarkMode);
        
        if (isDarkMode) {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    }
    
    function enableDarkMode() {
        console.log("Enabling dark mode");
        body.classList.add('dark-mode');
        if (darkModeBtn) {
            darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
        localStorage.setItem('darkMode', 'true');
    }
    
    function disableDarkMode() {
        console.log("Disabling dark mode");
        body.classList.remove('dark-mode');
        if (darkModeBtn) {
            darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
        localStorage.setItem('darkMode', 'false');
    }
    
    // Initialize FAQ accordions
    function initFAQ() {
        console.log("Initializing FAQ - Items found:", faqItems.length);
        
        faqItems.forEach(function(item) {
            const question = item.querySelector('.faq-question');
            
            if (question) {
                question.addEventListener('click', function() {
                    console.log("FAQ question clicked");
                    item.classList.toggle('active');
                });
            }
        });
    }
    
    // Smooth scrolling
    function setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Add event listeners
    if (darkModeBtn) {
        console.log("Adding click listener to dark mode button");
        darkModeBtn.addEventListener('click', function() {
            console.log("Dark mode button clicked");
            toggleDarkMode();
        });
    }
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Your download will start shortly. Make sure to enable "Install from Unknown Sources" in your device settings.');
            console.log('Download button clicked');
        });
    }
    
    // Initialize theme
    initTheme();
    
    // Initialize FAQ
    initFAQ();
    
    // Smooth scroll for anchor links
    setupSmoothScrolling();
    
    // Scroll to top button functionality
    window.addEventListener('scroll', function() {
        const scrollToTopBtn = document.getElementById('scrollToTopBtn');
        
        if (window.pageYOffset > 300) {
            if (!scrollToTopBtn) {
                const btn = document.createElement('button');
                btn.id = 'scrollToTopBtn';
                btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
                btn.className = 'scroll-to-top';
                
                btn.addEventListener('click', function() {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                });
                
                document.body.appendChild(btn);
            }
        } else if (scrollToTopBtn) {
            scrollToTopBtn.remove();
        }
    });

    // Testimonial Slider functionality
    function initTestimonialSlider() {
        const slider = document.querySelector('.testimonial-slider');
        const slides = document.querySelectorAll('.testimonial-slide');
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        const dotsContainer = document.querySelector('.testimonial-dots');
        
        if (!slider || slides.length === 0) return;
        
        let currentIndex = 0;
        let slideWidth;
        let slidesPerView = 3;
        
        // Create dots based on visible slides
        function createDots() {
            if (!dotsContainer) return;
            
            dotsContainer.innerHTML = '';
            const totalDots = Math.ceil(slides.length / slidesPerView);
            
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('span');
                dot.classList.add('testimonial-dot');
                if (i === 0) dot.classList.add('active');
                
                dot.addEventListener('click', () => {
                    goToSlide(i * slidesPerView);
                });
                
                dotsContainer.appendChild(dot);
            }
        }
        
        // Update the active dot
        function updateDots() {
            if (!dotsContainer) return;
            
            const dots = dotsContainer.querySelectorAll('.testimonial-dot');
            const activeDotIndex = Math.floor(currentIndex / slidesPerView);
            
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeDotIndex);
            });
        }
        
        // Set slide width based on viewport
        function setSlideWidth() {
            const sliderContainer = slider.parentElement;
            if (!sliderContainer) return;
            
            const containerWidth = sliderContainer.offsetWidth;
            
            // Determine slides per view based on screen width
            if (window.innerWidth < 768) {
                slidesPerView = 1;
            } else if (window.innerWidth < 992) {
                slidesPerView = 2;
            } else {
                slidesPerView = 3;
            }
            
            // Calculate slide width with gap consideration
            const gap = 20; // Gap between slides in pixels (from CSS)
            slideWidth = (containerWidth - (gap * (slidesPerView - 1))) / slidesPerView;
            
            // Apply width to all slides
            slides.forEach(slide => {
                slide.style.flexBasis = `${slideWidth}px`;
                slide.style.minWidth = `${slideWidth}px`;
            });
            
            // Recreate dots after resizing
            createDots();
            
            // Make sure current slide is properly positioned after resize
            goToSlide(currentIndex);
        }
        
        // Go to specific slide
        function goToSlide(index) {
            // Ensure index is within bounds
            if (index < 0) {
                index = 0;
            } else if (index > slides.length - slidesPerView) {
                index = slides.length - slidesPerView;
            }
            
            currentIndex = index;
            
            // Calculate position with consideration for gaps
            const gap = 20; // Gap between slides in pixels (from CSS)
            const position = index * (slideWidth + gap);
            
            slider.style.transform = `translateX(-${position}px)`;
            updateDots();
        }
        
        // Next slide
        function nextSlide() {
            goToSlide(currentIndex + slidesPerView);
        }
        
        // Previous slide
        function prevSlide() {
            goToSlide(currentIndex - slidesPerView);
        }
        
        // Add event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        // Handle window resize
        window.addEventListener('resize', setSlideWidth);
        
        // Initialize slider
        setSlideWidth();
        createDots();
    }
    
    // Initialize testimonial slider
    initTestimonialSlider();

    // Typewriter animation for homepage hero (with icons and cycling)
    const typewriterFeatures = [
        { icon: 'fa-ban', text: 'No Ads' },
        { icon: 'fa-unlock', text: 'All Levels Unlocked' },
        { icon: 'fa-coins', text: 'Unlimited Coins' },
        { icon: 'fa-tachometer-alt', text: 'Speed Hack' },
        { icon: 'fa-wifi-slash', text: 'Offline Gameplay' },
        { icon: 'fa-heart', text: 'Unlimited Revives' }
    ];

    function typeWriterFeatureLoop(features, iconId, textId, speed = 70, pause = 1200) {
        const iconEl = document.getElementById(iconId);
        const textEl = document.getElementById(textId);
        if (!iconEl || !textEl) return;
        let featureIndex = 0;

        function typeFeature() {
            const { icon, text } = features[featureIndex];
            iconEl.className = 'fas ' + icon;
            textEl.textContent = '';
            let i = 0;
            function typeChar() {
                if (i < text.length) {
                    textEl.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeChar, speed);
                } else {
                    setTimeout(() => {
                        featureIndex = (featureIndex + 1) % features.length;
                        typeFeature();
                    }, pause);
                }
            }
            typeChar();
        }
        typeFeature();
    }

    if (document.getElementById('typewriter-icon') && document.getElementById('typewriter-text')) {
        typeWriterFeatureLoop(typewriterFeatures, 'typewriter-icon', 'typewriter-text', 70, 1200);
    }
}); 