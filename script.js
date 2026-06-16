// Fiyat Hesaplama Aracı - JavaScript

// DOM Elementleri
const menuItems = document.querySelectorAll('.menu-item');
const pageContents = document.querySelectorAll('.page-content');
const usersSlider = document.getElementById('users-slider');
const usersValue = document.getElementById('users-value');
const storageSlider = document.getElementById('storage-slider');
const storageValue = document.getElementById('storage-value');
const supportBtns = document.querySelectorAll('.support-btn');
const toggles = document.querySelectorAll('.toggle');

// Fiyat Elementleri
const basePlanPrice = document.getElementById('base-plan-price');
const userCost = document.getElementById('user-cost');
const storageCost = document.getElementById('storage-cost');
const supportCost = document.getElementById('support-cost');
const apiCost = document.getElementById('api-cost');
const totalMonthly = document.getElementById('total-monthly');
const yearlyEstimate = document.getElementById('yearly-estimate');

// Fiyat Sabitleri
const BASE_PLAN_PRICE = 250;
const USER_COST_PER_USER = 0.50;
const STORAGE_COST_PER_GB = 0.15;
const SUPPORT_COSTS = {
    standart: 0,
    oncelikli: 150,
    kurumsal: 300
};
const API_COST = 75;
const ANALYTICS_COST = 50;
const BRANDING_COST = 100;

// Mevcut Durum
let currentUsers = 185;
let currentStorage = 1250;
let currentSupportLevel = 'oncelikli';
let addons = {
    api: true,
    analytics: false,
    branding: false
};

// Slider Event Listeners
usersSlider.addEventListener('input', (e) => {
    currentUsers = parseInt(e.target.value);
    usersValue.textContent = `${currentUsers} Kullanıcı`;
    updatePrices();
});

storageSlider.addEventListener('input', (e) => {
    currentStorage = parseInt(e.target.value);
    storageValue.textContent = `${currentStorage} GB`;
    updatePrices();
});

// Destek Seviyesi Butonları
supportBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        supportBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSupportLevel = btn.dataset.level;
        updatePrices();
    });
});

// Menü Tıklama Olayları
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const pageName = item.dataset.page;
        
        // Aktif menü öğesini güncelle
        menuItems.forEach(mi => mi.classList.remove('active'));
        item.classList.add('active');
        
        // İlgili sayfayı göster
        pageContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === `page-${pageName}`) {
                content.classList.add('active');
            }
        });
    });
});

// Eklenti Toggle'ları
toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const addonType = toggle.dataset.addon;
        if (addonType) {
            addons[addonType] = !addons[addonType];
            toggle.classList.toggle('active');
            updatePrices();
        }
    });
});

// Fiyatları Güncelleme Fonksiyonu
function updatePrices() {
    // Kullanıcı Maliyeti
    const userCostValue = currentUsers * USER_COST_PER_USER;
    userCost.textContent = `$${userCostValue.toFixed(2)}/ay`;
    
    // Depolama Maliyeti
    const storageCostValue = currentStorage * STORAGE_COST_PER_GB;
    storageCost.textContent = `$${storageCostValue.toFixed(2)}/ay`;
    
    // Destek Maliyeti
    const supportCostValue = SUPPORT_COSTS[currentSupportLevel];
    supportCost.textContent = `$${supportCostValue}/ay`;
    
    // API Maliyeti
    if (addons.api) {
        apiCost.textContent = `$${API_COST}/ay`;
        apiCost.style.opacity = '1';
    } else {
        apiCost.textContent = '$0.00/ay';
        apiCost.style.opacity = '0.5';
    }
    
    // Toplam Aylık Maliyet Hesaplama
    let total = BASE_PLAN_PRICE;
    total += userCostValue;
    total += storageCostValue;
    total += supportCostValue;
    
    if (addons.api) {
        total += API_COST;
    }
    if (addons.analytics) {
        total += ANALYTICS_COST;
    }
    if (addons.branding) {
        total += BRANDING_COST;
    }
    
    // Toplamı Güncelle
    totalMonthly.textContent = `$${total.toFixed(2)} / AY`;
    
    // Yıllık Tahmin
    const yearly = total * 12;
    yearlyEstimate.textContent = `Tahmini Yıllık: $${yearly.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Sayfa Yüklendiğinde İlk Hesaplama
document.addEventListener('DOMContentLoaded', () => {
    updatePrices();
});
