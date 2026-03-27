// مصفوفة لتخزين الأجهزة (يمكن استبدالها بـ LocalStorage لاحقاً)
let devices = JSON.parse(localStorage.getItem('wifi_devices')) || [];

// الدوال الأساسية لتشغيل الواجهة
function showPage(pageId, element) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    element.classList.add('active');
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

// إضافة جهاز جديد
function addDevice() {
    const nameInput = document.getElementById('name');
    const ipInput = document.getElementById('ip');

    if (nameInput.value && ipInput.value) {
        const newDevice = {
            id: Date.now(),
            name: nameInput.value,
            ip: ipInput.value,
            status: 'online'
        };
        devices.push(newDevice);
        saveAndRender();
        nameInput.value = '';
        ipInput.value = '';
    } else {
        alert('يرجى إدخال اسم الجهاز وعنوان IP');
    }
}

// حفظ البيانات وعرضها
function saveAndRender() {
    localStorage.setItem('wifi_devices', JSON.stringify(devices));
    renderDevices();
}

function renderDevices() {
    const container = document.getElementById('devices');
    container.innerHTML = devices.map(dev => `
        <div class="stat-card">
            <strong>${dev.name}</strong> - ${dev.ip}
            <span style="color: green; float: left;">متصل</span>
        </div>
    `).join('');
    document.getElementById('dash-count').innerText = devices.length;
}

// مثال لدالة اختبار السرعة (وهمي للتجربة)
function runSpeedTest() {
    const btn = document.getElementById('start-speed-btn');
    const progress = document.getElementById('speed-progress');
    const display = document.getElementById('speed-display');
    
    btn.disabled = true;
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            btn.disabled = false;
            display.innerText = (Math.random() * 50 + 10).toFixed(1);
        } else {
            width++;
            progress.style.width = width + '%';
        }
    }, 20);
}

// حفظ إعدادات الباقة
function saveDashboardInfo() {
    const routerName = document.getElementById('router-name-input').value;
    const planSize = document.getElementById('plan-input').value;
    
    if(routerName) document.getElementById('dash-router').innerText = routerName;
    if(planSize) document.getElementById('dash-plan').innerText = planSize + " جيجا";
    
    alert('تم حفظ الإعدادات بنجاح');
}

function runPingTest() {
    const display = document.getElementById('ping-display');
    display.innerText = "جاري الفحص...";
    setTimeout(() => {
        display.innerText = Math.floor(Math.random() * 50 + 10) + " ms";
    }, 1000);
}

// تشغيل العرض الأولي عند تحميل الصفحة
window.onload = renderDevices;