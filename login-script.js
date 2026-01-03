// Global variables
let faceStream = null;
let faceRecognitionActive = false;
let userLocation = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔐 Login səhifəsi yükləndi');
    checkExistingSession();
});

// Show Face Recognition
function showFaceRecognition() {
    const modal = createModal(`
        <div class="modal-header">
            <h2>📷 Üz tanıma</h2>
            <p>Kameranı üzünüzə tutun</p>
        </div>
        <div class="modal-body">
            <div class="face-scan-area">
                <video id="faceVideo" autoplay playsinline></video>
                <div class="face-overlay">
                    <div class="face-frame">
                        <div class="corner tl"></div>
                        <div class="corner tr"></div>
                        <div class="corner bl"></div>
                        <div class="corner br"></div>
                    </div>
                    <div class="face-instruction" id="faceInstruction">
                        Üzünüzü çərçivəyə yerləşdirin
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-primary" id="startFaceBtn" onclick="startFaceRecognition()">
                Başla
            </button>
            <button class="btn-secondary" onclick="closeCurrentModal()">
                Ləğv et
            </button>
        </div>
    `);
}

// Google Login
function loginWithGoogle() {
    showNotification('🔄 Google ilə giriş...', 'info');
    
    // Simulate Google OAuth
    setTimeout(() => {
        onLoginSuccess('google', {
            name: 'İstifadəçi',
            email: 'user@gmail.com',
            method: 'google_oauth'
        });
    }, 1500);
}

// Show Register Form
function showRegister() {
    const modal = createModal(`
        <div class="modal-header">
            <h2>📝 Qeydiyyat</h2>
            <p>Yeni hesab yaradın</p>
        </div>
        <div class="modal-body">
            <div class="form-group">
                <label>Ad Soyad</label>
                <input type="text" id="regName" placeholder="Adınız və soyadınız" class="form-input">
            </div>
            <div class="form-group">
                <label>Telefon</label>
                <input type="tel" id="regPhone" placeholder="+994" class="form-input">
            </div>
            <div class="form-group">
                <label>Email (istəyə bağlı)</label>
                <input type="email" id="regEmail" placeholder="email@example.com" class="form-input">
            </div>
            <div class="checkbox-group">
                <input type="checkbox" id="regTerms">
                <label for="regTerms">İstifadə şərtlərini qəbul edirəm</label>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-primary" onclick="submitRegister()">
                Qeydiyyatı tamamla
            </button>
            <button class="btn-secondary" onclick="closeCurrentModal()">
                Ləğv et
            </button>
        </div>
    `);
}

function submitRegister() {
    const name = document.getElementById('regName').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const terms = document.getElementById('regTerms').checked;
    
    if (!name || !phone) {
        showNotification('❌ Bütün xanaları doldurun', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('❌ İstifadə şərtlərini qəbul edin', 'error');
        return;
    }
    
    showNotification('✅ Qeydiyyat uğurlu!', 'success');
    
    setTimeout(() => {
        closeCurrentModal();
        onLoginSuccess('register', {
            name: name,
            phone: phone,
            method: 'phone_register'
        });
    }, 1500);
}

// Show Phone Login
function showPhoneLogin() {
    const modal = createModal(`
        <div class="modal-header">
            <h2>📱 Telefon ilə giriş</h2>
            <p>Telefon nömrənizi daxil edin</p>
        </div>
        <div class="modal-body">
            <div class="form-group">
                <label>Telefon nömrəsi</label>
                <input type="tel" id="phoneInput" placeholder="+994" class="form-input">
            </div>
            <div class="form-group" id="otpGroup" style="display: none;">
                <label>SMS kod</label>
                <input type="text" id="otpInput" placeholder="6 rəqəmli kod" class="form-input" maxlength="6">
                <p class="hint">Demo kod: 123456</p>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-primary" id="phoneLoginBtn" onclick="loginWithPhone()">
                Davam et
            </button>
            <button class="btn-secondary" onclick="closeCurrentModal()">
                Ləğv et
            </button>
        </div>
    `);
}

// Modal Helper
function createModal(content) {
    const modal = document.createElement('div');
    modal.className = 'auth-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeCurrentModal()">✕</button>
            ${content}
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
    return modal;
}

function closeCurrentModal() {
    const modal = document.querySelector('.auth-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
    stopFaceRecognition();
}

// Check if user already logged in
function checkExistingSession() {
    const user = localStorage.getItem('aptekUser');
    if (user) {
        window.location.href = 'index.html';
    }
}

// Face Recognition
async function startFaceRecognition() {
    const btn = document.getElementById('startFaceBtn');
    const instruction = document.getElementById('faceInstruction');
    
    try {
        btn.innerHTML = '<span class="loading"></span> Kamera açılır...';
        btn.disabled = true;
        
        // Request camera permission
        faceStream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'user',
                width: { ideal: 640 },
                height: { ideal: 480 }
            } 
        });
        
        const video = document.getElementById('faceVideo');
        video.srcObject = faceStream;
        
        instruction.textContent = 'Üzünüzü çərçivəyə yerləşdirin';
        btn.innerHTML = '🔄 Skan edilir...';
        
        // Simulate face recognition (2-3 seconds)
        setTimeout(() => {
            instruction.textContent = 'Üz tanındı! ✅';
            btn.innerHTML = '<span class="success-check">✅</span>';
            
            setTimeout(() => {
                stopFaceRecognition();
                onLoginSuccess('face', {
                    name: 'İstifadəçi',
                    method: 'face_recognition'
                });
            }, 1000);
        }, 2500);
        
    } catch (error) {
        console.error('Kamera xətası:', error);
        instruction.textContent = 'Kamera icazəsi verilmədi';
        btn.innerHTML = '❌ Xəta baş verdi';
        btn.disabled = false;
        
        setTimeout(() => {
            btn.innerHTML = '📷 Yenidən cəhd et';
        }, 2000);
    }
}

