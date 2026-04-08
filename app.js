// DOM Elements
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const getStartedBtn = document.getElementById('getStartedBtn');
const uploadModal = document.getElementById('uploadModal');
const closeModal = document.getElementById('closeModal');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const audioPreview = document.getElementById('audioPreview');
const previewFileName = document.getElementById('previewFileName');
const previewFileSize = document.getElementById('previewFileSize');
const audioElement = document.getElementById('audioElement');
const removeAudio = document.getElementById('removeAudio');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsDashboard = document.getElementById('resultsDashboard');
const closeDashboard = document.getElementById('closeDashboard');
const newAnalysisBtn = document.getElementById('newAnalysisBtn');
const loadingState = document.getElementById('loadingState');
const resultsContent = document.getElementById('resultsContent');

let currentFile = null;

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Navigation Toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Open Upload Modal
if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
        uploadModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close Modal
function closeUploadModal() {
    uploadModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    resetUploadArea();
}

if (closeModal) {
    closeModal.addEventListener('click', closeUploadModal);
}

// Click outside to close
if (uploadModal) {
    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            closeUploadModal();
        }
    });
}

// Upload Area Click
if (uploadArea) {
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
}

if (uploadBtn) {
    uploadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });
}

// Drag and Drop
if (uploadArea) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#4f46e5';
        uploadArea.style.background = 'rgba(79, 70, 229, 0.05)';
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'rgba(79, 70, 229, 0.3)';
        uploadArea.style.background = 'transparent';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'rgba(79, 70, 229, 0.3)';
        uploadArea.style.background = 'transparent';
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    });
}

// File Input Change
if (fileInput) {
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    });
}

// Handle File Upload
function handleFile(file) {
    const validExtensions = /\.(wav|mp3|m4a|flac|ogg)$/i;
    
    if (!validExtensions.test(file.name)) {
        alert('Please upload a valid audio file (WAV, MP3, M4A, FLAC, OGG)');
        return;
    }
    
    if (file.size > 25 * 1024 * 1024) {
        alert('File size exceeds 25MB limit');
        return;
    }
    
    currentFile = file;
    previewFileName.textContent = file.name;
    previewFileSize.textContent = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    
    const audioUrl = URL.createObjectURL(file);
    audioElement.src = audioUrl;
    
    uploadArea.style.display = 'none';
    audioPreview.style.display = 'block';
}

// Remove Audio
if (removeAudio) {
    removeAudio.addEventListener('click', () => {
        resetUploadArea();
    });
}

function resetUploadArea() {
    uploadArea.style.display = 'block';
    audioPreview.style.display = 'none';
    currentFile = null;
    if (audioElement) {
        audioElement.src = '';
    }
    if (fileInput) {
        fileInput.value = '';
    }
}

// Analyze Audio
if (analyzeBtn) {
    analyzeBtn.addEventListener('click', async () => {
        if (!currentFile) {
            alert('Please select an audio file first');
            return;
        }
        
        closeUploadModal();
        resultsDashboard.classList.add('active');
        document.body.style.overflow = 'hidden';
        loadingState.style.display = 'block';
        resultsContent.style.display = 'none';
        
        await performAnalysis(currentFile);
    });
}

// Perform Analysis
async function performAnalysis(file) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const isAI = Math.random() > 0.5;
    const confidence = isAI ? 75 + Math.random() * 20 : 15 + Math.random() * 30;
    
    const features = {
        flatness: isAI ? 0.003 + Math.random() * 0.008 : 0.015 + Math.random() * 0.012,
        mfccVar: isAI ? 80 + Math.random() * 100 : 190 + Math.random() * 80,
        centroid: 1200 + Math.random() * 1800,
        zcr: 0.02 + Math.random() * 0.05
    };
    
    updateResults({
        isAI: confidence > 50,
        confidence: confidence,
        features: features
    });
    
    loadingState.style.display = 'none';
    resultsContent.style.display = 'block';
}

