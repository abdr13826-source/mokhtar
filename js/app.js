// ==============================
// نظام طلبات الطعام الجامعي
// JavaScript الرئيسي
// ==============================

// كائن البيانات العام للنظام
const AppData = {
    currency: 'ر.ي',
    settings: {
        primaryColor: '#2E7D32',
        secondaryColor: '#F9A825',
        enableInternalNotifications: true,
        enableEmailNotifications: true,
        enableSmsNotifications: false,
        newOrderNotifications: true,
        language: 'ar'
    },
    currentUser: null,
    currentRole: null,
    cart: [],
    categories: [],
    meals: [],
    students: [],
    employees: [],
    orders: [],
    invoices: []
};

// تهيئة النظام عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    initializeSystem();
    setupEventListeners();
    loadDataFromStorage();
});

// تهيئة النظام
function initializeSystem() {
    // إنشاء بيانات افتراضية إذا كانت فارغة
    if (AppData.categories.length === 0) {
        createDefaultData();
    }
    updateAllDisplays();
}

// إنشاء البيانات الافتراضية
function createDefaultData() {
    // الفئات الافتراضية
    AppData.categories = [
        { id: 1, name: 'البر الرئيسي', description: 'وجبات بر رئيسي متنوعة', createdAt: new Date().toISOString() },
        { id: 2, name: 'الدجاج', description: 'وجبات دجاج لذيذة', createdAt: new Date().toISOString() },
        { id: 3, name: 'الأسماك', description: 'وجبات بحرية طازجة', createdAt: new Date().toISOString() },
        { id: 4, name: 'المشروبات', description: 'مشروبات باردة وساخنة', createdAt: new Date().toISOString() },
        { id: 5, name: 'الحلويات', description: 'حلويات متنوعة', createdAt: new Date().toISOString() },
        { id: 6, name: 'المقبلات', description: 'مقبلات خفيفة', createdAt: new Date().toISOString() }
    ];

    // الوجبات الافتراضية
    AppData.meals = [
        { id: 1, name: 'كبسة لحم', category: 1, price: 1500, description: 'كبسة لحم مع الرز والصلصة', status: 'available' },
        { id: 2, name: 'مقلوبة دجاج', category: 1, price: 1200, description: 'مقلوبة دجاج مع الباذنجان', status: 'available' },
        { id: 3, name: 'شاورما دجاج', category: 2, price: 1000, description: 'شاورما دجاج مع صلصة الثوم', status: 'available' },
        { id: 4, name: 'مشوي', category: 2, price: 1800, description: 'مشوي دجاج مع الأرز', status: 'available' },
        { id: 5, name: 'سمك مشوي', category: 3, price: 2000, description: 'سمك مشوي مع الأرز', status: 'available' },
        { id: 6, name: 'كوكتيل', category: 4, price: 500, description: 'كوكتيل فواكه طازجة', status: 'available' },
        { id: 7, name: 'عصير برتقال', category: 4, price: 300, description: 'عصير برتقال طبيعي', status: 'available' },
        { id: 8, name: 'كنافة', category: 5, price: 800, description: 'كنافة بالجوز', status: 'available' },
        { id: 9, name: 'بقلاوة', category: 5, price: 700, description: 'بقلاوة بالفستق', status: 'available' },
        { id: 10, name: 'تبولة', category: 6, price: 400, description: 'تبولة مع البرغل', status: 'available' },
        { id: 11, name: 'حمص', category: 6, price: 350, description: 'حمص مع زيت الزيتون', status: 'available' },
        { id: 12, name: 'منسف', category: 1, price: 2500, description: 'منسف مع الدجاج', status: 'unavailable' }
    ];

    // الموظفون الافتراضيون (بما في ذلك المدير)
    AppData.employees = [
        { id: 1, name: 'مختارعلي', username: 'admin', password: 'admin123', role: 'manager', createdAt: new Date().toISOString() },
        { id: 2, name: 'علي سعيد', username: 'ali', password: 'ali123', role: 'employee', createdAt: new Date().toISOString() },
        { id: 3, name: 'خالد عمر', username: 'khalid', password: 'khalid123', role: 'employee', createdAt: new Date().toISOString() }
    ];

    // الطلاب الافتراضيين
    AppData.students = [
        { id: 1, name: 'محمد أحمد', studentId: '2021001', email: 'mohammed@test.com', password: 'student123', createdAt: new Date().toISOString() },
        { id: 2, name: 'سارة علي', studentId: '2021002', email: 'sara@test.com', password: 'student123', createdAt: new Date().toISOString() }
    ];

    // الطلبات والفواتير الافتراضية
    AppData.orders = [
        {
            id: 1,
            studentId: 1,
            studentName: ' مختارعلي',
            items: [
                { mealId: 1, name: 'كبسة لحم', price: 1500, quantity: 2 },
                { mealId: 6, name: 'كوكتيل', price: 500, quantity: 1 }
            ],
            total: 3500,
            paymentMethod: 'card',
            status: 'delivered',
            createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: 2,
            studentId: 2,
            studentName: 'سارة علي',
            items: [
                { mealId: 3, name: 'شاورما دجاج', price: 1000, quantity: 2 },
                { mealId: 7, name: 'عصير برتقال', price: 300, quantity: 2 }
            ],
            total: 2600,
            paymentMethod: 'cash',
            status: 'ready',
            createdAt: new Date().toISOString()
        }
    ];

    // حفظ البيانات في التخزين المحلي
    saveDataToStorage();
}

// إعداد المستمعين للأحداث
function setupEventListeners() {
    // تبديل علامات تبويب تسجيل الدخول
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchLoginTab(btn.dataset.tab));
    });

    // إظهار نموذج التسجيل
    document.getElementById('showRegister')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
        document.getElementById('studentRegisterForm').classList.add('active');
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    });

    // إظهار نموذج تسجيل الدخول
    document.getElementById('showLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
        document.getElementById('studentLoginForm').classList.add('active');
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === 'student');
        });
    });

    // نموذج تسجيل دخول الطالب
    document.getElementById('studentLoginForm')?.addEventListener('submit', handleStudentLogin);

    // نموذج تسجيل دخول الموظف
    document.getElementById('employeeLoginForm')?.addEventListener('submit', handleEmployeeLogin);

    // نموذج تسجيل دخول المدير
    document.getElementById('managerLoginForm')?.addEventListener('submit', handleManagerLogin);

    // نموذج تسجيل طالب جديد
    document.getElementById('studentRegisterForm')?.addEventListener('submit', handleStudentRegister);

    // قائمة المستخدم للطالب
    document.getElementById('studentMenuBtn')?.addEventListener('click', () => {
        document.getElementById('studentDropdown').classList.toggle('show');
    });

    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-menu')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('show'));
        }
    });

    // عرض طلبات الطالب
    document.getElementById('studentOrders')?.addEventListener('click', (e) => {
        e.preventDefault();
        showStudentOrders();
    });

    // تسجيل خروج الطالب
    document.getElementById('studentLogout')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // تسجيل خروج الموظف
    document.getElementById('employeeLogout')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // تسجيل خروج المدير
    document.getElementById('managerLogout')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // أيقونة السلة
    document.getElementById('cartIcon')?.addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.add('show');
        renderCartItems();
    });

    // إغلاق السلة
    document.getElementById('closeCart')?.addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('show');
    });

    // الذهاب إلى الدفع
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        if (AppData.cart.length === 0) {
            showNotification('warning', 'السلة فارغة', 'الرجاء إضافة وجبات إلى السلة أولاً');
            return;
        }
        document.getElementById('cartSidebar').classList.remove('show');
        showCheckoutModal();
    });

    // إغلاق نافذة الدفع
    document.getElementById('closeCheckout')?.addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('show');
    });

    // إلغاء الدفع
    document.getElementById('cancelCheckout')?.addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('show');
    });

    // تغيير طريقة الدفع
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const cardDetails = document.getElementById('cardDetails');
            if (e.target.value === 'card') {
                cardDetails.classList.add('show');
            } else {
                cardDetails.classList.remove('show');
            }
        });
    });

    // تأكيد الدفع
    document.getElementById('confirmPayment')?.addEventListener('click', handlePayment);

    // إغلاق نافذة النجاح
    document.getElementById('closeSuccess')?.addEventListener('click', () => {
        document.getElementById('successModal').classList.remove('show');
        AppData.cart = [];
        updateCartDisplay();
        navigateToPage('dashboard');
    });

    // إغلاق نافذة طلبات الطالب
    document.getElementById('closeStudentOrders')?.addEventListener('click', () => {
        document.getElementById('studentOrdersModal').classList.remove('show');
    });

    // التنقل في واجهة المدير/الموظف
    document.querySelectorAll('.sidebar .nav-item[data-page]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            if (AppData.currentRole === 'employee' &&
                ['categories', 'students', 'employees', 'inventory', 'usersReport'].includes(item.dataset.page)) {
                showNotification('error', 'غير مصرح', 'ليس لديك صلاحية للوصول إلى هذه الصفحة');
                return;
            }
            navigateToPage(item.dataset.page);
        });
    });

    // إضافة فئة جديدة
    setupCategoryEventListeners();

    // إعداد أحداث الوجبات
    setupMealEventListeners();

    // إعداد أحداث الطلاب
    setupStudentEventListeners();

    // إعداد أحداث الموظفين
    setupEmployeeEventListeners();

    // إعداد أحداث الطلبات
    setupOrderEventListeners();

    // إعداد أحداث الفواتير
    setupInvoiceEventListeners();

    // إعداد أحداث التقارير
    setupReportEventListeners();

    // إعداد أحداث الإعدادات
    setupSettingsEventListeners();

    // البحث في جميع الصفحات
    setupSearchFunctionality();
}

// تبديل علامات تبويب تسجيل الدخول
function switchLoginTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.login-form').forEach(form => {
        form.classList.remove('active');
    });

    if (tab === 'student') {
        document.getElementById('studentLoginForm').classList.add('active');
    } else if (tab === 'employee') {
        document.getElementById('employeeLoginForm').classList.add('active');
    } else if (tab === 'manager') {
        document.getElementById('managerLoginForm').classList.add('active');
    }
}

// معالجة تسجيل دخول الطالب
function handleStudentLogin(e) {
    e.preventDefault();
    const studentId = document.getElementById('studentId').value;
    const password = document.getElementById('studentPassword').value;

    console.log('Student login attempt:', { studentId, password });
    console.log('Available students:', AppData.students);

    const student = AppData.students.find(s => s.studentId === studentId && s.password === password);

    if (student) {
        console.log('Login successful for student:', student);
        AppData.currentUser = student;
        AppData.currentRole = 'student';
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('studentInterface').classList.remove('hidden');
        document.getElementById('studentNameDisplay').textContent = student.name;
        renderStudentCategories();
        renderStudentMeals();
        document.getElementById('globalSettingsBtn').classList.remove('hidden');
        showNotification('success', 'مرحباً', `أهلاً بك ${student.name}`);
    } else {
        console.log('Login failed: Invalid student ID or password');
        showNotification('error', 'خطأ في تسجيل الدخول', 'رقم الطالب أو كلمة المرور غير صحيحة');
    }
}

// معالجة تسجيل دخول الموظف
function handleEmployeeLogin(e) {
    e.preventDefault();
    const name = document.getElementById('employeeName').value;
    const password = document.getElementById('employeePassword').value;

    console.log('Employee login attempt:', { name, password });
    console.log('Available employees:', AppData.employees);

    const employee = AppData.employees.find(e => e.name === name && e.password === password && e.role === 'employee');

    if (employee) {
        console.log('Login successful for employee:', employee);
        AppData.currentUser = employee;
        AppData.currentRole = 'employee';
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('employeeInterface').classList.remove('hidden');
        document.getElementById('employeeNameDisplay').textContent = employee.name;
        renderEmployeeMeals();
        renderEmployeeOrders();
        renderEmployeeInvoices();
        document.getElementById('globalSettingsBtn').classList.remove('hidden');
        showNotification('success', 'مرحباً', `أهلاً بك ${employee.name}`);
    } else {
        console.log('Login failed: Invalid employee name or password');
        showNotification('error', 'خطأ في تسجيل الدخول', 'اسم الموظف أو الرمز السري غير صحيح');
    }
}

