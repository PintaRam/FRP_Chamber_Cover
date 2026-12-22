const PHONE = "8618578794";
const WA_PHONE = "918618578794";

const products = [
  {
    name: "FRP Manhole Cover 12x12 inch",
    desc: "Compact size FRP manhole cover & frame, also used as FRP chamber cover / FRP sump cover, ideal for light duty residential drainage lines.",
    images: ["12X12 front view.png","12X12 separated view.png","12X12 separted back view.png","12X`12 cover front and frame back view.png"]
  },
  {
    name: "FRP Manhole Cover 15x15 inch",
    desc: "Durable 15x15 inch FRP cover with strong frame, rust free and lightweight.",
    images: ["15X15 front view.png","15X15 back view.png","15X15 separated front view.png"]
  },
  {
    name: "FRP Manhole Cover 18x18 inch",
    desc: "18x18 inch FRP manhole cover / FRP chamber cover, suitable for medium load areas with separated front & back views.",
    images: ["18X18 front view.png","18X18 front covcer anc back frame.png","18X18 separatedf front view.png","18X18 separatedf back view.png"]
  },
  {
    name: "FRP Manhole Cover 21x21 inch",
    desc: "Strong 21x21 inch FRP cover & frame combination, corrosion resistant and easy to install.",
    images: ["21X21 fron view.png","21X21 back view.png","21X21 separated front view.png"]
  },
  {
    name: "FRP Manhole Cover 24x24 inch",
    desc: "Standard 24x24 inch FRP manhole cover with separated frame for municipal and industrial use.",
    images: ["24X24 front view.png","24X24 front cover and back frame.png","24X24 front separated view.png","24X24 back view separatedf.png"]
  },
  {
    name: "FRP Manhole Cover 24x24 inch with Lock & Hinge",
    desc: "24x24 inch FRP cover with openable hinge and lock mechanism for added security.",
    images: ["24X24 with lock anbd hinge front view.png","24X24 with lock anbd hinge openable view.png","24X24 with lock anbd hing openable with little slop view.png","24X24 hige type front view.png"]
  },
  {
    name: "FRP Manhole Cover 24x36 inch",
    desc: "Large rectangular 24x36 inch FRP manhole cover, ideal as FRP chamber cover & FRP sump cover for wider access chambers.",
    images: ["24X36 FRP.png"]
  },
  {
    name: "FRP Manhole Cover 42x42 inch",
    desc: "Heavy duty large size 42x42 inch FRP manhole cover for industrial applications.",
    images: ["42X42 FRP.png"]
  },
  {
    name: "FRP Manhole Cover 12.5 Ton Heavy Duty",
    desc: "High load bearing 12.5 Ton rated FRP manhole cover, built for heavy traffic areas.",
    images: ["12.5Ton image 1.png","12.5TTon image 2.png","12.5Ton image 3.png","12.5Ton image 4.png","FRP 12.5Ton heavy.png","FRP 12.Ton top view.png"]
  },
  {
    name: "FRP Manhole Cover 25 Ton Heavy Duty",
    desc: "Extra heavy duty 25 Ton rated FRP manhole cover for highways and industrial zones.",
    images: ["FRP 25Ton top view.png"]
  }
];

function waLink(text){
  return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(text);
}

function renderProducts(){
  const grid = document.getElementById("product-grid");
  products.forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const hotBadge = idx < 3 ? '<span class="hot-badge">🔥 Hot</span>' : '';
    card.innerHTML = `
      ${hotBadge}
      <img class="product-img" src="${p.images[0]}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-actions">
          <button class="btn-view" data-idx="${idx}">View Gallery</button>
          <a class="btn-enquire" target="_blank" href="${waLink('Hi, I am interested in ' + p.name)}">Enquire</a>
        </div>
      </div>`;
    card.querySelector(".product-img").addEventListener("click", () => openModal(idx));
    card.querySelector(".btn-view").addEventListener("click", (e) => { e.stopPropagation(); openModal(idx); });
    grid.appendChild(card);
  });
}

function animateCounters(){
  const counters = document.querySelectorAll(".stat-num");
  const run = () => {
    counters.forEach(el => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const step = Math.max(1, Math.ceil(target / 60));
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if(current >= target){ current = target; clearInterval(timer); }
        el.textContent = current + (target === 100 ? "%" : "+");
      }, 25);
    });
  };
  const statsSection = document.querySelector(".stats");
  if(!statsSection) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ run(); observer.disconnect(); }
    });
  }, { threshold: 0.3 });
  observer.observe(statsSection);
}

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalMainImg = document.getElementById("modal-main-img");
const modalThumbs = document.getElementById("modal-thumbs");
const modalWhatsapp = document.getElementById("modal-whatsapp");

function openModal(idx){
  const p = products[idx];
  modalTitle.textContent = p.name;
  modalWhatsapp.href = waLink('Hi, I am interested in ' + p.name);
  setMainImage(p.images[0]);
  modalThumbs.innerHTML = "";
  p.images.forEach((img, i) => {
    const t = document.createElement("img");
    t.src = img;
    if(i === 0) t.classList.add("active");
    t.addEventListener("click", () => {
      setMainImage(img);
      modalThumbs.querySelectorAll("img").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
    });
    modalThumbs.appendChild(t);
  });
  modal.classList.add("open");
}

function setMainImage(src){
  modalMainImg.innerHTML = `<img src="${src}" alt="product image">`;
}

document.getElementById("modal-close").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if(e.target === modal) modal.classList.remove("open"); });

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
animateCounters();

const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");
if(navToggle && nav){
  navToggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}