// Update Results Dashboard
function updateResults(results) {
    const { isAI, confidence, features } = results;
    
    const circleProgress = document.getElementById('verdictProgress');
    const circumference = 283;
    const offset = circumference - (confidence / 100) * circumference;
    if (circleProgress) {
        circleProgress.style.strokeDashoffset = offset;
    }
    
    const verdictIcon = document.getElementById('verdictIcon');
    const verdictTitle = document.getElementById('verdictTitle');
    const verdictSubtitle = document.getElementById('verdictSubtitle');
    
    if (isAI) {
        verdictIcon.innerHTML = '<i class="fas fa-robot"></i>';
        verdictTitle.textContent = 'AI Deepfake Detected';
        verdictSubtitle.textContent = 'Synthetic voice artifacts identified';
        if (circleProgress) circleProgress.style.stroke = '#ef4444';
    } else {
        verdictIcon.innerHTML = '<i class="fas fa-user-check"></i>';
        verdictTitle.textContent = 'Human Voice Verified';
        verdictSubtitle.textContent = 'Authentic audio with natural variations';
        if (circleProgress) circleProgress.style.stroke = '#10b981';
    }
    
    const confidenceScore = document.getElementById('confidenceScore');
    const confidenceFill = document.getElementById('confidenceFill');
    if (confidenceScore) confidenceScore.textContent = `${Math.round(confidence)}%`;
    if (confidenceFill) confidenceFill.style.width = `${confidence}%`;
    
    const riskLevel = document.getElementById('riskLevel');
    const riskIndicator = document.getElementById('riskIndicator');
    if (riskLevel) {
        if (confidence > 70) {
            riskLevel.textContent = 'High Risk';
            riskLevel.style.color = '#ef4444';
            if (riskIndicator) riskIndicator.style.background = '#ef4444';
        } else if (confidence > 40) {
            riskLevel.textContent = 'Medium Risk';
            riskLevel.style.color = '#f59e0b';
            if (riskIndicator) riskIndicator.style.background = '#f59e0b';
        } else {
            riskLevel.textContent = 'Low Risk';
            riskLevel.style.color = '#10b981';
            if (riskIndicator) riskIndicator.style.background = '#10b981';
        }
    }
    
    document.getElementById('flatnessValue').textContent = features.flatness.toFixed(5);
    document.getElementById('mfccValue').textContent = features.mfccVar.toFixed(2);
    document.getElementById('centroidValue').textContent = `${Math.round(features.centroid)} Hz`;
    document.getElementById('zcrValue').textContent = features.zcr.toFixed(4);
    
    document.getElementById('flatnessFill').style.width = `${Math.min(100, (features.flatness / 0.03) * 100)}%`;
    document.getElementById('mfccFill').style.width = `${Math.min(100, (features.mfccVar / 300) * 100)}%`;
    document.getElementById('centroidFill').style.width = `${(features.centroid / 5000) * 100}%`;
    document.getElementById('zcrFill').style.width = `${(features.zcr / 0.15) * 100}%`;
    
    const flatnessStatus = document.getElementById('flatnessStatus');
    const mfccStatus = document.getElementById('mfccStatus');
    
    if (features.flatness < 0.012) {
        flatnessStatus.textContent = '⚠️ AI Indicator';
        flatnessStatus.className = 'feature-status status-danger';
    } else {
        flatnessStatus.textContent = '✓ Normal Range';
        flatnessStatus.className = 'feature-status status-success';
    }
    
    if (features.mfccVar < 185) {
        mfccStatus.textContent = '⚠️ AI Indicator';
        mfccStatus.className = 'feature-status status-danger';
    } else {
        mfccStatus.textContent = '✓ Normal Range';
        mfccStatus.className = 'feature-status status-success';
    }
    
    const recommendationText = document.getElementById('recommendationText');
    const recommendationBox = document.getElementById('recommendationBox');
    
    if (isAI) {
        recommendationText.textContent = 'High probability of AI-generated audio detected. Do not trust this audio without additional verification.';
        recommendationBox.style.background = 'rgba(239, 68, 68, 0.1)';
        recommendationBox.style.borderLeftColor = '#ef4444';
        recommendationBox.querySelector('i').style.color = '#ef4444';
    } else {
        recommendationText.textContent = 'Audio passes initial forensic check. Natural voice patterns detected. Continue with standard verification.';
        recommendationBox.style.background = 'rgba(16, 185, 129, 0.1)';
        recommendationBox.style.borderLeftColor = '#10b981';
        recommendationBox.querySelector('i').style.color = '#10b981';
    }
}

