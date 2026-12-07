# MASTER CHILL

> **⭐ ¡El caos está servido! Videojuego arcade de lucha 2D en HTML5 / Phaser 3 jugable directo desde el navegador en PC, Mac, tablet y celular.**

---

## 🎮 JUGAR AHORA EN LÍNEA

👉 **[Jugar MASTER CHILL en GitHub Pages](https://egahumada.github.io/Master-Chill/)**

*Sin descargas, sin instalaciones y sin iniciar sesión. Compatible con HTTPS en navegadores de escritorio y dispositivos móviles.*

![Menú Principal de Master Chill](test_menu.png)

---

## 📖 Descripción del Videojuego

**MASTER CHILL** es un juego de pelea arcade 2D estilo pixel-art con caricaturas originales, ambientado en cocinas televisivas de alta competencia. Enfrenta a la CPU en duelos al mejor de **2 de 3 rondas**, desata ataques especiales con armas culinarias únicas, escucha la presentación animada de **María Luisa Godoy** con cuenta regresiva **3 · 2 · 1 · ¡A COCINAR! · ¡¿OÍDO?!**, y recibe el refuerzo sorpresa de los **CHEFS** cuando estés en desventaja.

| Selección de Luchadores (21) | Combate y Barra Especial |
| :---: | :---: |
| ![Selección de Personajes](test_charselect.png) | ![Combate en la Cocina](test_fight_combat.png) |

---

## 👥 Categorías de Personajes (21 luchadores seleccionables)

1. **Concursantes (16):**
   Don Hugo, Sebastián *"Kenny"*, Cynthia, Stana, Nattida, Nicolás, Ariel, Felipe, Fernanda, América, Franchesca, Don Jona, Luis *"Santo Chocolate"*, Rosita, Valentina y Regina.
2. **Presentadores – LIACT MASTERCHEF (2):**
   **Yuhui** (*Cucharón de Acero*) y **Fran** (*Micrófono Liact*).
3. **Chefs (3):**
   **Chef Juanma**, **Chef Yann** y **Chef Fernanda** (jugables y también activos como refuerzos de asistencia de 5 segundos con clips de voz exclusivos).

Además, **María Luisa Godoy** participa como **conductora animada** antes de cada ronda durante la secuencia `3 · 2 · 1 · ¡A COCINAR! · ¡¿OÍDO?!`.

---

## 🕹️ Instrucciones Básicas y Controles

1. Al abrir el enlace público llegas directo al **Menú Principal**.
2. Si tu navegador bloquea el audio automático al inicio, haz clic o toca cualquier parte de la pantalla en el aviso **`🔊 TOCA O HAZ CLICK EN LA PANTALLA PARA ACTIVAR EL AUDIO`**.
3. Pulsa **`¡A COCINAR! (1P vs CPU)`**, elige tu luchador, selecciona el escenario (*La Cocina Principal*, *Cocina en Llamas* o *Estudio de Competencia*) y espera a que termine **`¡¿OÍDO?!`** para combatir.
4. Acumula energía en tu **Barra de Poder Especial** para lanzar ondas/proyectiles únicos.
5. **Sistema de Ayuda de los Chefs (1P y CPU):**
   - **Jugador 1:** cuando vayas perdiendo (menos vida que la CPU), habilita el botón **`¡PEDIR AYUDA!`** (clic o tecla `E`) para invocar aleatoriamente a Juanma, Yann o Fernanda durante **5 segundos** (1 uso por ronda, sin recibir daño).
   - **CPU:** cuando la CPU vaya perdiendo, también activa su refuerzo de Chef automáticamente bajo las mismas reglas (máximo un ayudante activo en pantalla a la vez).

### Teclado (Windows / Mac)
| Acción | Tecla Principal | Tecla Alternativa |
| :--- | :---: | :---: |
| Mover izquierda / derecha | `A` / `D` | `←` / `→` |
| Saltar | `W` | `↑` |
| Agacharse | `S` | `↓` |
| Golpe rápido | `F` | `J` |
| Patada fuerte | `G` | `K` |
| Bloquear | `H` | `L` |
| **Superataque Especial** | `R` | `U` |
| **¡Pedir Ayuda! (Chef aliado)** | `E` / Click | — |
| Volver al menú | `ESC` | Botón `[ESC] Menú` |

### Celular y Tablet (Android / iPhone / iPad)
- Recomendado usar el dispositivo en **orientación horizontal** (incluye aviso automático en vertical con opción para continuar).
- En pantallas táctiles se activan automáticamente la cruceta (`◀ ▶ ▲ ▼`) y botones de combate (`👊` `🦶` `🛡️` `⚡`), además del botón táctil **`¡PEDIR AYUDA!`** y el selector **`👆 TÁCTIL`** en pantalla.

---

## 🗂️ Estructura y Tecnología

- **Motor:** [Phaser 3.80.1](https://phaser.io/) (Canvas / WebGL, escala responsiva `Phaser.Scale.FIT`, multi-touch `activePointers: 3`)
- **Audio:** Administrador central Web Audio API con música arcade por escena, efectos de combate sin superposición, controles independientes de **Música / SFX** y clips de entrada exclusivos para los Chefs ayudantes (`assets/audio/*.m4a`)
- **Archivos principales:**
  - `index.html` — Punto de entrada responsivo y meta tags móviles
  - `js/masterchill.js` — Motor completo del juego, escenas, luchadores, IA, audio y HUD
  - `assets/fighters/` — Hojas de sprites animadas (`320×300` por fotograma)
  - `assets/portraits/` — Retratos de selección y HUD
  - `assets/presenters/` — Hojas de animación de la presentadora María Luisa Godoy
  - `assets/stages/` — Escenarios de combate
  - `assets/audio/` — Audios de asistencia de los Chefs

---

## 📜 Créditos y Aviso

- **Repositorio oficial:** [github.com/egahumada/Master-Chill](https://github.com/egahumada/Master-Chill)
- **Versión estable:** `v1.0.0`
- **Caricaturas, sprites y audio:** Recursos originales y de parodia integrados para el proyecto *Master Chill*.
- **Aviso:** *MASTER CHILL es un proyecto independiente de parodia y entretenimiento. No es oficial ni está afiliado a ningún programa de televisión.*
