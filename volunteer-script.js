// Sample data
const requests = [
    {
        id: 1,
        name: 'Əli Məmmədov',
        age: 78,
        medicine: 'Ürək dərmanı',
        prescription: 'Dövlət resepti',
        distance: 0.5,
        time: '2 saat əvvəl',
        urgency: 'urgent',
        address: 'Nizami küç. 45, mənzil 12',
        phone: '+994 50 123 45 67',
        notes: 'Giriş qapısı sağ tərəfdədir. Zəng çalmaq lazımdır.',
        urgencyNote: 'Dərman bu gün götürülməlidir'
    },
    {
        id: 2,
        name: 'Fatma Həsənova',
        age: 82,
        medicine: 'Şəkər dərmanı',
        prescription: 'Dövlət resepti',
        distance: 1.2,
        time: '5 saat əvvəl',
        urgency: 'medium',
        address: '28 May küç. 78, mənzil 5',
        phone: '+994 51 234 56 78',
        notes: 'Lift işləmir, 2-ci mərtəbə.',
        urgencyNote: 'Bu həftə götürülməlidir'
    },
    {
        id: 3,
        name: 'Həsən Əliyev',
        age: 75,
        medicine: 'Təzyiq dərmanı',
        prescription: 'Dövlət resepti',
        distance: 2.1,
        time: '1 gün əvvəl',
        urgency: 'normal',
        address: 'Azadlıq prospekti 120, mənzil 34',
        phone: '+994 55 345 67 89',
        notes: 'Domofon kodu: 1234',
        urgencyNote: 'Bu ay götürülməlidir'
    }
];

let currentRequest = null;

// Tab switching
function showVolunteerTab(tab) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(t => {
        t.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
    });

    // Show selected tab
    if (tab === 'request') {
        document.getElementById('requestTab').classList.add('active');
        event.target.classList.add('active');
    } else if (tab === 'myhelp') {
        document.getElementById('myhelpTab').classList.add('active');
        event.target.classList.add('active');
    } else if (tab === 'become') {
        document.getElementById('becomeTab').classList.add('active');
        event.target.classList.add('active');
    }
}

