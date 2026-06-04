// Google Drive cookieless url helpers
function Es(url) {
  if (!url) return "";
  const regExp = /(?:id=|\/d\/|file\/d\/)([\w-]{25,50})/;
  const match = url.match(regExp);
  return (match && match[1]) ? match[1] : "";
}

function formatGoogleDriveUrl(url) {
  const id = Es(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1200` : url;
}

// Projects Data
const projects = [
  {
    id: "comm-dsa-04",
    src: "https://lh3.googleusercontent.com/d/1Jm0ZUy_oREO0t6ttfPWcnmf5jSZuWpvF",
    alt: "A & A Wealth",
    category: "Commercial",
    description: "A & A Wealth is a modern commercial office space designed to create a professional yet comfortable working environment. The project features elegant interiors, premium materials, warm lighting, and smart space planning that together give the office a sophisticated and welcoming feel."
  },
  {
    id: "res-dsa-02",
    src: "https://lh3.googleusercontent.com/d/1EsMLe08jkprzx3ZDo1GAcmzZH3N-Frpp",
    alt: "The White House",
    category: "Residential",
    description: "The White House is a modern architectural masterpiece featuring clean lines, minimal aesthetics, and functional design tailored for luxury living."
  },
  {
    id: "res-dsa-10",
    src: "https://lh3.googleusercontent.com/d/1BFzYFW7w2D_fSzHxGGXC0jP_9NLJ1k0O",
    alt: "Serene Sanctuary",
    category: "Residential",
    description: "Serene Sanctuary is an elegant luxury residential interior showcasing magnificent spatial design, sophisticated bespoke fittings, warm lighting, and a modern minimal layout that provides the ultimate cozy and premium comfort."
  },
  {
    id: "comm-dsa-06",
    src: "https://lh3.googleusercontent.com/d/1CkRmnq0K-ewBzy-uuVEjirTl0h6cE7BW",
    alt: "iFlair",
    category: "Commercial",
    description: "iFlair is a modern commercial office space designed with clean interiors, smart workspace planning, and contemporary aesthetics to create a comfortable and productive working environment."
  },
  {
    id: "comm-dsa-01",
    src: "https://lh3.googleusercontent.com/d/1NPceFslGWT3fUyWn6AGSqGJPxh0a4j1A",
    alt: "Achira Diamond & Fashion",
    category: "Commercial",
    description: "Achira Diamond & Fashion is a premium boutique commercial project designed with a focus on sophisticated interiors, efficient layout, and modern lighting to create a professional business environment."
  },
  {
    id: "res-dsa-04",
    src: "https://lh3.googleusercontent.com/d/1O5txCTxKc9EoSV62XE9b09ds8eZtQ61r",
    alt: "JS House",
    category: "Residential",
    description: "JS House is a modern residential interior designed with warm textures, elegant furniture, and a clean contemporary layout to create a comfortable and inviting living experience."
  },
  {
    id: "comm-dsa-02",
    src: "https://lh3.googleusercontent.com/d/1QD35D6_0pT2a_j9vYk2IO5-BhrRbXrwc",
    alt: "JD Office",
    category: "Commercial",
    description: "A premium JD office designed with elegant interiors, warm lighting, and modern detailing to create a professional yet luxurious workspace. The space combines comfort, sophistication, and functionality for a refined office experience."
  },
  {
    id: "res-dsa-06",
    src: "https://lh3.googleusercontent.com/d/1gtqBoeZxA4aXSYVrnm_ldNO2G0aOFjhJ",
    alt: "DHS House",
    category: "Residential",
    description: "DHS House is a modern residential interior designed with clean lines, premium materials, and warm lighting to create a sophisticated and welcoming home environment."
  },
  {
    id: "res-dsa-01",
    src: "https://lh3.googleusercontent.com/d/16eaYwux7n_VlwXTQR_fu8tskpw3jWwnD",
    alt: "Subtle Sanctuary",
    category: "Residential",
    description: "This home interior combines simplicity, functionality, and modern design with soft color tones, spacious layouts, and refined finishes for comfortable everyday living."
  },
  {
    id: "comm-dsa-05",
    src: "https://lh3.googleusercontent.com/d/1iOJPcTZWDkzZBs0jb1jNwOrGRley_zeQ",
    alt: "Safal",
    category: "Commercial",
    description: "Safal is a modern commercial project designed with efficient space planning and premium detailing to create a professional business environment."
  },
  {
    id: "res-dsa-08",
    src: "https://lh3.googleusercontent.com/d/1GqZsuB4FzUy9H9QA2Cnm0_ZPTsVWxnhs",
    alt: "Anchor House",
    category: "Residential",
    description: "Anchor House is a modern residential interior designed with warm tones, elegant wall detailing, and comfortable seating to create a calm and welcoming living space."
  },
  {
    id: "res-dsa-07",
    src: "https://lh3.googleusercontent.com/d/1bQaYUlnqM_dPlHGV4XSVuWHgsiwWkvKJ",
    alt: "CP House",
    category: "Residential",
    description: "JS House This home interior combines simplicity and elegance through minimal design, soft color tones, and smart space planning for a modern everyday lifestyle."
  },
  {
    id: "res-dsa-05",
    src: "https://lh3.googleusercontent.com/d/1x4dXgc6hRFY3orI353oZn6N5aqjmkWRt",
    alt: "JD Bedroom",
    category: "Residential",
    description: "JS House Designed with a balance of luxury and comfort, this JD Bedroom offers modern interiors, rich textures, and a peaceful ambiance perfect for everyday relaxation."
  },
  {
    id: "res-dsa-09",
    src: "https://lh3.googleusercontent.com/d/1BARiFPF1WqG6Gn9NG_aY6jQQ3LLCGsNV",
    alt: "Shela House",
    category: "Residential",
    description: "Shela House is a modern residential interior designed with clean lines, warm lighting, and elegant finishes that create a calm and welcoming living experience."
  },
  {
    id: "comm-dsa-07",
    src: "https://lh3.googleusercontent.com/d/1BNBKIOSfwDEegRlGUvlblYBZr-DZIuWB",
    alt: "Shlip Aaron",
    category: "Commercial",
    description: "Shlip Aaron is a premium commercial office space featuring state-of-the-art office interiors, modern materials, sophisticated lighting designs, and highly functional workspace planning."
  }
];

// Dome Gallery Images (Extracting unique Google drive links from original source)
const domeImages = [
  "https://lh3.googleusercontent.com/d/1Jm0ZUy_oREO0t6ttfPWcnmf5jSZuWpvF",
  "https://lh3.googleusercontent.com/d/1EsMLe08jkprzx3ZDo1GAcmzZH3N-Frpp",
  "https://lh3.googleusercontent.com/d/1BFzYFW7w2D_fSzHxGGXC0jP_9NLJ1k0O",
  "https://lh3.googleusercontent.com/d/1CkRmnq0K-ewBzy-uuVEjirTl0h6cE7BW",
  "https://lh3.googleusercontent.com/d/1NPceFslGWT3fUyWn6AGSqGJPxh0a4j1A",
  "https://lh3.googleusercontent.com/d/1O5txCTxKc9EoSV62XE9b09ds8eZtQ61r",
  "https://lh3.googleusercontent.com/d/1QD35D6_0pT2a_j9vYk2IO5-BhrRbXrwc",
  "https://lh3.googleusercontent.com/d/1gtqBoeZxA4aXSYVrnm_ldNO2G0aOFjhJ",
  "https://lh3.googleusercontent.com/d/16eaYwux7n_VlwXTQR_fu8tskpw3jWwnD",
  "https://lh3.googleusercontent.com/d/1iOJPcTZWDkzZBs0jb1jNwOrGRley_zeQ",
  "https://lh3.googleusercontent.com/d/1GqZsuB4FzUy9H9QA2Cnm0_ZPTsVWxnhs",
  "https://lh3.googleusercontent.com/d/1bQaYUlnqM_dPlHGV4XSVuWHgsiwWkvKJ",
  "https://lh3.googleusercontent.com/d/1x4dXgc6hRFY3orI353oZn6N5aqjmkWRt",
  "https://lh3.googleusercontent.com/d/1BARiFPF1WqG6Gn9NG_aY6jQQ3LLCGsNV",
  "https://lh3.googleusercontent.com/d/1BNBKIOSfwDEegRlGUvlblYBZr-DZIuWB",
  "https://lh3.googleusercontent.com/d/1YRacy3CF6ZIjb3PAPMFWdHpSqILycUCs",
  "https://lh3.googleusercontent.com/d/1YdIQs-ELSXFpj8ZScb6cQejOWT92J_uQ",
  "https://lh3.googleusercontent.com/d/1aCHCMZzRq3yWKp1t2lsYUQoB8VAD9uTf",
  "https://lh3.googleusercontent.com/d/1kBeDniq8YscJ_Y9hrfeT9AmRP1-FFg5b",
  "https://lh3.googleusercontent.com/d/1GTD1Ig-eWLW41JgPIFW94QHH3sBOX6gb",
  "https://lh3.googleusercontent.com/d/1QtyrH4BL03_19HDNi4U5L8jdjWxbGmqG",
  "https://lh3.googleusercontent.com/d/1-o6huBAqCozx-bFOjuEzIhXETffgXmpO",
  "https://lh3.googleusercontent.com/d/1YKi3G5pqqWpgkGck8vVD5lvCX6foAyHp",
  "https://lh3.googleusercontent.com/d/1oEXKw7H8EYCLaSppcS6RwI3cPr16_cPi",
  "https://lh3.googleusercontent.com/d/14gq8RjKzOQX5GoDxZOu1LYdaitbyFaqT",
  "https://lh3.googleusercontent.com/d/1M7c0BZg5Nbhje6pCXcx6ArpwXfzrfpW8",
  "https://lh3.googleusercontent.com/d/1Tzq0ooCQnYLh-F6ns11Wfy1QK7K3W0jh",
  "https://lh3.googleusercontent.com/d/1H6q1qNWQHacRX-hMgou8B1FiWhRQChA9",
  "https://lh3.googleusercontent.com/d/1U7YxzdLn1xQcth_3bK9aNjKxS9XHEMJ9",
  "https://lh3.googleusercontent.com/d/1Vr36TSJPInbGPkPCG5a42anV8U1T2vBD",
  "https://lh3.googleusercontent.com/d/1iQmVJffURWt36pHSEUDtBVea6DohwNui",
  "https://lh3.googleusercontent.com/d/1f9c0oNatpygcipVjuBuTEn6JukHXPiXT",
  "https://lh3.googleusercontent.com/d/1fQxUcOX6Xya8S1QgM-SEPknvST3Z-XPV",
  "https://lh3.googleusercontent.com/d/1jyyq5qsWmffsEPw3XTZ3n0zscrWFS9zh",
  "https://lh3.googleusercontent.com/d/1A7n2KoNaNadZKVmfg8rAfJLm45iip4Ki",
  "https://lh3.googleusercontent.com/d/1FpP771cL8vy2eMZZwTwtBGFve-Ip_sGU",
  "https://lh3.googleusercontent.com/d/1VmORiXXnSwLwAMa6ZFZNUyFSeODRuJvZ",
  "https://lh3.googleusercontent.com/d/171SnLPC_GUIrhMmM6BCgfkuJMfys8lk2",
  "https://lh3.googleusercontent.com/d/1H7X58kIgkQM3zwNZzYLGPVohM5Qn6rDF",
  "https://lh3.googleusercontent.com/d/1I1tNxTFDiQBuwwHXkVgiXkW49FhAouQp",
  "https://lh3.googleusercontent.com/d/1o0tS_P7X-gLPiw1Hix4gZd9rg3i1AZLC",
  "https://lh3.googleusercontent.com/d/151kmI4LQypjKjzhQatTQCO-aAXyGuBhE",
  "https://lh3.googleusercontent.com/d/1QLoxtToMtlmg-ipEwkZmSlumXOUQN8xl",
  "https://lh3.googleusercontent.com/d/1XibxVzxzjgvmI85XDUywtUpJTUus7bzM",
  "https://lh3.googleusercontent.com/d/1-muYkqhKVHIFcPnOTRMuHckfveopxo9M",
  "https://lh3.googleusercontent.com/d/1zaZHAGa2m57NF8IZXKgQfkCN6--SVy3I",
  "https://lh3.googleusercontent.com/d/1RAbB85Awvx_M7HDwpeLTHFHe_hVhD5Ei",
  "https://lh3.googleusercontent.com/d/18_7CMiYHoSYBhdpz3wpWKfoQkGwhUvof"
];

// Active filter state
let activeFilter = sessionStorage.getItem("projects-active-filter") || "All";

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("bg-black/85", "backdrop-blur-md", "py-4", "border-b", "border-white/5");
      navbar.classList.remove("bg-transparent", "py-6", "border-transparent");
    } else {
      navbar.classList.add("bg-transparent", "py-6", "border-transparent");
      navbar.classList.remove("bg-black/85", "backdrop-blur-md", "py-4", "border-b", "border-white/5");
    }
  }
});

// Setup categories filter grid click handling
function setupFilters() {
  const filterButtons = document.querySelectorAll(".category-card");
  filterButtons.forEach(btn => {
    const name = btn.getAttribute("data-category");
    
    // Initial active ring/classes setup
    updateFilterButtonVisuals(btn, name === activeFilter);

    btn.addEventListener("click", () => {
      activeFilter = name;
      sessionStorage.setItem("projects-active-filter", activeFilter);
      
      // Update visual states for buttons
      filterButtons.forEach(b => {
        const catName = b.getAttribute("data-category");
        updateFilterButtonVisuals(b, catName === activeFilter);
      });
      
      // Scroll smoothly to results
      const resultsSection = document.getElementById("project-results");
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      
      // Render components
      renderPortfolioContent();
    });
  });
}

function updateFilterButtonVisuals(btn, isActive) {
  const checkmark = btn.querySelector(".checkmark-circle");
  const subText = btn.querySelector(".category-sub");
  const bottomBar = btn.querySelector(".category-bar");

  if (isActive) {
    btn.className = "category-card relative h-[220px] rounded-3xl transition-all duration-700 overflow-hidden text-left group ring-2 ring-neon-cyan ring-offset-4 ring-offset-black shadow-[0_0_50px_rgba(0,240,255,0.3)]";
    if (checkmark) checkmark.classList.remove("hidden");
    if (subText) {
      subText.classList.remove("text-white/70");
      subText.classList.add("text-neon-cyan");
    }
    if (bottomBar) {
      bottomBar.classList.remove("w-0");
      bottomBar.classList.add("w-full", "shadow-[0_0_10px_#00f0ff]");
    }
  } else {
    btn.className = "category-card relative h-[220px] rounded-3xl transition-all duration-700 overflow-hidden text-left group ring-1 ring-white/10 opacity-70 hover:opacity-100 cursor-pointer";
    if (checkmark) checkmark.classList.add("hidden");
    if (subText) {
      subText.classList.remove("text-neon-cyan");
      subText.classList.add("text-white/70");
    }
    if (bottomBar) {
      bottomBar.classList.remove("w-full", "shadow-[0_0_10px_#00f0ff]");
      bottomBar.classList.add("w-0");
    }
  }
}

// 3D Sphere Coordinate mapper
function generateSphereCoordinates(imagesList, segmentsCount = 28) {
  const horizontalSteps = Array.from({ length: segmentsCount }, (_, v) => -37 + v * 2);
  const evenOffsets = [-4, -2, 0, 2, 4];
  const oddOffsets = [-3, -1, 1, 3, 5];
  const cells = horizontalSteps.flatMap((x, v) => (v % 2 === 0 ? evenOffsets : oddOffsets).map(y => ({
    x,
    y,
    sizeX: 2,
    sizeY: 2
  })));
  
  const cellsCount = cells.length;
  if (!imagesList || imagesList.length === 0) {
    return cells.map(cell => ({ ...cell, src: "", alt: "" }));
  }

  // Deduplicate images
  const uniqueImages = new Map();
  imagesList.forEach(img => {
    let src = typeof img === 'string' ? img : (img.src || '');
    let alt = typeof img === 'string' ? '' : (img.alt || '');
    if (!src) return;
    src = formatGoogleDriveUrl(src);
    const key = src.trim().toLowerCase();
    if (!uniqueImages.has(key)) {
      uniqueImages.set(key, { src, alt });
    }
  });

  const imgArray = Array.from(uniqueImages.values());
  const imagesCount = imgArray.length;
  if (imagesCount === 0) {
    return cells.map(cell => ({ ...cell, src: "", alt: "" }));
  }

  const mappedCoordinates = [];
  for (let idx = 0; idx < imagesCount; idx++) {
    const cellIdx = Math.floor(idx * cellsCount / imagesCount);
    const cell = cells[cellIdx];
    mappedCoordinates.push({
      ...cell,
      src: imgArray[idx].src,
      alt: imgArray[idx].alt
    });
  }
  return mappedCoordinates;
}

// Global 3D Dome variables
let sphereRotation = { x: 0, y: 0 };
let lastDragPosition = null;
let isDragging = false;
let hasDraggedSignificant = false;
let startDragCoordinates = null;
let animationFrameId = null;
let resizeObserverInstance = null;

// Lightbox states
let isLightboxEnlarging = false;
let referenceRect = null;
let currentActiveItem = null;

// Initialize 3D Spherical Dome Gallery
function initDomeGallery() {
  const container = document.getElementById("dome-gallery-container");
  if (!container) return;

  const segments = 28;
  const overlayBlurColor = "#000000";
  const imageBorderRadius = "50%";
  const openedImageBorderRadius = "12px";
  const isGrayscale = false;
  const dragSensitivity = 0.8;
  const maxVerticalRotationDeg = 4;
  const dragDampening = 0.6;
  const enlargeTransitionMs = 500;

  // Generate grid mapping
  const sphereGridItems = generateSphereCoordinates(domeImages, segments);

  // Generate Dome HTML
  let domeHTML = `
    <div class="sphere-root" style="--segments-x: ${segments}; --segments-y: ${segments}; --overlay-blur-color: ${overlayBlurColor}; --tile-radius: ${imageBorderRadius}; --enlarge-radius: ${openedImageBorderRadius}; --image-filter: ${isGrayscale ? 'grayscale(1)' : 'none'}">
      <main class="sphere-main">
        <div class="stage">
          <div class="sphere" id="3d-sphere-element">
            ${sphereGridItems.map((item, idx) => `
              <div class="item" data-src="${item.src}" data-offset-x="${item.x}" data-offset-y="${item.y}" data-size-x="${item.sizeX}" data-size-y="${item.sizeY}" style="--offset-x: ${item.x}; --offset-y: ${item.y}; --item-size-x: ${item.sizeX}; --item-size-y: ${item.sizeY}">
                <div class="item__image" role="button" tabindex="0" aria-label="${item.alt || 'Open image'}">
                  <img src="${item.src}" alt="${item.alt || ''}" class="w-full h-full object-cover transition-transform duration-700 hover:scale-110" referrerpolicy="no-referrer">
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="overlay"></div>
        <div class="overlay overlay--blur"></div>
        <div class="edge-fade edge-fade--top"></div>
        <div class="edge-fade edge-fade--bottom"></div>
        <div class="viewer" id="3d-sphere-viewer">
          <div class="scrim" id="3d-sphere-scrim"></div>
          <div class="frame" id="3d-sphere-frame"></div>
        </div>
      </main>
    </div>
  `;

  container.innerHTML = domeHTML;

  const sphereEl = document.getElementById("3d-sphere-element");
  const sphereRoot = container.querySelector(".sphere-root");
  const mainStage = container.querySelector(".sphere-main");

  // Helper to rotate sphere and toggle items visibility
  const updateRotation = (x, y) => {
    if (sphereEl) {
      sphereEl.style.transform = `translateZ(calc(var(--radius) * -1)) rotateX(${x}deg) rotateY(${y}deg)`;
    }
    // Items visibility based on orientation (backface-visibility optimization)
    const items = sphereEl.querySelectorAll(".item");
    const radY = y * Math.PI / 180;
    const isOdd = segments % 2 !== 0;
    const baseAngle = 360 / segments / 2;

    items.forEach(el => {
      const offsetX = parseFloat(el.getAttribute("data-offset-x") || "0");
      const sizeX = parseFloat(el.getAttribute("data-size-x") || "2");
      const rotY = baseAngle * (offsetX + (sizeX - 1) / 2);
      const combinedAngle = (rotY + y) * Math.PI / 180;
      
      // If facing the viewer
      if (Math.cos(combinedAngle) >= -0.28) {
        if (el.style.visibility !== "visible") {
          el.style.visibility = "visible";
          el.style.pointerEvents = "auto";
        }
      } else {
        if (el.style.visibility !== "hidden") {
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
        }
      }
    });
  };

  // ResizeObserver to calculate sphere radius dynamically
  resizeObserverInstance = new ResizeObserver(entries => {
    const entry = entries[0];
    const width = Math.max(1, entry.contentRect.width);
    const height = Math.max(1, entry.contentRect.height);
    const minD = Math.min(width, height);
    const maxD = Math.max(width, height);
    const aspect = width / height;
    
    let baseDim = aspect >= 1.3 ? width : minD;
    let radius = baseDim * 0.5;
    
    // Bounds clamps
    radius = Math.max(600, radius);
    
    const padding = Math.max(8, Math.round(minD * 0.02));
    
    sphereRoot.style.setProperty("--radius", `${radius}px`);
    sphereRoot.style.setProperty("--viewer-pad", `${padding}px`);
    updateRotation(sphereRotation.x, sphereRotation.y);
  });
  resizeObserverInstance.observe(sphereRoot);

  // Drag system
  const stopDragPhysics = () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  };

  const applyInertia = (velX, velY) => {
    let friction = 0.94 + 0.055 * dragDampening;
    let cutoff = 0.015 - 0.01 * dragDampening;
    let iter = 0;
    
    const loop = () => {
      velX *= friction;
      velY *= friction;
      if (Math.abs(velX) < cutoff && Math.abs(velY) < cutoff) {
        animationFrameId = null;
        return;
      }
      
      const newX = Math.max(-maxVerticalRotationDeg, Math.min(maxVerticalRotationDeg, sphereRotation.x - velY / 200));
      const newY = (sphereRotation.y + velX / 200) % 360;
      sphereRotation = { x: newX, y: newY };
      updateRotation(newX, newY);
      
      if (++iter > 360) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(loop);
    };
    
    stopDragPhysics();
    animationFrameId = requestAnimationFrame(loop);
  };

  // Pointer event listeners for drag
  mainStage.addEventListener("pointerdown", e => {
    if (isLightboxEnlarging) return;
    stopDragPhysics();
    isDragging = true;
    hasDraggedSignificant = false;
    startDragCoordinates = { ...sphereRotation };
    lastDragPosition = { x: e.clientX, y: e.clientY };
    mainStage.setPointerCapture(e.pointerId);
  });

  mainStage.addEventListener("pointermove", e => {
    if (!isDragging || !lastDragPosition) return;
    const deltaX = e.clientX - lastDragPosition.x;
    const deltaY = e.clientY - lastDragPosition.y;
    
    if (!hasDraggedSignificant && deltaX * deltaX + deltaY * deltaY > 16) {
      hasDraggedSignificant = true;
    }

    const nextX = Math.max(-maxVerticalRotationDeg, Math.min(maxVerticalRotationDeg, startDragCoordinates.x - deltaY / dragSensitivity));
    const nextY = (startDragCoordinates.y + deltaX / dragSensitivity) % 360;
    
    sphereRotation = { x: nextX, y: nextY };
    updateRotation(nextX, nextY);
  });

  mainStage.addEventListener("pointerup", e => {
    if (!isDragging) return;
    isDragging = false;
    mainStage.releasePointerCapture(e.pointerId);
    
    // Apply inertia based on speed of release if mouse was moved
    if (hasDraggedSignificant && lastDragPosition) {
      const velX = e.clientX - lastDragPosition.x;
      const velY = e.clientY - lastDragPosition.y;
      applyInertia(velX * 8, velY * 8);
    }
  });

  // Lightbox click handling on items
  const items = sphereEl.querySelectorAll(".item__image");
  items.forEach(itemImg => {
    const onSelect = () => {
      if (isLightboxEnlarging || hasDraggedSignificant) return;
      isLightboxEnlarging = true;
      document.body.classList.add("dg-scroll-lock");
      
      const parentNode = itemImg.parentElement;
      currentActiveItem = itemImg;
      
      // Calculate rotation alignments to center clicked image
      const offsetX = parseFloat(parentNode.getAttribute("data-offset-x") || "0");
      const offsetY = parseFloat(parentNode.getAttribute("data-offset-y") || "0");
      const sizeX = parseFloat(parentNode.getAttribute("data-size-x") || "2");
      const sizeY = parseFloat(parentNode.getAttribute("data-size-y") || "2");
      
      const baseAngle = 360 / segments / 2;
      const itemRotY = baseAngle * (offsetX + (sizeX - 1) / 2);
      const itemRotX = baseAngle * (offsetY - (sizeY - 1) / 2);
      
      // Rotate container to center item facing camera
      let nextRotY = -(itemRotY + sphereRotation.y) % 360;
      if (nextRotY < -180) nextRotY += 360;
      const nextRotX = -itemRotX - sphereRotation.x;
      
      parentNode.style.setProperty("--rot-y-delta", `${nextRotY}deg`);
      parentNode.style.setProperty("--rot-x-delta", `${nextRotX}deg`);

      // Reference placeholder to capture layout bounds
      const refEl = document.createElement("div");
      refEl.className = "item__image item__image--reference";
      refEl.style.opacity = "0";
      refEl.style.transform = `rotateX(${-itemRotX}deg) rotateY(${-itemRotY}deg)`;
      parentNode.appendChild(refEl);

      const refRect = refEl.getBoundingClientRect();
      const stageRect = mainStage.getBoundingClientRect();
      const viewerFrame = document.getElementById("3d-sphere-frame");
      const viewerRect = viewerFrame.getBoundingClientRect();

      referenceRect = {
        left: refRect.left,
        top: refRect.top,
        width: refRect.width,
        height: refRect.height
      };

      itemImg.style.visibility = "hidden";
      itemImg.style.zIndex = "0";

      // Create modal enlarge element
      const enlargeDiv = document.createElement("div");
      enlargeDiv.className = "enlarge";
      enlargeDiv.style.position = "absolute";
      enlargeDiv.style.left = `${viewerRect.left - stageRect.left}px`;
      enlargeDiv.style.top = `${viewerRect.top - stageRect.top}px`;
      enlargeDiv.style.width = `${viewerRect.width}px`;
      enlargeDiv.style.height = `${viewerRect.height}px`;
      enlargeDiv.style.opacity = "0";
      enlargeDiv.style.zIndex = "30";
      enlargeDiv.style.transformOrigin = "top left";
      enlargeDiv.style.transition = `transform ${enlargeTransitionMs}ms cubic-bezier(0.23, 1, 0.32, 1), opacity ${enlargeTransitionMs}ms ease`;

      const imgUrl = parentNode.getAttribute("data-src") || "";
      const enlargeImg = document.createElement("img");
      enlargeImg.referrerPolicy = "no-referrer";
      enlargeImg.src = imgUrl;
      
      enlargeDiv.appendChild(enlargeImg);
      const viewerContainer = document.getElementById("3d-sphere-viewer");
      viewerContainer.appendChild(enlargeDiv);

      // Math vectors to start from image circle size and scale up to fullscreen bounds
      const relativeLeft = refRect.left - viewerRect.left;
      const relativeTop = refRect.top - viewerRect.top;
      const scaleX = refRect.width / viewerRect.width;
      const scaleY = refRect.height / viewerRect.height;
      
      enlargeDiv.style.transform = `translate(${relativeLeft}px, ${relativeTop}px) scale(${scaleX}, ${scaleY})`;
      
      // Trigger transform animations
      setTimeout(() => {
        enlargeDiv.style.opacity = "1";
        enlargeDiv.style.transform = "translate(0px, 0px) scale(1, 1)";
        sphereRoot.setAttribute("data-enlarging", "true");
      }, 16);
      
      // Clean placeholders
      refEl.remove();
    };

    itemImg.addEventListener("click", onSelect);
    itemImg.addEventListener("touchend", e => {
      // Prevent double trigger on mobile
      e.preventDefault();
      onSelect();
    });
  });

  // Lightbox close handling
  const scrim = document.getElementById("3d-sphere-scrim");
  const closeLightbox = () => {
    if (!isLightboxEnlarging || !currentActiveItem) return;
    
    const enlargeDiv = container.querySelector(".enlarge");
    if (!enlargeDiv) return;

    const parentNode = currentActiveItem.parentElement;
    const stageRect = mainStage.getBoundingClientRect();

    const currentRect = enlargeDiv.getBoundingClientRect();
    const relativeLeft = currentRect.left - stageRect.left;
    const relativeTop = currentRect.top - stageRect.top;

    // Closing animation block
    const closingDiv = document.createElement("div");
    closingDiv.className = "enlarge-closing";
    closingDiv.style.cssText = `
      position: absolute; 
      left: ${relativeLeft}px; 
      top: ${relativeTop}px; 
      width: ${currentRect.width}px; 
      height: ${currentRect.height}px; 
      z-index: 9999; 
      border-radius: ${openedImageBorderRadius}; 
      overflow: hidden; 
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35); 
      transition: all ${enlargeTransitionMs}ms ease-out; 
      pointer-events: none; 
      margin: 0; 
      transform: none;
    `;

    const clickedImg = enlargeDiv.querySelector("img");
    if (clickedImg) {
      const clonedImg = clickedImg.cloneNode();
      clonedImg.style.cssText = "width: 100%; height: 100%; object-fit: cover;";
      closingDiv.appendChild(clonedImg);
    }
    
    enlargeDiv.remove();
    sphereRoot.appendChild(closingDiv);

    // Forces styles evaluation
    closingDiv.getBoundingClientRect();

    // Rotate sphere item alignment reset
    parentNode.style.setProperty("--rot-y-delta", "0deg");
    parentNode.style.setProperty("--rot-x-delta", "0deg");

    // Close transition triggers
    requestAnimationFrame(() => {
      const containerRect = sphereRoot.getBoundingClientRect();
      const targetLeft = referenceRect.left - containerRect.left;
      const targetTop = referenceRect.top - containerRect.top;
      
      closingDiv.style.left = `${targetLeft}px`;
      closingDiv.style.top = `${targetTop}px`;
      closingDiv.style.width = `${referenceRect.width}px`;
      closingDiv.style.height = `${referenceRect.height}px`;
      closingDiv.style.opacity = "0";
    });

    closingDiv.addEventListener("transitionend", () => {
      closingDiv.remove();
      currentActiveItem.style.visibility = "";
      currentActiveItem.style.zIndex = "0";
      currentActiveItem = null;
      sphereRoot.removeAttribute("data-enlarging");
      isLightboxEnlarging = false;
      document.body.classList.remove("dg-scroll-lock");
    }, { once: true });
  };

  scrim.addEventListener("click", closeLightbox);
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });
}