// معالجة تسجيل دخول المدير
function handleManagerLogin(e) {
    e.preventDefault();
    const username = document.getElementById('managerName').value;
    const password = document.getElementById('managerPassword').value;

    console.log('Manager login attempt:', { username, password });
    console.log('Available employees:', AppData.employees);

    const manager = AppData.employees.find(e => e.username === username && e.password === password && e.role === 'manager');

    if (manager) {
        console.log('Login successful for manager:', manager);
        AppData.currentUser = manager;
        AppData.currentRole = 'manager';
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('managerInterface').classList.remove('hidden');
        document.getElementById('managerNameDisplay').textContent = manager.name;
        document.getElementById('managerNameDisplay').textContent = manager.name;
        loadManagerDashboard();
        document.getElementById('globalSettingsBtn').classList.remove('hidden');
        showNotification('success', 'مرحباً المدير', `أهلاً بك ${manager.name}`);
    } else {
        console.log('Login failed: Invalid manager username or password');
        showNotification('error', 'خطأ في تسجيل الدخول', 'اسم المدير أو الرمز السري غير صحيح');
    }
}

// معالجة تسجيل طالب جديد
function handleStudentRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const studentId = document.getElementById('registerStudentId').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // التحقق من تطابق كلمة المرور
    if (password !== confirmPassword) {
        showNotification('error', 'خطأ', 'كلمتا المرور غير متطابقتين');
        return;
    }

    // التحقق من عدم وجود رقم طالب مسبق
    if (AppData.students.some(s => s.studentId === studentId)) {
        showNotification('error', 'خطأ', 'رقم الطالب موجود مسبقاً');
        return;
    }

    // إنشاء الطالب الجديد
    const newStudent = {
        id: Date.now(),
        name,
        studentId,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    AppData.students.push(newStudent);
    saveDataToStorage();

    showNotification('success', 'تم التسجيل بنجاح', 'يمكنك الآن تسجيل الدخول بحسابك');

    // التبديل إلى نموذج تسجيل الدخول
    document.getElementById('showLogin').click();
    document.getElementById('studentRegisterForm').reset();
}

// عرض الفئات للطالب
function renderStudentCategories() {
    const container = document.getElementById('studentCategories');
    if (!container) return;

    container.innerHTML = AppData.categories.map(category => `
        <div class="category-card" data-category="${category.id}">
            <i class="fas fa-utensils"></i>
            <span>${category.name}</span>
        </div>
    `).join('');

    // إضافة مستمع حدث لتصفية الوجبات حسب الفئة
    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            container.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            renderStudentMeals(parseInt(card.dataset.category));
        });
    });
} احمد


// عرض الوجبات للطالب
function renderStudentMeals(categoryId = null) {
    const container = document.getElementById('studentMeals');
    if (!container) return;

    let meals = AppData.meals.filter(m => m.status === 'available');

    if (categoryId) {
        meals = meals.filter(m => m.category === categoryId);
    }

    container.innerHTML = meals.map(meal => {
        const category = AppData.categories.find(c => c.id === meal.category);
        return `
            <div class="meal-card ${meal.status === 'unavailable' ? 'unavailable' : ''}">
                <div class="meal-image">
                    <i class="fas fa-hamburger"></i>
                </div>
                <div class="meal-info">
                    <h3>${meal.name}</h3>
                    <p>${category ? category.name : ''} - ${meal.description || ''}</p>
                    <div class="meal-footer">
                        <span class="meal-price">${meal.price} ${AppData.currency}</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${meal.id})" ${meal.status === 'unavailable' ? 'disabled' : ''}>
                            <i class="fas fa-plus"></i> إضافة للسلة
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// إضافة إلى السلة
function addToCart(mealId) {
    const meal = AppData.meals.find(m => m.id === mealId);
    if (!meal) return;

    const existingItem = AppData.cart.find(item => item.mealId === mealId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        AppData.cart.push({
            mealId: meal.id,
            name: meal.name,
            price: meal.price,
            quantity: 1
        });
    }

    updateCartDisplay();
    renderCartItems();

    // فتح السلة تلقائياً
    document.getElementById('cartSidebar').classList.add('show');
    showNotification('success', 'تم الإضافة', `تم إضافة ${meal.name} إلى السلة`);
}

// تحديث عرض السلة
function updateCartDisplay() {
    const count = AppData.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// عرض عناصر السلة
function renderCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (AppData.cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <p>السلة فارغة</p>
            </div>
        `;
        return;
    }

    let total = 0;
    container.innerHTML = AppData.cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas fa-hamburger"></i>
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="price">${item.price} ${AppData.currency}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.mealId}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.mealId}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.mealId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        cartTotal.textContent = `${total} ${AppData.currency}`;
    }
}

// تحديث كمية العنصر في السلة
function updateCartQuantity(mealId, change) {
    const item = AppData.cart.find(i => i.mealId === mealId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(mealId);
        return;
    }

    updateCartDisplay();
    renderCartItems();
}

// إزالة العنصر من السلة
function removeFromCart(mealId) {
    AppData.cart = AppData.cart.filter(item => item.mealId !== mealId);
    updateCartDisplay();
    renderCartItems();
    showNotification('success', 'تم الحذف', 'تم إزالة العنصر من السلة');
}

// إظهار نافذة الدفع
function showCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    const container = document.getElementById('checkoutItems');

    let total = 0;
    container.innerHTML = AppData.cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <span>${item.name} × ${item.quantity}</span>
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="checkout-item-price">${item.price * item.quantity} ${AppData.currency}</span>
                    <button class="remove-checkout-item" onclick="removeFromCart(${item.mealId}); showCheckoutModal();">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    const checkoutTotal = document.getElementById('checkoutTotal');
    if (checkoutTotal) {
        checkoutTotal.textContent = `${total} ${AppData.currency}`;
    }

    modal.classList.add('show');
}

// معالجة الدفع
function handlePayment() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (paymentMethod === 'card') {
        // إظهار نافذة إدخال البطاقة
        document.getElementById('cardPaymentModal').classList.add('show');
        return;
    }

    processOrder(paymentMethod);
}

