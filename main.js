const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        console.log('Form submitted:', data);
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success show';
        successMsg.textContent = ' Thank you! We\'ll get back to you soon.';
        this.appendChild(successMsg);
        this.reset();
        setTimeout(() => {
            successMsg.remove();
        }, 5000);
    });
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
document.querySelectorAll('.btn-order').forEach(button => {
    button.addEventListener('click', function() {
        const videoCard = this.closest('.video-card');
        const videoTitle = videoCard.querySelector('h3')?.textContent || 'Video';
        const price = videoCard.querySelector('.price-tag')?.textContent || 'Price';
        const formPage = 'order-form.html';
        const params = new URLSearchParams({
            plan: videoTitle,
            price: price.replace(/[^0-9.]/g, '')
        });
        window.location.href = `${formPage}?${params.toString()}`;
    });
});
if (window.location.pathname.includes('order-form.html')) {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    const price = params.get('price');
    if (plan) {
        const planInput = document.getElementById('planName');
        if (planInput) planInput.value = plan;
    }
    if (price) {
        const priceInput = document.getElementById('planPrice');
        if (priceInput) priceInput.value = `$${price}`;
    }
}
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        console.log('Order submitted:', data);
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success show';
        successMsg.innerHTML = `
            <strong> Order Received!</strong><br>
            Thank you for your order. We'll contact you within 24 hours to discuss your customizations.
        `;
        this.appendChild(successMsg);
        this.reset();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });
}
const backToTop = document.createElement('button');
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTop.className = 'back-to-top';
backToTop.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(247, 147, 26, 0.3);
`;
document.body.appendChild(backToTop);
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.style.opacity = '1';
        backToTop.style.visibility = 'visible';
    } else {
        backToTop.style.opacity = '0';
        backToTop.style.visibility = 'hidden';
    }
});
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
function sendViaWhatsApp(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    if (!name || !email || !message) {
        showMessage('formMessage', 'Please fill in all required fields.', 'error');
        return;
    }
    const whatsappNumber = '254714589375'; 
    const text = `Hello Bitcoiner's Web Designs!%0A%0A` +
                 ` *New Contact Form Submission*%0A%0A` +
                 ` *Name:* ${encodeURIComponent(name)}%0A` +
                 ` *Email:* ${encodeURIComponent(email)}%0A` +
                 ` *Phone:* ${encodeURIComponent(phone || 'Not provided')}%0A` +
                 ` *Message:*%0A${encodeURIComponent(message)}%0A%0A` +
                 ` *Date:* ${new Date().toLocaleString()}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
    showMessage('formMessage', ' Opening WhatsApp... Please send the message.', 'success');
    setTimeout(() => {
        document.getElementById('contactForm').reset();
    }, 2000);
}
function sendOrderViaWhatsApp(event) {
    event.preventDefault();
    const planName = document.getElementById('planName').value;
    const planPrice = document.getElementById('planPrice').value;
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const company = document.getElementById('company').value.trim();
    const customizations = document.getElementById('customizations').value.trim();
    const timeline = document.getElementById('timeline').value;
    if (!fullName || !email || !phone) {
        showMessage('formMessage', 'Please fill in all required fields.', 'error');
        return;
    }
    const whatsappNumber = '254714589375'; 
    const text = `Hello Bitcoiner's Web Designs!%0A%0A` +
                 ` *NEW ORDER RECEIVED!*%0A%0A` +
                 ` *Plan:* ${encodeURIComponent(planName)}%0A` +
                 ` *Price:* ${encodeURIComponent(planPrice)}%0A%0A` +
                 ` *Customer Information*%0A` +
                 ` *Name:* ${encodeURIComponent(fullName)}%0A` +
                 ` *Email:* ${encodeURIComponent(email)}%0A` +
                 ` *Phone:* ${encodeURIComponent(phone)}%0A` +
                 ` *Company:* ${encodeURIComponent(company || 'Not provided')}%0A%0A` +
                 ` *Customizations*%0A` +
                 ` *Requests:* ${encodeURIComponent(customizations || 'No customizations requested')}%0A` +
                 `⏰ *Timeline:* ${encodeURIComponent(timeline)}%0A%0A` +
                 ` *Order Date:* ${new Date().toLocaleString()}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
    showMessage('formMessage', ' Opening WhatsApp... Please send the order.', 'success');
    setTimeout(() => {
        document.getElementById('orderForm').reset();
        document.getElementById('planName').value = '';
        document.getElementById('planPrice').value = '';
    }, 2000);
}
function showMessage(elementId, message, type) {
    const container = document.getElementById(elementId);
    if (!container) return;
    const className = type === 'success' ? 'form-success' : 'form-error';
    container.innerHTML = `<div class="${className}">${message}</div>`;
    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
}
if (window.location.pathname.includes('order-form.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    const price = urlParams.get('price');
    if (plan) {
        const planInput = document.getElementById('planName');
        if (planInput) planInput.value = decodeURIComponent(plan);
    }
    if (price) {
        const priceInput = document.getElementById('planPrice');
        if (priceInput) priceInput.value = `$${price}`;
    }
}