// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Scroll to recommendations function
function scrollToRecommendations() {
    document.getElementById('recommendations').scrollIntoView({
        behavior: 'smooth'
    });
}

// AI Recommendation System
const outfitDatabase = {
    casual: [
        {
            name: "Relaxed Weekend Look",
            description: "Perfect for casual outings and weekend activities",
            price: "$89",
            items: ["Denim Jacket", "White T-shirt", "Black Jeans", "White Sneakers"],
            colors: ["#4A90E2", "#FFFFFF", "#2C3E50", "#F5F5F5"]
        },
        {
            name: "Comfortable Street Style",
            description: "Trendy and comfortable for everyday wear",
            price: "$125",
            items: ["Hoodie", "Cargo Pants", "High-top Sneakers", "Baseball Cap"],
            colors: ["#8B4513", "#2C3E50", "#000000", "#FF6B6B"]
        }
    ],
    formal: [
        {
            name: "Professional Business Look",
            description: "Perfect for office meetings and business events",
            price: "$299",
            items: ["Navy Blazer", "White Dress Shirt", "Black Dress Pants", "Leather Oxfords"],
            colors: ["#1E3A8A", "#FFFFFF", "#000000", "#8B4513"]
        },
        {
            name: "Elegant Evening Attire",
            description: "Sophisticated look for formal events",
            price: "$450",
            items: ["Black Suit", "White Dress Shirt", "Black Tie", "Black Dress Shoes"],
            colors: ["#000000", "#FFFFFF", "#000000", "#000000"]
        }
    ],
    streetwear: [
        {
            name: "Urban Street Style",
            description: "Bold and trendy street fashion",
            price: "$180",
            items: ["Oversized Hoodie", "Distressed Jeans", "High-top Sneakers", "Chain Necklace"],
            colors: ["#FF6B6B", "#2C3E50", "#000000", "#FFD700"]
        },
        {
            name: "Athleisure Vibes",
            description: "Sporty yet stylish for active lifestyle",
            price: "$95",
            items: ["Track Jacket", "Joggers", "Running Shoes", "Sports Watch"],
            colors: ["#00BFA5", "#2C3E50", "#FFFFFF", "#FF6B6B"]
        }
    ],
    vintage: [
        {
            name: "Retro Classic Look",
            description: "Timeless vintage style with modern comfort",
            price: "$165",
            items: ["Vintage Denim Jacket", "High-waisted Jeans", "Vintage Sneakers", "Round Sunglasses"],
            colors: ["#8B4513", "#2C3E50", "#FF6B6B", "#000000"]
        },
        {
            name: "70s Inspired Outfit",
            description: "Groovy vintage vibes with contemporary fit",
            price: "$140",
            items: ["Flared Jeans", "Graphic T-shirt", "Platform Sneakers", "Fringe Bag"],
            colors: ["#2C3E50", "#FF6B6B", "#FFFFFF", "#8B4513"]
        }
    ],
    minimalist: [
        {
            name: "Clean Minimalist Style",
            description: "Simple, elegant, and timeless design",
            price: "$220",
            items: ["White Button-up", "Black Trousers", "White Sneakers", "Minimalist Watch"],
            colors: ["#FFFFFF", "#000000", "#FFFFFF", "#C0C0C0"]
        },
        {
            name: "Scandinavian Chic",
            description: "Nordic-inspired minimalist fashion",
            price: "$195",
            items: ["Beige Sweater", "Gray Pants", "Brown Loafers", "Simple Tote"],
            colors: ["#F5F5DC", "#808080", "#8B4513", "#D3D3D3"]
        }
    ]
};