function stopFaceRecognition() {
    if (faceStream) {
        faceStream.getTracks().forEach(track => track.stop());
        faceStream = null;
    }
}

// Phone Login
let otpSent = false;

function loginWithPhone() {
    const phoneInput = document.getElementById('phoneInput');
    const otpGroup = document.getElementById('otpGroup');
    const otpInput = document.getElementById('otpInput');
    const btn = document.getElementById('phoneLoginBtn');
    
    const phone = phoneInput.value.trim();
    
    if (!otpSent) {
        // Validate phone
        if (!phone || phone.length < 9) {
            alert('Düzgün telefon nömrəsi daxil edin');
            return;
        }
        
        // Send OTP
        btn.innerHTML = '<span class="loading"></span> SMS göndərilir...';
        btn.disabled = true;
        
        setTimeout(() => {
            otpSent = true;
            otpGroup.style.display = 'block';
            btn.innerHTML = 'Kodu təsdiqlə';
            btn.disabled = false;
            phoneInput.disabled = true;
            
            // Show notification
            showNotification('✅ SMS kod göndərildi: 123456', 'success');
        }, 1500);
        
    } else {
        // Verify OTP
        const otp = otpInput.value.trim();
        
        if (otp !== '123456') {
            showNotification('❌ Yanlış kod', 'error');
            return;
        }
        
        btn.innerHTML = '<span class="loading"></span> Yoxlanılır...';
        btn.disabled = true;
        
        setTimeout(() => {
            onLoginSuccess('phone', {
                name: 'İstifadəçi',
                phone: phone,
                method: 'phone_otp'
            });
        }, 1000);
    }
}

// Login Success Handler
function onLoginSuccess(method, userData) {
    console.log('✅ Giriş uğurlu:', method, userData);
    
    // Save user data
    localStorage.setItem('aptekUser', JSON.stringify(userData));
    
    // Show location permission
    document.getElementById('locationPermission').style.display = 'flex';
}

// Location Permission
async function requestLocation() {
    const btn = event.target;
    btn.innerHTML = '<span class="loading"></span> Yoxlanılır...';
    btn.disabled = true;
    
    try {
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            });
        });
        
        userLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
        };
        
        // Save location
        localStorage.setItem('userLocation', JSON.stringify(userLocation));
        
        showNotification('✅ Lokasiya qeyd edildi', 'success');
        
        setTimeout(() => {
            redirectToApp();
        }, 1000);
        
    } catch (error) {
        console.error('Lokasiya xətası:', error);
        showNotification('❌ Lokasiya icazəsi verilmədi', 'error');
        btn.innerHTML = 'Yenidən cəhd et';
        btn.disabled = false;
    }
}

function skipLocation() {
    showNotification('ℹ️ Lokasiya olmadan davam edilir', 'info');
    setTimeout(() => {
        redirectToApp();
    }, 1000);
}

function redirectToApp() {
    window.location.href = 'index.html';
}

// Notification Helper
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
        font-size: 15px;
        font-weight: 600;
        z-index: 2000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        animation: slideDown 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
    }
`;
document.head.appendChild(style);
