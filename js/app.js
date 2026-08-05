/**
 * PROYECTO DE GESTIÓN AMBIENTAL - SAN ANTONIO
 * Controlador Interactivo & Motor de Monitoreo en Tiempo Real
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroSlider();
    initDashboardTabs();
    initJulySamplingEngine();
    initPdfViewerModal();
    initEventModals();
    initBackToTopButton();
    initBuzonCiudadano();
    initFaqAccordion();
    initComplaintMapPicker();
    initHelpDenunciaModal();
    initComplaintFormWizard();
    initPhotoUploadHandler();
});

/* --------------------------------------------------------------------------
   1. NAVEGACIÓN Y MENÚ ADAPTABLE
   -------------------------------------------------------------------------- */
function initNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const btnReportsNav = document.getElementById('btn-reports-nav');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });
    }

    // Enlaces de navegación con cierre automático en móviles
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            if (navMenu && navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                if (mobileToggle) {
                    const icon = mobileToggle.querySelector('i');
                    if (icon) {
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-xmark');
                    }
                }
            }
        });
    });

    // Botón: Ver Reportes Ambientales
    if (btnReportsNav) {
        btnReportsNav.addEventListener('click', () => {
            const pdfSection = document.getElementById('herramientas');
            if (pdfSection) {
                pdfSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Elevar sombra de la barra al desplazar
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 40) {
                navbar.style.boxShadow = '0 10px 30px rgba(15, 76, 58, 0.12)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        }
    });
}

/* --------------------------------------------------------------------------
   2. SLIDER HERO COMPLETO (3 DIAPOSITIVAS)
   -------------------------------------------------------------------------- */
function initHeroSlider() {
    const sliderTrack = document.getElementById('slider-track');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const heroSlider = document.getElementById('hero-slider');

    if (!sliderTrack || slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideInterval = null;

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        currentSlide = index;
        sliderTrack.style.transform = `translateX(-${(currentSlide * 100) / totalSlides}%)`;

        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    }

    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopAutoSlide);
        heroSlider.addEventListener('mouseleave', startAutoSlide);
    }

    startAutoSlide();
}

/* --------------------------------------------------------------------------
   3. PESTAÑAS DEL PANEL DE MONITOREO AMBIENTAL
   -------------------------------------------------------------------------- */