// Generate AI Recommendations
function generateRecommendations() {
    const stylePreference = document.getElementById('style-preference').value;
    const occasion = document.getElementById('occasion').value;
    const budget = document.getElementById('budget').value;
    
    if (!stylePreference || !occasion || !budget) {
        alert('Please fill in all fields to get recommendations!');
        return;
    }
    
    // Show loading state
    const button = document.querySelector('.recommend-button');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="loading"></div> Getting Recommendations...';
    button.disabled = true;
    
    // Simulate AI processing time
    setTimeout(() => {
        displayRecommendations(stylePreference, occasion, budget);
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Display recommendations
function displayRecommendations(style, occasion, budget) {
    const resultsDiv = document.getElementById('recommendations-results');
    const outfitsGrid = document.getElementById('outfits-grid');
    
    // Get recommendations based on style preference
    let recommendations = outfitDatabase[style] || [];
    
    // Filter by budget if needed
    if (budget === 'low') {
        recommendations = recommendations.filter(outfit => outfit.price.includes('$89') || outfit.price.includes('$95'));
    } else if (budget === 'medium') {
        recommendations = recommendations.filter(outfit => 
            outfit.price.includes('$125') || outfit.price.includes('$140') || 
            outfit.price.includes('$165') || outfit.price.includes('$180') || 
            outfit.price.includes('$195') || outfit.price.includes('$220')
        );
    } else if (budget === 'high') {
        recommendations = recommendations.filter(outfit => 
            outfit.price.includes('$299') || outfit.price.includes('$450')
        );
    }
    
    // If no specific style matches, show general recommendations
    if (recommendations.length === 0) {
        recommendations = [
            {
                name: "AI Suggested Look",
                description: "Personalized recommendation based on your preferences",
                price: "$150",
                items: ["Smart Casual Shirt", "Versatile Pants", "Comfortable Shoes", "Accessory"],
                colors: ["#6366f1", "#2C3E50", "#FFFFFF", "#FF6B6B"]
            }
        ];
    }
    
    // Clear previous results
    outfitsGrid.innerHTML = '';
    
    // Display recommendations
    recommendations.forEach((outfit, index) => {
        const outfitElement = createOutfitCard(outfit, index);
        outfitsGrid.appendChild(outfitElement);
    });
    
    // Show results with animation
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
    
    // Add fade-in animation to each outfit card
    setTimeout(() => {
        document.querySelectorAll('.outfit-item').forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('fade-in-up');
            }, index * 200);
        });
    }, 100);
}

// Create outfit card element
function createOutfitCard(outfit, index) {
    const outfitDiv = document.createElement('div');
    outfitDiv.className = 'outfit-item';
    outfitDiv.style.animationDelay = `${index * 0.2}s`;
    
    outfitDiv.innerHTML = `
        <div class="outfit-image" style="background: linear-gradient(45deg, ${outfit.colors[0]}, ${outfit.colors[1]})">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        width: 60px; height: 60px; background: rgba(255, 255, 255, 0.3); border-radius: 50%;"></div>
        </div>
        <div class="outfit-details">
            <h4>${outfit.name}</h4>
            <p>${outfit.description}</p>
            <div style="margin: 1rem 0;">
                <strong>Items:</strong>
                <ul style="list-style: none; padding: 0; margin-top: 0.5rem;">
                    ${outfit.items.map(item => `<li style="padding: 0.25rem 0; color: #64748b;">• ${item}</li>`).join('')}
                </ul>
            </div>
            <div class="outfit-price">${outfit.price}</div>
            <button onclick="saveOutfit('${outfit.name}')" style="
                background: #6366f1; 
                color: white; 
                border: none; 
                padding: 0.5rem 1rem; 
                border-radius: 5px; 
                cursor: pointer; 
                margin-top: 1rem;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#4f46e5'" onmouseout="this.style.background='#6366f1'">
                <i class="fas fa-heart"></i> Save Outfit
            </button>
        </div>
    `;
    
    return outfitDiv;
}

// Save outfit function
function saveOutfit(outfitName) {
    // In a real application, this would save to a database or local storage
    alert(`Outfit "${outfitName}" saved to your favorites!`);
    
    // Add visual feedback
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Saved!';
    button.style.background = '#10b981';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '#6366f1';
    }, 2000);
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .outfit-item, .stat');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('fade-in-up');
        }
    });
}

// Add scroll event listener
window.addEventListener('scroll', animateOnScroll);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Animate hero elements
    setTimeout(() => {
        document.querySelector('.hero-title').classList.add('fade-in-up');
    }, 300);
    
    setTimeout(() => {
        document.querySelector('.hero-subtitle').classList.add('fade-in-up');
    }, 500);
    
    setTimeout(() => {
        document.querySelector('.cta-button').classList.add('fade-in-up');
    }, 700);
    
    // Animate fashion showcase
    setTimeout(() => {
        document.querySelectorAll('.outfit-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in-up');
            }, index * 200);
        });
    }, 1000);
});

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Form validation
function validateForm() {
    const stylePreference = document.getElementById('style-preference').value;
    const occasion = document.getElementById('occasion').value;
    const budget = document.getElementById('budget').value;
    
    if (!stylePreference || !occasion || !budget) {
        return false;
    }
    return true;
}

// Add form validation on submit
document.querySelector('.recommend-button').addEventListener('click', (e) => {
    if (!validateForm()) {
        e.preventDefault();
        alert('Please fill in all fields to get recommendations!');
        return;
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList.contains('form-input')) {
        generateRecommendations();
    }
});

// Image Upload Functionality
let uploadedImages = [];

// File input change handler
document.getElementById('file-input').addEventListener('change', handleFileSelect);

// Drag and drop functionality
const uploadArea = document.getElementById('upload-area');

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    handleFiles(files);
});

// Click to upload
uploadArea.addEventListener('click', () => {
    document.getElementById('file-input').click();
});

