/**
 * Baundeshwor Public Portal — Core UI Interactions
 * Pure Vanilla JS (zero build step, zero frameworks).
 * Handles:
 *  - Accessible mobile navigation drawer (Escape, backdrop, link close)
 *  - Navbar liquidmorphism scroll state
 *  - ScrollSpy active section indicator (only sections with matching nav links)
 *  - Back-to-top button visibility & smooth scroll
 *  - Trusted partners marquee rendering (eliminates duplicated HTML)
 *  - Touch & mouse-drag testimonial slider with keyboard/ARIA support
 *  - Animated hero stat counters (IntersectionObserver)
 *  - Service pre-selection from product cards
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScrollState();
    initMobileMenu();
    initTrustedPartnersMarquee();
    initScrollSpyAndBackToTop();
    initStatCounters();
    initProductCarouselDots();
    initTestimonialSlider();
    initProductServicePrefill();
    initMessageCharCounter();
    initFormFeedbackScroll();
    initScrollReveal();
    initSmoothAnchorScroll();
});

/* -------------------------------------------------------------------------- */
/*  Navbar Scroll State                                                       */
/* -------------------------------------------------------------------------- */
function initNavbarScrollState() {
    const navbar = document.getElementById('site-navbar');
    if (!navbar) return;

    const updateNavbar = () => {
        if (window.scrollY > 24) {
            navbar.classList.add('bg-white/85', 'shadow-glass', 'border-white/90');
            navbar.classList.remove('bg-white/65', 'shadow-glass-sm', 'border-white/70');
        } else {
            navbar.classList.remove('bg-white/85', 'shadow-glass', 'border-white/90');
            navbar.classList.add('bg-white/65', 'shadow-glass-sm', 'border-white/70');
        }
    };

    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });
}

/* -------------------------------------------------------------------------- */
/*  Accessible Mobile Bottom-Sheet Navigation Drawer                          */
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuIcon = document.getElementById('mobile-menu-icon');
    const menuSheet = document.getElementById('mobile-menu');
    const menuBackdrop = document.getElementById('mobile-menu-backdrop');
    const menuCloseBtn = document.getElementById('mobile-menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (!menuBtn || !menuSheet) return;

    let isOpen = false;

    const setMenuState = (open) => {
        isOpen = open;
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        menuSheet.setAttribute('aria-hidden', String(!open));
        menuSheet.style.transform = '';
        menuSheet.style.transition = '';

        if (open) {
            menuSheet.classList.remove('translate-y-full', 'pointer-events-none', 'opacity-0');
            menuSheet.classList.add('translate-y-0', 'opacity-100');
            if (menuBackdrop) {
                menuBackdrop.style.opacity = '';
                menuBackdrop.classList.remove('opacity-0', 'pointer-events-none');
                menuBackdrop.classList.add('opacity-100');
            }
            if (menuIcon) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark');
            }
            document.body.classList.add('overflow-hidden');
        } else {
            menuSheet.classList.add('translate-y-full', 'pointer-events-none', 'opacity-0');
            menuSheet.classList.remove('translate-y-0', 'opacity-100');
            if (menuBackdrop) {
                menuBackdrop.style.opacity = '';
                menuBackdrop.classList.add('opacity-0', 'pointer-events-none');
                menuBackdrop.classList.remove('opacity-100');
            }
            if (menuIcon) {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            }
            document.body.classList.remove('overflow-hidden');
        }
    };

    // Swipe-down gesture to dismiss bottom sheet naturally on touch devices
    let sheetTouchStartY = 0;
    let sheetDeltaY = 0;
    let isSheetDragging = false;

    const onSheetTouchStart = (event) => {
        if (!isOpen || menuSheet.scrollTop > 0) return;
        sheetTouchStartY = event.touches[0].clientY;
        sheetDeltaY = 0;
        isSheetDragging = true;
        menuSheet.style.transition = 'none';
    };

    const onSheetTouchMove = (event) => {
        if (!isSheetDragging) return;
        const delta = event.touches[0].clientY - sheetTouchStartY;
        if (delta > 0) {
            sheetDeltaY = delta;
            menuSheet.style.transform = `translateY(${delta}px)`;
            if (menuBackdrop) {
                const opacity = Math.max(0.15, 1 - delta / 320);
                menuBackdrop.style.opacity = String(opacity);
            }
        }
    };

    const onSheetTouchEnd = () => {
        if (!isSheetDragging) return;
        isSheetDragging = false;
        menuSheet.style.transition = '';
        if (sheetDeltaY > 85) {
            setMenuState(false);
        } else {
            menuSheet.style.transform = '';
            if (menuBackdrop) menuBackdrop.style.opacity = '';
        }
        sheetDeltaY = 0;
    };

    menuSheet.addEventListener('touchstart', onSheetTouchStart, { passive: true });
    menuSheet.addEventListener('touchmove', onSheetTouchMove, { passive: true });
    menuSheet.addEventListener('touchend', onSheetTouchEnd);
    menuSheet.addEventListener('touchcancel', onSheetTouchEnd);

    menuBtn.addEventListener('click', () => setMenuState(!isOpen));

    if (menuBackdrop) {
        menuBackdrop.addEventListener('click', () => setMenuState(false));
    }

    if (menuCloseBtn) {
        menuCloseBtn.addEventListener('click', () => {
            setMenuState(false);
            menuBtn.focus();
        });
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (isOpen) setMenuState(false);
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen) {
            setMenuState(false);
            menuBtn.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && isOpen) {
            setMenuState(false);
        }
    });
}

