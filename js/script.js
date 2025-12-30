// --- ORIGINAL FUNCTIONALITY ---

function createModal() {
    if (!document.querySelector('.modal-overlay')) {
        const modalHTML = `
            <div class="modal-overlay">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2 class="modal-title">Vista Previa</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <iframe id="modalFrame" src="" frameborder="0"></iframe>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const closeBtn = document.querySelector('.modal-close');
        const overlay = document.querySelector('.modal-overlay');

        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }
}

function openModal(url, title = 'Vista Previa') {
    createModal();
    const modal = document.querySelector('.modal-overlay');
    const frame = document.getElementById('modalFrame');
    const titleEl = document.querySelector('.modal-title');

    if (modal && frame) {
        frame.src = url;
        if (titleEl) titleEl.textContent = title;
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    const frame = document.getElementById('modalFrame');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            if (frame) frame.src = '';
        }, 300);
    }
}

function openPopup(url, title = 'Noticia SENCICO') {
    const width = 900;
    const height = 700;
    const left = (window.screen.width / 2) - (width / 2);
    const top = (window.screen.height / 2) - (height / 2);

    const popup = window.open(
        url,
        title,
        `width=${width},height=${height},top=${top},left=${left},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    );

    if (popup) {
        popup.focus();
    } else {
        alert('Por favor, permite las ventanas emergentes para ver la noticia.');
    }
}

function enterGeovisor() {
    const landing = document.getElementById('landing-page');
    const mapDiv = document.getElementById('map');
    if (mapDiv) {
        mapDiv.style.visibility = 'visible';
        mapDiv.style.display = 'block';
        mapDiv.style.opacity = '1';
        mapDiv.style.zIndex = '100';
        mapDiv.style.position = 'fixed';
        mapDiv.style.top = '0';
        mapDiv.style.left = '0';
    }

    if (landing) {
        landing.classList.add('hidden');
        setTimeout(() => {
            landing.style.zIndex = '-1000';
            landing.style.display = 'none';
        }, 500);

        [10, 100, 300, 500, 1000].forEach(delay => {
            setTimeout(() => {
                if (typeof map !== 'undefined') {
                    map.invalidateSize();
                }
            }, delay);
        });
    }
}

