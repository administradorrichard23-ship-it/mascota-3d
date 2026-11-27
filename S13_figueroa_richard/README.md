<div align="center">

# 🔮 Escena 3D Interactiva: Maga Oscura (Three.js + Shaders GLSL)

![Three.js](https://shields.io)
![GLSL](https://shields.io)
![JavaScript](https://shields.io)
![HTML5](https://shields.io)

**Proyecto interactivo de gráficos 3D en la web con carga de modelos `.glb` generados por IA, normalización espacial M·E·C y efectos mágicos programados con GLSL.**

[🚀 Ver Demo en Vivo (GitHub Pages)](https://github.io)

</div>

---

## ✨ Características Principales

| Característica | Descripción Técnica |
| :--- | :--- |
| **🧙‍♀️ Modelo 3D con IA** | Mascota estilizada generada mediante flujo *Image-to-3D* (**Meshy.ai** + **Tripo3D**) en formato `.glb`. |
| **📐 Normalización M·E·C** | Medición, escalado proporcional a `2.5` unidades y centrado exacto en `(0, 0, 0)` usando `THREE.Box3`. |
| **🌌 Aura Mágica (GLSL)** | `THREE.ShaderMaterial` personalizado con efecto *Fresnel* y ondas dinámicas cian/rosa conectadas a un *slider* HTML (`uniforms`). |
| **🔮 Invocación Anime** | Círculo mágico doble con pilar de luz ascendente y materialización giratoria al iniciar o presionar el botón. |
| **⚡ Ataque Mágico** | Disparo de proyectiles de energía con anillo de choque y explosión de partículas en tiempo real. |

---

## 🎮 Controles Interactivos

* **🖱️ Clic izquierdo + arrastrar:** Rotar la cámara alrededor de la Maga Oscura (`OrbitControls`).
* **🔍 Rueda del mouse:** Acercar o alejar el zoom.
* **🎚️ Slider de Intensidad:** Regula en tiempo real la opacidad y ondulación del *ShaderMaterial* envolvente.
* **🔮 Botón `¡Invocar Mago!`:** Ejecuta nuevamente la animación de invocación con pilar de luz.
* **✨ Botón `¡Ataque Mágico Oscuro!`:** Dispara una ráfaga de energía mágica hacia el frente.

---

<details>
<summary><b>📂 Haz clic aquí para ver la estructura del proyecto</b></summary>

```text
S13_figueroa_richard/
├── index.html          # Estructura principal e interfaz de controles
├── style.css           # Estilos de la interfaz flotante
├── main.js             # Escena Three.js, GLTFLoader, Shaders GLSL y animaciones
├── mascota.glb         # Modelo 3D texturizado
├── three.min.js        # Librería principal Three.js (r128)
├── OrbitControls.js    # Control de cámara orbital
├── GLTFLoader.js       # Cargador de modelos 3D .glb/.gltf
├── bitacora_IA.txt     # Registro de prompts S·E·P·T y uso de IA
└── README.md           # Documentación del repositorio
```
</details>

<details>
<summary><b>🤖 Haz clic aquí para ver el Prompt S·E·P·T utilizado</b></summary>

* **S (Sujeto):** Mascota hechicera estilo anime con sombrero puntiagudo azul/rosa y báculo mágico.
* **E (Estilo):** Figura estilizada 3D tipo coleccionable anime.
* **P (Pose):** De pie mirando al frente en pose estática.
* **T (Textura):** Piel mate suave, detalles metálicos dorados brillantes y tela suave.
</details>

---

## 🚀 Cómo ejecutarlo localmente

1. Clona este repositorio o descarga los archivos.
2. Abre la carpeta en **Visual Studio Code**.
3. Haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

---
<div align="center">
Desarrollado por <b>Richard Figueroa</b> · 2026
</div>
