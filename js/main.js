

document.addEventListener('DOMContentLoaded', () => {
  
 
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu-id');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  
  const mainHeader = document.getElementById('main-header');
  if (mainHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        mainHeader.classList.add('sticky');
      } else {
        mainHeader.classList.remove('sticky');
      }
    });
  }

  
  const enquiryForm = document.getElementById('enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm && formFeedback) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const parentName = document.getElementById('parent-name').value.trim();
      const phoneNumber = document.getElementById('phone-number').value.trim();
      const gradeSelect = document.getElementById('grade-select').value;

      
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = 'Submitting your enquiry...';

      
      const phoneRegex = /^[6-9]\d{9}$/;

      if (!parentName) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = "Please enter your name.";
        return;
      }

      if (!phoneNumber || !phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = "Please enter a valid 10-digit mobile number.";
        return;
      }

      if (!gradeSelect) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = "Please select a grade.";
        return;
      }

      
      setTimeout(() => {
        formFeedback.className = 'form-feedback success';
        formFeedback.textContent = `Thank you, ${parentName}! Your registration was successful. We will call you back shortly.`;
        enquiryForm.reset();
        
        
        setTimeout(() => {
          formFeedback.textContent = '';
          formFeedback.className = 'form-feedback';
        }, 5000);
      }, 1000);
    });
  }
});
