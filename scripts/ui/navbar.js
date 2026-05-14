function getHeaderHtml(){
    return `
        <nav class="menu">
            <a href="index.html"><span>INICIO</span></a>
            <a href="jugadas-polemicas.html"><span>JUGADAS<br>POLÉMICAS</span></a>
            <a href="resultados-var.html"><span>RESULTADOS</span></a>
            <a href="quien-ha-sido-mas-favorecido.html"><span>EQUIPO MÁS<br>FAVORECIDO</span></a>
            <a href="arbitros-mas-influyentes.html"><span>ÁRBITROS MÁS<br>INFLUYENTES</span></a>
            <a href="#" class="openLoginModal"><span>INICIAR</span></a>
        </nav>
    `;
}

function getHeaderMobileHTML(){
    return `
        <header class="header-mobile">
            <div class="header-mobile-inner">
                <div class="logo-mobile logo-customized">
                    <img src="assets/favicon/favicon.ico" />

                    <span>POLÉMICA VAR</span>
                </div>

                <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú">
                    ☰
                </button>
            </div>
        </header>
    `;
}

function getMobileSidebarHTML(){
    return `
        <aside class="mobile-sidebar" id="mobileSidebar">
            <div class="sidebar-top">
                <div class="sidebar-logo logo-customized">
                    <img src="assets/favicon/favicon.ico" />

                    <span>POLÉMICA VAR</span>
                </div>

                <button class="close-sidebar" id="closeSidebar">
                    ✕
                </button>
            </div>

            <nav class="mobile-nav">
                <a href="index.html">INICIO</a>

                <a href="jugadas-polemicas.html">
                    JUGADAS POLÉMICAS
                </a>

                <a href="resultados-var.html">
                    RESULTADOS
                </a>

                <a href="quien-ha-sido-mas-favorecido.html">
                    EQUIPO MÁS FAVORECIDO
                </a>

                <a href="arbitros-mas-influyentes.html">
                    ÁRBITROS MÁS INFLUYENTES
                </a>

                <a href="#" class="openLoginModal">
                    INICIAR
                </a>
            </nav>
        </aside>
    `;
}

function insert(){
    document.body.insertAdjacentHTML("afterbegin",`
        ${getHeaderMobileHTML()}
        ${getMobileSidebarHTML()}

        <div class="cabecera"></div>

        ${getHeaderHtml()}
    `);
    // Elementos html
    const overlay = document.getElementById('customOverlay');
    const menuToggle = document.getElementById('menuToggle'); 
    const closeSidebar = document.getElementById('closeSidebar'); 
    const mobileSidebar = document.getElementById('mobileSidebar'); 
    
    function openSidebar() { 
        overlay.classList.add('active'); 
        mobileSidebar.classList.add('active'); 
    } 
        
    function closeSidebarMenu() { 
        overlay.classList.remove('active'); 
        mobileSidebar.classList.remove('active'); 
    } 

    overlay.addEventListener('click', closeSidebarMenu);
    menuToggle.addEventListener('click', openSidebar); 
    closeSidebar.addEventListener('click', closeSidebarMenu); 
}

insert();