// معالجة الطلب النهائي
function processOrder(paymentMethod) {

    // إنشاء الطلب
    const order = {
        id: Date.now(),
        studentId: AppData.currentUser.id,
        studentName: AppData.currentUser.name,
        items: AppData.cart.map(item => ({
            mealId: item.mealId,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: AppData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    AppData.orders.push(order);
    saveDataToStorage();

    // إظهار نافذة النجاح
    document.getElementById('checkoutModal').classList.remove('show');
    document.getElementById('orderNumber').textContent = order.id;
    document.getElementById('successModal').classList.add('show');
}

// عرض طلبات الطالب
function showStudentOrders() {
    const modal = document.getElementById('studentOrdersModal');
    const container = document.getElementById('studentOrdersList');

    const studentOrders = AppData.orders.filter(o => o.studentId === AppData.currentUser.id);

    if (studentOrders.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px;">لا توجد طلبات سابقة</p>';
    } else {
        container.innerHTML = studentOrders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <span class="order-id">طلب #${order.id}</span>
                    <span class="order-date">${formatDate(order.createdAt)}</span>
                </div>
                <ul class="order-items-list">
                    ${order.items.map(item => `<li>${item.name} × ${item.quantity}</li>`).join('')}
                </ul>
                <div class="order-total">
                    <span>طريقة الدفع: ${getPaymentMethodText(order.paymentMethod)}</span>
                    <span>${order.total} ${AppData.currency}</span>
                </div>
                <div style="margin-top: 10px;">
                    <span class="status-badge status-${order.status}">${getStatusText(order.status)}</span>
                </div>
            </div>
        `).join('');
    }

    modal.classList.add('show');
}

// ==============================
// إدارة الفئات (للمدير)
// ==============================
function setupCategoryEventListeners() {
    // إضافة فئة جديدة
    document.getElementById('addCategoryBtn')?.addEventListener('click', () => {
        document.getElementById('addCategoryModal').classList.add('show');
    });

    // إغلاق نافذة إضافة فئة
    document.getElementById('closeAddCategory')?.addEventListener('click', () => {
        document.getElementById('addCategoryModal').classList.remove('show');
    });

    // إلغاء إضافة فئة
    document.getElementById('cancelAddCategory')?.addEventListener('click', () => {
        document.getElementById('addCategoryModal').classList.remove('show');
    });

    // حفظ فئة جديدة
    document.getElementById('addCategoryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('categoryName').value;
        const description = document.getElementById('categoryDescription').value;

        const newCategory = {
            id: Date.now(),
            name,
            description,
            createdAt: new Date().toISOString()
        };

        AppData.categories.push(newCategory);
        saveDataToStorage();
        renderManagerCategories();
        updateCategoryDropdowns();

        document.getElementById('addCategoryForm').reset();
        document.getElementById('addCategoryModal').classList.remove('show');
        showNotification('success', 'تم الحفظ', 'تم إضافة الفئة بنجاح');
    });

    // إغلاق نافذة تعديل فئة
    document.getElementById('closeEditCategory')?.addEventListener('click', () => {
        document.getElementById('editCategoryModal').classList.remove('show');
    });

    // إلغاء تعديل فئة
    document.getElementById('cancelEditCategory')?.addEventListener('click', () => {
        document.getElementById('editCategoryModal').classList.remove('show');
    });

    // حفظ تعديلات الفئة
    document.getElementById('editCategoryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = parseInt(document.getElementById('editCategoryId').value);
        const name = document.getElementById('editCategoryName').value;
        const description = document.getElementById('editCategoryDescription').value;

        const category = AppData.categories.find(c => c.id === id);
        if (category) {
            category.name = name;
            category.description = description;
            saveDataToStorage();
            renderManagerCategories();
            updateCategoryDropdowns();
            document.getElementById('editCategoryModal').classList.remove('show');
            showNotification('success', 'تم التعديل', 'تم تعديل الفئة بنجاح');
        }
    });

    // حذف فئة
    document.getElementById('deleteCategoryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = parseInt(document.getElementById('deleteCategoryId').value);
        AppData.categories = AppData.categories.filter(c => c.id !== id);
        saveDataToStorage();
        renderManagerCategories();
        updateCategoryDropdowns();
        document.getElementById('deleteCategoryModal').classList.remove('show');
        showNotification('success', 'تم الحذف', 'تم حذف الفئة بنجاح');
    });

    // إغلاق نافذة حذف فئة
    document.getElementById('closeDeleteCategory')?.addEventListener('click', () => {
        document.getElementById('deleteCategoryModal').classList.remove('show');
    });

    // إلغاء حذف فئة
    document.getElementById('cancelDeleteCategory')?.addEventListener('click', () => {
        document.getElementById('deleteCategoryModal').classList.remove('show');
    });
}

// عرض الفئات للمدير
function renderManagerCategories() {
    const container = document.getElementById('categoriesTableBody');
    if (!container) return;

    container.innerHTML = AppData.categories.map((category, index) => {
        const mealCount = AppData.meals.filter(m => m.category === category.id).length;
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${category.name}</td>
                <td>${mealCount}</td>
                <td>${formatDate(category.createdAt)}</td>
                <td class="actions">
                    <button class="action-btn edit-btn" onclick="editCategory(${category.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn delete-btn-table" onclick="confirmDeleteCategory(${category.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// تعديل فئة
function editCategory(id) {
    const category = AppData.categories.find(c => c.id === id);
    if (!category) return;

    document.getElementById('editCategoryId').value = category.id;
    document.getElementById('editCategoryName').value = category.name;
    document.getElementById('editCategoryDescription').value = category.description || '';
    document.getElementById('editCategoryModal').classList.add('show');
}

// تأكيد حذف فئة
function confirmDeleteCategory(id) {
    document.getElementById('deleteCategoryId').value = id;
    document.getElementById('deleteCategoryModal').classList.add('show');
}

// ==============================
// إدارة الوجبات
// ==============================
function setupMealEventListeners() {
    // نافذة إضافة وجبة للموظف
    document.getElementById('addMealBtn')?.addEventListener('click', () => {
        updateCategoryDropdowns();
        document.getElementById('addMealModal').classList.add('show');
    });

    // إغلاق نافذة إضافة وجبة للموظف
    document.getElementById('closeAddMeal')?.addEventListener('click', () => {
        document.getElementById('addMealModal').classList.remove('show');
    });

    // إلغاء إضافة وجبة للموظف
    document.getElementById('cancelAddMeal')?.addEventListener('click', () => {
        document.getElementById('addMealModal').classList.remove('show');
    });

    // حفظ وجبة جديدة للموظف
    document.getElementById('addMealForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveMeal('employee');
    });

    // إغلاق نافذة تعديل وجبة للموظف
    document.getElementById('closeEditMeal')?.addEventListener('click', () => {
        document.getElementById('editMealModal').classList.remove('show');
    });

    // إلغاء تعديل وجبة للموظف
    document.getElementById('cancelEditMeal')?.addEventListener('click', () => {
        document.getElementById('editMealModal').classList.remove('show');
    });

    // حفظ تعديلات الوجبة للموظف
    document.getElementById('editMealForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        updateMeal('employee');
    });

    // نافذة إضافة وجبة للمدير
    document.getElementById('addMealBtnManager')?.addEventListener('click', () => {
        updateCategoryDropdowns();
        document.getElementById('addMealModalManager').classList.add('show');
    });

    // إغلاق نافذة إضافة وجبة للمدير
    document.getElementById('closeAddMealManager')?.addEventListener('click', () => {
        document.getElementById('addMealModalManager').classList.remove('show');
    });

    // إلغاء إضافة وجبة للمدير
    document.getElementById('cancelAddMealManager')?.addEventListener('click', () => {
        document.getElementById('addMealModalManager').classList.remove('show');
    });

    // حفظ وجبة جديدة للمدير
    document.getElementById('addMealFormManager')?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveMeal('manager');
    });

    // إغلاق نافذة تعديل وجبة للمدير
    document.getElementById('closeEditMealManager')?.addEventListener('click', () => {
        document.getElementById('editMealModalManager').classList.remove('show');
    });

    // إلغاء تعديل وجبة للمدير
    document.getElementById('cancelEditMealManager')?.addEventListener('click', () => {
        document.getElementById('editMealModalManager').classList.remove('show');
    });

    // حفظ تعديلات الوجبة للمدير
    document.getElementById('editMealFormManager')?.addEventListener('submit', (e) => {
        e.preventDefault();
        updateMeal('manager');
    });
}

// حفظ وجبة جديدة
function saveMeal(interfaceType) {
    const name = document.getElementById(interfaceType === 'employee' ? 'mealName' : 'mealNameManager').value;
    const category = parseInt(document.getElementById(interfaceType === 'employee' ? 'mealCategory' : 'mealCategoryManager').value);
    const price = parseFloat(document.getElementById(interfaceType === 'employee' ? 'mealPrice' : 'mealPriceManager').value);
    const description = document.getElementById(interfaceType === 'employee' ? 'mealDescription' : 'mealDescriptionManager').value;
    const status = document.getElementById(interfaceType === 'employee' ? 'mealStatus' : 'mealStatusManager').value;

    const newMeal = {
        id: Date.now(),
        name,
        category,
        price,
        description,
        status,
        createdAt: new Date().toISOString()
    };

    AppData.meals.push(newMeal);
    saveDataToStorage();

    // إعادة تعيين النموذج وإغلاق النافذة
    const formId = interfaceType === 'employee' ? 'addMealForm' : 'addMealFormManager';
    const modalId = interfaceType === 'employee' ? 'addMealModal' : 'addMealModalManager';

    document.getElementById(formId).reset();
    document.getElementById(modalId).classList.remove('show');

    // إعادة عرض الوجبات
    if (interfaceType === 'employee') {
        renderEmployeeMeals();
    } else {
        renderManagerMeals();
    }

    showNotification('success', 'تم الحفظ', 'تم إضافة الوجبة بنجاح');
}

// تعديل وجبة
function editMeal(id, interfaceType) {
    const meal = AppData.meals.find(m => m.id === id);
    if (!meal) return;

    document.getElementById(interfaceType === 'employee' ? 'editMealId' : 'editMealIdManager').value = meal.id;
    document.getElementById(interfaceType === 'employee' ? 'editMealName' : 'editMealNameManager').value = meal.name;
    updateCategoryDropdowns();
    document.getElementById(interfaceType === 'employee' ? 'editMealCategory' : 'editMealCategoryManager').value = meal.category;
    document.getElementById(interfaceType === 'employee' ? 'editMealPrice' : 'editMealPriceManager').value = meal.price;
    document.getElementById(interfaceType === 'employee' ? 'editMealDescription' : 'editMealDescriptionManager').value = meal.description || '';
    document.getElementById(interfaceType === 'employee' ? 'editMealStatus' : 'editMealStatusManager').value = meal.status;

    document.getElementById(interfaceType === 'employee' ? 'editMealModal' : 'editMealModalManager').classList.add('show');
}

// تحديث وجبة
function updateMeal(interfaceType) {
    const id = parseInt(document.getElementById(interfaceType === 'employee' ? 'editMealId' : 'editMealIdManager').value);
    const name = document.getElementById(interfaceType === 'employee' ? 'editMealName' : 'editMealNameManager').value;
    const category = parseInt(document.getElementById(interfaceType === 'employee' ? 'editMealCategory' : 'editMealCategoryManager').value);
    const price = parseFloat(document.getElementById(interfaceType === 'employee' ? 'editMealPrice' : 'editMealPriceManager').value);
    const description = document.getElementById(interfaceType === 'employee' ? 'editMealDescription' : 'editMealDescriptionManager').value;
    const status = document.getElementById(interfaceType === 'employee' ? 'editMealStatus' : 'editMealStatusManager').value;

    const meal = AppData.meals.find(m => m.id === id);
    if (meal) {
        meal.name = name;
        meal.category = category;
        meal.price = price;
        meal.description = description;
        meal.status = status;
        saveDataToStorage();

        document.getElementById(interfaceType === 'employee' ? 'editMealModal' : 'editMealModalManager').classList.remove('show');

        if (interfaceType === 'employee') {
            renderEmployeeMeals();
        } else {
            renderManagerMeals();
        }

        showNotification('success', 'تم التعديل', 'تم تعديل الوجبة بنجاح');
    }
}

// حذف وجبة
function deleteMeal(id, interfaceType) {
    AppData.meals = AppData.meals.filter(m => m.id !== id);
    saveDataToStorage();

    if (interfaceType === 'employee') {
        renderEmployeeMeals();
    } else {
        renderManagerMeals();
    }

    showNotification('success', 'تم الحذف', 'تم حذف الوجبة بنجاح');
}

// عرض الوجبات للموظف
function renderEmployeeMeals() {
    const container = document.getElementById('mealsTableBody');
    if (!container) return;

    container.innerHTML = AppData.meals.map((meal, index) => {
        const category = AppData.categories.find(c => c.id === meal.category);
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${meal.name}</td>
                <td>${category ? category.name : '-'}</td>
                <td>${meal.price} ${AppData.currency}</td>
                <td><span class="status-badge status-${meal.status}">${meal.status === 'available' ? 'متاحة' : 'غير متاحة'}</span></td>
                <td class="actions">
                    <button class="action-btn edit-btn" onclick="editMeal(${meal.id}, 'employee')">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn delete-btn-table" onclick="deleteMeal(${meal.id}, 'employee')">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// عرض الوجبات للمدير
function renderManagerMeals() {
    const container = document.getElementById('mealsTableBodyManager');
    if (!container) return;

    container.innerHTML = AppData.meals.map((meal, index) => {
        const category = AppData.categories.find(c => c.id === meal.category);
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${meal.name}</td>
                <td>${category ? category.name : '-'}</td>
                <td>${meal.price} ${AppData.currency}</td>
                <td><span class="status-badge status-${meal.status}">${meal.status === 'available' ? 'متاحة' : 'غير متاحة'}</span></td>
                <td class="actions">
                    <button class="action-btn edit-btn" onclick="editMeal(${meal.id}, 'manager')">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn delete-btn-table" onclick="deleteMeal(${meal.id}, 'manager')">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// تحديث قوائم الفئات المنسدلة
function updateCategoryDropdowns() {
    const dropdowns = ['mealCategory', 'mealCategoryManager', 'editMealCategory', 'editMealCategoryManager'];
    dropdowns.forEach(dropdownId => {
        const dropdown = document.getElementById(dropdownId);
        if (dropdown) {
            dropdown.innerHTML = AppData.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
        }
    });
}

// ==============================
// إدارة الطلاب (للمدير)
// ==============================
function setupStudentEventListeners() {
    // إضافة طالب جديد
    document.getElementById('addStudentBtn')?.addEventListener('click', () => {
        document.getElementById('addStudentModal').classList.add('show');
    });

    // إغلاق نافذة إضافة طالب
    document.getElementById('closeAddStudent')?.addEventListener('click', () => {
        document.getElementById('addStudentModal').classList.remove('show');
    });

    // إلغاء إضافة طالب
    document.getElementById('cancelAddStudent')?.addEventListener('click', () => {
        document.getElementById('addStudentModal').classList.remove('show');
    });

    // حفظ طالب جديد
    document.getElementById('addStudentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('studentName').value;
        const studentId = document.getElementById('studentIdCard').value;
        const email = document.getElementById('studentEmail').value;
        const password = document.getElementById('studentPasswordNew').value;

        // التحقق من عدم وجود رقم طالب مسبق
        if (AppData.students.some(s => s.studentId === studentId)) {
            showNotification('error', 'خطأ', 'رقم الطالب موجود مسبقاً');
            return;
        }

        const newStudent = {
            id: Date.now(),
            name,
            studentId,
            email,
            password,
            createdAt: new Date().toISOString()
        };

        AppData.students.push(newStudent);
        saveDataToStorage();
        renderManagerStudents();

        document.getElementById('addStudentForm').reset();
        document.getElementById('addStudentModal').classList.remove('show');
        showNotification('success', 'تم الحفظ', 'تم إضافة الطالب بنجاح');
    });

    // حذف طالب
    document.getElementById('deleteStudentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = parseInt(document.getElementById('deleteStudentId').value);
        AppData.students = AppData.students.filter(s => s.id !== id);
        saveDataToStorage();
        renderManagerStudents();
        document.getElementById('deleteStudentModal').classList.remove('show');
        showNotification('success', 'تم الحذف', 'تم حذف الطالب بنجاح');
    });

    // إغلاق نافذة حذف طالب
    document.getElementById('closeDeleteStudent')?.addEventListener('click', () => {
        document.getElementById('deleteStudentModal').classList.remove('show');
    });

    // إلغاء حذف طالب
    document.getElementById('cancelDeleteStudent')?.addEventListener('click', () => {
        document.getElementById('deleteStudentModal').classList.remove('show');
    });
}

// تأكيد حذف طالب
function confirmDeleteStudent(id) {
    document.getElementById('deleteStudentId').value = id;
    document.getElementById('deleteStudentModal').classList.add('show');
}

// عرض الطلاب للمدير
function renderManagerStudents() {
    const container = document.getElementById('studentsTableBody');
    if (!container) return;

    container.innerHTML = AppData.students.map((student, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${formatDate(student.createdAt)}</td>
            <td class="actions">
                <button class="action-btn delete-btn-table" onclick="confirmDeleteStudent(${student.id})">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </td>
        </tr>
    `).join('');
}

// ==============================
// إدارة الموظفين (للمدير)
// ==============================
function setupEmployeeEventListeners() {
    // إضافة موظف جديد
    document.getElementById('addEmployeeBtn')?.addEventListener('click', () => {
        document.getElementById('addEmployeeModal').classList.add('show');
    });

    // إغلاق نافذة إضافة موظف
    document.getElementById('closeAddEmployee')?.addEventListener('click', () => {
        document.getElementById('addEmployeeModal').classList.remove('show');
    });

    // إلغاء إضافة موظف
    document.getElementById('cancelAddEmployee')?.addEventListener('click', () => {
        document.getElementById('addEmployeeModal').classList.remove('show');
    });

    // حفظ موظف جديد
    document.getElementById('addEmployeeForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fullName = document.getElementById('employeeFullName').value;
        const username = document.getElementById('employeeUsername').value;
        const password = document.getElementById('employeePasswordNew').value;
        const confirmPassword = document.getElementById('employeeConfirmPassword').value;

        // التحقق من تطابق كلمة المرور
        if (password !== confirmPassword) {
            showNotification('error', 'خطأ', 'كلمتا المرور غير متطابقتين');
            return;
        }

        // التحقق من عدم وجود اسم مستخدم مسبق
        if (AppData.employees.some(e => e.username === username)) {
            showNotification('error', 'خطأ', 'اسم المستخدم موجود مسبقاً');
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: fullName,
            username,
            password,
            role: 'employee',
            createdAt: new Date().toISOString()
        };

        AppData.employees.push(newEmployee);
        saveDataToStorage();
        renderManagerEmployees();

        document.getElementById('addEmployeeForm').reset();
        document.getElementById('addEmployeeModal').classList.remove('show');
        showNotification('success', 'تم الحفظ', 'تم إضافة الموظف بنجاح');
    });

    // إغلاق نافذة تأكيد كلمة المرور
    document.getElementById('closeConfirmDelete')?.addEventListener('click', () => {
        document.getElementById('confirmDeleteModal').classList.remove('show');
    });

    // إلغاء تأكيد الحذف
    document.getElementById('cancelConfirmDelete')?.addEventListener('click', () => {
        document.getElementById('confirmDeleteModal').classList.remove('show');
    });

    // تأكيد حذف موظف
    document.getElementById('confirmDeleteForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const employeeId = parseInt(document.getElementById('deleteEmployeeId').value);
        const managerPassword = document.getElementById('managerPasswordConfirm').value;

        // التحقق من كلمة مرور المدير
        const manager = AppData.employees.find(e => e.role === 'manager');
        if (manager && manager.password === managerPassword) {
            AppData.employees = AppData.employees.filter(e => e.id !== employeeId);
            saveDataToStorage();
            renderManagerEmployees();
            document.getElementById('confirmDeleteModal').classList.remove('show');
            document.getElementById('confirmDeleteForm').reset();
            showNotification('success', 'تم الحذف', 'تم حذف الموظف بنجاح');
        } else {
            showNotification('error', 'خطأ', 'رمز المدير السري غير صحيح');
        }
    });
}

// تأكيد حذف موظف مع طلب كلمة مرور المدير
function confirmDeleteEmployee(id) {
    document.getElementById('deleteEmployeeId').value = id;
    document.getElementById('confirmDeleteModal').classList.add('show');
}

// عرض الموظفين للمدير
function renderManagerEmployees() {
    const container = document.getElementById('employeesTableBody');
    if (!container) return;

    container.innerHTML = AppData.employees
        .filter(e => e.role === 'employee')
        .map((employee, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${employee.name}</td>
                <td>${employee.username}</td>
                <td>${formatDate(employee.createdAt)}</td>
                <td class="actions">
                    <button class="action-btn delete-btn-table" onclick="confirmDeleteEmployee(${employee.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </td>
            </tr>
        `).join('');
}

// ==============================
// إدارة الطلبات
// ==============================
function setupOrderEventListeners() {
    // إغلاق نافذة تحديث الحالة للموظف
    document.getElementById('closeUpdateStatus')?.addEventListener('click', () => {
        document.getElementById('updateOrderStatusModal').classList.remove('show');
    });

    // إلغاء تحديث الحالة للموظف
    document.getElementById('cancelUpdateStatus')?.addEventListener('click', () => {
        document.getElementById('updateOrderStatusModal').classList.remove('show');
    });

    // تحديث حالة الطلب للموظف
    document.getElementById('updateOrderStatusForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        updateOrderStatus('employee');
    });

    // إغلاق نافذة تحديث الحالة للمدير
    document.getElementById('closeUpdateStatusManager')?.addEventListener('click', () => {
        document.getElementById('updateOrderStatusModalManager').classList.remove('show');
    });

    // إلغاء تحديث الحالة للمدير
    document.getElementById('cancelUpdateStatusManager')?.addEventListener('click', () => {
        document.getElementById('updateOrderStatusModalManager').classList.remove('show');
    });

    // تحديث حالة الطلب للمدير
    document.getElementById('updateOrderStatusFormManager')?.addEventListener('submit', (e) => {
        e.preventDefault();
        updateOrderStatus('manager');
    });
}

// فتح نافذة تحديث حالة الطلب
function openUpdateOrderStatus(id, interfaceType) {
    document.getElementById(interfaceType === 'employee' ? 'updateOrderId' : 'updateOrderIdManager').value = id;
    document.getElementById(interfaceType === 'employee' ? 'updateOrderStatusModal' : 'updateOrderStatusModalManager').classList.add('show');
}

// تحديث حالة الطلب
function updateOrderStatus(interfaceType) {
    const id = parseInt(document.getElementById(interfaceType === 'employee' ? 'updateOrderId' : 'updateOrderIdManager').value);
    const status = document.getElementById(interfaceType === 'employee' ? 'newOrderStatus' : 'newOrderStatusManager').value;

    const order = AppData.orders.find(o => o.id === id);
    if (order) {
        order.status = status;
        saveDataToStorage();

        document.getElementById(interfaceType === 'employee' ? 'updateOrderStatusModal' : 'updateOrderStatusModalManager').classList.remove('show');

        if (interfaceType === 'employee') {
            renderEmployeeOrders();
        } else {
            renderManagerOrders();
            loadManagerDashboard();
        }

        showNotification('success', 'تم التحديث', 'تم تحديث حالة الطلب بنجاح');
    }
}

// عرض الطلبات للموظف
function renderEmployeeOrders() {
    const container = document.getElementById('ordersTableBody');
    if (!container) return;

    container.innerHTML = AppData.orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.studentName}</td>
            <td>${formatDate(order.createdAt)}</td>
            <td>${order.total} ${AppData.currency}</td>
            <td>${getPaymentMethodText(order.paymentMethod)}</td>
            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            <td class="actions">
                <button class="action-btn edit-btn" onclick="openUpdateOrderStatus(${order.id}, 'employee')">
                    <i class="fas fa-sync-alt"></i> تحديث الحالة
                </button>
            </td>
        </tr>
    `).join('');
}

// عرض الطلبات للمدير
function renderManagerOrders() {
    const container = document.getElementById('ordersTableBodyManager');
    if (!container) return;

    container.innerHTML = AppData.orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.studentName}</td>
            <td>${formatDate(order.createdAt)}</td>
            <td>${order.total} ${AppData.currency}</td>
            <td>${getPaymentMethodText(order.paymentMethod)}</td>
            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            <td class="actions">
                <button class="action-btn edit-btn" onclick="openUpdateOrderStatus(${order.id}, 'manager')">
                    <i class="fas fa-sync-alt"></i> تحديث الحالة
                </button>
            </td>
        </tr>
    `).join('');
}

// ==============================
// إدارة الفواتير
// ==============================
function setupInvoiceEventListeners() {
    // إنشاء فاتورة للموظف
    document.getElementById('createInvoiceBtn')?.addEventListener('click', () => {
        populateInvoiceOrderSelect('employee');
        document.getElementById('createInvoiceModal').classList.add('show');
    });

    // إغلاق نافذة إنشاء فاتورة للموظف
    document.getElementById('closeCreateInvoice')?.addEventListener('click', () => {
        document.getElementById('createInvoiceModal').classList.remove('show');
    });

    // إلغاء إنشاء فاتورة للموظف
    document.getElementById('cancelCreateInvoice')?.addEventListener('click', () => {
        document.getElementById('createInvoiceModal').classList.remove('show');
    });

    // حفظ الفاتورة للموظف
    document.getElementById('createInvoiceForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        createInvoice('employee');
    });

    // إنشاء فاتورة للمدير
    document.getElementById('createInvoiceBtnManager')?.addEventListener('click', () => {
        populateInvoiceOrderSelect('manager');
        document.getElementById('createInvoiceModalManager').classList.add('show');
    });

    // إغلاق نافذة إنشاء فاتورة للمدير
    document.getElementById('closeCreateInvoiceManager')?.addEventListener('click', () => {
        document.getElementById('createInvoiceModalManager').classList.remove('show');
    });

    // إلغاء إنشاء فاتورة للمدير
    document.getElementById('cancelCreateInvoiceManager')?.addEventListener('click', () => {
        document.getElementById('createInvoiceModalManager').classList.remove('show');
    });

    // حفظ الفاتورة للمدير
    document.getElementById('createInvoiceFormManager')?.addEventListener('submit', (e) => {
        e.preventDefault();
        createInvoice('manager');
    });

    // إغلاق نافذة عرض الفاتورة للموظف
    document.getElementById('closeViewInvoice')?.addEventListener('click', () => {
        document.getElementById('viewInvoiceModal').classList.remove('show');
    });

    // طباعة الفاتورة للموظف
    document.getElementById('printInvoice')?.addEventListener('click', () => {
        window.print();
    });

    // إغلاق نافذة عرض الفاتورة للمدير
    document.getElementById('closeViewInvoiceManager')?.addEventListener('click', () => {
        document.getElementById('viewInvoiceModalManager').classList.remove('show');
    });

    // طباعة الفاتورة للمدير
    document.getElementById('printInvoiceManager')?.addEventListener('click', () => {
        window.print();
    });
}

// تعبئة قائمة الطلبات لإنشاء الفاتورة
function populateInvoiceOrderSelect(interfaceType) {
    const select = document.getElementById(interfaceType === 'employee' ? 'invoiceOrderSelect' : 'invoiceOrderSelectManager');
    if (!select) return;

    select.innerHTML = '<option value="">اختر الطلب...</option>' +
        AppData.orders.map(order => `<option value="${order.id}">طلب #${order.id} - ${order.studentName} (${order.total} ${AppData.currency})</option>`).join('');
}

// إنشاء فاتورة
function createInvoice(interfaceType) {
    const orderId = parseInt(document.getElementById(interfaceType === 'employee' ? 'invoiceOrderSelect' : 'invoiceOrderSelectManager').value);
    const notes = document.getElementById(interfaceType === 'employee' ? 'invoiceNotes' : 'invoiceNotesManager').value;

    const order = AppData.orders.find(o => o.id === orderId);
    if (!order) {
        showNotification('error', 'خطأ', 'الطلب غير موجود');
        return;
    }

    const invoice = {
        id: Date.now(),
        orderId: order.id,
        studentName: order.studentName,
        items: order.items,
        total: order.total,
        paymentMethod: order.paymentMethod,
        status: order.status,
        notes,
        createdAt: new Date().toISOString()
    };

    AppData.invoices.push(invoice);
    saveDataToStorage();

    document.getElementById(interfaceType === 'employee' ? 'createInvoiceForm' : 'createInvoiceFormManager').reset();
    document.getElementById(interfaceType === 'employee' ? 'createInvoiceModal' : 'createInvoiceModalManager').classList.remove('show');

    if (interfaceType === 'employee') {
        renderEmployeeInvoices();
    } else {
        renderManagerInvoices();
    }

    showNotification('success', 'تم الإنشاء', 'تم إنشاء الفاتورة بنجاح');
}

// عرض الفاتورة
function viewInvoice(id, interfaceType) {
    const invoice = AppData.invoices.find(i => i.id === id);
    if (!invoice) return;

    const preview = document.getElementById(interfaceType === 'employee' ? 'invoicePreview' : 'invoicePreviewManager');
    if (!preview) return;

    preview.innerHTML = `
        <div class="invoice-header">
            <h2>فاتورة رقم #${invoice.id}</h2>
            <p>التاريخ: ${formatDate(invoice.createdAt)}</p>
        </div>
        <div class="invoice-details">
            <p><strong>الطالب:</strong> ${invoice.studentName}</p>
            <p><strong>طلب رقم:</strong> ${invoice.orderId}</p>
        </div>
        <table class="invoice-table">
            <thead>
                <tr>
                    <th>الوجبة</th>
                    <th>الكمية</th>
                    <th>السعر</th>
                    <th>المجموع</th>
                </tr>
            </thead>
            <tbody>
                ${invoice.items.map(item => `
                    <tr>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>${item.price} ${AppData.currency}</td>
                        <td>${item.price * item.quantity} ${AppData.currency}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <div class="invoice-total">
            <h3>الإجمالي: ${invoice.total} ${AppData.currency}</h3>
        </div>
        ${invoice.notes ? `<p style="margin-top: 15px;"><strong>ملاحظات:</strong> ${invoice.notes}</p>` : ''}
    `;

    document.getElementById(interfaceType === 'employee' ? 'viewInvoiceModal' : 'viewInvoiceModalManager').classList.add('show');
}

// حذف فاتورة
function deleteInvoice(id, interfaceType) {
    AppData.invoices = AppData.invoices.filter(i => i.id !== id);
    saveDataToStorage();

    if (interfaceType === 'employee') {
        renderEmployeeInvoices();
    } else {
        renderManagerInvoices();
    }

    showNotification('success', 'تم الحذف', 'تم حذف الفاتورة بنجاح');
}

// عرض الفواتير للموظف
function renderEmployeeInvoices() {
    const container = document.getElementById('invoicesTableBody');
    if (!container) return;

    container.innerHTML = AppData.invoices.map((invoice, index) => `
        <tr>
            <td>${invoice.id}</td>
            <td>${invoice.orderId}</td>
            <td>${formatDate(invoice.createdAt)}</td>
            <td>${invoice.total} ${AppData.currency}</td>
            <td><span class="status-badge status-${invoice.status}">${getStatusText(invoice.status)}</span></td>
            <td class="actions">
                <button class="action-btn edit-btn" onclick="viewInvoice(${invoice.id}, 'employee')">
                    <i class="fas fa-eye"></i> عرض
                </button>
                <button class="action-btn delete-btn-table" onclick="deleteInvoice(${invoice.id}, 'employee')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </td>
        </tr>
    `).join('');
}

// عرض الفواتير للمدير
function renderManagerInvoices() {
    const container = document.getElementById('invoicesTableBodyManager');
    if (!container) return;

    container.innerHTML = AppData.invoices.map((invoice, index) => `
        <tr>
            <td>${invoice.id}</td>
            <td>${invoice.orderId}</td>
            <td>${formatDate(invoice.createdAt)}</td>
            <td>${invoice.total} ${AppData.currency}</td>
            <td><span class="status-badge status-${invoice.status}">${getStatusText(invoice.status)}</span></td>
            <td class="actions">
                <button class="action-btn edit-btn" onclick="viewInvoice(${invoice.id}, 'manager')">
                    <i class="fas fa-eye"></i> عرض
                </button>
                <button class="action-btn delete-btn-table" onclick="deleteInvoice(${invoice.id}, 'manager')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </td>
        </tr>
    `).join('');
}

// ==============================
// التقارير
// ==============================
function setupReportEventListeners() {
    // طباعة تقرير المخزون
    document.getElementById('printInventoryReport')?.addEventListener('click', () => {
        window.print();
    });

    // طباعة تقرير المستخدمين
    document.getElementById('printUsersReport')?.addEventListener('click', () => {
        window.print();
    });
}

// عرض تقرير المخزون
function renderInventoryReport() {
    const container = document.getElementById('inventoryTableBody');
    if (!container) return;

    container.innerHTML = AppData.meals.map(meal => {
        const category = AppData.categories.find(c => c.id === meal.category);
        let notes = '';
        if (meal.status === 'unavailable') {
            notes = 'غير متاحة حالياً';
        } else if (AppData.orders.filter(o => o.status === 'pending').length > 5) {
            notes = 'طلب مرتفع';
        }

        return `
            <tr>
                <td>${meal.name}</td>
                <td>${category ? category.name : '-'}</td>
                <td>${meal.price} ${AppData.currency}</td>
                <td><span class="status-badge status-${meal.status}">${meal.status === 'available' ? 'متاحة' : 'غير متاحة'}</span></td>
                <td>${notes}</td>
            </tr>
        `;
    }).join('');
}

// عرض تقرير المستخدمين
function renderUsersReport() {
    const container = document.getElementById('usersReportTableBody');
    if (!container) return;

    const totalStudents = AppData.students.length;
    const totalEmployees = AppData.employees.filter(e => e.role === 'employee').length;
    const todayOrders = AppData.orders.filter(o => {
        const orderDate = new Date(o.createdAt).toDateString();
        const today = new Date().toDateString();
        return orderDate === today;
    }).length;
    const totalRevenue = AppData.orders.reduce((sum, o) => sum + o.total, 0);

    // تحديث الإحصائيات
    const statsElements = {
        'reportTotalStudents': totalStudents,
        'reportTotalEmployees': totalEmployees,
        'reportTodayOrders': todayOrders,
        'reportTotalRevenue': `${totalRevenue} ${AppData.currency}`
    };

    Object.entries(statsElements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });

    // عرض بيانات المستخدمين
    let html = '';

    // الطلاب
    AppData.students.forEach(student => {
        const studentOrders = AppData.orders.filter(o => o.studentId === student.id).length;
        html += `
            <tr>
                <td><span class="status-badge status-available">طالب</span></td>
                <td>${student.name}</td>
                <td>${formatDate(student.createdAt)}</td>
                <td>${studentOrders}</td>
            </tr>
        `;
    });

    // الموظفون
    AppData.employees.filter(e => e.role === 'employee').forEach(employee => {
        html += `
            <tr>
                <td><span class="status-badge status-pending">موظف</span></td>
                <td>${employee.name}</td>
                <td>${formatDate(employee.createdAt)}</td>
                <td>-</td>
            </tr>
        `;
    });

    container.innerHTML = html;
}

// ==============================
// الإعدادات
// ==============================
function setupSettingsEventListeners() {
    // فتح نافذة الإعدادات العامة
    document.getElementById('globalSettingsBtn')?.addEventListener('click', () => {
        openGlobalSettings();
    });

    // إغلاق نافذة الإعدادات العامة
    document.getElementById('closeGlobalSettings')?.addEventListener('click', () => {
        document.getElementById('globalSettingsModal').classList.remove('show');
    });

    // حفظ الإعدادات
    document.getElementById('saveSettings')?.addEventListener('click', () => {
        AppData.settings.primaryColor = document.getElementById('primaryColor').value;
        AppData.settings.secondaryColor = document.getElementById('secondaryColor').value;
        AppData.settings.backgroundColor = document.getElementById('backgroundColor').value;
        AppData.settings.defaultLanguage = document.getElementById('defaultLanguage').value;
        AppData.settings.fontFamily = document.getElementById('fontFamily').value;

        AppData.settings.enableInternalNotifications = document.getElementById('enableInternalNotifications').checked;

        // حفظ الإعدادات المتقدمة فقط إذا كانت متاحة (المدير والموظف)
        if (AppData.currentRole === 'manager' || AppData.currentRole === 'employee') {
            AppData.settings.enableEmailNotifications = document.getElementById('enableEmailNotifications').checked;
            AppData.settings.enableSmsNotifications = document.getElementById('enableSmsNotifications').checked;
            AppData.settings.newOrderNotifications = document.getElementById('newOrderNotifications').checked;
        }

        // حفظ الإعدادات العامة فقط للمدير
        if (AppData.currentRole === 'manager') {
            AppData.settings.universityName = document.getElementById('universityName').value;
            AppData.currency = document.getElementById('currency').value === 'YER' ? 'ر.ي' :
                document.getElementById('currency').value === 'AED' ? 'د.إ' : 'ر.س';
        }

        // تحديث المتغيرات اللونية
        document.documentElement.style.setProperty('--primary-color', AppData.settings.primaryColor);
        document.documentElement.style.setProperty('--secondary-color', AppData.settings.secondaryColor);
        document.documentElement.style.setProperty('--background-color', AppData.settings.backgroundColor);

        // تحديث نوع الخط
        const fontFamily = document.getElementById('fontFamily').value;
        document.documentElement.style.setProperty('--font-family',
            fontFamily === 'Cairo' ? "'Cairo', 'Tajawal', sans-serif" :
                fontFamily === 'Tajawal' ? "'Tajawal', 'Cairo', sans-serif" :
                    "'Roboto', 'Cairo', sans-serif");

        // تحديث اتجاه الصفحة بناءً على اللغة (مستقبلاً يمكن تفعيل الـ i18n)
        if (AppData.settings.defaultLanguage === 'en') {
            // document.documentElement.dir = 'ltr'; // يمكن تفعيل هذا إذا تم دعم الإنجليزية
        } else {
            // document.documentElement.dir = 'rtl';
        }

        saveDataToStorage();
        updateAllDisplays();

        document.getElementById('globalSettingsModal').classList.remove('show');
        showNotification('success', 'تم الحفظ', 'تم حفظ الإعدادات بنجاح');
    });

    // إعادة تعيين الإعدادات
    document.getElementById('resetSettings')?.addEventListener('click', () => {
        document.getElementById('primaryColor').value = '#2E7D32';
        document.getElementById('secondaryColor').value = '#F9A825';
        document.getElementById('backgroundColor').value = '#F5F5F5';
        document.getElementById('enableInternalNotifications').checked = true;

        // إعادة تعيين الحقول المخفية أيضاً إذا كانت موجودة
        if (document.getElementById('enableEmailNotifications')) document.getElementById('enableEmailNotifications').checked = true;
        if (document.getElementById('enableSmsNotifications')) document.getElementById('enableSmsNotifications').checked = false;
        if (document.getElementById('newOrderNotifications')) document.getElementById('newOrderNotifications').checked = true;
        if (document.getElementById('currency')) document.getElementById('currency').value = 'YER';
        if (document.getElementById('universityName')) document.getElementById('universityName').value = 'الجامعة اليمنية';

        document.getElementById('fontFamily').value = 'Cairo';
        document.getElementById('defaultLanguage').value = 'ar';
        document.getElementById('enableSmsNotifications').checked = false;
        document.getElementById('newOrderNotifications').checked = true;
        document.getElementById('currency').value = 'YER';
        document.getElementById('fontFamily').value = 'Cairo';

        showNotification('success', 'تم التعيين', 'تم إعادة تعيين الإعدادات');
    });

    // إنشاء نسخة احتياطية
    document.getElementById('createBackup')?.addEventListener('click', () => {
        const backup = {
            categories: AppData.categories,
            meals: AppData.meals,
            students: AppData.students,
            employees: AppData.employees,
            orders: AppData.orders,
            invoices: AppData.invoices,
            settings: AppData.settings,
            currency: AppData.currency,
            backupDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        // تحديث تاريخ آخر نسخة احتياطية
        document.getElementById('lastBackupDate').textContent = new Date().toLocaleString('ar-SA');

        showNotification('success', 'تم النسخ', 'تم إنشاء النسخة الاحتياطية بنجاح');
    });

    // استعادة نسخة احتياطية
    document.getElementById('restoreBackup')?.addEventListener('click', () => {
        document.getElementById('backupFileInput').click();
    });

    // معالجة ملف النسخة الاحتياطية
    document.getElementById('backupFileInput')?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const backup = JSON.parse(event.target.result);

                if (backup.categories) AppData.categories = backup.categories;
                if (backup.meals) AppData.meals = backup.meals;
                if (backup.students) AppData.students = backup.students;
                if (backup.employees) AppData.employees = backup.employees;
                if (backup.orders) AppData.orders = backup.orders;
                if (backup.invoices) AppData.invoices = backup.invoices;
                if (backup.settings) AppData.settings = backup.settings;
                if (backup.currency) AppData.currency = backup.currency;

                saveDataToStorage();
                updateAllDisplays();

                // تحديث الواجهة إذا كان المستخدم مديراً
                if (AppData.currentRole === 'manager') {
                    loadManagerDashboard();
                }

                showNotification('success', 'تم الاستعادة', 'تم استعادة البيانات بنجاح');
            } catch (error) {
                showNotification('error', 'خطأ', 'ملف النسخة الاحتياطية غير صالح');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    });
}

// فتح نافذة الإعدادات العامة والتحكم بالصلاحيات
function openGlobalSettings() {
    // تعبئة البيانات الحالية
    document.getElementById('primaryColor').value = AppData.settings.primaryColor || '#2E7D32';
    document.getElementById('secondaryColor').value = AppData.settings.secondaryColor || '#F9A825';
    document.getElementById('backgroundColor').value = AppData.settings.backgroundColor || '#F5F5F5';
    document.getElementById('defaultLanguage').value = AppData.settings.defaultLanguage || 'ar';
    document.getElementById('fontFamily').value = AppData.settings.fontFamily || 'Cairo';
    document.getElementById('enableInternalNotifications').checked = AppData.settings.enableInternalNotifications !== false;

    // التحكم بالظهور حسب الصلاحيات
    const generalSection = document.getElementById('generalSettingsSection');
    const backupSection = document.getElementById('backupSettingsSection');
    const advancedNotifySection = document.getElementById('advancedNotificationsSection');

    // إخفاء الكل أولاً
    generalSection.classList.add('hidden');
    backupSection.classList.add('hidden');
    advancedNotifySection.classList.add('hidden');

    // إظهار حسب الدور
    if (AppData.currentRole === 'manager') {
        generalSection.classList.remove('hidden');
        backupSection.classList.remove('hidden');
        advancedNotifySection.classList.remove('hidden');

        // تعبئة بيانات المدير
        document.getElementById('universityName').value = AppData.settings.universityName || 'الجامعة اليمنية';
        document.getElementById('currency').value = AppData.currency === 'ر.ي' ? 'YER' :
            AppData.currency === 'د.إ' ? 'AED' : 'SAR';
        document.getElementById('enableEmailNotifications').checked = AppData.settings.enableEmailNotifications !== false;
        document.getElementById('enableSmsNotifications').checked = AppData.settings.enableSmsNotifications === true;
        document.getElementById('newOrderNotifications').checked = AppData.settings.newOrderNotifications !== false;

    } else if (AppData.currentRole === 'employee') {
        advancedNotifySection.classList.remove('hidden');

        // تعبئة بيانات الموظف
        document.getElementById('enableEmailNotifications').checked = AppData.settings.enableEmailNotifications !== false;
        document.getElementById('enableSmsNotifications').checked = AppData.settings.enableSmsNotifications === true;
        document.getElementById('newOrderNotifications').checked = AppData.settings.newOrderNotifications !== false;
    }

    document.getElementById('globalSettingsModal').classList.add('show');
}

// ==============================
// البحث
// ==============================
function setupSearchFunctionality() {
    // البحث في صفحة الطالب
    const studentSearch = document.getElementById('studentSearch');
    if (studentSearch) {
        studentSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filteredMeals = AppData.meals.filter(meal =>
                meal.name.toLowerCase().includes(query) ||
                meal.description?.toLowerCase().includes(query)
            );
            renderFilteredMeals(filteredMeals);
        });

        // البحث عند الضغط على Enter
        studentSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.toLowerCase();
                const filteredMeals = AppData.meals.filter(meal =>
                    meal.name.toLowerCase().includes(query) ||
                    meal.description?.toLowerCase().includes(query)
                );
                renderFilteredMeals(filteredMeals);
            }
        });

        // البحث عند الضغط على أيقونة البحث
        studentSearch.parentElement.querySelector('.search-btn')?.addEventListener('click', () => {
            const query = studentSearch.value.toLowerCase();
            const filteredMeals = AppData.meals.filter(meal =>
                meal.name.toLowerCase().includes(query) ||
                meal.description?.toLowerCase().includes(query)
            );
            renderFilteredMeals(filteredMeals);
        });
    }

    // البحث في صفحة الوجبات للموظف
    const mealsSearch = document.getElementById('mealsSearch');
    if (mealsSearch) {
        mealsSearch.addEventListener('input', (e) => {
            searchInTable('mealsTableBody', e.target.value, ['الاسم', 'الفئة']);
        });
    }

    // البحث في صفحة الوجبات للمدير
    const mealsSearchManager = document.getElementById('mealsSearchManager');
    if (mealsSearchManager) {
        mealsSearchManager.addEventListener('input', (e) => {
            searchInTable('mealsTableBodyManager', e.target.value, ['الاسم', 'الفئة']);
        });
    }

    // البحث في صفحة الطلبات للموظف
    const ordersSearch = document.getElementById('ordersSearch');
    if (ordersSearch) {
        ordersSearch.addEventListener('input', (e) => {
            searchInTable('ordersTableBody', e.target.value, ['الاسم', 'رقم الطلب']);
        });
    }

    // البحث في صفحة الطلبات للمدير
    const ordersSearchManager = document.getElementById('ordersSearchManager');
    if (ordersSearchManager) {
        ordersSearchManager.addEventListener('input', (e) => {
            searchInTable('ordersTableBodyManager', e.target.value, ['الاسم', 'رقم الطلب']);
        });
    }

    // البحث في صفحة الفواتير للموظف
    const invoicesSearch = document.getElementById('invoicesSearch');
    if (invoicesSearch) {
        invoicesSearch.addEventListener('input', (e) => {
            searchInTable('invoicesTableBody', e.target.value, ['الطلب']);
        });
    }

    // البحث في صفحة الفواتير للمدير
    const invoicesSearchManager = document.getElementById('invoicesSearchManager');
    if (invoicesSearchManager) {
        invoicesSearchManager.addEventListener('input', (e) => {
            searchInTable('invoicesTableBodyManager', e.target.value, ['الطلب']);
        });
    }

    // البحث في صفحة الفئات
    const categoriesSearch = document.getElementById('categoriesSearch');
    if (categoriesSearch) {
        categoriesSearch.addEventListener('input', (e) => {
            searchInTable('categoriesTableBody', e.target.value, ['الاسم']);
        });
    }

    // البحث في صفحة الطلاب
    const studentsSearch = document.getElementById('studentsSearch');
    if (studentsSearch) {
        studentsSearch.addEventListener('input', (e) => {
            searchInTable('studentsTableBody', e.target.value, ['الاسم', 'رقم الطالب', 'البريد']);
        });
    }

    // البحث في صفحة الموظفين
    const employeesSearch = document.getElementById('employeesSearch');
    if (employeesSearch) {
        employeesSearch.addEventListener('input', (e) => {
            searchInTable('employeesTableBody', e.target.value, ['الاسم', 'اسم المستخدم']);
        });
    }
}

// عرض الوجبات المفلترة للطالب
// عرض الوجبات المفلترة للطالب (مجمعة حسب الفئة)
function renderFilteredMeals(meals) {
    const container = document.getElementById('studentMeals');
    if (!container) return;

    if (meals.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">لا توجد نتائج</p>';
        return;
    }

    // تجميع الوجبات حسب الفئات
    let html = '';
    const activeCategories = AppData.categories; // يمكن تصفية الفئات النشطة هنا إذا لزم الأمر

    activeCategories.forEach(category => {
        // الوجبات التي تنتمي لهذه الفئة وضمن نتائج البحث
        const categoryMeals = meals.filter(m => m.category === category.id);

        if (categoryMeals.length > 0) {
            html += `
                <div class="category-section-header">
                    <h3><i class="fas fa-utensils"></i> ${category.name}</h3>
                </div>
                <!-- عرض الوجبات في شبكة -->
                ${categoryMeals.map(meal => `
                    <div class="meal-card ${meal.status === 'unavailable' ? 'unavailable' : ''}">
                        <div class="meal-image">
                            <i class="fas fa-hamburger"></i>
                        </div>
                        <div class="meal-info">
                            <h3>${meal.name}</h3>
                            <p>${meal.description || ''}</p>
                            <div class="meal-footer">
                                <span class="meal-price">${meal.price} ${AppData.currency}</span>
                                <button class="add-to-cart-btn" onclick="addToCart(${meal.id})" ${meal.status === 'unavailable' ? 'disabled' : ''}>
                                    <i class="fas fa-plus"></i> إضافة للسلة
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            `;
        }
    });

    // إذا كانت هناك وجبات ليس لها فئة (في حال حذف الفئة مثلاً)
    const uncategorizedMeals = meals.filter(m => !AppData.categories.find(c => c.id === m.category));
    if (uncategorizedMeals.length > 0) {
        html += `
            <div class="category-section-header">
                <h3><i class="fas fa-question-circle"></i> غير مصنف</h3>
            </div>
            ${uncategorizedMeals.map(meal => `
                <div class="meal-card ${meal.status === 'unavailable' ? 'unavailable' : ''}">
                    <div class="meal-image">
                        <i class="fas fa-hamburger"></i>
                    </div>
                    <div class="meal-info">
                        <h3>${meal.name}</h3>
                        <p>${meal.description || ''}</p>
                        <div class="meal-footer">
                            <span class="meal-price">${meal.price} ${AppData.currency}</span>
                            <button class="add-to-cart-btn" onclick="addToCart(${meal.id})" ${meal.status === 'unavailable' ? 'disabled' : ''}>
                                <i class="fas fa-plus"></i> إضافة للسلة
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        `;
    }

    container.innerHTML = html;
}

// البحث في الجداول
function searchInTable(tableId, query, columns) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query.toLowerCase()) ? '' : 'none';
    });
}

// ==============================
// التنقل بين الصفحات
// ==============================
function navigateToPage(page) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.admin-page').forEach(p => p.classList.add('hidden'));

    // إظهار الصفحة المطلوبة
    const targetPage = document.getElementById(page + 'Page') ||
        document.getElementById(page + 'PageManager');

    if (targetPage) {
        targetPage.classList.remove('hidden');
    }

    // تحديث التنشيط في القائمة الجانبية
    document.querySelectorAll('.sidebar .nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });

    // تحميل بيانات الصفحة
    loadPageData(page);
}

// تحميل بيانات الصفحة
function loadPageData(page) {
    switch (page) {
        case 'dashboard':
            loadManagerDashboard();
            break;
        case 'categories':
            renderManagerCategories();
            break;
        case 'meals':
            renderManagerMeals();
            break;
        case 'students':
            renderManagerStudents();
            break;
        case 'employees':
            renderManagerEmployees();
            break;
        case 'orders':
            renderManagerOrders();
            break;
        case 'invoices':
            renderManagerInvoices();
            break;
        case 'inventory':
            renderInventoryReport();
            break;
        case 'usersReport':
            renderUsersReport();
            break;
    }
}

// تحميل لوحة تحكم المدير
function loadManagerDashboard() {
    // تحديث الإحصائيات
    document.getElementById('totalMeals').textContent = AppData.meals.length;
    document.getElementById('totalStudents').textContent = AppData.students.length;
    document.getElementById('totalEmployees').textContent = AppData.employees.filter(e => e.role === 'employee').length;

    // طلبات اليوم
    const todayOrders = AppData.orders.filter(o => {
        const orderDate = new Date(o.createdAt).toDateString();
        const today = new Date().toDateString();
        return orderDate === today;
    }).length;
    document.getElementById('todayOrders').textContent = todayOrders;

    // عرض الطلبات الأخيرة
    const recentOrdersBody = document.getElementById('recentOrdersBody');
    if (recentOrdersBody) {
        const recentOrders = AppData.orders.slice(-5).reverse();
        recentOrdersBody.innerHTML = recentOrders.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.studentName}</td>
                <td>${formatDate(order.createdAt)}</td>
                <td>${order.total} ${AppData.currency}</td>
                <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            </tr>
        `).join('');
    }
}