function handleFileSelect(e) {
    const files = e.target.files;
    handleFiles(files);
}

function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                addImageToGallery(e.target.result, file.name);
            };
            reader.readAsDataURL(file);
        }
    });
}

function addImageToGallery(imageSrc, fileName) {
    const uploadedImagesContainer = document.getElementById('uploaded-images');
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'uploaded-image fade-in-up';
    
    imageDiv.innerHTML = `
        <img src="${imageSrc}" alt="${fileName}">
        <button class="remove-btn" onclick="removeImage(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    uploadedImagesContainer.appendChild(imageDiv);
    uploadedImages.push({
        src: imageSrc,
        name: fileName
    });
    
    // Animate the new image
    setTimeout(() => {
        imageDiv.style.opacity = '1';
        imageDiv.style.transform = 'scale(1)';
    }, 100);
}

function removeImage(button) {
    const imageDiv = button.parentElement;
    const imageSrc = imageDiv.querySelector('img').src;
    
    // Remove from array
    uploadedImages = uploadedImages.filter(img => img.src !== imageSrc);
    
    // Animate removal
    imageDiv.style.transform = 'scale(0)';
    imageDiv.style.opacity = '0';
    
    setTimeout(() => {
        imageDiv.remove();
    }, 300);
}

// Enhanced AI recommendations with uploaded images
function generateRecommendationsWithWardrobe() {
    const stylePreference = document.getElementById('style-preference').value;
    const occasion = document.getElementById('occasion').value;
    const budget = document.getElementById('budget').value;
    
    if (!stylePreference || !occasion || !budget) {
        alert('Please fill in all fields to get recommendations!');
        return;
    }
    
    // Show loading state
    const button = document.querySelector('.recommend-button');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="loading"></div> Analyzing Your Wardrobe...';
    button.disabled = true;
    
    // Simulate AI processing with wardrobe analysis
    setTimeout(() => {
        displayEnhancedRecommendations(stylePreference, occasion, budget);
        button.innerHTML = originalText;
        button.disabled = false;
    }, 3000);
}

function displayEnhancedRecommendations(style, occasion, budget) {
    const resultsDiv = document.getElementById('recommendations-results');
    const outfitsGrid = document.getElementById('outfits-grid');
    
    // Get recommendations based on style preference
    let recommendations = outfitDatabase[style] || [];
    
    // Filter by budget if needed
    if (budget === 'low') {
        recommendations = recommendations.filter(outfit => outfit.price.includes('$89') || outfit.price.includes('$95'));
    } else if (budget === 'medium') {
        recommendations = recommendations.filter(outfit => 
            outfit.price.includes('$125') || outfit.price.includes('$140') || 
            outfit.price.includes('$165') || outfit.price.includes('$180') || 
            outfit.price.includes('$195') || outfit.price.includes('$220')
        );
    } else if (budget === 'high') {
        recommendations = recommendations.filter(outfit => 
            outfit.price.includes('$299') || outfit.price.includes('$450')
        );
    }
    
    // If no specific style matches, show general recommendations
    if (recommendations.length === 0) {
        recommendations = [
            {
                name: "AI Suggested Look",
                description: "Personalized recommendation based on your preferences",
                price: "$150",
                items: ["Smart Casual Shirt", "Versatile Pants", "Comfortable Shoes", "Accessory"],
                colors: ["#6366f1", "#2C3E50", "#FFFFFF", "#FF6B6B"]
            }
        ];
    }
    
    // Clear previous results
    outfitsGrid.innerHTML = '';
    
    // Add wardrobe analysis message if images are uploaded
    if (uploadedImages.length > 0) {
        const analysisMessage = document.createElement('div');
        analysisMessage.className = 'wardrobe-analysis';
        analysisMessage.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 2rem; text-align: center;">
                <i class="fas fa-brain" style="font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                <h4>Wardrobe Analysis Complete</h4>
                <p>Based on your ${uploadedImages.length} uploaded items, here are personalized recommendations:</p>
            </div>
        `;
        outfitsGrid.appendChild(analysisMessage);
    }
    
    // Display recommendations
    recommendations.forEach((outfit, index) => {
        const outfitElement = createEnhancedOutfitCard(outfit, index);
        outfitsGrid.appendChild(outfitElement);
    });
    
    // Show results with animation
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
    
    // Add fade-in animation to each outfit card
    setTimeout(() => {
        document.querySelectorAll('.outfit-item').forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('fade-in-up');
            }, index * 200);
        });
    }, 100);
}

