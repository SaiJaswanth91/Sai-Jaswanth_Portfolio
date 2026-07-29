document.addEventListener('DOMContentLoaded', () => {
  // --- Project Data Store ---
  const projectsData = {
    fraud: {
      title: "Fraud Detection in Banking System",
      image: "assets/project_fraud.jpg",
      tech: ["Python", "Machine Learning", "HTML", "CSS", "JavaScript"],
      description: "An AI-powered machine learning application designed to detect fraudulent banking transactions in real-time, utilizing supervised learning algorithms for transaction classification.",
      bullets: [
        "Built a machine learning application to detect fraudulent banking transactions using supervised learning algorithms.",
        "Processed large transaction datasets and implemented prediction models to significantly improve detection accuracy.",
        "Developed a responsive web interface to present fraud probability and prediction results to bank administrators.",
        "Tested and debugged the application, ensuring robust performance and clean execution."
      ],
      github: "https://github.com/gundrajusaijaswanth",
      demo: "#"
    },
    onepiece: {
      title: "One Piece Universe Merchandise Store",
      image: "assets/project_onepiece.jpg",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      description: "An interactive, elegant e-commerce web application enabling product browsing by category, search, and dynamic client-side filtering for One Piece universe merchandise.",
      bullets: [
        "Designed an e-commerce web app enabling product browsing by category and instant search, utilizing JavaScript-based filtering.",
        "Built reusable, modular frontend components and optimized responsiveness across mobile, tablet, and desktop devices.",
        "Traced and resolved frontend bugs to improve overall application rendering speed and performance."
      ],
      github: "https://github.com/gundrajusaijaswanth",
      demo: "#"
    }
  };

  // --- Theme Toggle Control ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('i');
  
  // Check for saved theme preference, otherwise use dark mode default
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
    } else {
      themeIcon.className = 'fas fa-moon';
    }
  }

  // --- Scroll Header Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Show/hide Back to Top button
    const backToTop = document.getElementById('back-to-top');
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // --- Mobile Hamburger Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links li a');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });

  // --- Dynamic Typing Effect ---
  const typedTextSpan = document.querySelector(".typed-text");
  const textArray = ["Full Stack Developer"];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000; // Delay between current and next text
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      if (textArray.length > 1) {
        setTimeout(erase, newTextDelay);
      } else {
        // Stop cursor blinking animation after typing is done
        const cursor = document.querySelector(".cursor");
        if (cursor) {
          cursor.style.animation = "none";
          cursor.style.opacity = "0";
        }
      }
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingSpeed + 500);
    }
  }

  if (textArray.length) setTimeout(type, 1000);

  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger skills progress bar animation when categories reveal
        if (entry.target.classList.contains('skills-category')) {
          const bars = entry.target.querySelectorAll('.skill-progress');
          bars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(elem => {
    revealObserver.observe(elem);
  });

  // --- Custom Project Modals ---
  const modalOverlay = document.getElementById('project-modal');
  const modalContainer = modalOverlay.querySelector('.modal-container');
  const modalCloseBtn = document.getElementById('modal-close');
  const projectDetailBtns = document.querySelectorAll('.view-project-details');

  projectDetailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const project = projectsData[projectId];
      
      if (project) {
        openModal(project);
      }
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  function openModal(project) {
    // Populate Modal Content
    document.getElementById('modal-img').src = project.image;
    document.getElementById('modal-img').alt = project.title;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-desc').textContent = project.description;
    
    // Tech tags
    const techContainer = document.getElementById('modal-tech');
    techContainer.innerHTML = '';
    project.tech.forEach(t => {
      const badge = document.createElement('span');
      badge.className = 'tech-badge';
      badge.textContent = t;
      techContainer.appendChild(badge);
    });

    // Bullets list
    const bulletsContainer = document.getElementById('modal-bullets');
    bulletsContainer.innerHTML = '';
    project.bullets.forEach(b => {
      const li = document.createElement('li');
      li.textContent = b;
      bulletsContainer.appendChild(li);
    });

    // Action buttons
    document.getElementById('modal-code-link').href = project.github;
    
    // Show Modal
    document.body.style.overflow = 'hidden'; // Stop body scrolling
    modalOverlay.classList.add('active');
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Resume body scrolling
  }

  // --- Contact Form Submission & Local Validation ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      
      // Basic Email Regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Reset statuses
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.classList.add('error');
        return;
      }

      if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add('error');
        return;
      }

      // Simulate sending animation
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        // Success State
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        formStatus.textContent = "Thank you! Your message has been sent successfully. I will get back to you soon.";
        formStatus.classList.add('success');
        
        // Reset fields
        contactForm.reset();

        // Fade out success message after 5 seconds
        setTimeout(() => {
          formStatus.style.transition = 'opacity 1s ease';
          formStatus.style.opacity = '0';
          setTimeout(() => {
            formStatus.className = 'form-status';
            formStatus.style.opacity = '1';
            formStatus.style.transition = '';
          }, 1000);
        }, 5000);
      }, 1500); // Simulate API latency
    });
  }
});