// ==============================
// دوال مساعدة
// ==============================

// تنسيق التاريخ
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// الحصول على نص طريقة الدفع
function getPaymentMethodText(method) {
    const methods = {
        'card': 'بطاقة إلكترونية',
        'cash': 'دفع نقدي',
        'wallet': 'محفظة إلكترونية'
    };
    return methods[method] || method;
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statuses = {
        'pending': 'قيد الانتظار',
        'preparing': 'جاري التحضير',
        'ready': 'جاهز',
        'delivered': 'تم التسليم',
        'cancelled': 'ملغى'
    };
    return statuses[status] || status;
}

// إظهار إشعار
// إظهار إشعار
function showNotification(type, title, message) {
    if (!AppData.settings.enableInternalNotifications && type !== 'error') return;

    // تحديث لون النص بناءً على الخلفية
    if (typeof getContrastColor === 'function') {
        const textColor = getContrastColor(AppData.settings.backgroundColor || '#F5F5F5');
        document.documentElement.style.setProperty('--text-color', textColor);
    }

    const container = document.getElementById('notificationsContainer');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? '-times-circle' : 'exclamation-circle'}"></i>
        <div class="notification-message">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(notification);

    // إزالة الإشعار بعد 5 ثوانٍ
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// حساب وتباين اللون
function getContrastColor(hex) {
    // تحويل hex إلى rgb
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex[1] + hex[2], 16);
        g = parseInt(hex[3] + hex[4], 16);
        b = parseInt(hex[5] + hex[6], 16);
    }

    // حساب السطوع
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    // إرجاع أسود أو أبيض
    return brightness > 128 ? '#212121' : '#FFFFFF';
}