// Clean up references and observers
function cleanupDomeGallery() {
  if (resizeObserverInstance) {
    resizeObserverInstance.disconnect();
    resizeObserverInstance = null;
  }
  stopDragPhysics();
  document.body.classList.remove("dg-scroll-lock");
}

function stopDragPhysics() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

// Render portfolio grids and components
function renderPortfolioContent() {
  const container = document.getElementById("portfolio-results-container");
  if (!container) return;

  // Clean observers
  cleanupDomeGallery();

  if (activeFilter === "Dome Gallery") {
    container.innerHTML = `<div id="dome-gallery-container" class="relative w-full h-screen bg-black overflow-hidden select-none"></div>`;
    initDomeGallery();
  } else {
    // Standard Project items list grid
    const filteredProjects = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter);
    
    // Render visual identical alternating cards list
    let listHTML = `
      <section class="relative z-20 px-6 py-16 bg-obsidian/40 backdrop-blur-3xl border-y border-white/5">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col gap-32">
            ${filteredProjects.map((proj, idx) => `
              <div class="flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center opacity-0 translate-y-10 transition-all duration-[1s] project-item-card">
                
                <!-- Project Image aspect 16/9 -->
                <div class="w-full md:w-1/2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 group relative">
                  <!-- Image placeholder with slick dark gradient underneath -->
                  <div class="absolute inset-0 bg-gradient-to-tr from-black/80 via-neutral-900/50 to-black/80 z-0"></div>
                  
                  <img src="${formatGoogleDriveUrl(proj.src)}" alt="${proj.alt}" class="w-full h-full object-cover object-top transition-all duration-1000 group-hover:scale-110 relative z-10" loading="lazy" decoding="async">
                  
                  <!-- Glowing hover border inside -->
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none"></div>
                </div>

                <!-- Project Info details -->
                <div class="w-full md:w-1/2 flex flex-col gap-8">
                  <span class="text-neon-cyan text-[11px] font-bold tracking-[0.5em] uppercase">Project Discovery</span>
                  <h3 class="text-4xl md:text-6xl font-display font-thin text-white tracking-tight">${proj.alt}</h3>
                  <p class="text-white/70 text-base leading-relaxed max-w-md font-light">
                    ${proj.description || "Redefining contemporary living through an uncompromising commitment to structural integrity and spatial harmony. This project stands as a testament to the DSA design philosophy."}
                  </p>
                  <div class="flex gap-6">
                    <button onclick="openProjectGallery('${proj.id}')" class="px-10 py-4 rounded-full bg-white text-obsidian text-[10px] font-bold tracking-widest uppercase hover:bg-neon-cyan transition-all duration-300 cursor-pointer">
                      View Project Gallery
                    </button>
                  </div>
                </div>

              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;

    container.innerHTML = listHTML;

    // Slide-in anims for project cards when entering viewport (Intersection Observer)
    const cards = container.querySelectorAll(".project-item-card");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-10");
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -100px 0px" });

    cards.forEach(card => observer.observe(card));
  }
}