/* -------------------------------------------------------------------------- */
/*  Trusted Partners Infinite Marquee                                         */
/* -------------------------------------------------------------------------- */
function initTrustedPartnersMarquee() {
    const track = document.getElementById('trusted-marquee-track');
    if (!track) return;

    const partners = [
        {
            initials: 'TD',
            type: 'Hotel',
            name: "The Dwarika's",
            location: 'Battisputali, Kathmandu',
            badgeClasses: 'from-amber-100 to-orange-100 text-amber-800 border-amber-200/80',
        },
        {
            initials: 'YY',
            type: 'Hotel',
            name: 'Hotel Yak & Yeti',
            location: 'Durbar Marg, Kathmandu',
            badgeClasses: 'from-rose-100 to-amber-100 text-rose-800 border-rose-200/80',
        },
        {
            initials: 'HS',
            type: 'Hotel',
            name: 'Hotel Shanker',
            location: 'Lazimpat, Kathmandu',
            badgeClasses: 'from-fuchsia-100 to-pink-100 text-fuchsia-800 border-fuchsia-200/80',
        },
        {
            initials: 'SK',
            type: 'Hotel',
            name: 'The Soaltee Kathmandu',
            location: 'Tahachal, Kathmandu',
            badgeClasses: 'from-orange-100 to-yellow-100 text-orange-800 border-orange-200/80',
        },
        {
            initials: 'KM',
            type: 'Hotel',
            name: 'Kathmandu Marriott Hotel',
            location: 'Naxal, Kathmandu',
            badgeClasses: 'from-slate-200 to-zinc-100 text-slate-800 border-slate-300/70',
        },
        {
            initials: 'HR',
            type: 'Hotel',
            name: 'Hyatt Regency Kathmandu',
            location: 'Boudha, Kathmandu',
            badgeClasses: 'from-sky-100 to-cyan-100 text-sky-800 border-sky-200/80',
        },
        {
            initials: 'RK',
            type: 'Hotel',
            name: 'Radisson Hotel Kathmandu',
            location: 'Lazimpat, Kathmandu',
            badgeClasses: 'from-indigo-100 to-blue-100 text-indigo-800 border-indigo-200/80',
        },
        {
            initials: 'HK',
            type: 'Hotel',
            name: 'Hilton Kathmandu',
            location: 'Naxal, Kathmandu',
            badgeClasses: 'from-blue-100 to-sky-100 text-blue-800 border-blue-200/80',
        },
        {
            initials: 'BK',
            type: 'Restaurant',
            name: 'Burger King Nepal',
            location: 'Kathmandu Valley',
            badgeClasses: 'from-red-100 to-orange-100 text-red-800 border-red-200/80',
        },
        {
            initials: 'JT',
            type: 'Restaurant',
            name: 'Jimbu Thakali',
            location: 'Tangal, Kathmandu',
            badgeClasses: 'from-emerald-100 to-lime-100 text-emerald-800 border-emerald-200/80',
        },
        {
            initials: 'YC',
            type: 'Restaurant',
            name: 'Yala Cafe',
            location: 'Thamel, Kathmandu',
            badgeClasses: 'from-teal-100 to-emerald-100 text-teal-800 border-teal-200/80',
        },
    ];

    const createCard = (partner, isDuplicate) => `
        <article class="flex items-center gap-3.5 min-w-[248px] sm:min-w-[276px] p-3.5 sm:p-4 rounded-2xl bg-white/75 backdrop-blur-lg border border-slate-200/75 shadow-glass-sm hover:shadow-glass hover:bg-white/90 transition-all duration-300 select-none shrink-0" ${isDuplicate ? 'aria-hidden="true"' : ''}>
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${partner.badgeClasses} border flex items-center justify-center shrink-0 shadow-sm">
                <span class="text-sm sm:text-base font-extrabold tracking-wider">${partner.initials}</span>
            </div>
            <div class="flex flex-col items-start text-left min-w-0">
                <span class="text-[11px] font-bold uppercase tracking-widest text-purity-600 mb-0.5">${partner.type}</span>
                <strong class="text-sm font-bold text-slate-900 leading-snug truncate max-w-[168px] sm:max-w-[190px]">${partner.name}</strong>
                <span class="text-xs font-medium text-slate-500 leading-snug truncate max-w-[168px] sm:max-w-[190px]">${partner.location}</span>
            </div>
        </article>
    `;

    // Duplicate once for seamless infinite horizontal scrolling
    track.innerHTML =
        partners.map((p) => createCard(p, false)).join('') +
        partners.map((p) => createCard(p, true)).join('');
}