// تسجيل الخروج
function logout() {
    AppData.currentUser = null;
    AppData.currentRole = null;
    AppData.cart = [];

    // إخفاء زر الإعدادات
    document.getElementById('globalSettingsBtn').classList.add('hidden');

    // إخفاء جميع الواجهات
    document.getElementById('studentInterface').classList.add('hidden');
    document.getElementById('employeeInterface').classList.add('hidden');
    document.getElementById('managerInterface').classList.add('hidden');

    // إظهار شاشة تسجيل الدخول
    document.getElementById('loginScreen').classList.remove('hidden');

    // إعادة تعيين النماذج
    document.querySelectorAll('.login-form').forEach(form => form.reset());
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
    document.getElementById('studentLoginForm').classList.add('active');
    document.querySelector('.tab-btn[data-tab="student"]').classList.add('active');

    showNotification('success', 'تسجيل خروج', 'تم تسجيل خروجك بنجاح');
}

// ==============================
// تخزين البيانات
// ==============================

// حفظ البيانات في التخزين المحلي
function saveDataToStorage() {
    const data = {
        categories: AppData.categories,
        meals: AppData.meals,
        students: AppData.students,
        employees: AppData.employees,
        orders: AppData.orders,
        invoices: AppData.invoices,
        settings: AppData.settings,
        currency: AppData.currency
    };
    localStorage.setItem('foodOrderSystem', JSON.stringify(data));
}

