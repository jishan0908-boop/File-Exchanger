// Modal Management Class
class ModalManager {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
    }

    open() {
        this.modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialize modal
const planModal = new ModalManager('planModal');

// Navigation handlers
document.getElementById('homeBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
});

document.getElementById('nextBtn').addEventListener('click', () => {
    window.location.href = 'imp.html';
});

// Plan modal triggers
document.getElementById('buySubscriptionBtn').addEventListener('click', () => {
    planModal.open();
});

document.getElementById('closePlanModal').addEventListener('click', () => {
    planModal.close();
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === planModal.modal) {
        planModal.close();
    }
});

// Advanced Search Functionality
const searchBox = document.getElementById('searchBox');
const fileCards = document.querySelectorAll('.file-card');

// Real-time search with debouncing
let searchTimeout;
searchBox.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        performSearch(e.target.value);
    }, 300); // 300ms debounce
});

function performSearch(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    let visibleCount = 0;
    
    fileCards.forEach(card => {
        const fileName = card.getAttribute('data-filename').toLowerCase();
        const userName = card.querySelector('.file-meta span:first-child').textContent.toLowerCase();
        const fileSize = card.querySelector('.file-header p').textContent.toLowerCase();
        
        // Search in filename, username, and file size
        const isMatch = fileName.includes(term) || 
                       userName.includes(term) || 
                       fileSize.includes(term);
        
        if (isMatch || term === '') {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show no results message
    showSearchResults(visibleCount, term);
}

function showSearchResults(count, term) {
    // Remove existing message
    const existingMsg = document.querySelector('.search-results-msg');
    if (existingMsg) existingMsg.remove();
    
    if (term && count === 0) {
        const msg = document.createElement('div');
        msg.className = 'search-results-msg';
        msg.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <span style="font-size: 48px;">🔍</span>
                <h3>No files found</h3>
                <p>Try searching with different keywords</p>
            </div>
        `;
        document.querySelector('.file-grid').appendChild(msg);
    }
}

// Highlight search terms
searchBox.addEventListener('focus', () => {
    searchBox.style.backgroundColor = '#fff';
});

searchBox.addEventListener('blur', () => {
    if (!searchBox.value) {
        searchBox.style.backgroundColor = '#e0d5d5';
    }
});

// Download button handlers with progress simulation
document.querySelectorAll('.download-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const card = this.closest('.file-card');
        const fileName = card.querySelector('.file-header h3').textContent;
        const fileSize = card.querySelector('.file-header p').textContent;
        
        this.disabled = true;
        this.style.opacity = '0.6';
        this.innerHTML = '⏳ Downloading...';
        
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            this.innerHTML = `⏳ ${progress}%`;
            
            if (progress >= 100) {
                clearInterval(progressInterval);
                this.innerHTML = '  Downloaded';
                
                showNotification(`"${fileName}" downloaded successfully!`, 'success');
                
                setTimeout(() => {
                    this.innerHTML = '⬇️ Download';
                    this.disabled = false;
                    this.style.opacity = '1';
                }, 3000);
            }
        }, 500);
    });
});

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#e63946' : '#007bff'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .search-results-msg {
        grid-column: 1 / -1;
    }
`;
document.head.appendChild(style);
window.addEventListener('load', () => {
    console.log('  File Exchange Platform initialized successfully!');
    
    const totalFiles = fileCards.length;
    console.log(` Total available files: ${totalFiles}`);
});