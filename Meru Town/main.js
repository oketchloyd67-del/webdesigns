// ============================================
// MERU TOWN - MAIN JAVASCRIPT
// ============================================

// ===== HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// ===== ACTIVE NAV LINK =====
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});

// ===== RESERVATION FORM =====
function handleReservation(event) {
    event.preventDefault();
    
    const form = document.getElementById('reservationForm');
    const messageDiv = document.getElementById('reservationMessage');
    
    const name = document.getElementById('guestName').value;
    const email = document.getElementById('guestEmail').value;
    const phone = document.getElementById('guestPhone').value;
    const service = document.getElementById('serviceType').value;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const guests = document.getElementById('guestCount').value;
    const special = document.getElementById('specialRequests').value;
    const mpesa = document.getElementById('mpesaCode').value;
    
    if (!name || !email || !phone || !service || !date || !time || !guests) {
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = 'Please fill in all required fields.';
        messageDiv.style.display = 'block';
        return;
    }
    
    if (!mpesa) {
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = 'Please enter your M-Pesa confirmation code to complete the booking.';
        messageDiv.style.display = 'block';
        return;
    }
    
    messageDiv.className = 'form-message success';
    messageDiv.innerHTML = `
        <strong>✅ Booking Confirmed!</strong><br>
        Thank you ${name}! Your booking at Meru Town has been confirmed.
        <br><br>
        <strong>Service:</strong> ${service}<br>
        <strong>Date:</strong> ${date}<br>
        <strong>Time:</strong> ${time}<br>
        <strong>Guests:</strong> ${guests}<br>
        <br>
        <small>We've sent a confirmation email to ${email}.</small>
    `;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        form.reset();
        messageDiv.style.display = 'none';
    }, 6000);
}

// ===== BUSINESS TABS =====
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab-btn');
    const items = document.querySelectorAll('.business-item');
    
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                items.forEach(item => {
                    if (category === 'all' || item.dataset.category === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
});

// ===== STAFF DASHBOARD TABS =====
document.addEventListener('DOMContentLoaded', function() {
    const dashTabs = document.querySelectorAll('.dash-tab');
    const panels = {
        business: document.getElementById('panel-business'),
        reviews: document.getElementById('panel-reviews'),
        bookings: document.getElementById('panel-bookings')
    };
    
    if (dashTabs.length > 0) {
        dashTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                dashTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                Object.values(panels).forEach(p => {
                    if (p) p.classList.remove('active');
                });
                
                const panelId = this.dataset.tab;
                if (panels[panelId]) {
                    panels[panelId].classList.add('active');
                }
            });
        });
    }
});

// ===== ADD BUSINESS =====
function openAddBusinessModal() {
    const modal = document.getElementById('addBusinessModal');
    if (modal) {
        modal.classList.add('open');
    }
}

function closeModal() {
    const modal = document.getElementById('addBusinessModal');
    if (modal) {
        modal.classList.remove('open');
    }
}

function addBusiness(event) {
    event.preventDefault();
    
    const name = document.getElementById('newBusinessName').value;
    const category = document.getElementById('newBusinessCategory').value;
    const rating = document.getElementById('newBusinessRating').value;
    const description = document.getElementById('newBusinessDescription').value;
    
    const tableBody = document.getElementById('businessTableBody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${category.charAt(0).toUpperCase() + category.slice(1)}</td>
        <td>${rating || '4.0★'}</td>
        <td><span class="status-badge active">Active</span></td>
        <td>
            <button class="btn-sm btn-edit" onclick="editBusiness(this)"><i class="fas fa-edit"></i></button>
            <button class="btn-sm btn-delete" onclick="deleteBusiness(this)"><i class="fas fa-trash"></i></button>
        </td>
    `;
    tableBody.appendChild(row);
    
    updateBusinessCount();
    closeModal();
    document.getElementById('addBusinessForm').reset();
    alert('✅ Business added successfully!');
}

function deleteBusiness(button) {
    if (confirm('Are you sure you want to delete this business?')) {
        const row = button.closest('tr');
        row.remove();
        updateBusinessCount();
        alert('✅ Business deleted.');
    }
}

function editBusiness(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    const name = cells[0].textContent;
    const rating = cells[2].textContent;
    
    const newName = prompt('Edit business name:', name);
    if (newName) {
        cells[0].textContent = newName;
    }
    
    const newRating = prompt('Edit rating (e.g., 4.5):', rating.replace('★', ''));
    if (newRating) {
        cells[2].textContent = newRating + '★';
    }
    
    alert('✅ Business updated!');
}

function updateBusinessCount() {
    const count = document.querySelectorAll('#businessTableBody tr').length;
    const element = document.getElementById('totalBusinesses');
    if (element) {
        element.textContent = count;
    }
}

// ===== REVIEW MANAGEMENT =====
function approveReview(button) {
    const row = button.closest('tr');
    const statusCell = row.querySelectorAll('td')[3];
    statusCell.innerHTML = '<span class="status-badge approved">Approved</span>';
    alert('✅ Review approved!');
}

function deleteReview(button) {
    if (confirm('Are you sure you want to delete this review?')) {
        const row = button.closest('tr');
        row.remove();
        alert('✅ Review deleted.');
    }
}

// ===== BOOKING MANAGEMENT =====
function editBooking(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    const guest = cells[0].textContent;
    const date = cells[2].textContent;
    const time = cells[3].textContent;
    
    const newDate = prompt('Edit date (YYYY-MM-DD):', date);
    if (newDate) {
        cells[2].textContent = newDate;
    }
    
    const newTime = prompt('Edit time (HH:MM):', time);
    if (newTime) {
        cells[3].textContent = newTime;
    }
    
    alert('✅ Booking updated!');
}

function deleteBooking(button) {
    if (confirm('Are you sure you want to delete this booking?')) {
        const row = button.closest('tr');
        row.remove();
        alert('✅ Booking deleted.');
    }
}

// ===== SMOOTH SCROLL =====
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

// ===== CLOSE MODAL ON CLICK OUTSIDE =====
document.addEventListener('click', function(e) {
    const modal = document.getElementById('addBusinessModal');
    if (modal && modal.classList.contains('open')) {
        if (e.target === modal) {
            closeModal();
        }
    }
});

// ===== KEYBOARD SHORTCUT - ESC TO CLOSE MODAL =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

console.log('🌄 Meru Town - Website Loaded Successfully!');