// تحميل البيانات من التخزين المحلي
function loadDataFromStorage() {
    const savedData = localStorage.getItem('foodOrderSystem');
    if (savedData) {
        const data = JSON.parse(savedData);
        if (data.categories) AppData.categories = data.categories;
        if (data.meals) AppData.meals = data.meals;
        if (data.students) AppData.students = data.students;
        if (data.employees) AppData.employees = data.employees;
        if (data.orders) AppData.orders = data.orders;
        if (data.invoices) AppData.invoices = data.invoices;
        if (data.settings) AppData.settings = data.settings;
        if (data.currency) AppData.currency = data.currency;

        // تطبيق الإعدادات
        document.getElementById('primaryColor').value = AppData.settings.primaryColor || '#2E7D32';
        document.getElementById('secondaryColor').value = AppData.settings.secondaryColor || '#F9A825';
        document.getElementById('backgroundColor').value = AppData.settings.backgroundColor || '#F5F5F5';
        document.getElementById('enableInternalNotifications').checked = AppData.settings.enableInternalNotifications !== false;
        document.getElementById('enableEmailNotifications').checked = AppData.settings.enableEmailNotifications !== false;
        document.getElementById('enableSmsNotifications').checked = AppData.settings.enableSmsNotifications === true;
        document.getElementById('newOrderNotifications').checked = AppData.settings.newOrderNotifications !== false;
    }
}