// Initialise everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setupFilters();
  renderPortfolioContent();
});

// Map projects to their unique sub-images from the 41 custom links
const projectSubImages = {
  "comm-dsa-04": [
    "https://lh3.googleusercontent.com/d/1Jm0ZUy_oREO0t6ttfPWcnmf5jSZuWpvF",
    "https://lh3.googleusercontent.com/d/1EsMLe08jkprzx3ZDo1GAcmzZH3N-Frpp",
    "https://lh3.googleusercontent.com/d/1BFzYFW7w2D_fSzHxGGXC0jP_9NLJ1k0O",
    "https://lh3.googleusercontent.com/d/1CkRmnq0K-ewBzy-uuVEjirTl0h6cE7BW"
  ],
  "res-dsa-02": [
    "https://lh3.googleusercontent.com/d/1EsMLe08jkprzx3ZDo1GAcmzZH3N-Frpp",
    "https://lh3.googleusercontent.com/d/151kmI4LQypjKjzhQatTQCO-aAXyGuBhE",
    "https://lh3.googleusercontent.com/d/1H6q1qNWQHacRX-hMgou8B1FiWhRQChA9",
    "https://lh3.googleusercontent.com/d/1QLoxtToMtlmg-ipEwkZmSlumXOUQN8xl",
    "https://lh3.googleusercontent.com/d/1XibxVzxzjgvmI85XDUywtUpJTUus7bzM",
    "https://lh3.googleusercontent.com/d/1-muYkqhKVHIFcPnOTRMuHckfveopxo9M",
    "https://lh3.googleusercontent.com/d/1zaZHAGa2m57NF8IZXKgQfkCN6--SVy3I",
    "https://lh3.googleusercontent.com/d/1RAbB85Awvx_M7HDwpeLTHFHe_hVhD5Ei",
    "https://lh3.googleusercontent.com/d/1iQmVJffURWt36pHSEUDtBVea6DohwNui",
    "https://lh3.googleusercontent.com/d/18_7CMiYHoSYBhdpz3wpWKfoQkGwhUvof"
  ],
  "res-dsa-10": [
    "https://lh3.googleusercontent.com/d/1BFzYFW7w2D_fSzHxGGXC0jP_9NLJ1k0O",
    "https://lh3.googleusercontent.com/d/1gtqBoeZxA4aXSYVrnm_ldNO2G0aOFjhJ",
    "https://lh3.googleusercontent.com/d/16eaYwux7n_VlwXTQR_fu8tskpw3jWwnD",
    "https://lh3.googleusercontent.com/d/1iOJPcTZWDkzZBs0jb1jNwOrGRley_zeQ"
  ],
  "comm-dsa-06": [
    "https://lh3.googleusercontent.com/d/1CkRmnq0K-ewBzy-uuVEjirTl0h6cE7BW",
    "https://lh3.googleusercontent.com/d/1GqZsuB4FzUy9H9QA2Cnm0_ZPTsVWxnhs",
    "https://lh3.googleusercontent.com/d/1bQaYUlnqM_dPlHGV4XSVuWHgsiwWkvKJ",
    "https://lh3.googleusercontent.com/d/1x4dXgc6hRFY3orI353oZn6N5aqjmkWRt"
  ],
  "comm-dsa-01": [
    "https://lh3.googleusercontent.com/d/1NPceFslGWT3fUyWn6AGSqGJPxh0a4j1A",
    "https://lh3.googleusercontent.com/d/1BARiFPF1WqG6Gn9NG_aY6jQQ3LLCGsNV",
    "https://lh3.googleusercontent.com/d/1BNBKIOSfwDEegRlGUvlblYBZr-DZIuWB",
    "https://lh3.googleusercontent.com/d/1YRacy3CF6ZIjb3PAPMFWdHpSqILycUCs"
  ],
  "res-dsa-04": [
    "https://lh3.googleusercontent.com/d/1O5txCTxKc9EoSV62XE9b09ds8eZtQ61r",
    "https://lh3.googleusercontent.com/d/1YdIQs-ELSXFpj8ZScb6cQejOWT92J_uQ",
    "https://lh3.googleusercontent.com/d/1aCHCMZzRq3yWKp1t2lsYUQoB8VAD9uTf",
    "https://lh3.googleusercontent.com/d/1kBeDniq8YscJ_Y9hrfeT9AmRP1-FFg5b"
  ],
  "comm-dsa-02": [
    "https://lh3.googleusercontent.com/d/1QD35D6_0pT2a_j9vYk2IO5-BhrRbXrwc",
    "https://lh3.googleusercontent.com/d/1GTD1Ig-eWLW41JgPIFW94QHH3sBOX6gb",
    "https://lh3.googleusercontent.com/d/1QtyrH4BL03_19HDNi4U5L8jdjWxbGmqG",
    "https://lh3.googleusercontent.com/d/1-o6huBAqCozx-bFOjuEzIhXETffgXmpO"
  ],
  "res-dsa-06": [
    "https://lh3.googleusercontent.com/d/1gtqBoeZxA4aXSYVrnm_ldNO2G0aOFjhJ",
    "https://lh3.googleusercontent.com/d/1YKi3G5pqqWpgkGck8vVD5lvCX6foAyHp",
    "https://lh3.googleusercontent.com/d/1oEXKw7H8EYCLaSppcS6RwI3cPr16_cPi",
    "https://lh3.googleusercontent.com/d/14gq8RjKzOQX5GoDxZOu1LYdaitbyFaqT"
  ],
  "res-dsa-01": [
    "https://lh3.googleusercontent.com/d/16eaYwux7n_VlwXTQR_fu8tskpw3jWwnD",
    "https://lh3.googleusercontent.com/d/1M7c0BZg5Nbhje6pCXcx6ArpwXfzrfpW8",
    "https://lh3.googleusercontent.com/d/1Tzq0ooCQnYLh-F6ns11Wfy1QK7K3W0jh",
    "https://lh3.googleusercontent.com/d/1H6q1qNWQHacRX-hMgou8B1FiWhRQChA9"
  ],
  "comm-dsa-05": [
    "https://lh3.googleusercontent.com/d/1iOJPcTZWDkzZBs0jb1jNwOrGRley_zeQ",
    "https://lh3.googleusercontent.com/d/1U7YxzdLn1xQcth_3bK9aNjKxS9XHEMJ9",
    "https://lh3.googleusercontent.com/d/1Vr36TSJPInbGPkPCG5a42anV8U1T2vBD",
    "https://lh3.googleusercontent.com/d/1iQmVJffURWt36pHSEUDtBVea6DohwNui"
  ],
  "res-dsa-08": [
    "https://lh3.googleusercontent.com/d/1GqZsuB4FzUy9H9QA2Cnm0_ZPTsVWxnhs",
    "https://lh3.googleusercontent.com/d/1f9c0oNatpygcipVjuBuTEn6JukHXPiXT",
    "https://lh3.googleusercontent.com/d/1fQxUcOX6Xya8S1QgM-SEPknvST3Z-XPV",
    "https://lh3.googleusercontent.com/d/1jyyq5qsWmffsEPw3XTZ3n0zscrWFS9zh"
  ],
  "res-dsa-07": [
    "https://lh3.googleusercontent.com/d/1bQaYUlnqM_dPlHGV4XSVuWHgsiwWkvKJ",
    "https://lh3.googleusercontent.com/d/1A7n2KoNaNadZKVmfg8rAfJLm45iip4Ki",
    "https://lh3.googleusercontent.com/d/1FpP771cL8vy2eMZZwTwtBGFve-Ip_sGU",
    "https://lh3.googleusercontent.com/d/1VmORiXXnSwLwAMa6ZFZNUyFSeODRuJvZ"
  ],
  "res-dsa-05": [
    "https://lh3.googleusercontent.com/d/1x4dXgc6hRFY3orI353oZn6N5aqjmkWRt",
    "https://lh3.googleusercontent.com/d/171SnLPC_GUIrhMmM6BCgfkuJMfys8lk2",
    "https://lh3.googleusercontent.com/d/1H7X58kIgkQM3zwNZzYLGPVohM5Qn6rDF",
    "https://lh3.googleusercontent.com/d/1I1tNxTFDiQBuwwHXkVgiXkW49FhAouQp"
  ],
  "res-dsa-09": [
    "https://lh3.googleusercontent.com/d/1BARiFPF1WqG6Gn9NG_aY6jQQ3LLCGsNV",
    "https://lh3.googleusercontent.com/d/1o0tS_P7X-gLPiw1Hix4gZd9rg3i1AZLC",
    "https://lh3.googleusercontent.com/d/1Jm0ZUy_oREO0t6ttfPWcnmf5jSZuWpvF",
    "https://lh3.googleusercontent.com/d/1EsMLe08jkprzx3ZDo1GAcmzZH3N-Frpp"
  ],
  "comm-dsa-07": [
    "https://lh3.googleusercontent.com/d/1BNBKIOSfwDEegRlGUvlblYBZr-DZIuWB",
    "https://lh3.googleusercontent.com/d/1BFzYFW7w2D_fSzHxGGXC0jP_9NLJ1k0O",
    "https://lh3.googleusercontent.com/d/1CkRmnq0K-ewBzy-uuVEjirTl0h6cE7BW",
    "https://lh3.googleusercontent.com/d/1NPceFslGWT3fUyWn6AGSqGJPxh0a4j1A"
  ]
};