// --- GLOBAL WIDGETS INJECTION (WhatsApp & Chatbot) ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Removal (Always runs)
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.style.display = 'none', 500);
        }, 500); // 500ms feel-good delay
    }

    // 2. Mobile Menu Toggle Logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // Skip widget injection if the page is marked as independent
    if (window.isIndependentPage) {
        console.log("Independent page detected. Skipping global widgets.");
        return;
    }

    // Inject CSS for fontawesome if not present
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
        document.head.appendChild(faLink);
    }

    const widgetsHTML = `
        <div class="floating-widgets">
            <div class="chatbot-toggle" id="chatToggle" title="Consultar con IA">
                <i class="fas fa-robot"></i>
            </div>
            <a href="https://wa.me/51904013678" target="_blank" class="whatsapp-btn" title="Chat WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </a>
        </div>

        <div class="chatbot-container" id="chatContainer">
            <div class="chat-header">
                <h3><i class="fas fa-robot"></i> XGEOSPACE AI</h3>
                <i class="fas fa-times" id="closeChat" style="cursor:pointer; opacity:0.7;"></i>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="msg bot-msg">¡Hola! Soy el asistente inteligente de XGEOSPACE. ¿En qué puedo ayudarte hoy?</div>
                
                <!-- Suggestion Chips -->
                <div class="chip-container">
                    <div class="chip" onclick="handleChipClick('¿Qué es XGEOSPACE?')">¿Qué es XGEOSPACE?</div>
                    <div class="chip" onclick="handleChipClick('Ver Tecnologías')">Ver Tecnologías</div>
                    <div class="chip" onclick="handleChipClick('Premios SENCICO')">Premios SENCICO</div>
                    <div class="chip" onclick="handleChipClick('Contacto')">Contacto</div>
                </div>

                <button class="chat-resume-btn" onclick="summarizePage()">RESUMEN DE ESTA PÁGINA</button>
            </div>
            <div class="chat-input-area">
                <input type="text" class="chat-input" id="chatInput" placeholder="Escribe tu consulta...">
                <button class="chat-send-btn" id="sendMsg">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', widgetsHTML);

    // Toggle Chatbot
    const chatToggle = document.getElementById('chatToggle');
    const chatContainer = document.getElementById('chatContainer');
    const closeChat = document.getElementById('closeChat');

    if (chatToggle && chatContainer) {
        chatToggle.addEventListener('click', () => {
            chatContainer.classList.toggle('active');
        });
        closeChat.addEventListener('click', () => {
            chatContainer.classList.remove('active');
        });
    }

    // Chat Logic
    const chatInput = document.getElementById('chatInput');
    const sendMsg = document.getElementById('sendMsg');
    const chatMessages = document.getElementById('chatMessages');

    function addMessage(text, isUser = false) {
        if (!chatMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${isUser ? 'user-msg' : 'bot-msg'}`;
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Handle Chip Clicks
    window.handleChipClick = function (text) {
        if (chatInput) {
            chatInput.value = text;
            sendMsg.click();
        }
    };

    if (sendMsg) {
        sendMsg.addEventListener('click', () => {
            const text = chatInput.value.trim();
            if (text) {
                addMessage(text, true);
                chatInput.value = '';
                // Bot response with simulation
                setTimeout(() => {
                    const response = getBotResponse(text);
                    addMessage(response);
                }, 600);
            }
        });
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMsg.click();
        });
    }

    function getBotResponse(q) {
        const query = q.toLowerCase();

        // Detailed Knowledge Base
        if (query.includes('que es') || query.includes('acerca') || query.includes('xgeospace')) {
            return "XGEOSPACE es una plataforma líder en análisis geoespacial y desarrollo tecnológico. Nos especializamos en la exploración de geotecnología aplicada a la planificación urbana y económica.";
        }
        if (query.includes('contacto') || query.includes('correo') || query.includes('whatsapp')) {
            return "Puedes contactar directamente al Director Felix Aiquipa al WhatsApp +51 904013678 o al correo aiquipafelix@gmail.com. También puedes usar nuestro formulario en la página de Contacto.";
        }
        if (query.includes('tecnologia') || query.includes('stack') || query.includes('herramientas') || query.includes('qgis') || query.includes('leaflet') || query.includes('postgis')) {
            return "Nuestro ecosistema tecnológico se basa en: PostGIS para bases de datos espaciales, QGIS para ingeniería de datos GIS y Leaflet para visualizaciones web interactivas y fluidas.";
        }
        if (query.includes('premio') || query.includes('sencico') || query.includes('reconocimiento')) {
            return "XGEOSPACE ha sido galardonado con el ÉXITO NACIONAL SENCICO, un reconocimiento a la excelencia en proyectos de innovación tecnológica y análisis territorial en el Perú.";
        }
        if (query.includes('producto') || query.includes('catalogo') || query.includes('servicios')) {
            return "En nuestra página de Productos encontrarás visores interactivos, análisis de ingeniería de datos y resultados geoespaciales de alta precisión aplicados al Cercado de Lima.";
        }
        if (query.includes('quien') || query.includes('felix') || query.includes('director')) {
            return "Felix A. Aiquipa es el CEO y Director de XGEOSPACE. Es un experto en ingeniería geomatica y análisis geoespacial con reconocida trayectoria nacional.";
        }
        if (query.includes('mapa') || query.includes('visor') || query.includes('geovisor')) {
            return "Nuestro Geovisor permite analizar las actividades económicas del Sector 07 del Cercado de Lima en tiempo real, integrando datos alfanuméricos y espaciales.";
        }

        return "Esa es una buena pregunta. Mi conocimiento se centra en XGEOSPACE, nuestras tecnologías y el proyecto del Cercado de Lima. ¿Deseas saber más sobre nuestros premios o tecnologías?";
    }

    // Resume Logic
    window.summarizePage = function () {
        const pageTitle = document.title;
        addMessage("Generando resumen de la página...", false);

        setTimeout(() => {
            let summary = "";
            if (pageTitle.includes('CONTACTO')) {
                summary = "Esta página muestra los canales oficiales de contacto y el liderazgo de Felix Aiquipa. Puedes enviar tus propuestas usando el formulario robusto e interactivo.";
            } else if (pageTitle.includes('PRODUCTOS')) {
                summary = "Aquí exploras el catálogo de soluciones geoespaciales exitosas de XGEOSPACE, presentadas con etiquetas técnicas y visualizaciones premium.";
            } else if (pageTitle.includes('ACERCA')) {
                summary = "Aquí conocerás la visión de XGEOSPACE, el reconocimiento ÉXITO NACIONAL SENCICO y nuestro stack tecnológico avanzado.";
            } else {
                summary = "Este es el núcleo de nuestro análisis territorial donde visualizamos el potencial económico del Cercado de Lima a través de herramientas GIS.";
            }
            addMessage(`RESUMEN: ${summary}`, false);
        }, 1000);
    };

    // --- FORM FUNCTIONAL LOGIC ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = document.getElementById('submit-btn');
            const btnText = document.getElementById('btn-text');
            const statusDiv = document.getElementById('form-status');

            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            btnText.textContent = 'Enviando...';
            statusDiv.style.display = 'block';
            statusDiv.style.color = 'var(--primary)';
            statusDiv.textContent = 'Procesando mensaje...';

            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => data[key] = value);

            fetch(this.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
                .then(response => {
                    if (response.ok) {
                        statusDiv.style.color = '#10b981';
                        statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> ¡Mensaje enviado con éxito!';
                        contactForm.reset();
                    } else {
                        statusDiv.style.color = '#ef4444';
                        statusDiv.textContent = 'Error al enviar. Intente de nuevo.';
                    }
                })
                .catch(() => {
                    statusDiv.style.color = '#ef4444';
                    statusDiv.textContent = 'Error de conexión.';
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    btnText.textContent = 'Enviar Propuesta';
                    setTimeout(() => { if (statusDiv) statusDiv.style.display = 'none'; }, 5000);
                });
        });
    }
});