function createEnhancedOutfitCard(outfit, index) {
    const outfitDiv = document.createElement('div');
    outfitDiv.className = 'outfit-item';
    outfitDiv.style.animationDelay = `${index * 0.2}s`;
    
    // Use uploaded images if available, otherwise use placeholder
    const imageSrc = uploadedImages.length > 0 ? 
        uploadedImages[index % uploadedImages.length].src : 
        `https://images.unsplash.com/photo-${1500000000000 + index}?w=400&h=300&fit=crop`;
    
    outfitDiv.innerHTML = `
        <div class="outfit-image" style="background: linear-gradient(45deg, ${outfit.colors[0]}, ${outfit.colors[1]})">
            <img src="${imageSrc}" alt="${outfit.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="outfit-details">
            <h4>${outfit.name}</h4>
            <p>${outfit.description}</p>
            <div style="margin: 1rem 0;">
                <strong>Items:</strong>
                <ul style="list-style: none; padding: 0; margin-top: 0.5rem;">
                    ${outfit.items.map(item => `<li style="padding: 0.25rem 0; color: #64748b;">• ${item}</li>`).join('')}
                </ul>
            </div>
            <div class="outfit-price">${outfit.price}</div>
            <button onclick="saveOutfit('${outfit.name}')" style="
                background: #6366f1; 
                color: white; 
                border: none; 
                padding: 0.5rem 1rem; 
                border-radius: 5px; 
                cursor: pointer; 
                margin-top: 1rem;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#4f46e5'" onmouseout="this.style.background='#6366f1'">
                <i class="fas fa-heart"></i> Save Outfit
            </button>
        </div>
    `;
    
    return outfitDiv;
}

// Update the generateRecommendations function to use the enhanced version
function generateRecommendations() {
    generateRecommendationsWithWardrobe();
}

// Image Quality Enhancement Functions
function optimizeImageQuality() {
    // Add image loading optimization
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Add loading optimization
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Add high-quality rendering
        img.style.imageRendering = 'crisp-edges';
        img.style.imageRendering = '-webkit-optimize-contrast';
        
        // Add loading state
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.parentElement.classList.add('loaded');
        });
        
        // Add error handling
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Image failed to load:', this.src);
        });
    });
}

// Lazy Loading with Intersection Observer
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Image Preloading for Better Performance
function preloadCriticalImages() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=400&fit=crop&q=80&auto=format&fm=webp',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80&auto=format&fm=webp'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Enhanced Image Upload with Quality Optimization
function optimizeUploadedImage(file) {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = function() {
            // Calculate optimal dimensions
            const maxWidth = 1200;
            const maxHeight = 1200;
            let { width, height } = img;
            
            if (width > maxWidth || height > maxHeight) {
                const ratio = Math.min(maxWidth / width, maxHeight / height);
                width *= ratio;
                height *= ratio;
            }
            
            canvas.width = width;
            canvas.height = height;
            
            // Draw with high quality
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, width, height);
            
            // Convert to high-quality blob
            canvas.toBlob((blob) => {
                resolve(blob);
            }, 'image/webp', 0.9);
        };
        
        img.src = URL.createObjectURL(file);
    });
}

// Update the addImageToGallery function for better quality
function addImageToGallery(imageSrc, fileName) {
    const uploadedImagesContainer = document.getElementById('uploaded-images');
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'uploaded-image fade-in-up image-container';
    
    imageDiv.innerHTML = `
        <img src="${imageSrc}" alt="${fileName}" class="high-quality-img" loading="lazy">
        <button class="remove-btn" onclick="removeImage(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    uploadedImagesContainer.appendChild(imageDiv);
    uploadedImages.push({
        src: imageSrc,
        name: fileName
    });
    
    // Animate the new image
    setTimeout(() => {
        imageDiv.style.opacity = '1';
        imageDiv.style.transform = 'scale(1)';
    }, 100);
}

// Enhanced file handling with quality optimization
function handleFiles(files) {
    Array.from(files).forEach(async file => {
        if (file.type.startsWith('image/')) {
            try {
                // Optimize image quality
                const optimizedBlob = await optimizeUploadedImage(file);
                const reader = new FileReader();
                reader.onload = (e) => {
                    addImageToGallery(e.target.result, file.name);
                };
                reader.readAsDataURL(optimizedBlob);
            } catch (error) {
                console.error('Image optimization failed:', error);
                // Fallback to original file
                const reader = new FileReader();
                reader.onload = (e) => {
                    addImageToGallery(e.target.result, file.name);
                };
                reader.readAsDataURL(file);
            }
        }
    });
}

// Initialize image quality enhancements
document.addEventListener('DOMContentLoaded', function() {
    optimizeImageQuality();
    initLazyLoading();
    preloadCriticalImages();
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could be used for next outfit
            console.log('Swipe up detected');
        } else {
            // Swipe down - could be used for previous outfit
            console.log('Swipe down detected');
        }
    }
}