/* -------------------------------------------------------------------------- */
/*  ScrollSpy (Desktop + Mobile Bottom Tab Bar) & Back-to-Top Button          */
/* -------------------------------------------------------------------------- */
function initScrollSpyAndBackToTop() {
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav-link'));
    const bottomLinks = Array.from(document.querySelectorAll('.bottom-nav-link'));
    const backToTopBtn = document.getElementById('back-to-top');

    const trackedSections = [...navLinks, ...bottomLinks]
        .map((link) => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return null;
            const target = document.getElementById(href.slice(1));
            return target ? { id: href.slice(1), el: target } : null;
        })
        .filter(Boolean)
        .filter((item, idx, arr) => arr.findIndex((other) => other.id === item.id) === idx)
        .sort((a, b) => a.el.offsetTop - b.el.offsetTop);

    const setActiveLink = (activeId) => {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${activeId}`;
            const indicator = link.querySelector('.nav-indicator');

            if (isActive) {
                link.classList.add('text-brand-700', 'bg-brand-50/80');
                link.classList.remove('text-slate-600', 'hover:text-brand-700', 'hover:bg-white/60');
                link.setAttribute('aria-current', 'true');
                if (indicator) {
                    indicator.classList.remove('opacity-0', 'scale-x-0');
                    indicator.classList.add('opacity-100', 'scale-x-100');
                }
            } else {
                link.classList.remove('text-brand-700', 'bg-brand-50/80');
                link.classList.add('text-slate-600', 'hover:text-brand-700', 'hover:bg-white/60');
                link.removeAttribute('aria-current');
                if (indicator) {
                    indicator.classList.add('opacity-0', 'scale-x-0');
                    indicator.classList.remove('opacity-100', 'scale-x-100');
                }
            }
        });

        bottomLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${activeId}`;
            const pill = link.querySelector('.bottom-nav-pill');

            if (isActive) {
                link.classList.add('text-brand-700');
                link.classList.remove('text-slate-500');
                link.setAttribute('aria-current', 'true');
                if (pill) {
                    pill.classList.add('bg-brand-100/90', 'text-brand-700');
                    pill.classList.remove('bg-transparent');
                }
            } else {
                link.classList.remove('text-brand-700');
                link.classList.add('text-slate-500');
                link.removeAttribute('aria-current');
                if (pill) {
                    pill.classList.remove('bg-brand-100/90', 'text-brand-700');
                    pill.classList.add('bg-transparent');
                }
            }
        });
    };

    const handleScroll = () => {
        if (trackedSections.length > 0) {
            let currentId = trackedSections[0].id;
            const scrollMarker = window.scrollY + 140;

            for (const section of trackedSections) {
                if (scrollMarker >= section.el.offsetTop) {
                    currentId = section.id;
                }
            }
            setActiveLink(currentId);
        }

        if (backToTopBtn) {
            if (window.scrollY > 450) {
                backToTopBtn.classList.remove('opacity-0', 'translate-y-6', 'pointer-events-none');
                backToTopBtn.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
            } else {
                backToTopBtn.classList.add('opacity-0', 'translate-y-6', 'pointer-events-none');
                backToTopBtn.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
            }
        }
    };

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* -------------------------------------------------------------------------- */
/*  Animated Stat Counters                                                    */
/* -------------------------------------------------------------------------- */
function initStatCounters() {
    const counters = document.querySelectorAll('.stat-counter');
    if (counters.length === 0) return;

    const container = counters[0].closest('[data-stats-container]') || counters[0].parentElement;
    let hasAnimated = false;

    const runAnimation = () => {
        counters.forEach((counter) => {
            const target = Number(counter.getAttribute('data-target')) || 0;
            const duration = 1600;
            const startTime = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                // easeOutCubic
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = String(Math.round(eased * target));
                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    counter.textContent = String(target);
                }
            };

            requestAnimationFrame(tick);
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                hasAnimated = true;
                runAnimation();
                observer.disconnect();
            }
        },
        { threshold: 0.35 }
    );

    if (container) observer.observe(container);
}

