// Global state
let searchMode = 'medicine';
let currentTab = 'home';

// Demo data
const demoMedicines = [
    {
        id: 1,
        name: 'Aspirin 500mg',
        manufacturer: 'Bayer',
        minPrice: 3.50,
        maxPrice: 5.20,
        inStock: true,
        pharmacyCount: 12,
        category: 'Ağrıkəsici',
        activeIngredient: 'Acetylsalicylic acid 500mg',
        composition: 'Hər tablet tərkibində: Acetylsalicylic acid 500mg, Corn starch, Cellulose',
        indication: 'Baş ağrısı, diş ağrısı, əzələ ağrısı, qızdırma, soyuqdəymə',
        dosage: 'Böyüklər: Gündə 3 dəfə 1-2 tablet. Maksimum gündəlik doza: 6 tablet',
        sideEffects: 'Mədə narahatlığı, ürəkbulanma, allergik reaksiyalar',
        contraindications: 'Mədə xorası, qanaxma pozğunluqları, hamiləlik (3-cü trimester)',
        storage: 'Otaq temperaturunda (15-25°C), uşaqlardan uzaq saxlayın',
        prescriptionRequired: false,
        form: 'Tablet',
        packaging: '20 tablet',
        barcode: '4015600532543',
        analogs: ['Paracetamol', 'Ibuprofen', 'Citramon']
    },
    {
        id: 2,
        name: 'Paracetamol 500mg',
        manufacturer: 'GSK',
        minPrice: 2.80,
        maxPrice: 4.50,
        inStock: true,
        pharmacyCount: 18,
        category: 'Ağrıkəsici və Ateş düşürücü',
        activeIngredient: 'Paracetamol 500mg',
        composition: 'Hər tablet tərkibində: Paracetamol 500mg, Povidone, Starch',
        indication: 'Yüngül və orta dərəcəli ağrılar, qızdırma, soyuqdəymə, qrip',
        dosage: 'Böyüklər: Gündə 4 dəfəyə qədər 1-2 tablet (4-6 saat ara ilə). Maksimum: 8 tablet/gün',
        sideEffects: 'Nadir hallarda: dəri səpgiləri, qaraciyər pozğunluqları (yüksək dozalarda)',
        contraindications: 'Qaraciyər və böyrək çatışmazlığı, alkoqol asılılığı',
        storage: 'Otaq temperaturunda, quru yerdə saxlayın',
        prescriptionRequired: false,
        form: 'Tablet',
        packaging: '10 tablet',
        barcode: '5000347024542',
        analogs: ['Aspirin', 'Efferalgan', 'Panadol']
    },
    {
        id: 3,
        name: 'Ibuprofen 400mg',
        manufacturer: 'Pfizer',
        minPrice: 4.20,
        maxPrice: 6.80,
        inStock: true,
        pharmacyCount: 8,
        category: 'Qeyri-steroid iltihab əleyhinə',
        activeIngredient: 'Ibuprofen 400mg',
        composition: 'Hər tablet tərkibində: Ibuprofen 400mg, Microcrystalline cellulose, Croscarmellose sodium',
        indication: 'Ağrı, iltihab, qızdırma, artrit, migren, menstrual ağrılar',
        dosage: 'Böyüklər: Gündə 3-4 dəfə 1 tablet (6-8 saat ara ilə). Maksimum: 1200mg/gün',
        sideEffects: 'Mədə ağrısı, ürəkbulanma, baş gicəllənməsi, allergik reaksiyalar',
        contraindications: 'Mədə-bağırsaq xoraları, ağır ürək çatışmazlığı, hamiləliyin son trimestri',
        storage: '25°C-dən aşağı temperaturda saxlayın',
        prescriptionRequired: false,
        form: 'Tablet',
        packaging: '20 tablet',
        barcode: '5054563987456',
        analogs: ['Nurofen', 'Advil', 'Brufen']
    },
    {
        id: 4,
        name: 'Vitamin C 1000mg',
        manufacturer: 'Solgar',
        minPrice: 12.50,
        maxPrice: 18.90,
        inStock: true,
        pharmacyCount: 5,
        category: 'Vitamin və mineral',
        activeIngredient: 'Ascorbic acid 1000mg',
        composition: 'Hər tablet tərkibində: Vitamin C (Ascorbic acid) 1000mg, Rose hips, Citrus bioflavonoids',
        indication: 'İmmunitet gücləndirilməsi, soyuqdəymə profilaktikası, antioksidant dəstək',
        dosage: 'Böyüklər: Gündə 1 tablet, yeməkdən sonra bol su ilə',
        sideEffects: 'Yüksək dozalarda: mədə narahatlığı, diareya',
        contraindications: 'Böyrək daşları, hemoxromatoz',
        storage: 'Soyuq, quru yerdə, birbaşa günəş işığından uzaq saxlayın',
        prescriptionRequired: false,
        form: 'Tablet',
        packaging: '100 tablet',
        barcode: '0033984010109',
        analogs: ['Redoxon', 'Cevit', 'Askovit']
    },
    {
        id: 5,
        name: 'Nurofen 200mg',
        manufacturer: 'Reckitt Benckiser',
        minPrice: 8.50,
        maxPrice: 12.30,
        inStock: false,
        pharmacyCount: 0,
        category: 'Ağrıkəsici',
        activeIngredient: 'Ibuprofen 200mg',
        composition: 'Hər tablet tərkibində: Ibuprofen 200mg, Croscarmellose sodium, Sodium lauryl sulfate',
        indication: 'Baş ağrısı, diş ağrısı, migren, menstrual ağrılar, qızdırma',
        dosage: 'Böyüklər: Gündə 3-4 dəfə 1-2 tablet. Maksimum: 1200mg/gün',
        sideEffects: 'Mədə narahatlığı, baş ağrısı, allergik reaksiyalar',
        contraindications: 'Mədə xorası, astma, hamiləlik (3-cü trimester)',
        storage: 'Otaq temperaturunda saxlayın',
        prescriptionRequired: false,
        form: 'Tablet',
        packaging: '12 tablet',
        barcode: '5000347025242',
        analogs: ['Ibuprofen', 'Advil', 'Brufen']
    }
];

