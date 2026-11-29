
"use strict";

/* ============================================
   ABHISHEK BHOSALE - PORTFOLIO JAVASCRIPT
============================================ */

document.addEventListener("DOMContentLoaded", function () {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ==========================================
     DYNAMIC COPYRIGHT YEAR
  ========================================== */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* ==========================================
     DYNAMIC EXPERIENCE CALCULATION

     GrowingFlowers: July 2025 - December 2025
     WovV Technologies: September 2026 - Present

     Internship periods are excluded to avoid
     double-counting overlapping employment.
  ========================================== */

  function calculateExperience() {

    const previousExperienceMonths = 6;

    const currentDate = new Date();

    const joiningYear = 2026;
    const joiningMonth = 8; // September, zero-based

    let currentExperienceMonths =
      (currentDate.getFullYear() - joiningYear) * 12 +
      (currentDate.getMonth() - joiningMonth) + 1;

    currentExperienceMonths = Math.max(
      0,
      currentExperienceMonths
    );

    const totalMonths =
      previousExperienceMonths + currentExperienceMonths;

    const experienceElement = document.getElementById("exp");

    if (experienceElement) {
      experienceElement.textContent = totalMonths;
    }

  }

  calculateExperience();

  /* ==========================================
     MOBILE NAVIGATION
  ========================================== */

  const menuButton = document.getElementById("menu");
  const navLinks = document.getElementById("navlinks");

  function closeMenu() {

    if (!menuButton || !navLinks) return;

    navLinks.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.innerHTML =
      '<i class="fa-solid fa-bars"></i>';

  }

  if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

      const isOpen = navLinks.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", function (event) {

      if (
        !navLinks.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }

    });

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    window.addEventListener("resize", function () {

      if (window.innerWidth > 768) {
        closeMenu();
      }

    });

  }

  /* ==========================================
     NAVBAR SCROLL EFFECT
  ========================================== */

  const navbar = document.getElementById("navbar");

  function updateNavbar() {

    if (navbar) {

      navbar.classList.toggle(
        "scrolled",
        window.scrollY > 50
      );

    }

  }

  window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
  );

  updateNavbar();

  /* ==========================================
     SCROLL REVEAL ANIMATION
  ========================================== */

  const revealElements =
    document.querySelectorAll(".reveal");

  if (
    !reducedMotion &&
    "IntersectionObserver" in window
  ) {

    document.documentElement.classList.add("js-ready");

    const revealObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry, index) {

          if (entry.isIntersecting) {

            setTimeout(function () {

              entry.target.classList.add("visible");

            }, index * 70);

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.08
      }

    );

    revealElements.forEach(function (element) {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("visible");

    });

  }

  /* ==========================================
     SKILL BAR ANIMATION
     Supports existing skill bars if retained.
  ========================================== */

  const skillsColumn =
    document.querySelector(".skills-column");

  if (
    skillsColumn &&
    "IntersectionObserver" in window &&
    !reducedMotion
  ) {

    const skillObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target
              .querySelectorAll(".skill-fill")
              .forEach(function (bar) {

                bar.classList.add("animated");

              });

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.2
      }

    );

    skillObserver.observe(skillsColumn);

  } else {

    document
      .querySelectorAll(".skill-fill")
      .forEach(function (bar) {

        bar.classList.add("animated");

      });

  }

  /* ==========================================
     DYNAMIC TYPING EFFECT
  ========================================== */

  const roles = [

    "Java Developer",
    "Software Developer",
    "Backend Developer",
    "Spring Boot Developer",
    "REST API Developer",
    "Microservices Developer",
    "Full Stack Developer"

  ];

  const roleElement =
    document.getElementById("typed-role");

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeRole() {

    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {

      characterIndex--;

    } else {

      characterIndex++;

    }

    roleElement.textContent =
      "> " + currentRole.substring(0, characterIndex) + " ";

    const cursorElement = document.createElement("span");

    cursorElement.className = "cursor-blink";
    cursorElement.textContent = "|";

    roleElement.appendChild(cursorElement);

    let typingSpeed = deleting ? 45 : 90;

    if (
      !deleting &&
      characterIndex === currentRole.length
    ) {

      deleting = true;
      typingSpeed = 1800;

    } else if (
      deleting &&
      characterIndex === 0
    ) {

      deleting = false;

      roleIndex = (roleIndex + 1) % roles.length;

      typingSpeed = 250;

    }

    setTimeout(typeRole, typingSpeed);

  }

  if (roleElement && !reducedMotion) {

    typeRole();

  } else if (roleElement) {

    roleElement.textContent = "> Java Developer";

  }

  /* ==========================================
     CUSTOM CURSOR
  ========================================== */

  const cursor = document.getElementById("cursor");

  const cursorRing =
    document.getElementById("cursorRing");

  const hasFinePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  if (
    cursor &&
    cursorRing &&
    hasFinePointer &&
    !reducedMotion
  ) {

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    let cursorInitialized = false;

    document.addEventListener(

      "mousemove",

      function (event) {

        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!cursorInitialized) {

          ringX = mouseX;
          ringY = mouseY;

          cursorInitialized = true;

        }

        document.body.classList.add("cursor-active");

        cursor.style.left = mouseX - 5 + "px";
        cursor.style.top = mouseY - 5 + "px";

      },

      { passive: true }

    );

    document.documentElement.addEventListener(

      "mouseleave",

      function () {

        document.body.classList.remove("cursor-active");

      }

    );

    function animateCursor() {

      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      cursorRing.style.left = ringX - 18 + "px";
      cursorRing.style.top = ringY - 18 + "px";

      requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(

      function (element) {

        element.addEventListener("mouseenter", function () {

          cursorRing.style.transform = "scale(1.6)";

          cursorRing.style.borderColor =
            "rgba(56,189,248,0.8)";

        });

        element.addEventListener("mouseleave", function () {

          cursorRing.style.transform = "scale(1)";

          cursorRing.style.borderColor =
            "rgba(56,189,248,0.5)";

        });

      }

    );

  }

  /* ==========================================
     PARTICLE BACKGROUND
  ========================================== */

  const canvas = document.getElementById("canvas-bg");

  if (canvas && !reducedMotion) {

    const ctx = canvas.getContext("2d");

    if (ctx) {

      let width;
      let height;

      let particles = [];

      let animationFrameId = null;

      function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        const pixelRatio = Math.min(
          window.devicePixelRatio || 1,
          2
        );

        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(
          pixelRatio, 0,
          0, pixelRatio,
          0, 0
        );

      }

      class Particle {

        constructor() {
          this.reset();
        }

        reset() {

          this.x = Math.random() * width;
          this.y = Math.random() * height;

          this.radius = Math.random() * 1.5 + 0.3;

          this.vx = (Math.random() - 0.5) * 0.35;
          this.vy = (Math.random() - 0.5) * 0.35;

          this.alpha = Math.random() * 0.35 + 0.1;

        }

        draw() {

          ctx.beginPath();

          ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
          );

          ctx.fillStyle =
            "rgba(56,189,248," + this.alpha + ")";

          ctx.fill();

        }

        update() {

          this.x += this.vx;
          this.y += this.vy;

          if (
            this.x < 0 ||
            this.x > width ||
            this.y < 0 ||
            this.y > height
          ) {

            this.reset();

          }

        }

      }

      function initializeParticles() {

        particles = [];

        const particleCount =
          window.innerWidth <= 768 ? 40 : 100;

        for (let i = 0; i < particleCount; i++) {

          particles.push(new Particle());

        }

      }

      function drawLines() {

        const maxDistance = 110;
        const maxDistanceSquared =
          maxDistance * maxDistance;

        for (let i = 0; i < particles.length; i++) {

          for (
            let j = i + 1;
            j < particles.length;
            j++
          ) {

            const dx = particles[i].x - particles[j].x;

            const dy = particles[i].y - particles[j].y;

            const distanceSquared = dx * dx + dy * dy;

            if (distanceSquared < maxDistanceSquared) {

              const distance = Math.sqrt(distanceSquared);

              const opacity =
                0.06 * (1 - distance / maxDistance);

              ctx.beginPath();

              ctx.strokeStyle =
                "rgba(56,189,248," + opacity + ")";

              ctx.lineWidth = 0.5;

              ctx.moveTo(
                particles[i].x,
                particles[i].y
              );

              ctx.lineTo(
                particles[j].x,
                particles[j].y
              );

              ctx.stroke();

            }

          }

        }

      }

      function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle) {

          particle.update();
          particle.draw();

        });

        drawLines();

        animationFrameId =
          requestAnimationFrame(animateParticles);

      }

      resizeCanvas();

      initializeParticles();

      animateParticles();

      window.addEventListener("resize", function () {

        resizeCanvas();

        initializeParticles();

      });

      // Pause animation when the browser tab is hidden.

      document.addEventListener(

        "visibilitychange",

        function () {

          if (document.hidden) {

            if (animationFrameId !== null) {

              cancelAnimationFrame(animationFrameId);

              animationFrameId = null;

            }

          } else if (animationFrameId === null) {

            animateParticles();

          }

        }

      );

    }

  }

  /* ==========================================
     CONTACT FORM VALIDATION AND EMAIL
  ========================================== */

  const contactForm =
    document.getElementById("contactForm");

  const formStatus =
    document.getElementById("formStatus");

  if (contactForm) {

    contactForm.addEventListener(

      "submit",

      function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

          contactForm.reportValidity();

          return;

        }

        const name =
          document.getElementById("name").value.trim();

        const email =
          document.getElementById("email").value.trim();

        const subject =
          document.getElementById("subject").value.trim();

        const message =
          document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

          if (formStatus) {

            formStatus.textContent =
              "Please fill in all the required fields.";

            formStatus.style.color = "var(--red)";

          }

          return;

        }

        const recipient =
          "bhosaleabhishek2002@gmail.com";

        const emailBody =

          "Hello Abhishek,\n\n" +

          message +

          "\n\nRegards,\n" +

          name +

          "\nEmail: " +

          email;

        const mailtoLink =

          "mailto:" + recipient +

          "?subject=" + encodeURIComponent(subject) +

          "&body=" + encodeURIComponent(emailBody);

        if (formStatus) {

          formStatus.textContent =
            "Opening your email application. " +
            "Please send the message from your email app.";

          formStatus.style.color = "var(--primary)";

        }

        window.location.href = mailtoLink;

      }

    );

  }

});