function initDashboardTabs() {
    const tabBtns = document.querySelectorAll('.dashboard-tabs .tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const activePane = document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   4. CONTROLADOR DE MUESTREOS AMBIENTALES PERIÓDICOS (MES DE JULIO)
   -------------------------------------------------------------------------- */
function initJulySamplingEngine() {
    const liveTimestampEl = document.getElementById('live-timestamp');
    const topBarAqiEl = document.getElementById('top-bar-aqi');
    
    // Elementos de Calidad del Aire
    const liveAqiValEl = document.getElementById('live-aqi-val');
    const gaugeCircleAqi = document.getElementById('gauge-circle-aqi');
    const livePm25El = document.getElementById('live-pm25');
    const livePm10El = document.getElementById('live-pm10');
    const liveNo2El = document.getElementById('live-no2');

    // Insignias por Estación de Muestreo
    const st1Val = document.getElementById('st-1-val');
    const st2Val = document.getElementById('st-2-val');
    const st3Val = document.getElementById('st-3-val');

    // Ruido Ambiental
    const liveSoundValEl = document.getElementById('live-sound-val');

    // Métricas del Agua del Río
    const liveWaterPhEl = document.getElementById('live-water-ph');
    const liveWaterDoEl = document.getElementById('live-water-do');
    const liveWaterTurbEl = document.getElementById('live-water-turb');
    const liveWaterTempEl = document.getElementById('live-water-temp');

    // Botones de Selección de Período de Muestreo (Semanas de Julio)
    const samplingBtns = document.querySelectorAll('.sampling-btn');

    // Base de Datos de Muestreos Periódicos de Julio 2026
    const julySamplingData = {
        'julio-full': {
            aqi: 32,
            pm25: 7.4,
            pm10: 14.2,
            no2: 11,
            sound: 44.5,
            ph: 7.40,
            do: 8.90,
            turb: 1.20,
            temp: 16.5,
            st1: '28 AQI (Puro)',
            st2: '24 AQI (Puro)',
            st3: '18 AQI (Óptimo)',
            label: '01 de Julio al 31 de Julio de 2026 (Consolidado Mensual)'
        },
        'sem-1': {
            aqi: 30,
            pm25: 7.1,
            pm10: 13.8,
            no2: 10,
            sound: 43.2,
            ph: 7.42,
            do: 9.10,
            turb: 1.15,
            temp: 16.2,
            st1: '27 AQI (Puro)',
            st2: '23 AQI (Puro)',
            st3: '17 AQI (Óptimo)',
            label: 'Semana 1 de Julio (01/07 al 07/07 - Reporte N° 2026-07A)'
        },
        'sem-2': {
            aqi: 34,
            pm25: 7.8,
            pm10: 14.9,
            no2: 12,
            sound: 45.8,
            ph: 7.38,
            do: 8.80,
            turb: 1.25,
            temp: 16.8,
            st1: '30 AQI (Puro)',
            st2: '26 AQI (Puro)',
            st3: '19 AQI (Óptimo)',
            label: 'Semana 2 de Julio (08/07 al 14/07 - Reporte N° 2026-07B)'
        },
        'sem-3': {
            aqi: 31,
            pm25: 7.2,
            pm10: 14.0,
            no2: 11,
            sound: 43.9,
            ph: 7.41,
            do: 9.00,
            turb: 1.18,
            temp: 16.4,
            st1: '28 AQI (Puro)',
            st2: '24 AQI (Puro)',
            st3: '18 AQI (Óptimo)',
            label: 'Semana 3 de Julio (15/07 al 21/07 - Reporte N° 2026-07C)'
        },
        'sem-4': {
            aqi: 33,
            pm25: 7.5,
            pm10: 14.4,
            no2: 11,
            sound: 45.1,
            ph: 7.39,
            do: 8.75,
            turb: 1.22,
            temp: 16.6,
            st1: '29 AQI (Puro)',
            st2: '25 AQI (Puro)',
            st3: '18 AQI (Óptimo)',
            label: 'Semana 4 de Julio (22/07 al 31/07 - Reporte N° 2026-07D)'
        }
    };

    function updateDashboardWithSamplingData(periodKey) {
        const data = julySamplingData[periodKey] || julySamplingData['julio-full'];

        if (liveTimestampEl) liveTimestampEl.textContent = data.label;
        if (topBarAqiEl) topBarAqiEl.textContent = `${data.aqi} AQI (Bueno - Mes de Julio)`;

        if (liveAqiValEl) liveAqiValEl.textContent = data.aqi;
        if (gaugeCircleAqi) gaugeCircleAqi.style.setProperty('--percent', data.aqi);

        if (livePm25El) livePm25El.textContent = data.pm25;
        if (livePm10El) livePm10El.textContent = data.pm10;
        if (liveNo2El) liveNo2El.textContent = data.no2;

        if (liveSoundValEl) liveSoundValEl.textContent = data.sound;

        if (liveWaterPhEl) liveWaterPhEl.textContent = data.ph.toFixed(2);
        if (liveWaterDoEl) liveWaterDoEl.textContent = `${data.do.toFixed(2)} mg/L`;
        if (liveWaterTurbEl) liveWaterTurbEl.textContent = `${data.turb.toFixed(2)} NTU`;
        if (liveWaterTempEl) liveWaterTempEl.textContent = `${data.temp.toFixed(1)} °C`;

        if (st1Val) st1Val.textContent = data.st1;
        if (st2Val) st2Val.textContent = data.st2;
        if (st3Val) st3Val.textContent = data.st3;
    }

    // Inicializar con Consolidado Mensual de Julio
    updateDashboardWithSamplingData('julio-full');

    // Eventos al hacer clic en los botones de selección de semana
    samplingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            samplingBtns.forEach(b => {
                b.classList.remove('active', 'btn-primary');
                b.classList.add('btn-outline');
                b.style.background = '#FFFFFF';
            });

            btn.classList.add('active', 'btn-primary');
            btn.classList.remove('btn-outline');
            btn.style.background = '#0F4C3A';

            const periodKey = btn.getAttribute('data-period');
            updateDashboardWithSamplingData(periodKey);
        });
    });
}

