let faceStream = null;
let recognitionAttempts = 0;

// Start face recognition on load
document.addEventListener('DOMContentLoaded', () => {
    startFaceRecognition();
});

async function startFaceRecognition() {
    try {
        // Request camera
        faceStream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'user',
                width: { ideal: 640 },
                height: { ideal: 480 }
            } 
        });
        
        const video = document.getElementById('faceVideo');
        video.srcObject = faceStream;
        
        updateStatus('scanning', 'Sima tanınır...');
        
        // Simulate face recognition (3 seconds)
        setTimeout(() => {
            recognitionAttempts++;
            
            if (recognitionAttempts === 1) {
                // Success
                updateStatus('success', 'Sima tanındı! ✅');
                
                setTimeout(() => {
                    // Save elderly user flag
                    localStorage.setItem('aptekUser', JSON.stringify({
                        name: 'Yaşlı İstifadəçi',
                        method: 'face_recognition',
                        isElderly: true
                    }));
                    
                    // Request location
                    requestLocation();
                }, 1500);
            }
        }, 3000);
        
    } catch (error) {
        console.error('Kamera xətası:', error);
        updateStatus('error', 'Kamera icazəsi verilmədi');
        
        setTimeout(() => {
            useCode();
        }, 2000);
    }
}

function updateStatus(type, message) {
    const indicator = document.getElementById('statusIndicator');
    indicator.className = `status-indicator ${type}`;
    indicator.querySelector('span').textContent = message;
}

async function requestLocation() {
    try {
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000
            });
        });
        
        localStorage.setItem('userLocation', JSON.stringify({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        }));
        
        // Redirect to elderly dashboard
        window.location.href = 'elderly-dashboard.html';
        
    } catch (error) {
        console.error('Lokasiya xətası:', error);
        // Continue without location
        window.location.href = 'elderly-dashboard.html';
    }
}

function useCode() {
    stopCamera();
    
    const code = prompt('Şəxsi kodunuzu daxil edin:');
    
    if (code && code.length >= 4) {
        localStorage.setItem('aptekUser', JSON.stringify({
            name: 'Yaşlı İstifadəçi',
            method: 'code',
            isElderly: true
        }));
        
        window.location.href = 'elderly-dashboard.html';
    } else {
        alert('Yanlış kod. Yenidən cəhd edin.');
    }
}

function stopCamera() {
    if (faceStream) {
        faceStream.getTracks().forEach(track => track.stop());
        faceStream = null;
    }
}

function goBack() {
    stopCamera();
    window.location.href = 'welcome.html';
}

// Cleanup on page unload
window.addEventListener('beforeunload', stopCamera);