const symptomMap = {
    'baş ağrısı': ['Aspirin 500mg', 'Paracetamol 500mg', 'Ibuprofen 400mg'],
    'soyuqdəymə': ['Vitamin C 1000mg', 'Paracetamol 500mg'],
    'qızdırma': ['Paracetamol 500mg', 'Ibuprofen 400mg'],
    'öskürək': ['Paracetamol 500mg'],
    'mədə ağrısı': ['Ibuprofen 400mg'],
    'allergiya': ['Aspirin 500mg']
};

// Set search mode
function setSearchMode(mode) {
    searchMode = mode;
    
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const input = document.getElementById('searchInput');
    if (mode === 'medicine') {
        input.placeholder = 'Dərman adını daxil edin...';
    } else {
        input.placeholder = 'Simptomu yazın (məs: baş ağrısı)...';
    }
}

// Handle search
function handleSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        alert('Axtarış üçün mətn daxil edin');
        return;
    }
    
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.innerHTML = '<div class="loading">🔍 Axtarılır...</div>';
    
    setTimeout(() => {
        let results = [];
        
        if (searchMode === 'medicine') {
            results = demoMedicines.filter(med => 
                med.name.toLowerCase().includes(query.toLowerCase())
            );
        } else {
            const matchedNames = symptomMap[query.toLowerCase()] || [];
            results = demoMedicines.filter(med => 
                matchedNames.some(name => med.name.includes(name))
            );
        }
        
        displayResults(results, query);
    }, 500);
}

