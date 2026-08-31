/* ==========================================
   AURA SALON PORTFOLIO SITE JAVASCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // NAVIGATION & SCROLL ACTIVE STATES
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Change Navbar size/opacity on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Highlight Active section in Navbar (Scrollspy)
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
  });

  // Close mobile nav when clicking a link
  const closeMobileNav = () => {
    mobileToggle.classList.remove('active');
    mobileNav.classList.remove('active');
  };
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));

  // ==========================================
  // SECTION REVEAL ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================
  // INTERACTIVE DEMO SYSTEM: TABS SWAPPING
  // ==========================================
  const btnClient = document.getElementById('tab-btn-client');
  const btnAdmin = document.getElementById('tab-btn-admin');
  const panelClient = document.getElementById('panel-client');
  const panelAdmin = document.getElementById('panel-admin');
  const demoModeIndicator = document.getElementById('demo-mode-indicator');

  const showClientPanel = () => {
    btnClient.classList.add('active');
    btnAdmin.classList.remove('active');
    panelClient.classList.add('active');
    panelAdmin.classList.remove('active');
    demoModeIndicator.textContent = 'aurasalon.com/book-appointment';
  };

  const showAdminPanel = () => {
    btnClient.classList.remove('active');
    btnAdmin.classList.add('active');
    panelClient.classList.remove('active');
    panelAdmin.classList.add('active');
    demoModeIndicator.textContent = 'aurasalon.com/admin/dashboard';
  };

  btnClient.addEventListener('click', showClientPanel);
  btnAdmin.addEventListener('click', showAdminPanel);

  // ==========================================
  // CLIENT BOOKING WIZARD LOGIC
  // ==========================================
  const serviceCards = document.querySelectorAll('.service-card');
  const stylistCards = document.querySelectorAll('.stylist-card');
  const calDays = document.querySelectorAll('.cal-day:not(.empty):not(.disabled)');
  const timeSlots = document.querySelectorAll('.time-slot');
  
  const stepContent = document.querySelector('.wizard-steps-container');
  const bookingSteps = document.querySelectorAll('.booking-step');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const wizardSummarySide = document.querySelector('.wizard-summary');
  
  const btnBack = document.getElementById('btn-back');
  const btnNext = document.getElementById('btn-next');
  const successPanel = document.getElementById('booking-success-panel');
  const bookAnotherBtn = document.getElementById('btn-book-another');
  const viewDashboardSyncBtn = document.getElementById('btn-view-dashboard-sync');
  
  // Summary DOM fields
  const sumService = document.getElementById('sum-service');
  const sumStylist = document.getElementById('sum-stylist');
  const sumTime = document.getElementById('sum-time');
  const sumTotal = document.getElementById('sum-total');

  // Success fields
  const successEmailHolder = document.getElementById('success-email-holder');

  // Dashboard Sync placeholders
  const dashRevenueVal = document.getElementById('dash-revenue-val');
  const dashActiveBookings = document.getElementById('dash-active-bookings');
  const dashAppointmentsTbody = document.getElementById('dash-appointments-tbody');
  
  // Dynamic added row in Dashboard
  const dashDynamicRow = document.getElementById('dash-dynamic-row');
  const dynClientName = document.getElementById('dyn-client-name');
  const dynServiceName = document.getElementById('dyn-service-name');
  const dynStylistName = document.getElementById('dyn-stylist-name');
  const dynTime = document.getElementById('dyn-time');
  const dynStatus = document.getElementById('dyn-status');
  const dynActionBtn = document.getElementById('dyn-action-btn');

  // Wizard Data State
  let selectedService = { name: "Signature Cut & Blowout", price: 85, duration: "60 min" };
  let selectedStylist = { name: "Isabella Rose", id: "isabella" };
  let selectedDate = "August 27, 2026";
  let selectedTime = "09:00 AM";
  let currentWizardStep = 1;

  // 1. Service Card Select
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      serviceCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      selectedService.name = card.getAttribute('data-name');
      selectedService.price = parseInt(card.getAttribute('data-price'));
      selectedService.duration = card.getAttribute('data-duration');
      
      updateSummaryPanel();
    });
  });

  // 2. Stylist Card Select
  stylistCards.forEach(card => {
    card.addEventListener('click', () => {
      stylistCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      selectedStylist.name = card.getAttribute('data-name');
      selectedStylist.id = card.getAttribute('data-id');
      
      updateSummaryPanel();
    });
  });

  // 3. Calendar Day Select
  calDays.forEach(day => {
    day.addEventListener('click', () => {
      calDays.forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
      
      const dayNum = day.getAttribute('data-day');
      selectedDate = `August ${dayNum}, 2026`;
      
      updateSummaryPanel();
    });
  });

  // 4. Time Slot Select
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      
      selectedTime = slot.getAttribute('data-time');
      
      updateSummaryPanel();
    });
  });

  // Update visual summaries
  const updateSummaryPanel = () => {
    sumService.textContent = selectedService.name;
    sumStylist.textContent = selectedStylist.name;
    sumTime.textContent = `${selectedDate} @ ${selectedTime}`;
    sumTotal.textContent = `$${selectedService.price}`;
  };

  // Set initial summary values
  updateSummaryPanel();

  // Wizard Step Navigation
  const navigateWizard = (direction) => {
    if (direction === 'next') {
      if (currentWizardStep === 4) {
        // Handle Submit and Form Validation
        const clientNameInput = document.getElementById('booking-name');
        const clientEmailInput = document.getElementById('booking-email');
        
        if (!clientNameInput.checkValidity() || !clientEmailInput.checkValidity()) {
          // Trigger standard browser check
          clientNameInput.reportValidity() || clientEmailInput.reportValidity();
          return;
        }

        // Handle Success State
        completeBooking(clientNameInput.value, clientEmailInput.value);
        return;
      }
      currentWizardStep++;
    } else {
      currentWizardStep--;
    }

    // Update steps visual
    bookingSteps.forEach(step => step.classList.remove('active'));
    document.getElementById(`booking-step-${currentWizardStep}`).classList.add('active');

    // Update steps indicators
    stepIndicators.forEach((ind, index) => {
      ind.classList.remove('active');
      if (index < currentWizardStep) {
        ind.classList.add('active');
      }
    });

    // Update buttons
    btnBack.disabled = (currentWizardStep === 1);
    
    if (currentWizardStep === 4) {
      btnNext.innerHTML = 'Book Appointment <i class="fa-solid fa-check"></i>';
      btnNext.style.backgroundColor = '#55b38a'; // Change to green accent
      btnNext.style.boxShadow = '0 8px 25px rgba(85, 179, 138, 0.25)';
    } else {
      btnNext.innerHTML = 'Next <i class="fa-solid fa-angle-right"></i>';
      btnNext.style.backgroundColor = 'var(--gold-matte)';
      btnNext.style.boxShadow = 'var(--gold-glow)';
    }
  };

  btnNext.addEventListener('click', () => navigateWizard('next'));
  btnBack.addEventListener('click', () => navigateWizard('prev'));

  // Complete booking success transition
  const completeBooking = (name, email) => {
    // 1. Swap wizard layout panels
    stepContent.style.display = 'none';
    wizardSummarySide.style.display = 'none';
    successPanel.style.display = 'flex';
    
    // 2. Set success emails
    successEmailHolder.textContent = email;

    // 3. Inject new row inside the Admin Dashboard table
    dynClientName.textContent = name;
    dynServiceName.textContent = selectedService.name;
    dynStylistName.textContent = selectedStylist.name;
    dynTime.textContent = selectedTime;
    
    // Reset status back to confirmed
    dynStatus.textContent = 'Confirmed';
    dynStatus.className = 'dash-status status-confirmed';
    dynActionBtn.style.display = 'inline-block';
    
    // Show dynamic table row
    dashDynamicRow.style.display = 'table-row';

    // 4. Update Admin Dashboard statistics dynamically
    dashActiveBookings.textContent = '9 Today';
  };

  // Reset Booking Wizard
  const resetBookingWizard = () => {
    // Reset form
    document.getElementById('booking-wizard-form').reset();
    
    // Reset state variables
    currentWizardStep = 1;
    btnBack.disabled = true;
    btnNext.innerHTML = 'Next <i class="fa-solid fa-angle-right"></i>';
    btnNext.style.backgroundColor = 'var(--gold-matte)';
    btnNext.style.boxShadow = 'var(--gold-glow)';
    
    // Reset selections
    serviceCards.forEach(c => c.classList.remove('selected'));
    serviceCards[0].classList.add('selected');
    selectedService = { name: "Signature Cut & Blowout", price: 85, duration: "60 min" };

    stylistCards.forEach(c => c.classList.remove('selected'));
    stylistCards[0].classList.add('selected');
    selectedStylist = { name: "Isabella Rose", id: "isabella" };

    calDays.forEach(d => d.classList.remove('selected'));
    calDays[0].classList.add('selected');
    selectedDate = "August 27, 2026";

    timeSlots.forEach(s => s.classList.remove('selected'));
    timeSlots[0].classList.add('selected');
    selectedTime = "09:00 AM";

    updateSummaryPanel();

    // Reset layout
    bookingSteps.forEach(s => s.classList.remove('active'));
    bookingSteps[0].classList.add('active');
    stepIndicators.forEach((ind, i) => {
      ind.classList.remove('active');
      if (i === 0) ind.classList.add('active');
    });
    
    successPanel.style.display = 'none';
    stepContent.style.display = 'block';
    wizardSummarySide.style.display = 'flex';
  };

  bookAnotherBtn.addEventListener('click', resetBookingWizard);
  
  viewDashboardSyncBtn.addEventListener('click', () => {
    resetBookingWizard();
    showAdminPanel();
    // Smooth scroll to demo container
    document.getElementById('live-demo').scrollIntoView({ behavior: 'smooth' });
  });


  // ==========================================
  // STAFF ADMIN DASHBOARD ACTIONS
  // ==========================================
  
  // Dynamic customer checkout process simulator
  dynActionBtn.addEventListener('click', () => {
    // Change badge status to Completed
    dynStatus.textContent = 'Completed';
    dynStatus.className = 'dash-status status-completed';
    
    // Hide action button
    dynActionBtn.style.display = 'none';

    // Increase revenue value by service price
    const currentRev = 840.00;
    const newRev = currentRev + selectedService.price;
    dashRevenueVal.textContent = `$${newRev.toFixed(2)}`;
    
    // Decrement pending label inside stats
    const clockIcon = '<i class="fa-solid fa-clock"></i>';
    document.querySelector('#panel-admin .metric-card:nth-child(2) .metric-change').innerHTML = `${clockIcon} 2 pending check-in`;
  });

  // Action listeners for static predefined rows
  const checkInBtns = document.querySelectorAll('.check-in-btn');
  checkInBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      const statusBadge = row.querySelector('.dash-status');
      
      if (statusBadge.textContent === 'Pending') {
        // Step 1: Transition Pending to Confirmed
        statusBadge.textContent = 'Confirmed';
        statusBadge.className = 'dash-status status-confirmed';
        btn.textContent = 'Complete';
      } else if (statusBadge.textContent === 'Confirmed') {
        // Step 2: Transition Confirmed to Completed
        statusBadge.textContent = 'Completed';
        statusBadge.className = 'dash-status status-completed';
        btn.style.display = 'none';
        
        // Add default service amount to revenue counter (say Spa Manicure $65)
        const currentRevText = dashRevenueVal.textContent.replace('$', '');
        const currentRev = parseFloat(currentRevText);
        const newRev = currentRev + 65.00;
        dashRevenueVal.textContent = `$${newRev.toFixed(2)}`;
        
        // Update stats summary text
        const clockIcon = '<i class="fa-solid fa-clock"></i>';
        document.querySelector('#panel-admin .metric-card:nth-child(2) .metric-change').innerHTML = `${clockIcon} 1 pending check-in`;
      }
    });
  });

  // ==========================================
  // HIGH-FIDELITY MOCKUP OVERLAY SYSTEM
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title-display');
  const mockupScreens = document.querySelectorAll('.mockup-screen');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const screenId = item.getAttribute('data-mockup');
      const itemTitle = item.querySelector('.gallery-info h4').textContent;
      
      // Update modal headers
      modalTitle.textContent = `${itemTitle} Interface Preview`;
      
      // Show appropriate mockup screen content
      mockupScreens.forEach(screen => screen.classList.remove('active'));
      document.getElementById(`mockup-screen-${screenId}`).classList.add('active');
      
      // Display modal overlay
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore background scroll
  };

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });


  // ==========================================
  // PORTFOLIO CONTACT FORM SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const btnSubmitContact = document.getElementById('btn-submit-contact');
  const successStateContact = document.getElementById('contact-success-state');
  const resetBtnContact = document.getElementById('btn-reset-contact');

  btnSubmitContact.addEventListener('click', () => {
    // Form field validators
    const name = document.getElementById('contact-name');
    const biz = document.getElementById('contact-biz');
    const email = document.getElementById('contact-email');
    const service = document.getElementById('contact-service');
    const msg = document.getElementById('contact-msg');

    if (!name.checkValidity() || !biz.checkValidity() || !email.checkValidity() || !service.checkValidity() || !msg.checkValidity()) {
      name.reportValidity() || biz.reportValidity() || email.reportValidity() || service.reportValidity() || msg.reportValidity();
      return;
    }

    // Trigger visual success state transition
    contactForm.style.display = 'none';
    successStateContact.style.display = 'flex';
  });

  resetBtnContact.addEventListener('click', () => {
    contactForm.reset();
    successStateContact.style.display = 'none';
    contactForm.style.display = 'block';
  });

});