// Modal Operations
function openProjectGallery(projId) {
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;

  const modal = document.getElementById("project-gallery-modal");
  const title = document.getElementById("modal-project-title");
  const category = document.getElementById("modal-project-category");
  const desc = document.getElementById("modal-project-desc");
  const grid = document.getElementById("modal-gallery-grid");

  title.innerText = proj.alt;
  category.innerText = proj.category;
  desc.innerText = proj.description || "A detailed visual showcase of spatial harmony and bespoke fittings.";

  // Retrieve gallery images (fallback to default set if none found)
  const images = projectSubImages[projId] || [proj.src];

  grid.innerHTML = images.map((img, idx) => `
    <div class="chroma-card relative group rounded-[20px] overflow-hidden border border-white/10 aspect-[4/5] opacity-0 translate-y-10 transition-all duration-[0.8s] gallery-image-card">
      <div class="chroma-img-wrapper w-full h-full p-0">
        <!-- Google drive high performance src -->
        <img src="${formatGoogleDriveUrl(img)}" alt="${proj.alt} ${idx + 1}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerpolicy="no-referrer">
      </div>
      <div class="absolute bottom-6 left-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span class="text-[10px] tracking-[0.25em] font-black uppercase text-neon-cyan">${proj.category}</span>
        <h4 class="text-xl font-display font-medium text-white tracking-tight mt-1">${proj.alt} 0${idx + 1}</h4>
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none"></div>
    </div>
  `).join('');

  // Open modal animation
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    modal.classList.add("opacity-100");
  }, 16);

  // Scroll lock
  document.body.classList.add("dg-scroll-lock");

  // Trigger grid cards slide-in transitions
  setTimeout(() => {
    const cards = grid.querySelectorAll(".gallery-image-card");
    cards.forEach((card, idx) => {
      setTimeout(() => {
        card.classList.remove("opacity-0", "translate-y-10");
        card.classList.add("opacity-100", "translate-y-0");
      }, idx * 100);
    });
  }, 300);
}

function closeProjectGallery() {
  const modal = document.getElementById("project-gallery-modal");
  
  // Close modal animation
  modal.classList.remove("opacity-100");
  modal.classList.add("opacity-0");
  
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 500);

  // Restore scroll
  document.body.classList.remove("dg-scroll-lock");
}