// Display results
function displayResults(results, query) {
    const resultsSection = document.getElementById('resultsSection');
    
    if (results.length === 0) {
        resultsSection.innerHTML = `
            <div class="welcome-message">
                <h2>😕 Nəticə tapılmadı</h2>
                <p>"${query}" üçün heç bir dərman tapılmadı</p>
                <button class="primary-btn" onclick="location.reload()">Yenidən axtar</button>
            </div>
        `;
        return;
    }
    
    let html = '<div class="medicine-list">';
    results.forEach(med => {
        html += `
            <div class="medicine-list-item" onclick="showMedicineDetail(${med.id})">
                <div class="medicine-list-icon">💊</div>
                <div class="medicine-list-info">
                    <h3>${med.name}</h3>
                    <p class="medicine-list-manufacturer">${med.manufacturer}</p>
                    <div class="medicine-list-stock">
                        <span class="stock-badge ${med.inStock ? 'available' : 'unavailable'}">
                            ${med.inStock ? '✅' : '❌'} ${med.inStock ? `${med.pharmacyCount} aptekdə` : 'Stokda yoxdur'}
                        </span>
                        <span class="price-badge">${med.minPrice} - ${med.maxPrice} ₼</span>
                    </div>
                </div>
                <div class="medicine-list-arrow">›</div>
            </div>
        `;
    });
    html += '</div>';
    
    resultsSection.innerHTML = html;
}