// تحديث جميع العروض
function updateAllDisplays() {
    // تحديث المتغيرات اللونية
    document.documentElement.style.setProperty('--primary-color', AppData.settings.primaryColor);
    document.documentElement.style.setProperty('--secondary-color', AppData.settings.secondaryColor);
    if (AppData.settings.backgroundColor) {
        document.documentElement.style.setProperty('--background-color', AppData.settings.backgroundColor);
    }

    // تحديث لون النص بناءً على الخلفية
    if (AppData.settings.backgroundColor) {
        const textColor = getContrastColor(AppData.settings.backgroundColor);
        document.documentElement.style.setProperty('--text-color', textColor);
    }

    // تحديث الخط
    const fontFamily = AppData.settings.fontFamily || 'Cairo';
    document.documentElement.style.setProperty('--font-family',
        fontFamily === 'Cairo' ? "'Cairo', 'Tajawal', sans-serif" :
            fontFamily === 'Tajawal' ? "'Tajawal', 'Cairo', sans-serif" :
                "'Roboto', 'Cairo', sans-serif");

    // تحديث اللغة
    updateLanguageSettings();
}



// ==============================
// قاموس الترجمة
// ==============================
const translations_ignored = {
    ar: {
        // العناوين الرئيسية
        system_title: "نظام طلبات الطعام الجامعي",
        login_subtitle: "قم بتسجيل الدخول للوصول إلى حسابك",
        student_tab: "طالب",
        employee_tab: "موظف",
        manager_tab: "مدير",

        // تسجيل الدخول
        student_id_label: "رقم الطالب",
        password_label: "كلمة المرور",
        student_id_placeholder: "أدخل رقم الطالب",
        password_placeholder: "أدخل كلمة المرور",
        login_student_btn: "دخول كطالب",
        no_account: "ليس لديك حساب؟",
        register_now: "سجل الآن",

        employee_name_label: "اسم الموظف",
        pin_label: "الرمز السري",
        employee_name_placeholder: "أدخل اسم الموظف",
        pin_placeholder: "أدخل الرمز السري",
        login_employee_btn: "دخول كموظف",

        manager_name_label: "اسم المدير",
        manager_name_placeholder: "أدخل اسم المدير",
        login_manager_btn: "دخول كمدير",

        // تسجيل جديد
        full_name_label: "الاسم الكامل",
        full_name_placeholder: "أدخل الاسم الكامل",
        email_label: "البريد الإلكتروني",
        email_placeholder: "أدخل البريد الإلكتروني",
        confirm_password_label: "تأكيد كلمة المرور",
        confirm_password_placeholder: "أعد إدخال كلمة المرور",
        register_btn: "تسجيل الحساب",
        have_account: "لديك حساب؟",
        login_link: "سجل الدخول",

        // واجهة الطالب
        app_name: "طلبات الطعام",
        search_placeholder_student: "ابحث عن وجبات...",
        cart_title: "سلة التسوق",
        my_orders: "طلباتي",
        logout: "تسجيل خروج",
        categories_title: "الفئات",
        meals_title: "الوجبات المتاحة",
        cart_total: "الإجمالي:",
        checkout_btn: "الذهاب إلى الدفع",
        checkout_title: "تأكيد الطلب والدفع",
        payment_method_title: "طريقة الدفع",
        card_payment: "بطاقة إلكترونية",
        cash_payment: "دفع نقدي عند الاستلام",
        wallet_payment: "المحفظة الإلكترونية",
        card_details: "تفاصيل البطاقة",
        card_number: "رقم البطاقة",
        expiry_date: "تاريخ الانتهاء",
        cvv_code: "رمز CVV",
        card_holder: "اسم حامل البطاقة",
        cancel: "إلغاء",
        confirm_payment: "تأكيد الدفع",
        payment_success: "تم الدفع بنجاح!",
        order_number: "رقم طلبك:",
        payment_success_msg: "شكراً لطلبك، سيتم تحضير وجباتك قريباً",
        ok_btn: "حسناً",
        previous_orders: "طلباتي السابقة",

        // القائمة الجانبية (مدير/موظف)
        nav_dashboard: "لوحة التحكم",
        nav_categories: "إدارة الفئات",
        nav_meals: "إدارة الوجبات",
        nav_orders: "الطلبات",
        nav_invoices: "الفواتير",
        nav_students: "الطلاب",
        nav_employees: "الموظفين",
        nav_inventory: "تقرير المخزون",
        nav_users_report: "تقرير المستخدمين",

        // صفحات الإدارة
        dashboard_title: "لوحة تحكم المدير",
        meals_stat: "الوجبات",
        students_stat: "الطلاب",
        employees_stat: "الموظفين",
        orders_today_stat: "الطلبات اليوم",
        recent_orders: "الطلبات الأخيرة",

        categories_management: "إدارة الفئات",
        search_categories: "ابحث عن فئات...",
        categories_list: "قائمة الفئات",
        add_category: "إضافة فئة جديدة",

        meals_management: "إدارة الوجبات",
        search_meals: "ابحث عن وجبات...",
        meals_list: "قائمة الوجبات",
        add_meal: "إضافة وجبة جديدة",

        students_management: "إدارة الطلاب",
        search_students: "ابحث عن طلاب...",
        students_list: "قائمة الطلاب",
        add_student: "إضافة طالب جديد",

        employees_management: "إدارة الموظفين",
        search_employees: "ابحث عن موظفين...",
        employees_list: "قائمة الموظفين",
        add_employee: "إضافة موظف جديد",

        orders_management: "إدارة الطلبات",
        search_orders: "ابحث عن طلبات...",
        orders_list: "قائمة الطلبات",

        invoices_management: "إدارة الفواتير",
        search_invoices: "ابحث عن فواتير...",
        invoices_list: "قائمة الفواتير",
        create_invoice: "إنشاء فاتورة",

        // رؤوس الجداول
        th_id: "الرقم",
        th_name: "الاسم",
        th_category: "الفئة",
        th_price: "السعر",
        th_status: "الحالة",
        th_actions: "العمليات",
        th_order_num: "رقم الطلب",
        th_student: "الطالب",
        th_date: "التاريخ",
        th_total: "المجموع",
        th_payment: "طريقة الدفع",
        th_invoice_num: "رقم الفاتورة",
        th_order: "الطلب",
        th_payment_status: "حالة الدفع",
        th_student_id: "رقم الطالب",
        th_email: "البريد الإلكتروني",
        th_reg_date: "تاريخ التسجيل",
        th_username: "اسم المستخدم",
        th_add_date: "تاريخ الإضافة",
        th_meals_count: "عدد الوجبات",

        // النوافذ المنبثقة
        meal_name: "اسم الوجبة",
        description: "الوصف",
        status: "الحالة",
        available: "متاحة",
        unavailable: "غير متاحة",
        save_meal: "حفظ الوجبة",
        save_changes: "حفظ التعديلات",
        new_status: "الحالة الجديدة",
        update_status: "تحديث الحالة",
        print_invoice: "طباعة الفاتورة",
        select_order: "اختر الطلب",
        notes: "ملاحظات",
        create_invoice_btn: "إنشاء الفاتورة",
        delete_category_title: "حذف الفئة",
        delete_category_confirm: "هل أنت متأكد من حذف هذه الفئة؟",
        delete_student_title: "حذف الطالب",
        delete_student_confirm: "هل أنت متأكد من حذف هذا الطالب؟",
        delete: "حذف",

        // الإعدادات
        settings_title: "إعدادات النظام",
        general_settings: "الإعدادات العامة",
        university_name: "اسم الجامعة",
        currency: "العملة",
        appearance_settings: "إعدادات المظهر",
        primary_color: "اللون الأساسي",
        secondary_color: "اللون الثانوي",
        bg_color: "لون الخلفية",
        font_type: "نوع الخط",
        language: "اللغة",
        notifications_settings: "إعدادات الإشعارات",
        internal_notifications: "الإشعارات الداخلية",
        email_notifications: "إشعارات البريد الإلكتروني",
        sms_notifications: "إشعارات الرسائل النصية",
        new_order_notifications: "إشعارات الطلبات الجديدة",
        backup_settings: "النسخ الاحتياطي",
        create_backup: "إنشاء نسخة احتياطية",
        restore_backup: "استعادة نسخة احتياطية",
        last_backup: "آخر نسخة احتياطية:",
        reset_settings: "إعادة تعيين",
        save_settings: "حفظ الإعدادات",

        // نصوص عامة
        currency_yer: "الريال اليمني (ر.ي)",
        currency_aed: "الدرهم الإماراتي (د.إ)",
        currency_sar: "الريال السعودي (ر.س)",
        lang_ar: "العربية",
        lang_en: "English",

        // إشعارات
        cart_empty: "السلة فارغة",
        cart_empty_msg: "الرجاء إضافة وجبات إلى السلة أولاً",
        login_success: "مرحباً",
        welcome_msg: "أهلاً بك",
        login_error: "خطأ في تسجيل الدخول",
        login_error_msg: "بيانات الدخول غير صحيحة",
        pass_mismatch: "كلمتا المرور غير متطابقتين",
        student_id_exists: "رقم الطالب موجود مسبقاً",
        register_success: "تم التسجيل بنجاح",
        add_success: "تم الإضافة",
        delete_success: "تم الحذف",
        save_success: "تم الحفظ",
        update_success: "تم التعديل",
        no_permission: "غير مصرح",
        no_permission_msg: "ليس لديك صلاحية للوصول إلى هذه الصفحة",

        // أخرى
        search_btn: "بحث",
        add_to_cart: "إضافة للسلة",
        empty_cart_text: "السلة فارغة",
        no_results: "لا توجد نتائج",
        uncategorized: "غير مصنف"
    },
    en: {
        // Main Titles
        system_title: "University Food Ordering System",
        login_subtitle: "Login to access your account",
        student_tab: "Student",
        employee_tab: "Employee",
        manager_tab: "Manager",

        // Login
        student_id_label: "Student ID",
        password_label: "Password",
        student_id_placeholder: "Enter Student ID",
        password_placeholder: "Enter Password",
        login_student_btn: "Login as Student",
        no_account: "Don't have an account?",
        register_now: "Register Now",

        employee_name_label: "Employee Name",
        pin_label: "PIN Code",
        employee_name_placeholder: "Enter Employee Name",
        pin_placeholder: "Enter PIN Code",
        login_employee_btn: "Login as Employee",

        manager_name_label: "Manager Name",
        manager_name_placeholder: "Enter Manager Name",
        login_manager_btn: "Login as Manager",

        // Register
        full_name_label: "Full Name",
        full_name_placeholder: "Enter Full Name",
        email_label: "Email",
        email_placeholder: "Enter Email",
        confirm_password_label: "Confirm Password",
        confirm_password_placeholder: "Re-enter Password",
        register_btn: "Register Account",
        have_account: "Have an account?",
        login_link: "Login",

        // Student Interface
        app_name: "Food Ordering",
        search_placeholder_student: "Search for meals...",
        cart_title: "Shopping Cart",
        my_orders: "My Orders",
        logout: "Logout",
        categories_title: "Categories",
        meals_title: "Available Meals",
        cart_total: "Total:",
        checkout_btn: "Proceed to Checkout",
        checkout_title: "Confirm Order & Pay",
        payment_method_title: "Payment Method",
        card_payment: "Credit Card",
        cash_payment: "Cash on Delivery",
        wallet_payment: "E-Wallet",
        card_details: "Card Details",
        card_number: "Card Number",
        expiry_date: "Expiry Date",
        cvv_code: "CVV",
        card_holder: "Cardholder Name",
        cancel: "Cancel",
        confirm_payment: "Confirm Payment",
        payment_success: "Payment Successful!",
        order_number: "Order Number:",
        payment_success_msg: "Thank you, your order will be prepared soon",
        ok_btn: "OK",
        previous_orders: "My Previous Orders",

        // Sidebar (Manager/Employee)
        nav_dashboard: "Dashboard",
        nav_categories: "Categories",
        nav_meals: "Meals",
        nav_orders: "Orders",
        nav_invoices: "Invoices",
        nav_students: "Students",
        nav_employees: "Employees",
        nav_inventory: "Inventory",
        nav_users_report: "Users Report",

        // Admin Pages
        dashboard_title: "Manager Dashboard",
        meals_stat: "Meals",
        students_stat: "Students",
        employees_stat: "Employees",
        orders_today_stat: "Today's Orders",
        recent_orders: "Recent Orders",

        categories_management: "Manage Categories",
        search_categories: "Search categories...",
        categories_list: "Categories List",
        add_category: "Add New Category",

        meals_management: "Manage Meals",
        search_meals: "Search meals...",
        meals_list: "Meals List",
        add_meal: "Add New Meal",

        students_management: "Manage Students",
        search_students: "Search students...",
        students_list: "Students List",
        add_student: "Add New Student",

        employees_management: "Manage Employees",
        search_employees: "Search employees...",
        employees_list: "Employees List",
        add_employee: "Add New Employee",

        orders_management: "Manage Orders",
        search_orders: "Search orders...",
        orders_list: "Orders List",

        invoices_management: "Manage Invoices",
        search_invoices: "Search invoices...",
        invoices_list: "Invoices List",
        create_invoice: "Create Invoice",

        // Table Headers
        th_id: "ID",
        th_name: "Name",
        th_category: "Category",
        th_price: "Price",
        th_status: "Status",
        th_actions: "Actions",
        th_order_num: "Order #",
        th_student: "Student",
        th_date: "Date",
        th_total: "Total",
        th_payment: "Payment",
        th_invoice_num: "Invoice #",
        th_order: "Order",
        th_payment_status: "Status",
        th_student_id: "Student ID",
        th_email: "Email",
        th_reg_date: "Reg. Date",
        th_username: "Username",
        th_add_date: "Added Date",
        th_meals_count: "Meals Count",

        // Modals
        meal_name: "Meal Name",
        description: "Description",
        status: "Status",
        available: "Available",
        unavailable: "Unavailable",
        save_meal: "Save Meal",
        save_changes: "Save Changes",
        new_status: "New Status",
        update_status: "Update Status",
        print_invoice: "Print Invoice",
        select_order: "Select Order",
        notes: "Notes",
        create_invoice_btn: "Create Invoice",
        delete_category_title: "Delete Category",
        delete_category_confirm: "Are you sure you want to delete this category?",
        delete_student_title: "Delete Student",
        delete_student_confirm: "Are you sure you want to delete this student?",
        delete: "Delete",

        // Settings
        settings_title: "System Settings",
        general_settings: "General Settings",
        university_name: "University Name",
        currency: "Currency",
        appearance_settings: "Appearance Settings",
        primary_color: "Primary Color",
        secondary_color: "Secondary Color",
        bg_color: "Background Color",
        font_type: "Font Type",
        language: "Language",
        notifications_settings: "Notification Settings",
        internal_notifications: "Internal Notifications",
        email_notifications: "Email Notifications",
        sms_notifications: "SMS Notifications",
        new_order_notifications: "New Order Notifications",
        backup_settings: "Backup",
        create_backup: "Create Backup",
        restore_backup: "Restore Backup",
        last_backup: "Last Backup:",
        reset_settings: "Reset",
        save_settings: "Save Settings",

        // General Text
        currency_yer: "Yemeni Rial (YER)",
        currency_aed: "UAE Dirham (AED)",
        currency_sar: "Saudi Rial (SAR)",
        lang_ar: "العربية",
        lang_en: "English",

        // Notifications
        cart_empty: "Cart is Empty",
        cart_empty_msg: "Please add meals to cart first",
        login_success: "Welcome",
        welcome_msg: "Welcome back",
        login_error: "Login Error",
        login_error_msg: "Invalid credentials",
        pass_mismatch: "Passwords do not match",
        student_id_exists: "Student ID already exists",
        register_success: "Registration Successful",
        add_success: "Added Successfully",
        delete_success: "Deleted Successfully",
        save_success: "Saved Successfully",
        update_success: "Updated Successfully",
        no_permission: "Access Denied",
        no_permission_msg: "You do not have permission to access this page",

        // Others
        search_btn: "Search",
        add_to_cart: "Add to Cart",
        empty_cart_text: "Cart is empty",
        no_results: "No results found",
        uncategorized: "Uncategorized"
    }
};

