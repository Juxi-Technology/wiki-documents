---
title: Productos — Brazos robóticos, kits Jetson y sensores
description: "Centro de productos Juxi Technology — brazos, manos, sensores y accesorios"
keywords: ["Sistemas robóticos", "Cómputo de IA y visión", "Sensores y posicionamiento", "Accesorios y herramientas", "brazo robótico", "Jetson", "LeRobot"]
aside: false
sidebar: false
outline: false
prev: false
next: false
---

<!-- 本文件由 scripts/gen-products-index.mjs 生成,请勿手改(数据源:docs/.vitepress/products-data.mjs) -->

# Productos

<p class="hero-subtitle">De los brazos robóticos open source a la IA perimetral de NVIDIA Jetson: manuales, especificaciones y tutoriales de cada producto de Juxi Technology, todo en un solo lugar y con acceso directo a la tienda oficial.</p>

<p class="hub-cta">
  <a href="https://juxitechnology.taobao.com" target="_blank" rel="noopener" class="hero-btn taobao">🛒 Tienda Taobao</a>
  <a href="https://www.juxitech.com/es/?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=hero-store" target="_blank" rel="noopener" class="hero-btn shop">🛍️ Tienda oficial</a>
</p>

<nav class="hub-side">
  <span class="hub-side-title">Índice</span>
  <button class="hub-side-btn active" aria-pressed="true" data-filter="all" @click="applyFilter('all')">Todos</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="robot" @click="applyFilter('robot')">Sistemas robóticos</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="compute-vision" @click="applyFilter('compute-vision')">Cómputo de IA y visión</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="sensor" @click="applyFilter('sensor')">Sensores y posicionamiento</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="accessory" @click="applyFilter('accessory')">Accesorios y herramientas</button>
</nav>

<p class="hub-filters">
  <button class="hub-chip active" aria-pressed="true" data-filter="all" @click="applyFilter('all')">Todos</button>
  <button class="hub-chip" aria-pressed="false" data-filter="robot" @click="applyFilter('robot')">Sistemas robóticos</button>
  <button class="hub-chip" aria-pressed="false" data-filter="compute-vision" @click="applyFilter('compute-vision')">Cómputo de IA y visión</button>
  <button class="hub-chip" aria-pressed="false" data-filter="sensor" @click="applyFilter('sensor')">Sensores y posicionamiento</button>
  <button class="hub-chip" aria-pressed="false" data-filter="accessory" @click="applyFilter('accessory')">Accesorios y herramientas</button>
</p>

## Sistemas robóticos