// Show medicine detail
function showMedicineDetail(id) {
    const medicine = demoMedicines.find(m => m.id === id);
    if (!medicine) return;
    
    // Create detail modal
    const modal = document.createElement('div');
    modal.className = 'medicine-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">✕</button>
            
            <div class="medicine-image">
                <div class="medicine-icon">💊</div>
            </div>
            
            <h2 class="medicine-detail-name">${medicine.name}</h2>
            <p class="medicine-manufacturer">🏭 ${medicine.manufacturer}</p>
            
            <div class="price-section">
                <div class="price-label">Qiymət aralığı</div>
                <div class="price-value">${medicine.minPrice.toFixed(2)} - ${medicine.maxPrice.toFixed(2)} ₼</div>
            </div>
            
            <div class="stock-section ${medicine.inStock ? 'available' : 'unavailable'}">
                ${medicine.inStock ? '✅' : '❌'} 
                ${medicine.inStock ? `${medicine.pharmacyCount} aptekdə mövcuddur` : 'Stokda yoxdur'}
            </div>

            <!-- Tabs -->
            <div class="medicine-tabs">
                <button class="medicine-tab active" onclick="switchMedicineTab(event, 'info')">
                    📋 Məlumat
                </button>
                <button class="medicine-tab" onclick="switchMedicineTab(event, 'pharmacies')">
                    🏥 Apteklər
                </button>
            </div>

            <!-- Info Tab -->
            <div id="medicineInfoTab" class="medicine-tab-content active">
                ${generateMedicineInfo(medicine)}
            </div>

            <!-- Pharmacies Tab -->
            <div id="medicinePharmaciesTab" class="medicine-tab-content">
                <div class="pharmacy-list-section">
                    <h3>📍 Mövcud apteklər</h3>
                    ${generatePharmacyList(medicine)}
                </div>
            </div>
            
            <div class="action-buttons">
                <button class="btn-primary" onclick="goToMap()">
                    🗺️ Aptekə Get
                </button>
                ${medicine.inStock ? `
                    <button class="btn-secondary" onclick="orderOnline(${medicine.id})">
                        🛒 Sifariş Et
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

function switchMedicineTab(event, tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.medicine-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.medicine-tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding content
    if (tabName === 'info') {
        document.getElementById('medicineInfoTab').classList.add('active');
    } else if (tabName === 'pharmacies') {
        document.getElementById('medicinePharmaciesTab').classList.add('active');
    }
}

function generatePharmacyList(medicine) {
    if (!medicine.inStock) {
        return '<p class="no-pharmacy">Hazırda heç bir aptekdə mövcud deyil</p>';
    }
    
    const pharmacies = [
        { name: '36.6 Aptek', price: medicine.minPrice, distance: '0.8 km', delivery: true },
        { name: 'Təbib Aptek', price: medicine.minPrice + 0.5, distance: '1.2 km', delivery: true },
        { name: 'Sağlamlıq Aptek', price: medicine.maxPrice, distance: '1.5 km', delivery: false }
    ];
    
    return pharmacies.slice(0, medicine.pharmacyCount > 3 ? 3 : medicine.pharmacyCount).map(p => `
        <div class="pharmacy-item">
            <div class="pharmacy-info">
                <div class="pharmacy-name">${p.name}</div>
                <div class="pharmacy-meta">
                    📏 ${p.distance} • ${p.delivery ? '🚚 Çatdırılma var' : '🏪 Yalnız aptekdə'}
                </div>
            </div>
            <div class="pharmacy-price">${p.price.toFixed(2)} ₼</div>
        </div>
    `).join('');
}

function generateMedicineInfo(medicine) {
    return `
        <div class="medicine-info-section">
            <h3>📋 Ümumi məlumat</h3>
            <div class="info-grid">
                <div class="info-item">
                    <span class="info-label">Kateqoriya:</span>
                    <span class="info-value">${medicine.category}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Forma:</span>
                    <span class="info-value">${medicine.form}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Qablaşdırma:</span>
                    <span class="info-value">${medicine.packaging}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Resept:</span>
                    <span class="info-value">${medicine.prescriptionRequired ? 'Lazımdır' : 'Lazım deyil'}</span>
                </div>
            </div>
        </div>

        <div class="medicine-info-section">
            <h3>🧪 Tərkib</h3>
            <p class="info-text"><strong>Aktiv maddə:</strong> ${medicine.activeIngredient}</p>
            <p class="info-text">${medicine.composition}</p>
        </div>

        <div class="medicine-info-section">
            <h3>💊 İstifadə göstərişləri</h3>
            <p class="info-text">${medicine.indication}</p>
        </div>

        <div class="medicine-info-section">
            <h3>📏 Dozalama</h3>
            <p class="info-text">${medicine.dosage}</p>
        </div>

        <div class="medicine-info-section warning">
            <h3>⚠️ Yan təsirlər</h3>
            <p class="info-text">${medicine.sideEffects}</p>
        </div>

        <div class="medicine-info-section danger">
            <h3>🚫 Əks göstərişlər</h3>
            <p class="info-text">${medicine.contraindications}</p>
        </div>

        <div class="medicine-info-section">
            <h3>📦 Saxlanma şəraiti</h3>
            <p class="info-text">${medicine.storage}</p>
        </div>

        ${medicine.analogs && medicine.analogs.length > 0 ? `
            <div class="medicine-info-section">
                <h3>🔄 Analoqlar</h3>
                <div class="analogs-list">
                    ${medicine.analogs.map(analog => `
                        <span class="analog-badge">${analog}</span>
                    `).join('')}
                </div>
            </div>
        ` : ''}
    `;
}

function closeModal() {
    const modal = document.querySelector('.medicine-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

function goToMap() {
    closeModal();
    showTab('map');
}

function orderOnline(medicineId) {
    const medicine = demoMedicines.find(m => m.id === medicineId);
    closeModal();
    
    // Show order confirmation
    const confirmModal = document.createElement('div');
    confirmModal.className = 'medicine-modal';
    confirmModal.innerHTML = `
        <div class="modal-content order-modal">
            <button class="modal-close" onclick="closeModal()">✕</button>
            
            <div class="order-icon">🛒</div>
            <h2>Sifariş təsdiqi</h2>
            
            <div class="order-summary">
                <div class="order-item">
                    <span>Dərman:</span>
                    <strong>${medicine.name}</strong>
                </div>
                <div class="order-item">
                    <span>Qiymət:</span>
                    <strong>${medicine.minPrice} ₼</strong>
                </div>
                <div class="order-item">
                    <span>Çatdırılma:</span>
                    <strong>Pulsuz</strong>
                </div>
                <div class="order-total">
                    <span>Cəmi:</span>
                    <strong>${medicine.minPrice} ₼</strong>
                </div>
            </div>
            
            <div class="delivery-info">
                <input type="text" placeholder="Ünvan daxil edin" class="delivery-input">
                <input type="tel" placeholder="Telefon nömrəsi" class="delivery-input">
            </div>
            
            <button class="btn-primary" onclick="confirmOrder()">
                ✅ Sifarişi təsdiqlə
            </button>
            <button class="btn-secondary" onclick="closeModal()">
                ❌ Ləğv et
            </button>
        </div>
    `;
    
    document.body.appendChild(confirmModal);
    setTimeout(() => confirmModal.classList.add('show'), 10);
}

function confirmOrder() {
    closeModal();
    
    // Success message
    const successModal = document.createElement('div');
    successModal.className = 'medicine-modal';
    successModal.innerHTML = `
        <div class="modal-content success-modal">
            <div class="success-icon">✅</div>
            <h2>Sifariş qəbul edildi!</h2>
            <p>Sifarişiniz 30-45 dəqiqə ərzində çatdırılacaq</p>
            <button class="btn-primary" onclick="closeModal()">Bağla</button>
        </div>
    `;
    
    document.body.appendChild(successModal);
    setTimeout(() => successModal.classList.add('show'), 10);
}

// Handle enter key
function handleEnter(event) {
    if (event.key === 'Enter') {
        handleSearch();
    }
}

// Search by barcode
function searchByBarcode() {
    const barcode = document.getElementById('barcodeInput').value.trim();
    
    if (!barcode) {
        alert('Barkod nömrəsini daxil edin');
        return;
    }
    
    // Demo: random medicine
    const randomMed = demoMedicines[Math.floor(Math.random() * demoMedicines.length)];
    
    alert(`
Barkod: ${barcode}
Dərman: ${randomMed.name}
Istehsalçı: ${randomMed.manufacturer}
Qiymət: ${randomMed.minPrice} - ${randomMed.maxPrice} ₼
    `);
    
    showTab('home');
}

// Show tab
function showTab(tab) {
    currentTab = tab;
    
    // Hide all tabs
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('scanTab').style.display = 'none';
    document.getElementById('mapTab').style.display = 'none';
    document.getElementById('aiTab').style.display = 'none';
    document.getElementById('profileTab').style.display = 'none';
    
    // Show selected tab
    if (tab === 'home') {
        document.getElementById('resultsSection').style.display = 'block';
    } else if (tab === 'scan') {
        document.getElementById('scanTab').style.display = 'block';
    } else if (tab === 'map') {
        document.getElementById('mapTab').style.display = 'block';
    } else if (tab === 'ai') {
        document.getElementById('aiTab').style.display = 'block';
    } else if (tab === 'profile') {
        document.getElementById('profileTab').style.display = 'block';
    }
    
    // Update bottom nav
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    event.target.closest('.nav-btn').classList.add('active');
}

// AI Functions
function askAI(question) {
    document.getElementById('aiInput').value = question;
    sendAIMessage();
}

function handleAIEnter(event) {
    if (event.key === 'Enter') {
        sendAIMessage();
    }
}

function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const chatContainer = document.getElementById('aiChat');
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'ai-message user';
    userMsg.innerHTML = `
        <div class="message-avatar">👤</div>
        <div class="message-content">${message}</div>
    `;
    chatContainer.appendChild(userMsg);
    
    input.value = '';
    
    // Show typing indicator
    const typingMsg = document.createElement('div');
    typingMsg.className = 'ai-message bot typing';
    typingMsg.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    chatContainer.appendChild(typingMsg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        typingMsg.remove();
        
        const botResponse = getAIResponse(message);
        const botMsg = document.createElement('div');
        botMsg.className = 'ai-message bot';
        botMsg.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">${botResponse}</div>
        `;
        chatContainer.appendChild(botMsg);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 1500);
}

