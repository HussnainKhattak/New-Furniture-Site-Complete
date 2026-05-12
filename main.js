/* ═══════════════════════════════════════════════════════════
   HUSNAIN KHATTAK — Interactive Product Catalog Logic
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* 
       ── PRODUCT DATABASE ──
       Stores all product information including category titles, hero images,
       and their respective color variants with unique messages for WhatsApp.
    */
    const productData = {
        'corner_sofa': {
            title: 'Dylan 4 Seater Plush Velvet Corner Sofa',
            heroImg: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1400&q=80',
            variants: [
                { name: 'White', desc: 'Pure and minimal, perfect for bright modern spaces.', img: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=800&q=80' },
                { name: 'Cream', desc: 'Warm and inviting, adds a touch of softness to any room.', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80' },
                { name: 'Grey', desc: 'Versatile and contemporary, a timeless choice for luxury interiors.', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
                { name: 'Black', desc: 'Bold and dramatic, makes a strong statement in any setting.', img: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80' },
                { name: 'Charcoal Grey', desc: 'Sophisticated and deep, ideal for a cinematic atmosphere.', img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=800&q=80' },
                { name: 'Cammel', desc: 'Earthy and rich, brings warmth and organic texture to your home.', img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80' }
            ]
        },
        'plush_5_seater': {
            title: 'Dylan 5 Seater Plush Velvet Corner Sofa',
            heroImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80',
            variants: [
                { name: 'Silver Grey', desc: 'High-shine plush velvet in a sophisticated silver tone.', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
                { name: 'Deep Black', desc: 'Abyssal black velvet for a dramatic, regal living room statement.', img: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80' },
                { name: 'Midnight Blue', desc: 'Rich midnight blue plush velvet, the pinnacle of luxury seating.', img: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=800&q=80' },
                { name: 'Emerald Green', desc: 'Lush emerald tones that bring nature and luxury together.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80' }
            ]
        },
        'jumbo_sofa': {
            title: 'Dylan 4 Seater Jumbo Cord Sofa',
            heroImg: 'for big background.jpeg',
            variants: [
                { name: 'White', desc: 'Pure and minimal, perfect for bright modern spaces.', img: 'white jumbo cord 4 seater.jpg' },
                { name: 'Cream', desc: 'Warm and inviting, adds a touch of softness to any room.', img: 'Cream 4 seater jumbo cord dylan corner sofa.jpeg' },
                { name: 'Grey', desc: 'Versatile and contemporary, a timeless choice for luxury interiors.', img: '4 Seater jumbo Cord Grey Corner Sofa .jpeg' },
                { name: 'Black', desc: 'Bold and dramatic, makes a strong statement in any setting.', img: 'for big background.jpeg' },
                { name: 'Charcoal Grey', desc: 'Sophisticated and deep, ideal for a cinematic atmosphere.', img: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=800&q=80' },
                { name: 'Cammel', desc: 'Earthy and rich, brings warmth and organic texture to your home.', img: 'camel jumbo cord 4 seater.jpeg' }
            ]
        },
        'jumbo_5_seater': {
            title: 'Dylan 5 Seater Jumbo Cord Sofa',
            heroImg: '5 seater cream jumbo cord sofa.jpg',
            variants: [
                { name: 'Grey', desc: 'Spacious and plush grey jumbo cord, perfect for large families.', img: '5 seater jumbo cord grey sofa.jpg' },
                { name: 'Black', desc: 'Elegant and bold black cord finish with expansive seating.', img: '5 seater black dylan corenr sofa.jpg' },
                { name: 'White', desc: 'Warm mink tones in high-quality cord fabric for a cozy lounge.', img: 'Cream 4 seater jumbo cord dylan corner sofa.jpeg' },
                { name: 'Cream', desc: 'Bright and inviting cream jumbo cord for a luxurious open feel.', img: '5 seater cream jumbo cord sofa.jpg' }
            ]
        },
        'sofa_beds': {
            title: 'Sofa Beds',
            heroImg: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80',
            variants: [
                { name: 'White', desc: 'Pure and minimal, perfect for bright modern spaces.', img: 'https://images.unsplash.com/photo-1512331283953-19967202267a?auto=format&fit=crop&w=800&q=80' },
                { name: 'Cream', desc: 'Warm and inviting, adds a touch of softness to any room.', img: 'https://images.unsplash.com/photo-1507089947368-19c1da97753e?auto=format&fit=crop&w=800&q=80' },
                { name: 'Grey', desc: 'Versatile and contemporary, a timeless choice for luxury interiors.', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80' },
                { name: 'Black', desc: 'Bold and dramatic, makes a strong statement in any setting.', img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80' },
                { name: 'Charcoal Grey', desc: 'Sophisticated and deep, ideal for a cinematic atmosphere.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80' },
                { name: 'Cammel', desc: 'Earthy and rich, brings warmth and organic texture to your home.', img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80' }
            ]
        },
        'wardrobes': {
            title: 'Sliding Mirror Wardrobes',
            heroImg: '1 mirror door sliding door wardorbes.jpeg',
            sizes: ['1 Mirrored', '2 Mirrored', '3 Mirrored'],
            variantsBySize: {
                '1 Mirrored': [
                    { name: '1 Mirrored', desc: 'Sleek single-door mirror wardrobe for compact spaces.', img: '1 mirror slidng door wardorebs.jpeg', interiorImg: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Modern Grey', desc: 'Minimalist 1-door design with full-length reflective mirror.', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Gold Trim White', desc: 'Luxury 1-door wardrobe with elegant gold accents.', img: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Oak Wood Finish', desc: 'Natural oak texture for a warm, organic bedroom feel.', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80' }
                ],
                '2 Mirrored': [
                    { name: 'Midnight Black', desc: 'Premium 2-door sliding mirror wardrobe with deep charcoal finish.', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Soft Cream', desc: 'Elegant 2-door mirrored storage for a warm bedroom feel.', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Glossy White', desc: 'High-shine white finish for a clean, modern aesthetic.', img: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Industrial Stone', desc: 'Bold stone-textured finish for contemporary interiors.', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80' }
                ],
                '3 Mirrored': [
                    { name: '3 Mirrored Door', desc: 'Expansive 3-door mirrored wardrobe for maximum storage.', img: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Classic Silver', desc: 'Grand 3-door sliding system with architectural mirror panels.', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Walnut Luxury', desc: 'Rich walnut wood finish with premium sliding mirrors.', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80' },
                    { name: 'Smoke Mirror', desc: 'Toned smoke mirror panels for a sophisticated dark luxury look.', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80', interiorImg: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80' }
                ]
            }
        },
        'dining_tables': {
            title: 'Dining Table and 6 Chairs',
            heroImg: 'Black dining table.jpeg',
            variants: [
                { name: 'Cream Marble & 6 Chairs', desc: 'Exquisite white marble with grey veining paired with plush grey velvet seating.', img: 'cream dining table.jpeg' },
                { name: 'White Dining Table & 6 Chairs', desc: 'Solid dark oak table complemented by premium black leather chairs.', img: 'full white dining table.jpeg' },
                { name: 'Black Dining Table & 6 Chairs', desc: 'Rich walnut texture with textured fabric chairs for ultimate comfort.', img: 'Black dining table.jpeg' },
                { name: 'White & Black Line ', desc: 'Ultra-modern glass top with architectural chrome-finished steel chairs.', img: 'white and black line.jpeg' },

            ]
        }
    };

    // ── ELEMENTS ──
    const categoryView = document.getElementById('categoryView');
    const productDetailView = document.getElementById('productDetailView');
    const categoryItems = document.querySelectorAll('.category-item');
    const navLinks = document.querySelectorAll('.nav-link, .nav-logo');
    const btnBack = document.getElementById('btnBack');

    const detailTitle = document.getElementById('detailTitle');
    const detailHeroImg = document.getElementById('detailHeroImg');
    const variantGrid = document.getElementById('variantGrid');

    const whatsappBase = "https://wa.me/923189846967?text=";

    /* 
       ── NAVIGATION & VIEW SWITCHING ──
       Handles transitions between the Category Grid (Page 1) 
       and the Product Detail View (Page 2).
    */
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);

                // If in detail view, close it first
                if (productDetailView.classList.contains('active')) {
                    closeProductDetails();
                    setTimeout(() => scrollToItem(targetId), 650);
                } else {
                    scrollToItem(targetId);
                }

                // Close mobile menu if open
                if (navHamburger?.classList.contains('active')) {
                    navHamburger.classList.remove('active');
                    document.querySelector('.nav-links').classList.remove('active');
                }
            }
        });
    });

    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            const catKey = item.getAttribute('data-category');
            showProductDetails(catKey);
        });
    });

    // ── NAVBAR SCROLL ──
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Sidebar replaces mobile menu logic

    // ── SCROLL SPY ──
    const spySections = document.querySelectorAll('.category-item');
    const spyLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = "";
        spySections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 250) {
                current = section.getAttribute('id');
            }
        });

        spyLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    btnBack.addEventListener('click', closeProductDetails);

    function closeProductDetails() {
        productDetailView.classList.remove('active');
        setTimeout(() => {
            productDetailView.style.display = 'none';
            categoryView.style.display = 'block';
            setTimeout(() => categoryView.style.opacity = '1', 10);
        }, 600);
    }

    /* 
       ── DYNAMIC CONTENT INJECTION ──
       Populates Page 2 with data based on the user's category selection.
    */
    const sizeSelection = document.getElementById('sizeSelection');
    let currentSelectedSize = "";

    let currentGalleryImages = [];
    let currentGalleryIndex = 0;

    function updateHeroGallery() {
        if (currentGalleryImages.length <= 1) {
            document.getElementById('galleryPrev').classList.remove('active');
            document.getElementById('galleryNext').classList.remove('active');
        } else {
            document.getElementById('galleryPrev').classList.add('active');
            document.getElementById('galleryNext').classList.add('active');
        }

        detailHeroImg.style.opacity = '0';
        setTimeout(() => {
            detailHeroImg.src = currentGalleryImages[currentGalleryIndex];
            detailHeroImg.style.opacity = '1';
        }, 300);
    }

    document.getElementById('galleryPrev').onclick = () => {
        currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        updateHeroGallery();
    };
    document.getElementById('galleryNext').onclick = () => {
        currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length;
        updateHeroGallery();
    };

    function showProductDetails(key) {
        const data = productData[key];
        if (!data) return;

        // Populate Content
        detailTitle.textContent = data.title;
        detailHeroImg.src = data.heroImg;
        currentGalleryImages = [data.heroImg];
        currentGalleryIndex = 0;
        updateHeroGallery();

        // Populate Variants Helper
        const renderVariants = (variants) => {
            variantGrid.innerHTML = '';
            variants.forEach(variant => {
                const card = document.createElement('div');
                card.className = 'variant-card fade-target visible';

                card.innerHTML = `
                    <div class="variant-img-box">
                        <img src="${variant.img}" alt="${variant.name}" class="variant-img">
                    </div>
                    <div class="variant-info">
                        <h4 class="variant-name">${variant.name}</h4>
                        <p class="variant-desc" style="font-family: var(--font-sans); font-size: 11px; color: var(--text-secondary); margin-bottom: 16px; line-height: 1.5;">${variant.desc}</p>
                        <div class="variant-actions">
                            <button class="btn-whatsapp">Order Now</button>
                        </div>
                    </div>
                `;

                card.querySelector('.variant-img-box').addEventListener('click', () => {
                    currentGalleryImages = [variant.img];
                    if (variant.interiorImg) currentGalleryImages.push(variant.interiorImg);
                    currentGalleryIndex = 0;
                    updateHeroGallery();
                });

                card.querySelector('.btn-whatsapp').onclick = (e) => {
                    e.stopPropagation();
                    const sizeText = currentSelectedSize ? ` [${currentSelectedSize}]` : "";
                    const message = encodeURIComponent(`Hello, I'm interested in the ${data.title}${sizeText} in ${variant.name} color.`);
                    window.open(whatsappBase + message, '_blank');
                };

                variantGrid.appendChild(card);
            });
        };

        // Handle Sizes (if any, like Wardrobes)
        if (sizeSelection) {
            sizeSelection.innerHTML = '';
            sizeSelection.classList.remove('active');
            currentSelectedSize = "";
            if (data.sizes) {
                sizeSelection.classList.add('active');
                data.sizes.forEach((size, idx) => {
                    const btn = document.createElement('button');
                    btn.className = 'size-btn';
                    if (idx === 0) { // Default to first size
                        btn.classList.add('active');
                        currentSelectedSize = size;
                        if (key === 'wardrobes') {
                            detailTitle.textContent = `${size} Sliding Door Wardrobe`;
                            if (data.variantsBySize) renderVariants(data.variantsBySize[size]);
                        }
                    }
                    btn.textContent = size;
                    btn.onclick = () => {
                        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        currentSelectedSize = size;

                        if (key === 'wardrobes') {
                            detailTitle.textContent = `${size} Sliding Door Wardrobe`;
                            if (data.variantsBySize) renderVariants(data.variantsBySize[size]);
                        }
                    };
                    sizeSelection.appendChild(btn);
                });
            }
        }

        // Initial render if not size-filtered or handled above
        if (!data.variantsBySize && data.variants) {
            renderVariants(data.variants);
        }

        // Transition Views
        categoryView.style.opacity = '0';
        setTimeout(() => {
            categoryView.style.display = 'none';
            productDetailView.style.display = 'block';
            setTimeout(() => {
                productDetailView.classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 10);
        }, 600);
    }

    // ── SEARCH LOGIC ──
    const searchOverlay = document.getElementById('searchOverlay');
    const btnSearchTrigger = document.getElementById('btnSearchTrigger');
    const btnCloseSearch = document.getElementById('btnCloseSearch');
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const btnExecuteSearch = document.getElementById('btnExecuteSearch');

    // ── SMART SEARCH LOGIC ──
    const searchPool = [
        {
            name: "Dylan 4 Seater Plush Velvet Corner Sofa",
            key: "corner_sofa",
            tags: ["sofa", "corner", "dylan", "plush", "velvet", "4 seater"],
            id: "corner-sofa-sec"
        },
        {
            name: "Dylan 5 Seater Plush Velvet Corner Sofa",
            key: "plush_5_seater",
            tags: ["sofa", "corner", "dylan", "plush", "velvet", "5 seater", "large", "family"],
            id: "plush-5-seater-sec"
        },
        {
            name: "Dylan 4 Seater Jumbo Cord Sofa",
            key: "jumbo_sofa",
            tags: ["sofa", "jumbo", "cord", "cored", "dylan", "seating", "soffa", "fabric", "4 seater"],
            id: "jumbo-sofa-sec"
        },
        {
            name: "Dylan 5 Seater Jumbo Cord Sofa",
            key: "jumbo_5_seater",
            tags: ["sofa", "jumbo", "cord", "cored", "dylan", "seating", "soffa", "fabric", "5 seater", "large", "family"],
            id: "jumbo-5-seater-sec"
        },
        {
            name: "Sofa Beds",
            key: "sofa_beds",
            tags: ["sofa", "bed", "sleep", "soffa", "guest bed", "sleeping"],
            id: "sofa-beds-sec"
        },
        {
            name: "Sliding Mirror Wardrobes",
            key: "wardrobes",
            tags: ["wardrobe", "wardrob", "storage", "mirror", "sliding", "cupboard", "bedroom"],
            id: "wardrobes-sec"
        },
        {
            name: "Dining Tables",
            key: "dining_tables",
            tags: ["table", "dining", "dinner", "eating", "marble", "kitchen", "furniture"],
            id: "dining-table-sec"
        }
    ];

    // Simple fuzzy matching (Levenshtein Distance)
    function getLevenshteinDistance(a, b) {
        if (a.length === 0) return b.length;
        if (b.length === 0) return a.length;
        const matrix = [];
        for (let i = 0; i <= b.length; i++) matrix[i] = [i];
        for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b.charAt(i - 1) === a.charAt(j - 1)) matrix[i][j] = matrix[i - 1][j - 1];
                else matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
            }
        }
        return matrix[b.length][a.length];
    }

    function smartMatch(query) {
        query = query.toLowerCase().trim();
        let bestMatch = null;
        let minDistance = 100;
        const suggestions = [];

        searchPool.forEach(item => {
            const nameMatch = item.name.toLowerCase().includes(query);
            const tagMatch = item.tags.some(tag => tag.includes(query));

            // Check for direct or partial match
            if (nameMatch || tagMatch) {
                suggestions.push(item);
                if (!bestMatch) bestMatch = item;
            } else {
                // Check for fuzzy match on tags and name
                const words = query.split(' ');
                words.forEach(word => {
                    item.tags.forEach(tag => {
                        const dist = getLevenshteinDistance(word, tag);
                        if (dist <= 2 && dist < minDistance) {
                            minDistance = dist;
                            bestMatch = item;
                        }
                    });
                });
            }
        });

        return { bestMatch, suggestions: [...new Set(suggestions)] };
    }

    const navbarSearchBar = document.getElementById('navbarSearchBar');
    const navSearchInput = document.getElementById('navSearchInput');
    const navSearchResults = document.getElementById('navSearchResults');
    const btnNavSearchGo = document.getElementById('btnNavSearchGo');

    const searchFeedback = document.getElementById('searchFeedback');

    const triggerSearch = (query) => {
        const { bestMatch, suggestions } = smartMatch(query);

        navbarSearchBar?.classList.remove('active');
        navSearchResults?.classList.remove('active');
        searchFeedback?.classList.remove('active');
        navSearchInput.blur();

        if (bestMatch) {
            scrollToItem(bestMatch.id);
        } else if (query.trim() !== '') {
            // "Did you mean" logic
            const closest = findClosest(query);
            if (closest) {
                searchFeedback.innerHTML = `No exact match. Did you mean <span class="did-you-mean-link">${closest.name}</span>?`;
                searchFeedback.classList.add('active');
                navbarSearchBar.classList.add('active'); // Keep bar open to show feedback

                searchFeedback.querySelector('.did-you-mean-link').addEventListener('click', () => {
                    navSearchInput.value = '';
                    triggerSearch(closest.name);
                });
            }
        }
    };

    function findClosest(query) {
        let best = null;
        let minDist = 100;
        searchPool.forEach(item => {
            const words = query.toLowerCase().split(' ');
            words.forEach(word => {
                item.tags.forEach(tag => {
                    const d = getLevenshteinDistance(word, tag);
                    if (d < minDist) {
                        minDist = d;
                        best = item;
                    }
                });
            });
        });
        return minDist <= 3 ? best : null;
    }

    function scrollToItem(id) {
        const target = document.getElementById(id);
        if (target) {
            if (productDetailView.classList.contains('active')) {
                closeProductDetails();
                setTimeout(() => performScroll(target), 650);
            } else {
                performScroll(target);
            }
        }
    }

    function performScroll(target) {
        // Custom Smooth Scroll Logic (500ms with Easing)
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - (window.innerHeight / 2) + (target.offsetHeight / 2);
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 500;
        let start = null;

        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
            else {
                // Animation complete
                target.classList.add('search-highlight');
                setTimeout(() => target.classList.remove('search-highlight'), 2000);
            }
        }

        // Easing function: easeInOutCubic
        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    }

    navSearchInput?.addEventListener('input', () => {
        const val = navSearchInput.value.toLowerCase().trim();
        if (!val || !navSearchResults) {
            navSearchResults?.classList.remove('active');
            return;
        }

        const { suggestions } = smartMatch(val);
        navSearchResults.innerHTML = '';

        if (suggestions.length > 0) {
            navSearchResults.classList.add('active');
            suggestions.forEach(match => {
                const div = document.createElement('div');
                div.className = 'nav-result-item';
                div.innerHTML = `<span>${match.name}</span>`;
                div.addEventListener('click', () => {
                    navSearchInput.value = '';
                    triggerSearch(match.name);
                });
                navSearchResults.appendChild(div);
            });
        } else {
            navSearchResults.classList.remove('active');
        }
    });

    navSearchInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') triggerSearch(navSearchInput.value);
    });

    btnNavSearchGo?.addEventListener('click', () => triggerSearch(navSearchInput.value));

    if (btnSearchTrigger) {
        btnSearchTrigger.addEventListener('click', () => {
            navbarSearchBar?.classList.toggle('active');
            if (navbarSearchBar?.classList.contains('active')) {
                setTimeout(() => navSearchInput?.focus(), 400);
            }
        });
    }

    btnNavSearchExec?.addEventListener('click', (e) => {
        e.stopPropagation();
        navbarSearchBar?.classList.remove('active');
        navSearchResults?.classList.remove('active');
        if (navSearchInput) navSearchInput.value = '';
    });

    // ── MOBILE MENU ──
    const navHamburger = document.getElementById('navHamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    if (navHamburger) {
        navHamburger.addEventListener('click', () => {
            navHamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navHamburger?.classList.remove('active');
            navLinksContainer?.classList.remove('active');
        });
    });

    if (btnExecuteSearch) {
        btnExecuteSearch.addEventListener('click', executeSearch);
    }

    // ── SCROLL REVEAL ──
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-target').forEach(el => observer.observe(el));
});