/* --------------------------------------------------------------------------
   5. VISOR DE DOCUMENTOS PDF EN LÍNEA
   -------------------------------------------------------------------------- */
function initPdfViewerModal() {
    const modalPdf = document.getElementById('modal-pdf');
    const modalClosePdf = document.getElementById('modal-close-pdf');
    const openPdfBtns = document.querySelectorAll('.open-pdf-viewer');

    const pdfTitleEl = document.getElementById('pdf-modal-title');
    const pdfPagesEl = document.getElementById('pdf-modal-pages');
    const pdfPreviewHeading = document.getElementById('pdf-preview-heading');

    openPdfBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-pdf-title');
            const pages = btn.getAttribute('data-pdf-pages');

            if (pdfTitleEl) pdfTitleEl.innerHTML = `<i class="fa-solid fa-file-pdf icon-amber"></i> ${title}`;
            if (pdfPagesEl) pdfPagesEl.innerHTML = `<i class="fa-solid fa-book-open"></i> Documento Oficial PDF (${pages})`;
            if (pdfPreviewHeading) pdfPreviewHeading.textContent = `Previsualización de Documento: ${title}`;

            if (modalPdf) modalPdf.classList.add('show');
        });
    });

    if (modalClosePdf && modalPdf) {
        modalClosePdf.addEventListener('click', () => {
            modalPdf.classList.remove('show');
        });

        window.addEventListener('click', (e) => {
            if (e.target === modalPdf) {
                modalPdf.classList.remove('show');
            }
        });
    }
}

/* --------------------------------------------------------------------------
   6. REGISTRO A TALLERES Y EVENTOS
   -------------------------------------------------------------------------- */
function initEventModals() {
    const modalEvent = document.getElementById('modal-event');
    const modalCloseEvent = document.getElementById('modal-close-event');
    const eventButtons = document.querySelectorAll('.btn-event-signup');
    const eventNameInput = document.getElementById('event-name-input');
    const eventForm = document.getElementById('event-signup-form');

    eventButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const eventName = btn.getAttribute('data-event');
            if (eventNameInput) eventNameInput.value = eventName;
            if (modalEvent) modalEvent.classList.add('show');
        });
    });

    if (modalCloseEvent && modalEvent) {
        modalCloseEvent.addEventListener('click', () => {
            modalEvent.classList.remove('show');
        });

        window.addEventListener('click', (e) => {
            if (e.target === modalEvent) {
                modalEvent.classList.remove('show');
            }
        });
    }

    if (eventForm) {
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const eventName = eventNameInput ? eventNameInput.value : 'Taller Ambiental';
            showToast(`¡Inscripción confirmada para el taller: <strong>${eventName}</strong>! Le enviamos un correo con los detalles.`);
            if (modalEvent) modalEvent.classList.remove('show');
            eventForm.reset();
        });
    }
}

/* --------------------------------------------------------------------------
   7. BOTÓN FLOTANTE PARA DESPLAZARSE RÁPIDAMENTE HACIA ARRIBA
   -------------------------------------------------------------------------- */
function initBackToTopButton() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* --------------------------------------------------------------------------
   8. FORMULARIO DE QUEJAS Y DENUNCIAS AMBIENTALES (FISCALIZACIÓN MDSA)
   -------------------------------------------------------------------------- */