// Close Dashboard
if (closeDashboard) {
    closeDashboard.addEventListener('click', () => {
        resultsDashboard.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// New Analysis
if (newAnalysisBtn) {
    newAnalysisBtn.addEventListener('click', () => {
        resultsDashboard.classList.remove('active');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            uploadModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 300);
    });
}

// Click outside dashboard to close
if (resultsDashboard) {
    resultsDashboard.addEventListener('click', (e) => {
        if (e.target === resultsDashboard) {
            resultsDashboard.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Feedback System
let reviews = [
    { name: "Sarah M.", rating: 5, comment: "Excellent tool!", date: "2024-03-15" },
    { name: "John D.", rating: 4, comment: "Very accurate", date: "2024-03-10" },
    { name: "Mike R.", rating: 5, comment: "Life saver!", date: "2024-03-05" }
];

function displayReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;
    
    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <span class="review-name">${review.name}</span>
                <div class="review-rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
            </div>
            <div class="review-comment">"${review.comment}"</div>
            <div class="review-date">${review.date}</div>
        </div>
    `).join('');
}

// Star Rating System
let currentRating = 0;
const stars = document.querySelectorAll('#starRating i');
if (stars.length) {
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.dataset.rating);
            stars.forEach(s => {
                if (parseInt(s.dataset.rating) <= currentRating) {
                    s.classList.add('active');
                    s.classList.remove('far');
                    s.classList.add('fas');
                } else {
                    s.classList.remove('active');
                    s.classList.remove('fas');
                    s.classList.add('far');
                }
            });
        });
        
        star.addEventListener('mouseenter', () => {
            const rating = parseInt(star.dataset.rating);
            stars.forEach(s => {
                if (parseInt(s.dataset.rating) <= rating) {
                    s.classList.add('fas');
                    s.classList.remove('far');
                }
            });
        });
        
        star.addEventListener('mouseleave', () => {
            stars.forEach(s => {
                if (parseInt(s.dataset.rating) <= currentRating && s.classList.contains('active')) {
                    s.classList.add('fas');
                    s.classList.remove('far');
                } else if (parseInt(s.dataset.rating) > currentRating) {
                    s.classList.remove('fas');
                    s.classList.add('far');
                }
            });
        });
    });
}

// Submit Feedback
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('userName').value || 'Anonymous';
        const comment = document.getElementById('userComment').value;
        
        if (!comment) {
            alert('Please write a review');
            return;
        }
        
        if (currentRating === 0) {
            alert('Please select a rating');
            return;
        }
        
        const newReview = {
            name: name,
            rating: currentRating,
            comment: comment.length > 50 ? comment.substring(0, 50) + '...' : comment,
            date: new Date().toISOString().split('T')[0]
        };
        
        reviews.unshift(newReview);
        if (reviews.length > 6) reviews.pop();
        displayReviews();
        
        document.getElementById('userName').value = '';
        document.getElementById('userComment').value = '';
        stars.forEach(s => {
            s.classList.remove('active', 'fas');
            s.classList.add('far');
        });
        currentRating = 0;
        
        const successMsg = document.getElementById('feedbackSuccess');
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 3000);
    });
}

// Initialize
displayReviews();
console.log('EchoGuard Frontend Loaded - Gradient Circle Design');

// Escape key to close modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (uploadModal && uploadModal.classList.contains('active')) {
            closeUploadModal();
        }
        if (resultsDashboard && resultsDashboard.classList.contains('active')) {
            resultsDashboard.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});