<div class="product-grid">
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/so-arm101')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101.webp')" :srcset="withBase('/images/categories/SO-ARM101-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de desarrollo SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Kit de desarrollo SO-ARM101</span>
      <p class="pc-desc">Brazo robótico open source de 6 DOF; ecosistema LeRobot nativo, todo en uno, para teleoperación, recolección de datos y aprendizaje por imitación.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/so-arm101-developers-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/so-arm101-7dof')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101-7DOF.webp')" :srcset="withBase('/images/categories/SO-ARM101-7DOF-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101-7DOF.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Brazo robótico SO-ARM101 de 7 ejes" loading="lazy" decoding="async">
      <span class="pc-title">Brazo robótico SO-ARM101 de 7 ejes</span>
      <p class="pc-desc">El clásico brazo de 6 ejes más una rotación de muñeca de 90°; servos de bus de 12V, ensamblado de fábrica y serie de tutoriales completa.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/so-arm101-open-source-7-dof-robotic-arm?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101-7dof" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/amazinghand')" class="pc-link">
      <img :src="withBase('/images/categories/AmazingHand.webp')" :srcset="withBase('/images/categories/AmazingHand-400.webp') + ' 400w, ' + withBase('/images/categories/AmazingHand.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Mano diestra AmazingHand" loading="lazy" decoding="async">
      <span class="pc-title">Mano diestra AmazingHand</span>
      <p class="pc-desc">Mano diestra open source de 4 dedos: control por bus TTL y CAD abierto, diseñada para la investigación en IA corporizada y HRI.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/amazinghand?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=amazinghand" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/xlerobot')" class="pc-link">
      <img :src="withBase('/images/categories/XLeRobot.webp')" :srcset="withBase('/images/categories/XLeRobot-400.webp') + ' 400w, ' + withBase('/images/categories/XLeRobot.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Robot móvil de dos brazos XLeRobot" loading="lazy" decoding="async">
      <span class="pc-title">Robot móvil de dos brazos XLeRobot</span>
      <p class="pc-desc">Robot móvil de dos brazos: dos SO-ARM101 sobre un chasis omnidireccional; disponible como kit ensamblado o kit de piezas, totalmente compatible con el ecosistema LeRobot.</p>
    </a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/lekiwi')" class="pc-link">
      <img :src="withBase('/images/categories/Lekiwi.webp')" :srcset="withBase('/images/categories/Lekiwi-400.webp') + ' 400w, ' + withBase('/images/categories/Lekiwi.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Robot móvil de inteligencia corporizada Lekiwi" loading="lazy" decoding="async">
      <span class="pc-title">Robot móvil de inteligencia corporizada Lekiwi</span>
      <p class="pc-desc">Plataforma móvil de IA corporizada con gran relación calidad-precio: base omnidireccional + brazo robótico educativo, la opción económica para iniciarse en LeRobot.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/lekiwi-embodied-intelligence-mobile-robotic-car?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=lekiwi" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/tpu-flexible-gripper')" class="pc-link">
      <img :src="withBase('/images/categories/TPU-Gripper.webp')" :srcset="withBase('/images/categories/TPU-Gripper-400.webp') + ' 400w, ' + withBase('/images/categories/TPU-Gripper.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Pinza flexible TPU SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Pinza flexible TPU SO-ARM101</span>
      <p class="pc-desc">Pinza flexible de TPU para agarrar con seguridad objetos irregulares y frágiles, con cámara opcional montada en el brazo.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/so-arm101-tpu-flexible-gripper?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=tpu-flexible-gripper" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/robot-vision-kit')" class="pc-link">
      <img :src="withBase('/images/categories/Robot-Vision-Kit.webp')" :srcset="withBase('/images/categories/Robot-Vision-Kit-400.webp') + ' 400w, ' + withBase('/images/categories/Robot-Vision-Kit.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de visión de brazo robótico SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Kit de visión de brazo robótico SO-ARM101</span>
      <p class="pc-desc">Montaje de cámara en muñeca, lateral o cenital, con enfoque fijo a 60FPS o autofoco con zoom; compatible con ACT, SmolVLA, Pi0 y GR00T.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/so-arm101-wrist-camera-mount?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=robot-vision-kit" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/overhead-camera-mount')" class="pc-link">
      <img :src="withBase('/images/categories/Overhead-Camera-Mount.webp')" :srcset="withBase('/images/categories/Overhead-Camera-Mount-400.webp') + ' 400w, ' + withBase('/images/categories/Overhead-Camera-Mount.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Soporte de cámara superior SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Soporte de cámara superior SO-ARM101</span>
      <p class="pc-desc">Soporte cenital para captura de datos, compatible con RealSense: elimina puntos ciegos en el entrenamiento visual del brazo robótico.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/overhead-camera-mount-for-so-arm100-so-arm101-realsense-compatible?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=overhead-camera-mount" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/servo-driver-board')" class="pc-link">
      <img :src="withBase('/images/categories/Servo-Driver-Board.webp')" :srcset="withBase('/images/categories/Servo-Driver-Board-400.webp') + ' 400w, ' + withBase('/images/categories/Servo-Driver-Board.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Placa driver de servos de bus JUXI" loading="lazy" decoding="async">
      <span class="pc-title">Placa driver de servos de bus JUXI</span>
      <p class="pc-desc">Controla hasta 253 servos en un solo bus; Type-C plug-and-play, diseñada específicamente para LeRobot SO-ARM.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/bus-servo-driver-board?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=servo-driver-board" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/pincopen')" class="pc-link">
      <img :src="withBase('/images/categories/PincOpen.webp')" :srcset="withBase('/images/categories/PincOpen-400.webp') + ' 400w, ' + withBase('/images/categories/PincOpen.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Pinza paralela de código abierto PincOpen" loading="lazy" decoding="async">
      <span class="pc-title">Pinza paralela de código abierto PincOpen</span>
      <p class="pc-desc">PincOpen: pinza paralela de código abierto— ¡haciendo accesible el agarre robótico para todos!</p>
    </a>
    <a href="https://www.juxitech.com/es/products/pincopen-open-source-parallel-gripper?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=pincopen" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/es/products/so-arm101-amazinghand')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101-AmazingHand.webp')" :srcset="withBase('/images/categories/SO-ARM101-AmazingHand-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101-AmazingHand.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Brazo robótico SO-ARM101 y AmazingHand con mano diestra de código abierto" loading="lazy" decoding="async">
      <span class="pc-title">Brazo robótico SO-ARM101 y AmazingHand con mano diestra de código abierto</span>
      <p class="pc-desc">El SO-ARM101 y AmazingHand es una plataforma completa de IA encarnada de código abierto que combina el brazo robótico de 6 ejes SO-ARM101 con la mano diestra de cuatro dedos y 8 grados de libertad…</p>
    </a>
    <a href="https://www.juxitech.com/es/products/so-arm101-amazinghand-open-source-dexterous-hand-robotic-arm?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101-amazinghand" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
</div>

## Cómputo de IA y visión

<div class="product-grid">
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/jetson-agx-orin-devkit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-AGX-Orin.webp')" :srcset="withBase('/images/categories/Jetson-AGX-Orin-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-AGX-Orin.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de desarrollo Jetson AGX Orin (64GB)" loading="lazy" decoding="async">
      <span class="pc-title">Kit de desarrollo Jetson AGX Orin (64GB)</span>
      <p class="pc-desc">Kit insignia de IA perimetral con 275 TOPS; flasheado de fábrica y listo para usar, con el conjunto completo de documentación de JetPack 7.2.</p>
    </a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/jetson-orin-nano-devkit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-Nano.webp')" :srcset="withBase('/images/categories/Jetson-Orin-Nano-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-Nano.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de desarrollo Jetson Orin Nano Super (8GB)" loading="lazy" decoding="async">
      <span class="pc-title">Kit de desarrollo Jetson Orin Nano Super (8GB)</span>
      <p class="pc-desc">IA perimetral de nivel de entrada con 67 TOPS y 8GB de memoria unificada; documentación de todo el proceso, desde el primer flasheo hasta la IA agéntica.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/nvidia-jetson-orin-nano-super-development-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-nano-devkit" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/jetson-orin-nx-super-kit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-NX.webp')" :srcset="withBase('/images/categories/Jetson-Orin-NX-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-NX.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de desarrollo Jetson Orin NX Super" loading="lazy" decoding="async">
      <span class="pc-title">Kit de desarrollo Jetson Orin NX Super</span>
      <p class="pc-desc">Plataforma de IA perimetral de 117/157 TOPS con Ubuntu 22.04 y SSD NVMe de 256GB preinstalados; lista para entrenar modelos desde el primer día.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/nvidia-jetson-orin-nx-super-developer-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-nx-super-kit" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/realsense-depth-camera')" class="pc-link">
      <img :src="withBase('/images/categories/RealSense-D435i.webp')" :srcset="withBase('/images/categories/RealSense-D435i-400.webp') + ' 400w, ' + withBase('/images/categories/RealSense-D435i.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Cámara de profundidad 3D RealSense" loading="lazy" decoding="async">
      <span class="pc-title">Cámara de profundidad 3D RealSense</span>
      <p class="pc-desc">Elige entre D435i, D405 o D405CB: visión de profundidad de alta precisión para XLeRobot y SO-ARM101.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/3d-realsense-depth-camera?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=realsense-depth-camera" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/esp32-s3-wifi-module')" class="pc-link">
      <img :src="withBase('/images/categories/ESP32-NanoCam.webp')" :srcset="withBase('/images/categories/ESP32-NanoCam-400.webp') + ' 400w, ' + withBase('/images/categories/ESP32-NanoCam.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo de vídeo WiFi ESP32-S3" loading="lazy" decoding="async">
      <span class="pc-title">Módulo de vídeo WiFi ESP32-S3</span>
      <p class="pc-desc">Transmisión de vídeo WiFi en tiempo real con 2MP y 8 modos de visión IA integrados; la vista en primera persona ligera para cualquier robot.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/esp32-s3-wifi-video-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=esp32-s3-wifi-module" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/imx219-csi-camera')" class="pc-link">
      <img :src="withBase('/images/categories/CSI-Camera.webp')" :srcset="withBase('/images/categories/CSI-Camera-400.webp') + ' 400w, ' + withBase('/images/categories/CSI-Camera.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Cámara CSI IMX219 79°" loading="lazy" decoding="async">
      <span class="pc-title">Cámara CSI IMX219 79°</span>
      <p class="pc-desc">Interfaz CSI nativa que conecta directamente con el Jetson; FOV de 77° y baja latencia: la lente con mejor relación calidad-precio para visión en el borde.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/79-imx219-csi-camera?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=imx219-csi-camera" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/es/products/usb-auto-focus-camera')" class="pc-link">
      <img :src="withBase('/images/categories/USB-AutoFocus-Camera.webp')" :srcset="withBase('/images/categories/USB-AutoFocus-Camera-400.webp') + ' 400w, ' + withBase('/images/categories/USB-AutoFocus-Camera.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Cámara USB con enfoque automático" loading="lazy" decoding="async">
      <span class="pc-title">Cámara USB con enfoque automático</span>
      <p class="pc-desc">Cámara de 1080P con gran angular de 86° y sin controladores; plug-and-play en Windows, Linux, Jetson y Raspberry Pi.</p>
    </a>
  </div>
</div>

## Sensores y posicionamiento

<div class="product-grid">
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/es/products/imu-module')" class="pc-link">
      <img :src="withBase('/images/categories/IMU.webp')" :srcset="withBase('/images/categories/IMU-400.webp') + ' 400w, ' + withBase('/images/categories/IMU.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo IMU inercial de alta precisión" loading="lazy" decoding="async">
      <span class="pc-title">Módulo IMU inercial de alta precisión</span>
      <p class="pc-desc">Cálculo de actitud a 100Hz, opciones de 6/9/10 ejes y comunicación dual IIC + puerto serie; integración con ROS lista para usar.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/imu-module-ahrs-attitude-and-heading-angle-sensor?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=imu-module" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/es/products/gps-beidou-module')" class="pc-link">
      <img :src="withBase('/images/categories/GPS.webp')" :srcset="withBase('/images/categories/GPS-400.webp') + ' 400w, ' + withBase('/images/categories/GPS.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo de posicionamiento GNSS GPS y Beidou" loading="lazy" decoding="async">
      <span class="pc-title">Módulo de posicionamiento GNSS GPS y Beidou</span>
      <p class="pc-desc">Posicionamiento conjunto de cuatro constelaciones con precisión de 2.5 m y compatibilidad con ROS: la opción de entrada para localizar robots en exteriores.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/gps-beidou-gnss-positioning-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=gps-beidou-module" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/es/products/heart-rate-spo2')" class="pc-link">
      <img :src="withBase('/images/categories/Heart-Rate-SpO2.webp')" :srcset="withBase('/images/categories/Heart-Rate-SpO2-400.webp') + ' 400w, ' + withBase('/images/categories/Heart-Rate-SpO2.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo sensor de frecuencia cardíaca y SpO2" loading="lazy" decoding="async">
      <span class="pc-title">Módulo sensor de frecuencia cardíaca y SpO2</span>
      <p class="pc-desc">Módulo sensor de frecuencia cardíaca y SpO2 — Detección de alta precisión | Salida directa de frecuencia cardíaca y SpO2 | Compatible con múltiples plataformas</p>
    </a>
    <a href="https://www.juxitech.com/es/products/heart-rate-spo2-sensor-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=heart-rate-spo2" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
</div>

## Accesorios y herramientas

<div class="product-grid">
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/ai-voice-module')" class="pc-link">
      <img :src="withBase('/images/categories/AI-Voice-Module.webp')" :srcset="withBase('/images/categories/AI-Voice-Module-400.webp') + ' 400w, ' + withBase('/images/categories/AI-Voice-Module.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo de interacción de voz IA" loading="lazy" decoding="async">
      <span class="pc-title">Módulo de interacción de voz IA</span>
      <p class="pc-desc">Más de 110 comandos sin conexión y un 99% de reconocimiento en 5 m; conexión por puerto serie o IIC a Arduino, Jetson y Raspberry Pi.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/ai-voice-recognition-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=ai-voice-module" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/kws-voice-module')" class="pc-link">
      <img :src="withBase('/images/categories/KWS-Voice-Module.webp')" :srcset="withBase('/images/categories/KWS-Voice-Module-400.webp') + ' 400w, ' + withBase('/images/categories/KWS-Voice-Module.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Módulo de interacción por voz KWS" loading="lazy" decoding="async">
      <span class="pc-title">Módulo de interacción por voz KWS</span>
      <p class="pc-desc">Reconocimiento de palabras de activación en chino e inglés con firmware open source; salida por puerto serie y visualización en RViz2.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/usb-kws-voice-interaction-module-english-translation-for-independent-station?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=kws-voice-module" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/usb-sound-card')" class="pc-link">
      <img :src="withBase('/images/categories/AI_SoundCard.webp')" :srcset="withBase('/images/categories/AI_SoundCard-400.webp') + ' 400w, ' + withBase('/images/categories/AI_SoundCard.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Tarjeta de sonido USB sin controladores" loading="lazy" decoding="async">
      <span class="pc-title">Tarjeta de sonido USB sin controladores</span>
      <p class="pc-desc">Tarjeta de sonido sin controladores con micrófono y altavoz integrados; la pieza que faltaba para la interacción por voz con Raspberry Pi/Jetson.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/usb-2-0-driver-free-sound-card-onboard-mic-speaker-for-ai-voice-interaction?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=usb-sound-card" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/2dof-gimbal')" class="pc-link">
      <img :src="withBase('/images/categories/2DOF-Gimbal.webp')" :srcset="withBase('/images/categories/2DOF-Gimbal-400.webp') + ' 400w, ' + withBase('/images/categories/2DOF-Gimbal.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Unidad pan-tilt de servo de 2 GDL" loading="lazy" decoding="async">
      <span class="pc-title">Unidad pan-tilt de servo de 2 GDL</span>
      <p class="pc-desc">Unidad pan-tilt de dos ejes con cámara de 2MP; seguimiento de color, detección de rostros y seguimiento automático, todo en Python puro.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/2-dof-servo-pan-tilt-unit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=2dof-gimbal" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/4k-hdmi-capture')" class="pc-link">
      <img :src="withBase('/images/categories/4K-HDMI-Capture.webp')" :srcset="withBase('/images/categories/4K-HDMI-Capture-400.webp') + ' 400w, ' + withBase('/images/categories/4K-HDMI-Capture.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Tarjeta de captura HDMI 4K" loading="lazy" decoding="async">
      <span class="pc-title">Tarjeta de captura HDMI 4K</span>
      <p class="pc-desc">Captura 4K por HDMI/DP con conexión USB directa: streaming en vivo, grabación de pantalla y retorno de datos de visión.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/4k-hd-hdmi-capture-card?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=4k-hdmi-capture" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/feetech-servo')" class="pc-link">
      <img :src="withBase('/images/categories/Feetech-Servo.webp')" :srcset="withBase('/images/categories/Feetech-Servo-400.webp') + ' 400w, ' + withBase('/images/categories/Feetech-Servo.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Servos de bus Feetech (SCS0009 / STS3215)" loading="lazy" decoding="async">
      <span class="pc-title">Servos de bus Feetech (SCS0009 / STS3215)</span>
      <p class="pc-desc">Servos de bus SCS0009 y STS3215 con versiones de encoder magnético o potenciómetro y herramientas de depuración para PC.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/feetech-serial-bus-servo-sts3215-scs0009?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=feetech-servo" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/kvm-switch')" class="pc-link">
      <img :src="withBase('/images/categories/KVM-Switch.webp')" :srcset="withBase('/images/categories/KVM-Switch-400.webp') + ' 400w, ' + withBase('/images/categories/KVM-Switch.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Conmutador KVM 4 en 1" loading="lazy" decoding="async">
      <span class="pc-title">Conmutador KVM 4 en 1</span>
      <p class="pc-desc">Conmutador KVM 4 en 1 con puerto serie TTL y expansión Bluetooth; cambio de varios dispositivos con un clic, la herramienta de eficiencia para la mesa de depuración de robots.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/4-in-1-kvm-switch-hub-ttl-serial-bluetooth-docking-station?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=kvm-switch" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/jetson-orin-radiator')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-Radiator.webp')" :srcset="withBase('/images/categories/Jetson-Orin-Radiator-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-Radiator.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Radiador Jetson Orin" loading="lazy" decoding="async">
      <span class="pc-title">Radiador Jetson Orin</span>
      <p class="pc-desc">El Jetson Orin Radiator es una solución de refrigeración totalmente metálica de alto rendimiento, diseñada específicamente para los kits de desarrollo NVIDIA Jetson Orin NX SUPER y Jetson Orin…</p>
    </a>
    <a href="https://www.juxitech.com/es/products/jetson-orin-radiator?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-radiator" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/es/products/feetech-scs0009-servo')" class="pc-link">
      <img :src="withBase('/images/categories/Feetech-SCS0009.webp')" :srcset="withBase('/images/categories/Feetech-SCS0009-400.webp') + ' 400w, ' + withBase('/images/categories/Feetech-SCS0009.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Servomotor de bus serie FEETECH SCS0009" loading="lazy" decoding="async">
      <span class="pc-title">Servomotor de bus serie FEETECH SCS0009</span>
      <p class="pc-desc">Este servomotor de bus serie FEETECH SCS0009 es un actuador robótico adaptado a las manos hábiles de AmazingHand.</p>
    </a>
    <a href="https://www.juxitech.com/es/products/feetech-scs0009-serial-bus-servo?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=feetech-scs0009-servo" target="_blank" rel="noopener" class="pc-buy">Comprar</a>
  </div>
</div>

<script setup>
import { withBase } from 'vitepress'

// 分类筛选:纯 DOM 切换(卡片是静态内容,不参与 Vue 重渲染;无 JS 时默认全部可见)
function applyFilter(cat) {
  document.querySelectorAll('.hub-chip, .hub-side-btn').forEach((btn) => {
    const on = btn.dataset.filter === cat
    btn.classList.toggle('active', on)
    btn.setAttribute('aria-pressed', String(on))
  })
  let firstVisible = null
  document.querySelectorAll('.product-grid').forEach((grid) => {
    let any = false
    grid.querySelectorAll('.product-card').forEach((cardEl) => {
      const on = cat === 'all' || cardEl.dataset.cat === cat
      cardEl.style.display = on ? '' : 'none'
      if (on) any = true
    })
    grid.style.display = any ? '' : 'none'
    const h2 = grid.previousElementSibling
    if (h2 && h2.tagName === 'H2') {
      h2.style.display = any ? '' : 'none'
      if (any && !firstVisible) firstVisible = h2
    }
  })
  // 过滤后滚动到首个可见分区(标题自带 scroll-margin,不会被固定导航遮住)
  if (firstVisible) firstVisible.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style>

.vp-doc .hero-subtitle {
  font-size: 19px;
  line-height: 1.8;
  margin: 8px auto 8px;
  max-width: 780px;
  color: var(--vp-c-text-2);
  display: block;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  margin: 24px 0 48px 0;
}
.vp-doc .hub-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 18px 0 6px;
}
.hub-chip {
  padding: 6px 16px;
  border: 1px solid var(--vp-c-gutter);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.4;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}
.hub-chip:hover {
  border-color: #1e3a5f;
  color: var(--vp-c-text-1);
}
.hub-chip.active {
  background: #1e3a5f;
  border-color: #1e3a5f;
  color: #ffffff;
}
.product-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-gutter);
  border-radius: 12px;
  overflow: hidden;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  background: var(--vp-c-bg-soft);
}
/* 卡片内 a/p 元素样式须 .vp-doc 前缀:主题 .vp-doc a / .vp-doc p(0,1,1)会以
   品牌蓝+下划线,或 margin:16px 0(清掉左右间距)压过单类选择器(0,1,0) */