function initBuzonCiudadano() {
    const buzonForm = document.getElementById('buzon-form');
    const denunciaForm = document.getElementById('denuncia-form');

    if (buzonForm) {
        buzonForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameEl = document.getElementById('buzon-name');
            const typeEl = document.getElementById('buzon-type');
            const name = nameEl ? nameEl.value : 'Ciudadano';
            const type = typeEl ? typeEl.value : 'Queja Ambiental';

            showToast(`¡Atención registrada! Su reportada <strong>${type}</strong> ingresó al área de Fiscalización Ambiental MDSA.`);
            buzonForm.reset();
        });
    }

    if (denunciaForm) {
        denunciaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameEl = document.getElementById('denuncia-name');
            const phoneEl = document.getElementById('denuncia-phone');
            const typeEl = document.getElementById('denuncia-type');
            const addressEl = document.getElementById('denuncia-address');
            const detailEl = document.getElementById('denuncia-detail');
            const coordsEl = document.getElementById('denuncia-coords-val');

            // Recopilar miniaturas de fotografías cargadas
            const photoImgs = document.querySelectorAll('#photo-preview-container img');
            const photoDataUrls = Array.from(photoImgs).map(img => img.src);

            const ticketCode = 'DEN-2026-' + Math.floor(10000 + Math.random() * 90000);
            const now = new Date();
            const formattedDate = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ', ' + now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

            const denunciaData = {
                ticketCode: ticketCode,
                datetime: formattedDate,
                name: (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : 'Ciudadano (Anónimo / Confidencial)',
                phone: (phoneEl && phoneEl.value.trim()) ? phoneEl.value.trim() : '953 123 456',
                type: (typeEl) ? typeEl.value : 'Quema ilegal de basura / residuos',
                address: (addressEl && addressEl.value.trim()) ? addressEl.value.trim() : 'Av. Central N° 340, San Antonio',
                detail: (detailEl && detailEl.value.trim()) ? detailEl.value.trim() : 'Sin descripción adicional.',
                coords: (coordsEl && coordsEl.value) ? coordsEl.value : '-17.2081, -70.9500',
                photos: photoDataUrls
            };

            sessionStorage.setItem('lastDenunciaData', JSON.stringify(denunciaData));
            window.location.href = 'denuncia-confirmacion.html';
        });
    }
}

/* --------------------------------------------------------------------------
   9. INTERACCIÓN DE PREGUNTAS FRECUENTES (DESPLEGABLE / ACCORDION)
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');
            
            // Close all items in the same container for clean single accordion view
            const container = faqItem.closest('.faq-accordion');
            if (container) {
                container.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });
            }

            // Toggle selected question
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   10. SELECTOR INTERACTIVO DE UBICACIÓN EN MAPA PARA QUEJAS (PC & MOVIL)
   -------------------------------------------------------------------------- */
