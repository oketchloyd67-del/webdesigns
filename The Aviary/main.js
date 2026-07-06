// ============================================
// THE AVIARY - MAIN JAVASCRIPT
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
        
        // Close menu when clicking a link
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
    
    // Get form data
    const name = document.getElementById('guestName').value;
    const email = document.getElementById('guestEmail').value;
    const phone = document.getElementById('guestPhone').value;
    const date = document.getElementById('reservationDate').value;
    const time = document.getElementById('reservationTime').value;
    const guests = document.getElementById('guestCount').value;
    const special = document.getElementById('specialRequests').value;
    const mpesa = document.getElementById('mpesaCode').value;
    
    // Validate
    if (!name || !email || !phone || !date || !time || !guests) {
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = 'Please fill in all required fields.';
        messageDiv.style.display = 'block';
        return;
    }
    
    // Check M-Pesa
    if (!mpesa) {
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = 'Please enter your M-Pesa confirmation code to complete the reservation.';
        messageDiv.style.display = 'block';
        return;
    }
    
    // Success
    messageDiv.className = 'form-message success';
    messageDiv.innerHTML = `
        <strong>✅ Reservation Confirmed!</strong><br>
        Thank you ${name}! Your table has been reserved for ${date} at ${time} for ${guests} guests.
        We've received your M-Pesa payment confirmation.
        <br><br>
        <small>We'll send a confirmation to ${email} shortly.</small>
    `;
    messageDiv.style.display = 'block';
    
    // Reset form after 5 seconds
    setTimeout(() => {
        form.reset();
        messageDiv.style.display = 'none';
    }, 5000);
}

// ===== MENU TABS =====
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab-btn');
    const items = document.querySelectorAll('.menu-item-card');
    
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                items.forEach(item => {
                    if (category === 'all' || item.dataset.category === category) {
                        item.style.display = 'flex';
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
        menu: document.getElementById('panel-menu'),
        reviews: document.getElementById('panel-reviews'),
        reservations: document.getElementById('panel-reservations')
    };
    
    if (dashTabs.length > 0) {
        dashTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class
                dashTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Hide all panels
                Object.values(panels).forEach(p => {
                    if (p) p.classList.remove('active');
                });
                
                // Show selected panel
                const panelId = this.dataset.tab;
                if (panels[panelId]) {
                    panels[panelId].classList.add('active');
                }
            });
        });
    }
});

// ===== ADD MENU ITEM =====
function openAddMenuModal() {
    const modal = document.getElementById('addMenuModal');
    if (modal) {
        modal.classList.add('open');
    }
}

function closeModal() {
    const modal = document.getElementById('addMenuModal');
    if (modal) {
        modal.classList.remove('open');
    }
}

function addMenuItem(event) {
    event.preventDefault();
    
    const name = document.getElementById('newItemName').value;
    const category = document.getElementById('newItemCategory').value;
    const price = document.getElementById('newItemPrice').value;
    const description = document.getElementById('newItemDescription').value;
    
    // Add to table
    const tableBody = document.getElementById('menuTableBody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${category.charAt(0).toUpperCase() + category.slice(1)}</td>
        <td>KES ${parseInt(price).toLocaleString()}</td>
        <td><span class="status-badge active">Active</span></td>
        <td>
            <button class="btn-sm btn-edit" onclick="editMenuItem(this)"><i class="fas fa-edit"></i></button>
            <button class="btn-sm btn-delete" onclick="deleteMenuItem(this)"><i class="fas fa-trash"></i></button>
        </td>
    `;
    tableBody.appendChild(row);
    
    // Update count
    updateMenuItemCount();
    
    // Close modal and reset form
    closeModal();
    document.getElementById('addMenuForm').reset();
    
    // Show success
    alert('✅ Menu item added successfully!');
}

function deleteMenuItem(button) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        const row = button.closest('tr');
        row.remove();
        updateMenuItemCount();
        alert('✅ Menu item deleted.');
    }
}

function editMenuItem(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    const name = cells[0].textContent;
    const price = cells[2].textContent;
    
    const newName = prompt('Edit item name:', name);
    if (newName) {
        cells[0].textContent = newName;
    }
    
    const newPrice = prompt('Edit price (KES):', price.replace(/[^0-9]/g, ''));
    if (newPrice) {
        cells[2].textContent = 'KES ' + parseInt(newPrice).toLocaleString();
    }
    
    alert('✅ Menu item updated!');
}

function updateMenuItemCount() {
    const count = document.querySelectorAll('#menuTableBody tr').length;
    const element = document.getElementById('totalMenuItems');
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
    const date = cells[1].textContent;
    const time = cells[2].textContent;
    const guests = cells[3].textContent;
    
    const newDate = prompt('Edit date (YYYY-MM-DD):', date);
    if (newDate) {
        cells[1].textContent = newDate;
    }
    
    const newTime = prompt('Edit time (HH:MM):', time);
    if (newTime) {
        cells[2].textContent = newTime;
    }
    
    const newGuests = prompt('Edit number of guests:', guests);
    if (newGuests) {
        cells[3].textContent = newGuests;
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
    const modal = document.getElementById('addMenuModal');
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

console.log('🦅 The Aviary - Website Loaded Successfully!');