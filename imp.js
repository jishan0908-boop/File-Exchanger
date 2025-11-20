// Modal Management Class
class ModalManager {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
    }

    open() {
        this.modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    close() {
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Initialize modals
const hostModal = new ModalManager('hostModal');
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

document.getElementById('upgradeBtn').addEventListener('click', () => {
    planModal.open();
});

document.getElementById('closePlanModal').addEventListener('click', () => {
    planModal.close();
});

// Host file modal triggers
document.getElementById('hostFileBtn').addEventListener('click', () => {
    hostModal.open();
});

document.getElementById('closeHostModal').addEventListener('click', () => {
    hostModal.close();
});

// File upload functionality
const fileInput = document.getElementById('fileInput');
const fileUploadArea = document.getElementById('fileUploadArea');
const uploadText = document.getElementById('uploadText');

fileUploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Drag and drop functionality
fileUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#007bff';
    fileUploadArea.style.backgroundColor = '#e8f4ff';
});

fileUploadArea.addEventListener('dragleave', () => {
    fileUploadArea.style.borderColor = '#ccc';
    fileUploadArea.style.backgroundColor = '#f9f9f9';
});

fileUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#ccc';
    fileUploadArea.style.backgroundColor = '#f9f9f9';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        displaySelectedFile(files[0]);
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        displaySelectedFile(e.target.files[0]);
    }
});

function displaySelectedFile(file) {
    const fileSize = (file.size / (1024 * 1024)).toFixed(2);
    uploadText.innerHTML = `
        <strong>Selected:</strong> ${file.name}<br>
        <small>Size: ${fileSize} MB</small>
    `;
    fileUploadArea.style.borderColor = '#28a745';
}

// Form submission handler
document.getElementById('hostForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const file = fileInput.files[0];
    const description = document.getElementById('fileDescription').value;
    const duration = document.getElementById('hostingDuration').value;
    const searchable = document.getElementById('makeSearchable').checked;
    
    if (!file) {
        alert('Please select a file to upload');
        return;
    }
    
    // Simulate file upload
    console.log('Uploading file:', {
        name: file.name,
        size: file.size,
        description: description,
        duration: duration,
        searchable: searchable
    });
    
    // Show success message
    alert(`File "${file.name}" is being uploaded!\n\nHosting Duration: ${duration} hours\nSearchable: ${searchable ? 'Yes' : 'No'}`);
    
    // Reset form and close modal
    document.getElementById('hostForm').reset();
    uploadText.textContent = 'Click to browse or drag and drop your file here';
    fileUploadArea.style.borderColor = '#ccc';
    hostModal.close();
    
    // In a real application, you would add the file to the upload-content grid here
});

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === hostModal.modal) {
        hostModal.close();
    }
    if (event.target === planModal.modal) {
        planModal.close();
    }
});

// Timer countdown functionality
function updateTimers() {
    const timers = document.querySelectorAll('.timer');
    
    timers.forEach(timer => {
        const timeText = timer.textContent.replace('⏱ ', '');
        const [minutes, seconds] = timeText.split('m ');
        const totalSeconds = parseInt(minutes) * 60 + parseInt(seconds);
        
        if (totalSeconds > 0) {
            const newTotalSeconds = totalSeconds - 1;
            const newMinutes = Math.floor(newTotalSeconds / 60);
            const newSeconds = newTotalSeconds % 60;
            timer.textContent = `⏱ ${newMinutes}m ${newSeconds.toString().padStart(2, '0')}s`;
        } else {
            timer.textContent = '⏱ Expired';
            timer.style.color = '#e63946';
        }
    });
}

// Update timers every second
setInterval(updateTimers, 1000);

// Stop button handlers
document.querySelectorAll('.stop-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const card = this.closest('.download-card');
        const fileName = card.querySelector('.file-text h3').textContent;
        
        if (confirm(`Are you sure you want to stop hosting "${fileName}"?`)) {
            // Add fade out animation
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                card.remove();
                
                // Show notification
                showNotification(`"${fileName}" has been stopped`, 'success');
            }, 500);
        }
    });
});

// Details button handlers
document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.download-card');
        const fileName = card.querySelector('.file-text h3').textContent;
        const fileSize = card.querySelector('.file-text p').textContent;
        const downloads = card.querySelector('.downloads').textContent;
        const userId = card.querySelector('.user-id span').textContent;
        
        alert(`File Details:\n\nName: ${fileName}\nSize: ${fileSize}\nDownloads: ${downloads}\nYour ID: ${userId}`);
    });
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);

console.log('  File Host Manager initialized successfully!');