function initComplaintMapPicker() {
    const mapContainer = document.getElementById('leaflet-complaint-map');
    if (!mapContainer || typeof L === 'undefined') return;

    // Coordenadas base en Plaza Principal de San Antonio, Moquegua
    const defaultLat = -17.2081;
    const defaultLng = -70.9500;

    // Inicializar Mapa Interactivo Leaflet
    const map = L.map('leaflet-complaint-map', {
        center: [defaultLat, defaultLng],
        zoom: 15,
        scrollWheelZoom: false // Evita interferencia con el scroll de la página en PC
    });
    window.complaintLeafletMap = map;

    // Capas de Mapa (Estándar, Satélite Real y Relieve Topográfico)
    const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Vista Satelital &copy; Esri &mdash; MDSA San Antonio',
        maxZoom: 18
    });

    const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Relieve Topográfico &copy; Esri &mdash; MDSA San Antonio',
        maxZoom: 18
    });

    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap | MDSA',
        maxZoom: 19
    });

    // Activar Capa de Satélite Real por defecto para máxima fidelidad visual
    esriSatellite.addTo(map);

    // Control de Selector Interactivo de Capas en el Mapa
    const baseMaps = {
        "🛰️ Satélite Real (Vista Fotográfica)": esriSatellite,
        "🏔️ Relieve Topográfico": esriTopo,
        "🗺️ Mapa Urbano Estándar": osmLayer
    };

    L.control.layers(baseMaps, null, { position: 'topleft' }).addTo(map);

    // Definición de Ícono Marcador Rojo de Alta Visibilidad
    const redPinIcon = L.divIcon({
        className: 'custom-red-pin-wrapper',
        html: `<div class="custom-red-pin"><i class="fa-solid fa-location-dot"></i><span class="red-pin-pulse"></span></div>`,
        iconSize: [36, 44],
        iconAnchor: [18, 42],
        popupAnchor: [0, -38]
    });

    // Marcador de Pin interactivo y arrastrable (Color Rojo)
    let marker = L.marker([defaultLat, defaultLng], { icon: redPinIcon, draggable: true }).addTo(map);
    marker.bindPopup('<b>Punto de Queja Ambiental</b><br>Plaza Principal San Antonio').openPopup();

    const mapNameEl = document.getElementById('map-picker-name');
    const mapCoordsEl = document.getElementById('map-picker-coords');
    const hiddenCoordsInput = document.getElementById('denuncia-coords-val');

    function updateMarkerLocation(lat, lng, name) {
        const roundedLat = parseFloat(lat).toFixed(4);
        const roundedLng = parseFloat(lng).toFixed(4);

        marker.setLatLng([lat, lng]);
        map.panTo([lat, lng]);

        if (mapNameEl) mapNameEl.textContent = name || 'Punto Marcado por el Usuario';
        if (mapCoordsEl) mapCoordsEl.textContent = `Lat: ${roundedLat}, Lng: ${roundedLng}`;
        if (hiddenCoordsInput) hiddenCoordsInput.value = `${roundedLat}, ${roundedLng}`;
        
        marker.getPopup().setContent(`<b>Punto de Queja Ambiental</b><br>${name || 'Coordenadas'}: ${roundedLat}, ${roundedLng}`).openPopup();
    }

    // EVENTO DE CLIC DIRECTO EN EL MAPA (100% Funcional en PC y Móviles)
    map.on('click', (e) => {
        updateMarkerLocation(e.latlng.lat, e.latlng.lng, 'Punto Personalizado en Mapa');
        document.querySelectorAll('.quick-loc-btn').forEach(b => b.classList.remove('active'));
    });

    // EVENTO DE ARRASTRE DEL MARCADOR PIN
    marker.on('dragend', (e) => {
        const position = marker.getLatLng();
        updateMarkerLocation(position.lat, position.lng, 'Ubicación Arrastrada');
        document.querySelectorAll('.quick-loc-btn').forEach(b => b.classList.remove('active'));
    });

    // BOTONES DE SELECCIÓN RÁPIDA POR ZONA
    const quickBtns = document.querySelectorAll('.quick-loc-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            quickBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const lat = parseFloat(btn.getAttribute('data-lat'));
            const lng = parseFloat(btn.getAttribute('data-lng'));
            const name = btn.getAttribute('data-name');

            updateMarkerLocation(lat, lng, name);
        });
    });

    // BOTÓN DE MAXIMIZAR / PANTALLA COMPLETA PARA EL MAPA (UBICADO FUERA DEL MAPA Y FLOTANTE AL MAXIMIZAR)
    const btnMaximize = document.getElementById('btn-maximize-map');
    const mapBox = document.getElementById('complaint-map-box');
    const iconMaximize = document.getElementById('map-maximize-icon');
    const textMaximize = document.getElementById('map-maximize-text');

    if (btnMaximize && mapBox) {
        btnMaximize.addEventListener('click', () => {
            const isFull = mapBox.classList.toggle('map-fullscreen-active');
            btnMaximize.classList.toggle('fixed-maximize-btn', isFull);

            if (isFull) {
                if (iconMaximize) iconMaximize.className = 'fa-solid fa-compress';
                if (textMaximize) textMaximize.textContent = 'Reducir Mapa';
            } else {
                if (iconMaximize) iconMaximize.className = 'fa-solid fa-expand';
                if (textMaximize) textMaximize.textContent = 'Maximizar Mapa';
            }
            setTimeout(() => {
                map.invalidateSize();
            }, 200);
        });
    }
}

/* --------------------------------------------------------------------------
   11. VENTANA MODAL DE AYUDA PARA REGISTRO DE QUEJAS Y DENUNCIAS
   -------------------------------------------------------------------------- */
