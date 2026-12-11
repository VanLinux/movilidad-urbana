const archiveHero = document.querySelector(".archive-hero");

if (archiveHero) {
  const ownedSoftwareSection = document.createElement("section");
  ownedSoftwareSection.className = "software-owned-section page-shell";
  ownedSoftwareSection.setAttribute("aria-labelledby", "software-propio-title");
  ownedSoftwareSection.innerHTML = `
    <div class="library-directory-heading software-owned-heading">
      <div>
        <p class="library-label">Desarrollo propio</p>
        <h2 id="software-propio-title">Software desarrollado por mí</h2>
      </div>
      <p>Aplicaciones abiertas orientadas a la docencia, la investigación y el análisis de sistemas de transporte.</p>
    </div>
    <div class="software-owned-list">
    <article class="software-owned-card software-owned-card-illustrated" id="macronet-transport">
          <div class="software-owned-copy">
            <span class="content-meta">Aplicación educativa · Código abierto · Versión 3.4.1</span>
            <h3>MacroNet Transport</h3>
            <p>Modelo educativo de transporte de cuatro etapas: generación y atracción, distribución, elección modal y asignación de viajes. Permite calibrar modelos, comparar escenarios tarifarios y analizar el equilibrio de Wardrop, con ejecución opcional de SUMO. Guarda proyectos y exporta resultados e informes LaTeX.</p>
            <dl class="software-facts">
              <div><dt>Desarrollo</dt><dd>Héctor A. Benítez García</dd></div>
              <div><dt>Alojamiento</dt><dd>Repositorio público en GitHub: VanLinux/macronet-transport</dd></div>
              <div><dt>Compatibilidad</dt><dd>GNU/Linux y Windows 11 x64. Instalador de Windows con SUMO incluido.</dd></div>
            </dl>
            <section id="macronet-versiones" aria-labelledby="macronet-versiones-title" style="margin-top:24px">
              <h4 id="macronet-versiones-title" style="margin:0 0 8px;font-size:1rem;font-weight:600">Versiones</h4>
              <p style="margin:0;font-size:.875rem">Las próximas actualizaciones se publicarán aquí, a partir de la versión 3.4.1.</p>
              <p style="margin:8px 0 0;font-size:.875rem">Necesitas la versión 3.4.1 para instalar las siguientes actualizaciones. Y podrás ejecutar las actualizaciones sin desinstalar la versión anterior.</p>
            </section>
          </div>
          <div class="software-owned-side">
            <figure class="software-preview">
              <a href="/movilidad-urbana/software/imagenes/macronet-transport-3.3.2.png" target="_blank" rel="noreferrer" aria-label="Ampliar la imagen de MacroNet Transport">
                <img src="/movilidad-urbana/software/imagenes/macronet-transport-3.3.2.png" alt="Vista ilustrativa de MacroNet Transport: generación de viajes, matriz origen-destino, participación modal y asignación en red" loading="lazy" />
              </a>
              <figcaption>Las cuatro etapas del transporte · ampliar imagen ↗</figcaption>
            </figure>
            <div class="software-owned-actions" aria-label="Recursos de MacroNet Transport">
              <a class="button button-primary" href="https://github.com/VanLinux/macronet-transport/releases/download/windows-v3.4.1/MacroNet-Transport-3.4.1-Windows-x64-Setup.exe">Descargar para Windows <span aria-hidden="true">EXE ↓</span></a>
              <small style="color:var(--muted);line-height:1.5;font-size:.7rem">Windows 11 x64 · 243 MB · SUMO incluido. Instalador sin firma digital. No incluye compilador LaTeX.</small>
              <a class="button button-secondary" href="/movilidad-urbana/software/manuales/Manual_Usuario_MacroNet_Transport_3.4.0.pdf" target="_blank" rel="noreferrer">Consultar manual <span aria-hidden="true">PDF · 3.4.0 ↗</span></a>
              <a class="button button-secondary" href="https://github.com/VanLinux/macronet-transport" target="_blank" rel="noreferrer">Ver código fuente <span aria-hidden="true">GitHub ↗</span></a>
            </div>
          </div>
        </article>
    <article class="software-owned-card software-owned-card-illustrated" id="hcnet-transport">
      <div class="software-owned-copy">
        <span class="content-meta">Aplicación educativa · Código abierto · Versión 3.7.2</span>
        <h3>HCNet Transport</h3>
        <p>Aplicación educativa para analizar intersecciones semaforizadas aisladas. Calcula capacidad, grado de saturación, demora de control y nivel de servicio por grupo de carriles; además, permite revisar la memoria de cálculo y exportar resultados en CSV y LaTeX.</p>
        <dl class="software-facts">
          <div><dt>Desarrollo</dt><dd>Héctor Alonso Benítez García</dd></div>
          <div><dt>Alojamiento</dt><dd>Repositorio público en GitHub: VanLinux/hcnet-transport</dd></div>
          <div><dt>Compatibilidad</dt><dd>GNU/Linux de escritorio y Windows 11 x64.</dd></div>
        </dl>
        <section id="hcnet-versiones" aria-labelledby="hcnet-versiones-title" style="margin-top:24px">
          <h4 id="hcnet-versiones-title" style="margin:0 0 8px;font-size:1rem;font-weight:600">Versiones</h4>
          <p style="margin:0;font-size:.875rem">Las próximas actualizaciones se publicarán aquí, a partir de la versión 3.7.2.</p>
          <p style="margin:8px 0 0;font-size:.875rem">Necesitas la versión 3.7.2 para instalar las siguientes actualizaciones. Y podrás ejecutar las actualizaciones sin desinstalar la versión anterior.</p>
        </section>
      </div>
      <div class="software-owned-side">
        <figure class="software-preview">
          <a href="/movilidad-urbana/software/imagenes/hcnet-transport-3.6-captura.webp" target="_blank" rel="noreferrer" aria-label="Ampliar la imagen de HCNet Transport">
            <img src="/movilidad-urbana/software/imagenes/hcnet-transport-3.6-captura.webp" alt="Captura de HCNet Transport con el trazado de una intersección y el editor de fases semafóricas" width="1300" height="620" loading="lazy" />
          </a>
          <figcaption>Configuración y optimización semafórica · captura del programa</figcaption>
        </figure>
        <div class="software-owned-actions" aria-label="Recursos de HCNet Transport">
          <a class="button button-primary" href="https://github.com/VanLinux/hcnet-transport/releases/download/v3.7.2/HCNet_Transport_3.7.2_Windows11_x64.exe">Descargar para Windows <span aria-hidden="true">EXE ↓</span></a>
          <small style="color:var(--muted);line-height:1.5;font-size:.7rem">Windows 11 x64 · 39.9 MB · SUMO 1.28.0 incluido. Instalador sin firma digital.</small>
          <a class="button button-secondary" href="/movilidad-urbana/software/manuales/HCNet_Transport_Manual_Usuario_3.6.pdf" target="_blank" rel="noreferrer">Consultar manual <span aria-hidden="true">PDF · 3.6.0 ↗</span></a>
          <a class="button button-secondary" href="https://github.com/VanLinux/hcnet-transport" target="_blank" rel="noreferrer">Ver código fuente <span aria-hidden="true">GitHub ↗</span></a>
        </div>
      </div>
    </article>
        <article class="software-owned-card software-owned-card-illustrated" id="walksim-mobility">
          <div class="software-owned-copy">
            <span class="content-meta">Aplicación educativa · Código abierto · Versión 3.5.1</span>
            <h3>WalkSim Mobility</h3>
            <p>Analiza corredores peatonales, accesos, plazas, cruces y senderos compartidos. Compara escenarios, evalúa el nivel de servicio y realiza microsimulaciones con SUMO; guarda tus proyectos y exporta resultados e informes LaTeX.</p>
            <dl class="software-facts">
              <div><dt>Desarrollo</dt><dd>Héctor Alonso Benítez García</dd></div>
              <div><dt>Alojamiento</dt><dd>Repositorio público en GitHub: VanLinux/walksim-mobility</dd></div>
              <div><dt>Compatibilidad</dt><dd>GNU/Linux y Windows 11 x64. Instalador de Windows con SUMO incluido.</dd></div>
            </dl>
            <section id="walksim-versiones" aria-labelledby="walksim-versiones-title" style="margin-top:24px">
              <h4 id="walksim-versiones-title" style="margin:0 0 8px;font-size:1rem;font-weight:600">Versiones</h4>
              <p style="margin:0;font-size:.875rem">Las próximas actualizaciones se publicarán aquí, a partir de la versión 3.5.1.</p>
              <p style="margin:8px 0 0;font-size:.875rem">Necesitas la versión 3.5.1 para instalar las siguientes actualizaciones. Y podrás ejecutar las actualizaciones sin desinstalar la versión anterior.</p>
            </section>
          </div>
          <div class="software-owned-side">
            <figure class="software-preview">
              <a href="/movilidad-urbana/software/imagenes/walksim-mobility-3.4.2.png" target="_blank" rel="noreferrer" aria-label="Ampliar la imagen de WalkSim Mobility">
                <img src="/movilidad-urbana/software/imagenes/walksim-mobility-3.4.2.png" alt="Ilustración de WalkSim Mobility: corredor peatonal, mapa de densidad e indicadores de operación" width="1672" height="941" loading="lazy" />
              </a>
              <figcaption>Análisis y simulación peatonal · imagen ilustrativa ↗</figcaption>
            </figure>
            <div class="software-owned-actions" aria-label="Recursos de WalkSim Mobility">
              <a class="button button-primary" href="https://github.com/VanLinux/walksim-mobility/releases/download/windows-v3.5.1/WalkSim-Mobility-3.5.1-Windows-x64-Setup.exe">Descargar para Windows <span aria-hidden="true">EXE ↓</span></a>
              <small style="color:var(--muted);line-height:1.5;font-size:.7rem">Windows 11 x64 · 200 MB · SUMO incluido. Instalador sin firma digital. No incluye compilador LaTeX.</small>
              <a class="button button-secondary" href="/movilidad-urbana/software/manuales/Manual_Usuario_WalkSim_Mobility_v3_5.pdf" target="_blank" rel="noreferrer">Consultar manual <span aria-hidden="true">PDF · 3.5.0 ↗</span></a>
              <a class="button button-secondary" href="https://github.com/VanLinux/walksim-mobility" target="_blank" rel="noreferrer">Ver código fuente <span aria-hidden="true">GitHub ↗</span></a>
            </div>
          </div>
        </article>
    </div>
  `;

  archiveHero.insertAdjacentElement("afterend", ownedSoftwareSection);
}