function getAIResponse(question) {
    const lowerQ = question.toLowerCase();
    
    if (lowerQ.includes('baş ağrı')) {
        return '💊 Baş ağrısı üçün tövsiyələrim:<br><br>• <b>Paracetamol 500mg</b> - Ən təhlükəsiz variant (2.80-4.50 ₼)<br>• <b>Aspirin 500mg</b> - Sürətli təsir (3.50-5.20 ₼)<br>• <b>Ibuprofen 400mg</b> - Güclü təsir (4.20-6.80 ₼)<br><br>⚠️ Əgər ağrı 3 gündən çox davam edərsə, həkimə müraciət edin.';
    }
    
    if (lowerQ.includes('soyuq')) {
        return '🤧 Soyuqdəymə üçün tövsiyələr:<br><br>• <b>Vitamin C 1000mg</b> - İmmunitet üçün (12.50-18.90 ₼)<br>• <b>Paracetamol</b> - Qızdırma və ağrı üçün<br>• Bol maye için (su, çay)<br>• İstirahət edin<br><br>📍 Yaxınlıqdakı apteklərdə mövcuddur.';
    }
    
    if (lowerQ.includes('aspirin') && lowerQ.includes('paracetamol')) {
        return '🔍 <b>Aspirin vs Paracetamol:</b><br><br><b>Aspirin:</b><br>• Ağrı, qızdırma, iltihab<br>• Qan durulaşdırır<br>• Mədə problemləri ola bilər<br><br><b>Paracetamol:</b><br>• Ağrı və qızdırma<br>• Daha təhlükəsiz<br>• Hamilələr istifadə edə bilər<br><br>💡 Ümumi istifadə üçün Paracetamol daha yaxşıdır.';
    }
    
    if (lowerQ.includes('vitamin c')) {
        return '⏰ <b>Vitamin C qəbul vaxtı:</b><br><br>• Səhər yeməkdən sonra<br>• Gündə 1 dəfə 1000mg<br>• Bol su ilə<br><br>✅ Faydaları:<br>• İmmuniteti gücləndirir<br>• Soyuqdəymədən qoruyur<br>• Dəri sağlamlığı<br><br>📦 12 aptekdə mövcuddur (12.50-18.90 ₼)';
    }
    
    if (lowerQ.includes('qiymət') || lowerQ.includes('ucuz')) {
        return '💰 Ən ucuz qiymətlər:<br><br>1. <b>Paracetamol</b> - 2.80 ₼<br>2. <b>Aspirin</b> - 3.50 ₼<br>3. <b>Ibuprofen</b> - 4.20 ₼<br><br>🗺️ Xəritə bölməsindən yaxın aptekləri görə bilərsiniz.';
    }
    
    return `Sualınızı aldım: "${question}"<br><br>Sizə daha yaxşı kömək etmək üçün:<br>• Dərman adı yazın<br>• Simptomlarınızı detallandırın<br>• Və ya yuxarıdakı sürətli düymələrdən istifadə edin<br><br>🔍 Həmçinin axtarış bölməsindən dərman axtara bilərsiniz.`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏥 Aptek Axtarış tətbiqi yükləndi');
});


