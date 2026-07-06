// ============================================
// MERU PARAMOUNT HOTEL - MAIN JAVASCRIPT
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

// ===== HERO SLIDER =====
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.hero-slide');

function changeSlide(direction) {
    if (slides.length === 0) return;
    
    slides[currentSlideIndex].classList.remove('active');
    currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;
    slides[currentSlideIndex].classList.add('active');
}

// Auto-play slides
if (slides.length > 0) {
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// ===== RESERVATION FORM =====
function handleReservation(event) {
    event.preventDefault();
    
    const form = document.getElementById('reservationForm');
    const messageDiv = document.getElementById('reservationMessage');
    
    const name = document.getElementById('guestName').value;
    const email = document.getElementById('guestEmail').value;
    const phone = document.getElementById('guestPhone').value;
    const room = document.getElementById('roomType').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guestCount').value;
    const special = document.getElementById('specialRequests').value;
    const mpesa = document.getElementById('mpesaCode').value;
    
    if (!name || !email || !phone || !room || !checkIn || !checkOut || !guests) {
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
        Thank you ${name}! Your reservation at Meru Paramount Hotel has been confirmed.
        <br><br>
        <strong>Room:</strong> ${room}<br>
        <strong>Check-in:</strong> ${checkIn}<br>
        <strong>Check-out:</strong> ${checkOut}<br>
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

// ===== ROOM SELECT AUTO-FILL =====
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const room = urlParams.get('room');
    
    if (room && document.getElementById('roomType')) {
        const select = document.getElementById('roomType');
        for (let option of select.options) {
            if (option.text.includes(room)) {
                option.selected = true;
                break;
            }
        }
    }
});

// ===== STAFF DASHBOARD TABS =====
document.addEventListener('DOMContentLoaded', function() {
    const dashTabs = document.querySelectorAll('.dash-tab');
    const panels = {
        rooms: document.getElementById('panel-rooms'),
        reviews: document.getElementById('panel-reviews'),
        reservations: document.getElementById('panel-reservations')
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

// ===== ADD ROOM =====
function openAddRoomModal() {
    const modal = document.getElementById('addRoomModal');
    if (modal) {
        modal.classList.add('open');
    }
}

function closeModal() {
    const modal = document.getElementById('addRoomModal');
    if (modal) {
        modal.classList.remove('open');
    }
}

function addRoom(event) {
    event.preventDefault();
    
    const name = document.getElementById('newRoomName').value;
    const type = document.getElementById('newRoomType').value;
    const price = document.getElementById('newRoomPrice').value;
    const description = document.getElementById('newRoomDescription').value;
    
    const tableBody = document.getElementById('roomsTableBody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${type}</td>
        <td>KES ${parseInt(price).toLocaleString()}</td>
        <td><span class="status-badge available">Available</span></td>
        <td>
            <button class="btn-sm btn-edit" onclick="editRoom(this)"><i class="fas fa-edit"></i></button>
            <button class="btn-sm btn-delete" onclick="deleteRoom(this)"><i class="fas fa-trash"></i></button>
        </td>
    `;
    tableBody.appendChild(row);
    
    updateRoomCount();
    closeModal();
    document.getElementById('addRoomForm').reset();
    alert('✅ Room added successfully!');
}

function deleteRoom(button) {
    if (confirm('Are you sure you want to delete this room?')) {
        const row = button.closest('tr');
        row.remove();
        updateRoomCount();
        alert('✅ Room deleted.');
    }
}

function editRoom(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    const name = cells[0].textContent;
    const price = cells[2].textContent;
    
    const newName = prompt('Edit room name:', name);
    if (newName) {
        cells[0].textContent = newName;
    }
    
    const newPrice = prompt('Edit price (KES):', price.replace(/[^0-9]/g, ''));
    if (newPrice) {
        cells[2].textContent = 'KES ' + parseInt(newPrice).toLocaleString();
    }
    
    alert('✅ Room updated!');
}

function updateRoomCount() {
    const count = document.querySelectorAll('#roomsTableBody tr').length;
    const element = document.getElementById('totalRooms');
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

// ===== RESERVATION MANAGEMENT =====
function editReservation(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    const guest = cells[0].textContent;
    const room = cells[1].textContent;
    const checkIn = cells[2].textContent;
    const checkOut = cells[3].textContent;
    
    const newCheckIn = prompt('Edit check-in date (YYYY-MM-DD):', checkIn);
    if (newCheckIn) {
        cells[2].textContent = newCheckIn;
    }
    
    const newCheckOut = prompt('Edit check-out date (YYYY-MM-DD):', checkOut);
    if (newCheckOut) {
        cells[3].textContent = newCheckOut;
    }
    
    alert('✅ Reservation updated!');
}

function deleteReservation(button) {
    if (confirm('Are you sure you want to delete this reservation?')) {
        const row = button.closest('tr');
        row.remove();
        alert('✅ Reservation deleted.');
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
    const modal = document.getElementById('addRoomModal');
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

console.log('🏨 Meru Paramount Hotel - Website Loaded Successfully!');