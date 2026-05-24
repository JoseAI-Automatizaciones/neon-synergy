/* ==========================================================================
   NEON SYNERGY - GALLERY INTERACTIONS SCRIPT
   ========================================================================== */

// --- Exhibition Data Store ---
const artworks = {
  "cosmic-voyager": {
    title: "Cosmic Voyager",
    meta: "Colección Astral · Obra 01",
    desc: "Un felino espacial a la deriva en un mar galáctico de medusas luminosas de neón y remolinos de polvo estelar. Esta pieza representa la curiosidad natural enfrentada a la inmensidad del cosmos, plasmada con colores de alto contraste que destacan el brillo alienígena de la fauna estelar.",
    prompt: "A vibrant, detailed illustration of an astronaut cat floating in a surreal neon galaxy, surrounded by floating jellyfish and swirling stardust. Colorful, high-contrast, whimsical and detailed character design, digital art style.",
    imageUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_3AlOMoQfXhERcB1eQbPBiSLgIEC/hf_20260524_183316_964e7c6c-7fc9-4f47-bbf7-15f962dc86fb.png"
  },
  "cyberpunk-alchemist": {
    title: "Cyberpunk Alchemist",
    meta: "Colección Arcana · Obra 02",
    desc: "Una reinterpretación futurista de la alquimia clásica. En un laboratorio iluminado por pócimas luminosas y terminales de datos, una joven alquimista manipula runas holográficas flotantes mediante implantes cibernéticos. La composición equilibra la calidez de la magia antigua con el frío destello de la tecnología de punta.",
    prompt: "An expressive anime-style character of a young female alchemist in a futuristic cyberpunk laboratory. Glowing neon vials, holographic ancient runes floating in the air, intricate cybernetic details. Vibrant color palette, rich detail.",
    imageUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_3AlOMoQfXhERcB1eQbPBiSLgIEC/hf_20260524_183329_3a9aaa6c-7485-4ba6-9f6c-7363c9bbca65.png"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  init3DTilt();
  initLightbox();
});

// --- 1. Intersection Observer for Scroll Reveals ---
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".scroll-reveal");
  
  const observerOptions = {
    root: null, // Viewport
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before element enters viewport
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target); // Stop tracking once revealed
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

// --- 2. Interactive 3D Card Tilt Effect ---
function init3DTilt() {
  const cards = document.querySelectorAll(".art-card");
  
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const cardInner = card.querySelector(".card-inner");
      const rect = card.getBoundingClientRect();
      
      // Mouse position relative to card coords
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate rotation angles (-15deg to 15deg max)
      const rotateX = -((y / rect.height) - 0.5) * 20;
      const rotateY = ((x / rect.width) - 0.5) * 20;
      
      // Apply transforms
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener("mouseleave", () => {
      // Smooth reset
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

// --- 3. Lightbox Dialog Controllers ---
function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const cards = document.querySelectorAll(".art-card");
  const closeBtn = modal.querySelector(".modal-close");
  
  // Modal DOM Outlets
  const mImage = document.getElementById("modal-image");
  const mTitle = document.getElementById("modal-title");
  const mMeta = document.getElementById("modal-meta");
  const mDesc = document.getElementById("modal-desc");
  const mPrompt = document.getElementById("modal-prompt");
  const mDownload = document.getElementById("modal-download");
  const copyBtn = document.getElementById("btn-copy-prompt");

  // Open modal
  const openModal = (id) => {
    const data = artworks[id];
    if (!data) return;

    // Populate data
    mImage.src = data.imageUrl;
    mImage.alt = data.title;
    mTitle.textContent = data.title;
    mMeta.textContent = data.meta;
    mDesc.textContent = data.desc;
    mPrompt.textContent = data.prompt;
    mDownload.href = data.imageUrl;

    // Reset copy button status
    copyBtn.className = "btn-copy";
    copyBtn.querySelector(".copy-text").textContent = "Copiar";

    // Show native dialog modal
    modal.style.display = "block";
    
    // Tiny delay to ensure display:block applies before opacity transition
    setTimeout(() => {
      modal.showModal();
    }, 10);
  };

  // Close modal
  const closeModal = () => {
    modal.close();
  };

  // Click on cards triggers open
  cards.forEach(card => {
    const id = card.getAttribute("data-id");
    card.addEventListener("click", () => openModal(id));
    
    // Accessibility: Trigger open on Enter key
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        openModal(id);
      }
    });
  });

  // Close triggers
  closeBtn.addEventListener("click", closeModal);

  // Close on Backdrop click
  modal.addEventListener("click", (e) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog = (
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom &&
      e.clientX >= rect.left &&
      e.clientX <= rect.right
    );
    if (!isInDialog) {
      closeModal();
    }
  });

  // Listen to close event (for Escape key)
  modal.addEventListener("close", () => {
    modal.style.display = "none";
  });

  // Copy prompt behavior
  copyBtn.addEventListener("click", () => {
    const textToCopy = mPrompt.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
      // Success feedback UI
      copyBtn.classList.add("success");
      copyBtn.querySelector(".copy-text").textContent = "Copiado!";
      
      setTimeout(() => {
        copyBtn.classList.remove("success");
        copyBtn.querySelector(".copy-text").textContent = "Copiar";
      }, 2000);
    }).catch(err => {
      console.error("No se pudo copiar el texto: ", err);
    });
  });
}