function initHelpDenunciaModal() {
    const btnHelp = document.getElementById('btn-help-denuncia');
    const modalHelp = document.getElementById('modal-help-denuncia');
    const closeHelpBtn = document.getElementById('close-modal-help-denuncia');
    const understoodBtn = document.getElementById('btn-understood-help');

    if (btnHelp && modalHelp) {
        btnHelp.addEventListener('click', () => {
            modalHelp.classList.add('show');
        });
    }

    if (closeHelpBtn && modalHelp) {
        closeHelpBtn.addEventListener('click', () => {
            modalHelp.classList.remove('show');
        });
    }

    if (understoodBtn && modalHelp) {
        understoodBtn.addEventListener('click', () => {
            modalHelp.classList.remove('show');
        });
    }

    if (modalHelp) {
        window.addEventListener('click', (e) => {
            if (e.target === modalHelp) {
                modalHelp.classList.remove('show');
            }
        });
    }
}

/* --------------------------------------------------------------------------
   SISTEMA DE NOTIFICACIONES TOAST
   -------------------------------------------------------------------------- */
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check icon-green"></i> <div>${message}</div>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.4s ease';
        setTimeout(() => toast.remove(), 400);
    }, 4500);
}

/* --------------------------------------------------------------------------
   12. FORMULARIO POR PASOS (WIZARD - NAVEGACIÓN ENTRE PASOS 1, 2 Y 3)
   -------------------------------------------------------------------------- */
function initComplaintFormWizard() {
    const step1 = document.getElementById('wizard-step-1');
    if (!step1) return;
    const step2 = document.getElementById('wizard-step-2');
    const step3 = document.getElementById('wizard-step-3');

    const node1 = document.getElementById('node-step-1');
    const node2 = document.getElementById('node-step-2');
    const node3 = document.getElementById('node-step-3');

    const fillBar = document.getElementById('wizard-progress-fill');

    const btn1Next = document.getElementById('btn-step1-next');
    const btn2Prev = document.getElementById('btn-step2-prev');
    const btn2Next = document.getElementById('btn-step2-next');
    const btn3Prev = document.getElementById('btn-step3-prev');

    const phoneInput = document.getElementById('denuncia-phone');

    function goToStep(stepNum) {
        if (step1) step1.classList.remove('active');
        if (step2) step2.classList.remove('active');
        if (step3) step3.classList.remove('active');

        if (node1) { node1.classList.remove('active', 'completed'); }
        if (node2) { node2.classList.remove('active', 'completed'); }
        if (node3) { node3.classList.remove('active', 'completed'); }

        if (stepNum === 1) {
            if (step1) step1.classList.add('active');
            if (node1) node1.classList.add('active');
            if (fillBar) fillBar.style.width = '0%';
        } else if (stepNum === 2) {
            if (step2) step2.classList.add('active');
            if (node1) node1.classList.add('completed');
            if (node2) node2.classList.add('active');
            if (fillBar) fillBar.style.width = '50%';

            setTimeout(() => {
                if (window.complaintLeafletMap) {
                    window.complaintLeafletMap.invalidateSize();
                }
            }, 120);
        } else if (stepNum === 3) {
            if (step3) step3.classList.add('active');
            if (node1) node1.classList.add('completed');
            if (node2) node2.classList.add('completed');
            if (node3) node3.classList.add('active');
            if (fillBar) fillBar.style.width = '100%';
        }
    }

    if (btn1Next) {
        btn1Next.addEventListener('click', () => {
            if (phoneInput && !phoneInput.checkValidity()) {
                phoneInput.reportValidity();
                return;
            }
            goToStep(2);
        });
    }

    if (btn2Prev) {
        btn2Prev.addEventListener('click', () => {
            goToStep(1);
        });
    }

    if (btn2Next) {
        btn2Next.addEventListener('click', () => {
            goToStep(3);
        });
    }

    if (btn3Prev) {
        btn3Prev.addEventListener('click', () => {
            goToStep(2);
        });
    }

    // Navegación por clic en los círculos/nodos numerados (1, 2, 3)
    if (node1) {
        node1.style.cursor = 'pointer';
        node1.addEventListener('click', () => goToStep(1));
    }
    if (node2) {
        node2.style.cursor = 'pointer';
        node2.addEventListener('click', () => {
            if (phoneInput && !phoneInput.checkValidity()) {
                phoneInput.reportValidity();
                return;
            }
            goToStep(2);
        });
    }
    if (node3) {
        node3.style.cursor = 'pointer';
        node3.addEventListener('click', () => {
            if (phoneInput && !phoneInput.checkValidity()) {
                goToStep(1);
                phoneInput.reportValidity();
                return;
            }
            goToStep(3);
        });
    }
}