/* -------------------------------------------------------------------------- */
/*  Testimonial Touch & Drag Slider                                           */
/* -------------------------------------------------------------------------- */
function initTestimonialSlider() {
    const slider = document.getElementById('testimonial-slider');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('testimonial-dots');
    const prevBtns = document.querySelectorAll('[data-slider-prev]');
    const nextBtns = document.querySelectorAll('[data-slider-next]');

    if (!slider || slides.length === 0) return;

    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideInterval = null;
    let isDragging = false;
    let startX = 0;
    let prevTranslate = 0;
    let currentTranslate = 0;

    const getVisibleSlides = () => {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    };

    const getMaxIndex = () => Math.max(0, totalSlides - getVisibleSlides());

    const updateDots = () => {
        if (!dotsContainer) return;
        Array.from(dotsContainer.children).forEach((dot, i) => {
            const active = i === currentIndex;
            dot.setAttribute('aria-current', active ? 'true' : 'false');
            dot.className = active
                ? 'h-2.5 w-8 rounded-full bg-brand-600 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500'
                : 'h-2.5 w-2.5 rounded-full bg-slate-300 hover:bg-brand-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';
        });
    };

    const renderDots = () => {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const count = getMaxIndex() + 1;

        for (let i = 0; i < count; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', `Go to testimonial group ${i + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(i);
                restartAutoSlide();
            });
            dotsContainer.appendChild(dot);
        }
        updateDots();
    };

    const goToSlide = (index) => {
        currentIndex = Math.min(Math.max(0, index), getMaxIndex());
        const slideWidth = slides[0].offsetWidth;
        slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        updateDots();
    };

    const stopAutoSlide = () => {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    };

    const startAutoSlide = () => {
        stopAutoSlide();
        slideInterval = setInterval(() => {
            const nextIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
            goToSlide(nextIndex);
        }, 4500);
    };

    const restartAutoSlide = () => {
        stopAutoSlide();
        startAutoSlide();
    };

    const getClientX = (event) => (event.type.includes('mouse') ? event.pageX : event.touches[0].clientX);

    const onDragStart = (event) => {
        isDragging = true;
        startX = getClientX(event);
        stopAutoSlide();
        slider.style.transition = 'none';
        prevTranslate = -(currentIndex * slides[0].offsetWidth);
        currentTranslate = prevTranslate;
    };

    const onDragMove = (event) => {
        if (!isDragging) return;
        const delta = getClientX(event) - startX;
        currentTranslate = prevTranslate + delta;
        slider.style.transform = `translateX(${currentTranslate}px)`;
    };

    const onDragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        slider.style.transition = '';

        const movedBy = currentTranslate - prevTranslate;
        if (movedBy < -50 && currentIndex < getMaxIndex()) {
            currentIndex += 1;
        } else if (movedBy > 50 && currentIndex > 0) {
            currentIndex -= 1;
        }

        goToSlide(currentIndex);
        startAutoSlide();
    };

    slider.addEventListener('mousedown', onDragStart);
    slider.addEventListener('touchstart', onDragStart, { passive: true });
    slider.addEventListener('mousemove', onDragMove);
    slider.addEventListener('touchmove', onDragMove, { passive: true });
    slider.addEventListener('mouseup', onDragEnd);
    slider.addEventListener('touchend', onDragEnd);
    slider.addEventListener('mouseleave', () => {
        if (isDragging) onDragEnd();
    });

    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', () => {
        if (!isDragging) startAutoSlide();
    });

    prevBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;
            goToSlide(target);
            restartAutoSlide();
        });
    });

    nextBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
            goToSlide(target);
            restartAutoSlide();
        });
    });

    slides.forEach((slide) => {
        slide.addEventListener('dragstart', (event) => event.preventDefault());
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            renderDots();
            goToSlide(Math.min(currentIndex, getMaxIndex()));
        }, 120);
    });

    renderDots();
    goToSlide(0);
    startAutoSlide();
}

/* -------------------------------------------------------------------------- */
/*  Pre-select Enquiry Service from Product Cards                             */
/* -------------------------------------------------------------------------- */
function initProductServicePrefill() {
    const serviceSelect = document.getElementById('service');
    if (!serviceSelect) return;

    document.querySelectorAll('[data-service-select]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const value = trigger.getAttribute('data-service-select');
            if (value) {
                serviceSelect.value = value;
                serviceSelect.dispatchEvent(new Event('change'));
            }
        });
    });
}