.vp-doc .pc-link {
  display: block;
  flex: 1;
  text-decoration: none;
  color: inherit;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: var(--vp-c-brand);
}
.product-card img {
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 14px 16px 0;
  background: var(--vp-c-bg);
}
.pc-title {
  display: block;
  font-weight: 700;
  font-size: 15px;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  margin: 12px 16px 8px;
}
.vp-doc .pc-desc {
  font-size: 13px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  margin: 0 16px 16px;
}
.vp-doc .pc-buy {
  align-self: center;
  margin: 0 16px 18px;
  padding: 7px 26px;
  border-radius: 6px;
  background: #1e3a5f;
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  transition: background-color 0.2s;
}
.vp-doc .pc-buy:hover {
  background: #152a45;
  color: #ffffff;
}
.vp-doc .hub-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin: 12px 0 2px;
}
/* 侧边分类目录:≥1280px 固定竖排导航(左缘空白区),窄屏隐藏并回落 chips 行 */
.vp-doc .hub-side {
  display: none;
}
.hub-side-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-2);
  padding: 0 12px 6px;
}
.hub-side-btn {
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 13.5px;
  line-height: 1.5;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}
.hub-side-btn:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.hub-side-btn.active {
  background: #1e3a5f;
  color: #ffffff;
}
@media (min-width: 1280px) {
  .vp-doc .hub-side {
    position: fixed;
    left: 40px;
    top: 150px;
    width: 184px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .vp-doc .hub-filters {
    display: none;
  }
}
@media (max-width: 767px) {
  .product-grid { grid-template-columns: 1fr; }
}
</style>