// Show request detail
function showRequestDetail(id) {
    currentRequest = requests.find(r => r.id === id);
    if (!currentRequest) return;

    document.getElementById('patientName').textContent = currentRequest.name;
    document.getElementById('patientAge').textContent = `${currentRequest.age} yaş`;
    document.getElementById('medicineInfo').textContent = `${currentRequest.medicine} - ${currentRequest.prescription}`;
    document.getElementById('patientAddress').textContent = currentRequest.address;
    document.getElementById('patientPhone').textContent = currentRequest.phone;
    document.getElementById('additionalInfo').textContent = currentRequest.notes;

    const urgencyInfo = document.querySelector('.urgency-info');
    urgencyInfo.innerHTML = `<strong>⚠️ ${currentRequest.urgency === 'urgent' ? 'Təcili' : 'Qeyd'}:</strong> ${currentRequest.urgencyNote}`;
    urgencyInfo.className = `urgency-info ${currentRequest.urgency}`;

    document.getElementById('requestModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('requestModal').style.display = 'none';
    currentRequest = null;
}

// Accept request
function acceptRequest(id) {
    showRequestDetail(id);
}

function confirmHelp() {
    if (!currentRequest) return;

    showNotification(`✅ Təşəkkür edirik! ${currentRequest.name} üçün köməyiniz qeydə alındı`, 'success');
    
    // Simulate adding to "My Help"
    setTimeout(() => {
        closeModal();
        showVolunteerTab('myhelp');
    }, 2000);
}

// Create request (for elderly)
function createRequest() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal').remove()">✕</button>
            
            <div class="modal-header">
                <h2>📋 Yeni sorğu yarat</h2>
                <p>Dövlət dərmanınızı götürə bilmirsinizsə, könüllülər kömək edəcək</p>
            </div>

            <div class="modal-body">
                <div class="form-group">
                    <label>Ad Soyad</label>
                    <input type="text" placeholder="Adınız və soyadınız" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Yaş</label>
                    <input type="number" placeholder="Yaşınız" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Dərman adı</label>
                    <input type="text" placeholder="Hansı dərman lazımdır?" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Resept nömrəsi</label>
                    <input type="text" placeholder="Dövlət resept nömrəsi" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Ünvan</label>
                    <textarea placeholder="Tam ünvanınız" class="form-input" rows="2"></textarea>
                </div>
                
                <div class="form-group">
                    <label>Telefon</label>
                    <input type="tel" placeholder="+994" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Əlavə qeyd</label>
                    <textarea placeholder="Giriş kodu, mərtəbə və s." class="form-input" rows="2"></textarea>
                </div>
                
                <div class="urgency-select">
                    <label>Təcililik dərəcəsi:</label>
                    <select class="form-input">
                        <option value="urgent">🔴 Təcili (bu gün)</option>
                        <option value="medium">🟡 Orta (bu həftə)</option>
                        <option value="normal" selected>🟢 Normal (bu ay)</option>
                    </select>
                </div>
            </div>

            <div class="modal-footer">
                <button class="btn-primary" onclick="submitRequest()">
                    ✅ Sorğu göndər
                </button>
                <button class="btn-secondary" onclick="this.closest('.modal').remove()">
                    ❌ Ləğv et
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function submitRequest() {
    showNotification('✅ Sorğunuz qeydə alındı! Könüllülər tezliklə əlaqə saxlayacaq', 'success');
    document.querySelector('.modal').remove();
}

// Register as volunteer
function registerVolunteer() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal').remove()">✕</button>
            
            <div class="modal-header">
                <div class="volunteer-badge">⭐</div>
                <h2>Könüllü qeydiyyatı</h2>
                <p>Yaşlılara kömək etmək üçün qeydiyyatdan keçin</p>
            </div>

            <div class="modal-body">
                <div class="form-group">
                    <label>Ad Soyad</label>
                    <input type="text" placeholder="Adınız və soyadınız" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Telefon</label>
                    <input type="tel" placeholder="+994" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Şəxsiyyət vəsiqəsi (təhlükəsizlik üçün)</label>
                    <input type="text" placeholder="AZE1234567" class="form-input">
                </div>
                
                <div class="form-group">
                    <label>Rayon</label>
                    <select class="form-input">
                        <option>Nəsimi</option>
                        <option>Nərimanov</option>
                        <option>Yasamal</option>
                        <option>Səbail</option>
                        <option>Xətai</option>
                    </select>
                </div>
                
                <div class="checkbox-group">
                    <input type="checkbox" id="terms">
                    <label for="terms">Könüllü şərtlərini qəbul edirəm</label>
                </div>
            </div>

            <div class="modal-footer">
                <button class="btn-primary" onclick="confirmVolunteer()">
                    ✅ Qeydiyyatı tamamla
                </button>
                <button class="btn-secondary" onclick="this.closest('.modal').remove()">
                    ❌ Ləğv et
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function confirmVolunteer() {
    showNotification('🎉 Təbriklər! Siz indi könüllüsünüz. Yaşlılara kömək edə bilərsiniz!', 'success');
    document.querySelector('.modal').remove();
    
    setTimeout(() => {
        showVolunteerTab('request');
    }, 2000);
}

// Helper functions
function openMap() {
    if (currentRequest) {
        showNotification('🗺️ Xəritə açılır...', 'info');
    }
}

function callPatient() {
    if (currentRequest) {
        window.location.href = `tel:${currentRequest.phone}`;
    }
}

function showInfo() {
    alert(`
🤝 Könüllü Çatdırılma Sistemi

Bu sistem yaşlı və hərəkət qabiliyyəti məhdud insanlara dövlət dərmanlarını pulsuz çatdırmaq üçün yaradılıb.

✅ Tam pulsuz
✅ Təhlükəsiz (şəxsiyyət yoxlanılır)
✅ Sosial məsuliyyət
✅ İcma dəstəyi

Suallarınız üçün: +994 12 555 55 55
    `);
}

function goBack() {
    window.location.href = 'index.html';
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
        font-size: 15px;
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
