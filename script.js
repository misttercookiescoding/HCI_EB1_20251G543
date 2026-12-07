document.addEventListener('DOMContentLoaded', () => {
    // 1. Diccionario de Términos Técnicos (Explicaciones breves y sencillas)
    const diccionarioTecnico = {
        Troncal: {
            titulo: "Ruta Troncal",
            descripcion: "Es la vía principal y exclusiva por donde circulan los buses grandes del Metropolitano sin cruzarse con el tráfico común, permitiendo viajes mucho más rápidos."
        },
        Alimentador: {
            titulo: "Bus Alimentador",
            descripcion: "Son buses más pequeños que recogen pasajeros en los barrios o zonas alejadas y los llevan directamente hasta las estaciones principales del Metropolitano."
        },
        Intermodalidad: {
            titulo: "Intermodalidad",
            descripcion: "Significa combinar dos o más medios de transporte en un mismo viaje. Por ejemplo: ir en bicicleta hasta una estación y luego subir al bus."
        },
        CicloviaSegregada: {
            titulo: "Ciclovía Segregada",
            descripcion: "Es un carril exclusivo para bicicletas que está separado físicamente de los autos mediante sardineles o bolardos para garantizar tu seguridad."
        },
        HoraPunta: {
            titulo: "Hora Punta",
            descripcion: "Son las horas del día con mayor cantidad de personas viajando (usualmente de 7:00 a 9:00 a.m. y de 6:00 a 8:30 p.m.), donde hay más demanda de transporte."
        },
        TarjetaIntegrada: {
            titulo: "Tarjeta Integrada",
            descripcion: "Es la tarjeta electrónica recargable que te permite pagar tu pasaje sin usar efectivo en el Metropolitano y los Corredores Complementarios."
        }
    };

    // 2. Diccionario de Rutas Abreviadas -> Nombre Completo
    const rutasCompletas = {
        "EXP-1": "Expreso 1 del Metropolitano (Estación Naranjal - Estación Matellini)",
        "REG-B": "Servicio Regular B del Metropolitano (Av. Alfonso Ugarte - Vía Expresa)",
        "COR-AZUL-301": "Corredor Azul Ruta 301 (Amancaes en Rímac - Plaza Butters en Barranco)",
        "COR-ROJO-201": "Corredor Rojo Ruta 201 (Ceres en Ate - Av. Faucett en San Miguel)",
        "CICLO-AREQ": "Ciclovía Segura Av. Arequipa (Conexión Cercado de Lima - Miraflores)",
        "VEC-MIR-02": "Transporte Vecinal Miraflores Ruta 2 (Bus eléctrico gratuito de acercamiento)",
        "PEAT-SEG-01": "Corredor Peatonal Seguro (Veredas anchas, rampas accesibles e iluminación LED)"
    };

    // Base de datos simulada de rutas por destino
    const rutasPorDestino = {
        centro: [
            {
                tipo: "optima",
                modo: "metropolitano",
                modoNombre: "Metropolitano",
                sigla: "EXP-1",
                tiempo: "25 min",
                costo: "S/ 3.20",
                accesibilidad: "100% Accesible (Ascensor y rampa)",
                detalle: "Toma el bus en la estación más cercana directo hasta Estación Central o Colmena."
            },
            {
                tipo: "alternativa",
                modo: "corredores",
                modoNombre: "Corredor Azul",
                sigla: "COR-AZUL-301",
                tiempo: "38 min",
                costo: "S/ 2.35",
                accesibilidad: "Piso bajo accesible",
                detalle: "Viaje directo por toda la Av. Arequipa y Av. Garcilaso de la Vega."
            },
            {
                tipo: "alternativa",
                modo: "bicicleta",
                modoNombre: "Bicicleta Pública",
                sigla: "CICLO-AREQ",
                tiempo: "42 min",
                costo: "S/ 1.50 (Membresía)",
                accesibilidad: "Ciclovía segregada",
                detalle: "Ruta continua y segura con estaciones de anclaje cerca a Plaza San Martín."
            }
        ],
        miraflores: [
            {
                tipo: "optima",
                modo: "bicicleta",
                modoNombre: "Bicicleta Pública",
                sigla: "CICLO-AREQ",
                tiempo: "18 min",
                costo: "S/ 1.50",
                accesibilidad: "Ciclovía plana y segura",
                detalle: "Usa la estación de bicicletas públicas y recorre la ciclovía central hasta Parque Kennedy."
            },
            {
                tipo: "alternativa",
                modo: "metropolitano",
                modoNombre: "Metropolitano",
                sigla: "REG-B",
                tiempo: "22 min",
                costo: "S/ 3.20",
                accesibilidad: "100% Accesible",
                detalle: "Baja en Estación Ricardo Palma y camina 4 cuadras por vía peatonal iluminada."
            },
            {
                tipo: "alternativa",
                modo: "vecinal",
                modoNombre: "Transporte Vecinal",
                sigla: "VEC-MIR-02",
                tiempo: "28 min",
                costo: "Gratuito",
                accesibilidad: "Rampa para silla de ruedas",
                detalle: "Minibús vecinal ecológico con paraderos señalizados cada 3 cuadras."
            }
        ],
        sanisidro: [
            {
                tipo: "optima",
                modo: "metropolitano",
                modoNombre: "Metropolitano",
                sigla: "EXP-1",
                tiempo: "15 min",
                costo: "S/ 3.20",
                accesibilidad: "100% Accesible",
                detalle: "Descenso directo en Estación Canaval y Moreyra, corazón del centro financiero."
            },
            {
                tipo: "alternativa",
                modo: "corredores",
                modoNombre: "Corredor Rojo",
                sigla: "COR-ROJO-201",
                tiempo: "27 min",
                costo: "S/ 2.35",
                accesibilidad: "Bus estándar accesible",
                detalle: "Ruta por Av. Javier Prado con paraderos ordenados y vigilancia."
            },
            {
                tipo: "alternativa",
                modo: "peatonal",
                modoNombre: "Ruta Peatonal",
                sigla: "PEAT-SEG-01",
                tiempo: "35 min",
                costo: "S/ 0.00",
                accesibilidad: "Veredas podotáctiles y rampas",
                detalle: "Caminata saludable por calles arborizadas con cruces peatonales semaforizados."
            }
        ],
        barranco: [
            {
                tipo: "optima",
                modo: "metropolitano",
                modoNombre: "Metropolitano",
                sigla: "REG-B",
                tiempo: "20 min",
                costo: "S/ 3.20",
                accesibilidad: "100% Accesible",
                detalle: "Baja en Estación Boulevard y camina 3 minutos hacia el Puente de los Suspiros."
            },
            {
                tipo: "alternativa",
                modo: "corredores",
                modoNombre: "Corredor Azul",
                sigla: "COR-AZUL-301",
                tiempo: "30 min",
                costo: "S/ 2.35",
                accesibilidad: "Piso bajo accesible",
                detalle: "Te deja a dos cuadras del parque municipal de Barranco."
            },
            {
                tipo: "alternativa",
                modo: "bicicleta",
                modoNombre: "Bicicleta / Ciclovía",
                sigla: "CICLO-AREQ",
                tiempo: "25 min",
                costo: "S/ 1.50",
                accesibilidad: "Ciclovía conectada",
                detalle: "Conexión directa por ciclovía hacia el malecón de Barranco."
            }
        ]
    };

    // 3. Control estricto de ubicación (Solo se activa si el usuario hace clic)
    const btnGetLocation = document.getElementById('btn-get-location');
    const locationIndicator = document.getElementById('location-indicator');
    const locationText = document.getElementById('location-text');
    const originInput = document.getElementById('origin');
    let ubicacionActiva = false;

    btnGetLocation.addEventListener('click', () => {
        if (!navigator.geolocation) {
            alert("Tu navegador no soporta la geolocalización. Por favor escribe tu punto de partida.");
            return;
        }

        locationText.textContent = "Solicitando permiso de ubicación...";
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                ubicacionActiva = true;
                const lat = position.coords.latitude.toFixed(4);
                const lon = position.coords.longitude.toFixed(4);
                
                locationIndicator.textContent = "Ubicación activada";
                locationIndicator.className = "badge-active";
                locationText.textContent = `Coordenadas detectadas (${lat}, ${lon}) - Lista para calcular tu ruta.`;
                originInput.value = "Mi ubicación actual (GPS)";
                btnGetLocation.textContent = "Actualizar ubicación";
            },
            () => {
                locationIndicator.textContent = "Permiso denegado";
                locationIndicator.className = "badge-warning";
                locationText.textContent = "No se pudo acceder al GPS. Escribe manualmente dónde te encuentras.";
            }
        );
    });

    // 4. Manejo del formulario y cálculo de rutas
    const routeForm = document.getElementById('route-form');
    const resultsContainer = document.getElementById('results-container');
    const routesList = document.getElementById('routes-list');

    routeForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Verificación obligatoria: Si no activó ubicación ni escribió origen, pedir ubicación
        if (!ubicacionActiva && originInput.value.trim() === "") {
            alert("Por favor, activa tu ubicación o escribe tu punto de partida antes de buscar una ruta.");
            btnGetLocation.focus();
            return;
        }

        // Si escribió un origen manual pero nunca activó el GPS, le recordamos amablemente si desea activarlo
        if (!ubicacionActiva && originInput.value.trim() !== "Mi ubicación actual (GPS)") {
            const deseaActivar = confirm("Para darte tiempos más exactos desde donde estás parado, ¿deseas activar tu ubicación GPS ahora? (Cancelar para usar el texto que escribiste)");
            if (deseaActivar) {
                btnGetLocation.click();
                return;
            }
        }

        const destino = document.getElementById('destination').value;
        const modoSeleccionado = document.getElementById('transport-mode').value;

        let opciones = rutasPorDestino[destino] || [];

        // Filtrar o resaltar según el medio de transporte elegido
        if (modoSeleccionado !== "todos") {
            opciones = opciones.map(ruta => {
                if (ruta.modo === modoSeleccionado) {
                    return { ...ruta, tipo: "optima" }; // Resalta la elección del usuario
                }
                return { ...ruta, tipo: "alternativa" };
            });
            // Ordenar para que el medio elegido aparezca primero
            opciones.sort((a, b) => (a.modo === modoSeleccionado ? -1 : 1));
        }

        mostrarRutas(opciones);
    });

    function mostrarRutas(rutas) {
        routesList.innerHTML = "";

        rutas.forEach(ruta => {
            const esOptima = ruta.tipo === "optima";
            const card = document.createElement('div');
            card.className = `route-item ${esOptima ? 'optimal' : ''}`;

            card.innerHTML = `
                <span class="route-tag ${esOptima ? 'tag-optimal' : 'tag-alternative'}">
                    ${esOptima ? '★ Ruta Óptima' : 'Alternativa Disponible'}
                </span>
                <h4>${ruta.modoNombre} - <span class="route-abbr" data-abbr="${ruta.sigla}" title="Haz clic para ver el nombre completo">${ruta.sigla}</span></h4>
                <div class="route-time">⏱ Llegada estimada: ${ruta.tiempo}</div>
                <p class="route-details">${ruta.detalle}</p>
                <div class="route-meta">
                    <span>Tarifa: ${ruta.costo}</span>
                    <span>♿ ${ruta.accesibilidad}</span>
                </div>
            `;

            routesList.appendChild(card);
        });

        resultsContainer.classList.remove('hidden');
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // 5. Lógica del Modal (Para términos técnicos y siglas de rutas)
    const modal = document.getElementById('info-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const closeModal = document.getElementById('close-modal');

    function abrirModal(titulo, descripcion) {
        modalTitle.textContent = titulo;
        modalDescription.textContent = descripcion;
        modal.classList.remove('hidden');
    }

    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Eventos para botones de términos técnicos
    document.querySelectorAll('.tech-term').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-term');
            const info = diccionarioTecnico[key];
            if (info) {
                abrirModal(info.titulo, info.descripcion);
            }
        });
    });

    // Delegación de eventos para las rutas abreviadas (tanto en resultados como en el ejemplo)
    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('route-abbr') || e.target.classList.contains('abbr-demo')) {
            const sigla = e.target.getAttribute('data-abbr') || "EXP-1";
            const nombreCompleto = rutasCompletas[sigla] || "Ruta Urbana Oficial";
            abrirModal(`Ruta ${sigla}`, `Nombre completo del servicio: ${nombreCompleto}`);
        }
    });
});