// تحديث إعدادات اللغة
function updateLanguageSettings() {
    const htmlTag = document.getElementById('htmlTag');
    const lang = AppData.settings.language || 'ar';
    const dict = translations[lang];

    // تحديث اتجاه الصفحة
    if (lang === 'ar') {
        htmlTag.setAttribute('lang', 'ar');
        htmlTag.setAttribute('dir', 'rtl');
    } else {
        htmlTag.setAttribute('lang', 'en');
        htmlTag.setAttribute('dir', 'ltr');
    }

    // تحديث النصوص الثابتة
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (dict[key]) {
            // التحقق مما إذا كان العنصر input ويحتاج placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = dict[key];
            } else {
                // حفظ أي أيقونات داخل العنصر قبل تحديث النص
                const icon = element.querySelector('i');
                const badge = element.querySelector('.cart-count');

                element.textContent = dict[key];

                // إعادة الأيقونة إذا كانت موجودة
                if (icon) {
                    element.prepend(' ');
                    element.prepend(icon);
                }

                // إعادة العداد في سلة التسوق
                if (badge && element.id === 'cartIcon') {
                    // العداد يتم تحديثه منفصلاً، لكن يجب إعادته للهيكلية
                    element.appendChild(badge);
                }
            }
        }
    });

}

// إعداد أحداث الإعدادات
function setupSettingsEventListeners() {
    // تبديل اللغة
    const languageSelect = document.getElementById('defaultLanguage');
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            const newLang = e.target.value;
            AppData.settings.language = newLang;
            saveDataToStorage();

            // تحديث واجهة المستخدم
            updateAllDisplays();

            // إظهار إشعار
            const msg = newLang === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English';
            showNotification('success', 'Language / اللغة', msg);
        });
    }

    // زر الإعدادات العائم
    const globalSettingsBtn = document.getElementById('globalSettingsBtn');
    if (globalSettingsBtn) {
        globalSettingsBtn.addEventListener('click', () => {
            const modal = document.getElementById('globalSettingsModal');
            if (modal) {
                modal.classList.add('show');
                // تعيين القيمة الحالية
                const langSelect = document.getElementById('defaultLanguage');
                if (langSelect && AppData.settings.language) {
                    langSelect.value = AppData.settings.language;
                }
            }
        });
    }

    // إغلاق الإعدادات
    document.getElementById('closeGlobalSettings')?.addEventListener('click', () => {
        document.getElementById('globalSettingsModal')?.classList.remove('show');
    });

    // حفظ الإعدادات
    document.getElementById('saveSettings')?.addEventListener('click', () => {
        // حفظ الإعدادات الأخرى
        const primaryColor = document.getElementById('primaryColor')?.value;
        const secondaryColor = document.getElementById('secondaryColor')?.value;
        const backgroundColor = document.getElementById('backgroundColor')?.value;
        const lang = document.getElementById('defaultLanguage')?.value;

        if (primaryColor) AppData.settings.primaryColor = primaryColor;
        if (secondaryColor) AppData.settings.secondaryColor = secondaryColor;
        if (backgroundColor) AppData.settings.backgroundColor = backgroundColor;

        // حفظ اللغة إذا تغيرت
        if (lang && lang !== AppData.settings.language) {
            AppData.settings.language = lang;
            updateAllDisplays();
        }

        saveDataToStorage();
        updateAllDisplays(); // تحديث الألوان

        document.getElementById('globalSettingsModal')?.classList.remove('show');
        showNotification('success', 'تم الحفظ', 'تم حفظ الإعدادات بنجاح');
    });

    // إعادة تعيين الإعدادات
    document.getElementById('resetSettings')?.addEventListener('click', () => {
        if (confirm('هل أنت متأكد من إعادة تعيين جميع الإعدادات؟')) {
            AppData.settings = {
                primaryColor: '#2E7D32',
                secondaryColor: '#F9A825',
                enableInternalNotifications: true,
                enableEmailNotifications: true,
                enableSmsNotifications: false,
                newOrderNotifications: true,
                language: 'ar'
            };
            saveDataToStorage();

            // تحديث عناصر النموذج
            document.getElementById('primaryColor').value = '#2E7D32';
            document.getElementById('secondaryColor').value = '#F9A825';
            document.getElementById('backgroundColor').value = '#F5F5F5';
            document.getElementById('defaultLanguage').value = 'ar';

            updateAllDisplays();
            showNotification('success', 'تمت إعادة القعيين', 'تم استعادة الإعدادات الافتراضية');
        }
    });
}



