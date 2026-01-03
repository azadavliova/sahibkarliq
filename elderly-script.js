// Check if user is elderly
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('aptekUser') || '{}');
    
    if (!user.isElderly) {
        // Redirect to normal app
        window.location.href = 'index.html';
        return;
    }
    
    // Update user name if available
    if (user.name) {
        document.getElementById('userName').textContent = user.name;
    }
});

function showGovernmentMedicines() {
    document.getElementById('governmentSection').style.display = 'block';
    document.querySelector('.main-actions').style.display = 'none';
}

function hideSection() {
    document.getElementById('governmentSection').style.display = 'none';
    document.querySelector('.main-actions').style.display = 'grid';
}

function showNearbyPharmacies() {
    window.location.href = 'index.html#map';
}

function scanMedicine() {
    window.location.href = 'index.html#scan';
}

function showQRCode(medicineId) {
    document.getElementById('qrModal').style.display = 'flex';
}

function closeQRModal() {
    document.getElementById('qrModal').style.display = 'none';
}

function requestVolunteer(medicineId) {
    if (confirm('Könüllü çağırmaq istədiyinizdən əminsiniz?\n\nYaxınlıqdakı könüllülər sizə kömək etmək üçün bildiriş alacaq.')) {
        showNotification('✅ Könüllü sorğusu göndərildi! Tezliklə əlaqə saxlanılacaq', 'success');
        
        // Redirect to volunteer page
        setTimeout(() => {
            window.location.href = 'volunteer.html';
        }, 2000);
    }
}

function renewPrescription(medicineId) {
    alert('📄 Resept yeniləmə funksiyası tezliklə əlavə ediləcək.\n\nHəkiminizlə əlaqə saxlayın.');
}

function showSettings() {
    const options = [
        '⚙️ Parametrlər',
        '👤 Profil məlumatları',
        '🔔 Bildirişlər',
        '📞 Kömək xətti',
        '🚪 Çıxış'
    ];
    
    const choice = prompt(options.join('\n\n') + '\n\nSeçim edin (1-5):');
    
    if (choice === '5') {
        if (confirm('Çıxış etmək istədiyinizdən əminsiniz?')) {
            localStorage.removeItem('aptekUser');
            localStorage.removeItem('userLocation');
            window.location.href = 'welcome.html';
        }
    }
}

function showNotification(message, type = 'info') {
    const colors = {
        success: '#059669',
        error: '#DC2626',
        info: '#0099FF'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        font-size: 16px;
        font-weight: 600;
        z-index: 2000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        max-width: 90%;
        text-align: center;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 4000);
}