/* -------------------------------------------------------------------------- */
/*  Mobile Product Carousel Synced Pagination Dots                            */
/* -------------------------------------------------------------------------- */
function initProductCarouselDots() {
    const carousel = document.getElementById('products-carousel');
    const dotsContainer = document.getElementById('products-dots');
    if (!carousel || !dotsContainer) return;

    const cards = Array.from(carousel.querySelectorAll('article'));
    if (cards.length === 0) return;

    dotsContainer.innerHTML = '';
    const dots = cards.map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `View product ${index + 1}`);
        dot.addEventListener('click', () => {
            cards[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
        dotsContainer.appendChild(dot);
        return dot;
    });

    const updateActiveDot = () => {
        const carouselCenter = carousel.scrollLeft + carousel.offsetWidth / 2;
        let closestIndex = 0;
        let closestDistance = Infinity;

        cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const distance = Math.abs(cardCenter - carouselCenter);
            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        dots.forEach((dot, index) => {
            const active = index === closestIndex;
            dot.setAttribute('aria-current', active ? 'true' : 'false');
            dot.className = active
                ? 'h-2 w-7 rounded-full bg-brand-600 transition-all duration-300'
                : 'h-2 w-2 rounded-full bg-slate-300 active:bg-brand-400 transition-all duration-300';
        });
    };

    let rafId = null;
    carousel.addEventListener(
        'scroll',
        () => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                updateActiveDot();
                rafId = null;
            });
        },
        { passive: true }
    );

    updateActiveDot();
}

/* -------------------------------------------------------------------------- */
/*  Live Character Counter for Enquiry Message (Max 2000 chars)               */
/* -------------------------------------------------------------------------- */
function initMessageCharCounter() {
    const textarea = document.getElementById('message');
    const counter = document.getElementById('message-counter');
    const form = document.getElementById('enquiry-form');
    if (!textarea || !counter) return;

    const max = Number(textarea.getAttribute('maxlength')) || 2000;

    const updateCounter = () => {
        const len = textarea.value.length;
        counter.textContent = `${len} / ${max}`;

        if (len >= max) {
            counter.classList.add('text-red-600', 'font-bold');
            counter.classList.remove('text-amber-600', 'text-slate-400');
        } else if (len >= max * 0.9) {
            counter.classList.add('text-amber-600', 'font-semibold');
            counter.classList.remove('text-red-600', 'font-bold', 'text-slate-400');
        } else {
            counter.classList.add('text-slate-400');
            counter.classList.remove('text-red-600', 'font-bold', 'text-amber-600', 'font-semibold');
        }
    };

    textarea.addEventListener('input', updateCounter);
    if (form) {
        form.addEventListener('reset', () => setTimeout(updateCounter, 0));
    }
    updateCounter();
}

/* -------------------------------------------------------------------------- */
/*  Auto-Scroll Enquiry Form Alerts Into View on Mobile                       */
/* -------------------------------------------------------------------------- */
function initFormFeedbackScroll() {
    const alerts = [document.getElementById('form-success'), document.getElementById('form-error')].filter(Boolean);
    if (alerts.length === 0 || typeof MutationObserver === 'undefined') return;

    alerts.forEach((alertEl) => {
        let wasHidden = alertEl.classList.contains('hidden');
        const observer = new MutationObserver(() => {
            const isHidden = alertEl.classList.contains('hidden');
            if (wasHidden && !isHidden) {
                alertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            wasHidden = isHidden;
        });
        observer.observe(alertEl, { attributes: true, attributeFilter: ['class'] });
    });
}

/* -------------------------------------------------------------------------- */
/*  Subtle Progressive Scroll-Reveal Animations                               */
/* -------------------------------------------------------------------------- */
function initScrollReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (items.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
        return;
    }

    items.forEach((item) => item.classList.add('reveal-item'));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = Number(el.getAttribute('data-reveal-delay')) || 0;
                    if (delay > 0) {
                        setTimeout(() => el.classList.add('is-visible'), delay);
                    } else {
                        el.classList.add('is-visible');
                    }
                    observer.unobserve(el);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((item) => observer.observe(item));
}

/* -------------------------------------------------------------------------- */
/*  Smooth Anchor Scroll with Fixed Header Offset                             */
/* -------------------------------------------------------------------------- */
function initSmoothAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            event.preventDefault();
            const headerOffset = 92;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: 'smooth',
            });
        });
    });
}