// Cart functionality
let cart = [];

function addToCart(medicineId) {
    const medicine = demoMedicines.find(m => m.id === medicineId);
    if (!medicine) return;
    
    const existingItem = cart.find(item => item.id === medicineId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: medicine.id,
            name: medicine.name,
            manufacturer: medicine.manufacturer,
            price: medicine.minPrice,
            quantity: 1
        });
    }
    
    updateCartBadge();
    showCartNotification();
}

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
}

function showCartNotification() {
    // Simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #059669;
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 14px;
        z-index: 2000;
        animation: slideDown 0.3s ease;
    `;
    notification.textContent = '✅ Səbətə əlavə edildi';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function showCart() {
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.innerHTML = `
        <div class="cart-content">
            <div class="cart-header">
                <h2>🛒 Səbət</h2>
                <button class="modal-close" onclick="closeCartModal()">✕</button>
            </div>
            
            ${cart.length === 0 ? `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Səbətiniz boşdur</p>
                    <button class="btn-primary" onclick="closeCartModal()">Alış-verişə başla</button>
                </div>
            ` : `
                <div class="cart-items">
                    ${cart.map(item => `
                        <div class="cart-item">
                            <div class="cart-item-image">💊</div>
                            <div class="cart-item-info">
                                <div class="cart-item-name">${item.name}</div>
                                <div class="cart-item-manufacturer">${item.manufacturer}</div>
                                <div class="cart-item-controls">
                                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                    <span class="quantity-value">${item.quantity}</span>
                                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                                </div>
                            </div>
                            <div class="cart-item-price">${(item.price * item.quantity).toFixed(2)} ₼</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="cart-summary">
                    <div class="cart-summary-row">
                        <span>Ara cəm:</span>
                        <span>${getCartSubtotal().toFixed(2)} ₼</span>
                    </div>
                    <div class="cart-summary-row">
                        <span>Çatdırılma:</span>
                        <span>Pulsuz</span>
                    </div>
                    <div class="cart-summary-row total">
                        <span>Cəmi:</span>
                        <span>${getCartSubtotal().toFixed(2)} ₼</span>
                    </div>
                </div>
                
                <button class="btn-primary" onclick="proceedToCheckout()">
                    Sifarişi tamamla
                </button>
            `}
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeCartModal() {
    const modal = document.querySelector('.cart-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

function updateQuantity(medicineId, change) {
    const item = cart.find(i => i.id === medicineId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== medicineId);
    }
    
    updateCartBadge();
    closeCartModal();
    if (cart.length > 0) {
        setTimeout(() => showCart(), 100);
    }
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function proceedToCheckout() {
    closeCartModal();
    orderOnline(cart[0].id); // Use existing order flow
}

function voiceSearch() {
    alert('🎤 Səsli axtarış funksiyası tezliklə əlavə ediləcək!');
}

function uploadPrescription() {
    alert('📄 Resept yükləmə funksiyası tezliklə əlavə ediləcək!');
}

function filterByCategory(category) {
    alert(`🏷️ ${category} kateqoriyası üzrə filtrlənir...`);
}

function viewAllRecommended() {
    alert('📦 Bütün tövsiyələr göstərilir...');
}

function viewAllCategories() {
    alert('🏷️ Bütün kateqoriyalar göstərilir...');
}


// Check login status on app load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    loadUserLocation();
});

function checkLoginStatus() {
    const user = localStorage.getItem('aptekUser');
    if (!user) {
        // Redirect to login
        window.location.href = 'login.html';
        return;
    }
    
    // Update UI with user info
    const userData = JSON.parse(user);
    console.log('👤 İstifadəçi:', userData);
}

function loadUserLocation() {
    const location = localStorage.getItem('userLocation');
    if (location) {
        const loc = JSON.parse(location);
        console.log('📍 İstifadəçi lokasiyası:', loc);
        
        // Update location badge
        updateLocationBadge(loc);
    }
}

function updateLocationBadge(location) {
    // Reverse geocoding simulation (real app would use Google Maps API)
    const locationBadge = document.querySelector('.location-badge span');
    if (locationBadge) {
        locationBadge.textContent = 'Bakı, Azərbaycan';
    }
}

function logout() {
    if (confirm('Çıxış etmək istədiyinizdən əminsiniz?')) {
        localStorage.removeItem('aptekUser');
        localStorage.removeItem('userLocation');
        window.location.href = 'login.html';
    }
}