/* --------------------------------------------------------------------------
   13. MANEJADOR DE CARGA Y VISTA PREVIA DE FOTOGRAFÍAS (HASTA 5 FOTOS)
   -------------------------------------------------------------------------- */
function initPhotoUploadHandler() {
    const uploadZone = document.getElementById('photo-upload-zone');
    const fileInput = document.getElementById('denuncia-photos');
    const cameraInput = document.getElementById('denuncia-photos-camera');
    const galleryInput = document.getElementById('denuncia-photos-gallery');
    const btnTakePhoto = document.getElementById('btn-take-photo');
    const btnChooseGallery = document.getElementById('btn-choose-gallery');
    const previewContainer = document.getElementById('photo-preview-container');

    if (!previewContainer) return;

    let accumulatedPhotos = [];

    // Disparar cámara en celular
    if (btnTakePhoto && cameraInput) {
        btnTakePhoto.addEventListener('click', () => cameraInput.click());
        cameraInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                handleFiles(e.target.files);
                cameraInput.value = '';
            }
        });
    }

    // Disparar selección de galería/dispositivo
    if (btnChooseGallery && galleryInput) {
        btnChooseGallery.addEventListener('click', () => galleryInput.click());
        galleryInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                handleFiles(e.target.files);
                galleryInput.value = '';
            }
        });
    }

    if (uploadZone && fileInput) {
        uploadZone.addEventListener('click', () => fileInput.click());

        uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.style.background = '#FEF3C7';
        });

        uploadZone.addEventListener('dragleave', () => {
            uploadZone.style.background = '#FFFBFB';
        });

        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.style.background = '#FFFBFB';
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                handleFiles(e.dataTransfer.files);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                handleFiles(e.target.files);
                fileInput.value = '';
            }
        });
    }

    function handleFiles(files) {
        const fileArr = Array.from(files).filter(f => f.type.startsWith('image/'));
        let added = false;
        fileArr.forEach(file => {
            if (accumulatedPhotos.length < 5) {
                accumulatedPhotos.push(file);
                added = true;
            } else if (!added) {
                showToast('Sólo se permite adjuntar un máximo de 5 fotografías.');
                added = true;
            }
        });
        renderPreviews();
    }

    function renderPreviews() {
        previewContainer.innerHTML = '';
        accumulatedPhotos.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const thumbBox = document.createElement('div');
                thumbBox.className = 'photo-thumb-box';
                thumbBox.innerHTML = `
                    <img src="${e.target.result}" alt="Foto Denuncia ${index + 1}">
                    <button type="button" class="photo-thumb-remove" title="Eliminar foto"><i class="fa-solid fa-xmark"></i></button>
                `;

                thumbBox.querySelector('.photo-thumb-remove').addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    accumulatedPhotos.splice(index, 1);
                    renderPreviews();
                });

                previewContainer.appendChild(thumbBox);
            };
            reader.readAsDataURL(file);
        });
    }
}

/* --------------------------------------------------------------------------
   14. PÁGINA DE CONFIRMACIÓN DE DENUNCIA REGISTRADA (DENUNCIA-CONFIRMACION.HTML)
   -------------------------------------------------------------------------- */
