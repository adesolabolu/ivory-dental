/* ============================================================
   IVORY & CO. — interactions
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  var now = new Date();
  ["year", "yearFoot"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = now.getFullYear();
  });

  /* ---------- Sticky header ---------- */
  var head = document.getElementById("siteHead");
  function onScroll() {
    if (!head) return;
    head.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById("burger");
  var mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    if (!burger || !mobileNav) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
    mobileNav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) {
      var first = mobileNav.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
  }
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileNav && mobileNav.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 960 && mobileNav && mobileNav.classList.contains("open")) setMenu(false);
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Treatment menu ---------- */
  var treatments = Array.prototype.slice.call(document.querySelectorAll(".treat"));
  var previewImg = document.getElementById("menuPreviewImg");
  var previewCaption = document.getElementById("menuPreviewCaption");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function showPreview(treat) {
    if (!previewImg || !treat) return;
    var src = treat.getAttribute("data-image");
    var caption = treat.getAttribute("data-caption");
    if (src && previewImg.getAttribute("src") !== src) {
      previewImg.style.opacity = "0";
      window.setTimeout(function () {
        previewImg.setAttribute("src", src);
        if (caption) previewCaption.textContent = caption;
        previewImg.style.opacity = "1";
      }, 140);
    } else if (caption) {
      previewCaption.textContent = caption;
    }
  }

  treatments.forEach(function (treat) {
    var btn = treat.querySelector(".treat__head");
    if (!btn) return;

    btn.addEventListener("click", function () {
      var isOpen = treat.classList.contains("is-open");
      treatments.forEach(function (other) {
        if (other !== treat) {
          other.classList.remove("is-open");
          var otherBtn = other.querySelector(".treat__head");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });
      treat.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      showPreview(treat);
    });

    if (canHover) {
      treat.addEventListener("mouseenter", function () { showPreview(treat); });
      btn.addEventListener("focus", function () { showPreview(treat); });
    }
  });

  /* ---------- Before / after compare ---------- */
  var compare = document.getElementById("compare");
  var range = document.getElementById("compareRange");
  if (compare && range) {
    var setPos = function (value) {
      var v = Math.max(0, Math.min(100, Number(value)));
      compare.style.setProperty("--pos", v + "%");
      range.value = v;
    };
    setPos(range.value);
    range.addEventListener("input", function () { setPos(range.value); });
    setPos(range.value);
  }

  /* ---------- Smile stories ---------- */
  var cases = [
    {
      tag: "Whitening + bonding",
      time: "4 visits · 3 weeks",
      quote: "“I stopped editing my smile out of photos. That is the whole review.”",
      by: "Chidinma O. · Lekki Phase 1"
    },
    {
      tag: "Ceramic braces",
      time: "11 months",
      quote: "“I fixed the gap I had hidden since secondary school. Should have done it years ago.”",
      by: "Tunde A. · Ikeja GRA"
    },
    {
      tag: "Emergency + veneer",
      time: "2 visits · 4 days",
      quote: "“Chipped my tooth two days before the wedding. You cannot tell it ever happened.”",
      by: "Aisha B. · Lekki Phase 1"
    }
  ];
  var caseIndex = 0;
  var caseTag = document.getElementById("caseTag");
  var caseTime = document.getElementById("caseTime");
  var caseQuote = document.getElementById("caseQuote");
  var caseBy = document.getElementById("caseBy");
  var caseCount = document.getElementById("caseCount");
  var caseCard = document.getElementById("caseCard");

  function renderCase() {
    var c = cases[caseIndex];
    if (!c || !caseTag) return;
    caseTag.textContent = c.tag;
    caseTime.textContent = c.time;
    caseQuote.textContent = c.quote;
    caseBy.textContent = c.by;
    caseCount.textContent = "0" + (caseIndex + 1) + " / 0" + cases.length;
    if (!reduceMotion && caseCard) {
      caseCard.animate(
        [{ opacity: 0.25, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
        { duration: 320, easing: "ease-out" }
      );
    }
  }
  var prev = document.getElementById("casePrev");
  var next = document.getElementById("caseNext");
  if (prev) prev.addEventListener("click", function () {
    caseIndex = (caseIndex - 1 + cases.length) % cases.length;
    renderCase();
  });
  if (next) next.addEventListener("click", function () {
    caseIndex = (caseIndex + 1) % cases.length;
    renderCase();
  });

  /* ---------- Booking form → WhatsApp ---------- */
  var form = document.getElementById("bookingForm");
  var formNote = document.getElementById("formNote");
  var WA_NUMBER = "2348125550180";

  if (form) {
    var dateField = document.getElementById("bdate");
    if (dateField) {
      var today = new Date();
      var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
      dateField.min = iso;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();

      if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
        if (formNote) {
          formNote.textContent = "Please add your name and a phone number we can reach you on.";
          formNote.style.color = "#c23d22";
        }
        if (!name) form.elements.name.focus();
        else form.elements.phone.focus();
        return;
      }

      var lines = [
        "Hello Ivory & Co.! I would like to book a visit.",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "Treatment: " + form.elements.treatment.value,
        "Studio: " + form.elements.branch.value
      ];
      if (form.elements.date.value) lines.push("Preferred day: " + form.elements.date.value);
      if (form.elements.note.value.trim()) lines.push("Note: " + form.elements.note.value.trim());
      lines.push("", "Sent from ivoryandco.ng");

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      if (formNote) {
        formNote.textContent = "WhatsApp is opening with your details. If it does not, call 0812 555 0180.";
        formNote.style.color = "#3f7a52";
      }
    });
  }
})();