function initDenunciaConfirmacionPage() {
    const ticketCodeEl = document.getElementById('conf-ticket-code');
    if (!ticketCodeEl) return;

    let data = null;
    try {
        const raw = sessionStorage.getItem('lastDenunciaData');
        if (raw) data = JSON.parse(raw);
    } catch(e) { console.warn(e); }

    // Si no hay datos en sesión, usar datos de muestra institucional
    if (!data) {
        data = {
            ticketCode: 'DEN-2026-08412',
            datetime: new Date().toLocaleDateString('es-PE') + ', 11:34 AM',
            name: 'Carlos Mendoza (Confidencial)',
            phone: '953 123 456',
            type: '🔥 Quema ilegal de basura / residuos en vía pública',
            address: 'Av. Central N° 340, San Antonio - Mariscal Nieto, Moquegua',
            detail: 'Se reporta quema de residuos sólidos cerca de la intersección. Genera gran cantidad de humo tóxico afectando a los vecinos de la zona.',
            coords: '-17.2081, -70.9500',
            photos: []
        };
    }

    // Poblar elementos HTML de la constancia
    ticketCodeEl.textContent = data.ticketCode;
    const datetimeEl = document.getElementById('conf-datetime');
    if (datetimeEl) datetimeEl.textContent = data.datetime;

    const nameEl = document.getElementById('conf-name');
    if (nameEl) nameEl.textContent = data.name;

    const phoneEl = document.getElementById('conf-phone');
    if (phoneEl) phoneEl.textContent = data.phone;

    const typeEl = document.getElementById('conf-type');
    if (typeEl) typeEl.textContent = data.type;

    const addressEl = document.getElementById('conf-address');
    if (addressEl) addressEl.textContent = data.address;

    const detailEl = document.getElementById('conf-detail');
    if (detailEl) detailEl.textContent = data.detail;

    const coordsBadge = document.getElementById('conf-coords-badge');
    if (coordsBadge) coordsBadge.textContent = `Lat: ${data.coords}`;

    // Enlace de Compartir en WhatsApp
    const btnWsp = document.getElementById('btn-share-whatsapp');
    if (btnWsp) {
        const textMsg = encodeURIComponent(`Hola Fiscalización MDSA, adjunto mi Ticket de Denuncia Ambiental #${data.ticketCode} registrado para el tipo ${data.type} en la dirección ${data.address}.`);
        btnWsp.href = `https://api.whatsapp.com/send?text=${textMsg}`;
    }

    // Renderizar fotos adjuntas
    const photosGrid = document.getElementById('conf-photos-grid');
    if (photosGrid && data.photos && data.photos.length > 0) {
        photosGrid.innerHTML = '';
        data.photos.forEach((src, idx) => {
            const imgBox = document.createElement('div');
            imgBox.className = 'photo-thumb-box';
            imgBox.style.width = '100px';
            imgBox.style.height = '100px';
            imgBox.innerHTML = `<img src="${src}" alt="Evidencia ${idx + 1}">`;
            photosGrid.appendChild(imgBox);
        });
    }

    // Renderizar Minimapa de Confirmación con Leaflet
    const confMapEl = document.getElementById('conf-leaflet-map');
    if (confMapEl && typeof L !== 'undefined') {
        const parts = data.coords.split(',').map(s => parseFloat(s.trim()));
        const lat = !isNaN(parts[0]) ? parts[0] : -17.2081;
        const lng = !isNaN(parts[1]) ? parts[1] : -70.9500;

        const confMap = L.map('conf-leaflet-map', {
            center: [lat, lng],
            zoom: 16,
            dragging: false,
            scrollWheelZoom: false,
            zoomControl: false
        });

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; Esri Satélite &mdash; MDSA San Antonio'
        }).addTo(confMap);

        const redPinIconConf = L.divIcon({
            className: 'custom-red-pin-wrapper',
            html: `<div class="custom-red-pin"><i class="fa-solid fa-location-dot"></i><span class="red-pin-pulse"></span></div>`,
            iconSize: [36, 44],
            iconAnchor: [18, 42],
            popupAnchor: [0, -38]
        });

        L.marker([lat, lng], { icon: redPinIconConf }).addTo(confMap)
            .bindPopup(`<b>Punto de Denuncia #${data.ticketCode}</b><br>${data.type}`)
            .openPopup();

        const printBtn = document.getElementById('btn-print-denuncia');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                confMap.invalidateSize();
                setTimeout(() => {
                    window.print();
                }, 150);
            });
        }
    }
}
