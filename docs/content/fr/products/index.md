---
title: Produits — Bras robotiques, kits Jetson et capteurs
description: "Centre produits Juxi Technology — bras robotiques, mains, capteurs et accessoires"
keywords: ["Systèmes robotiques", "Calcul IA et vision", "Capteurs et positionnement", "Accessoires et outils", "bras robotique", "Jetson", "LeRobot"]
aside: false
sidebar: false
outline: false
prev: false
next: false
---

<!-- 本文件由 scripts/gen-products-index.mjs 生成,请勿手改(数据源:docs/.vitepress/products-data.mjs) -->

# Produits

<p class="hero-subtitle">Du bras robotique open source au calcul en périphérie NVIDIA Jetson : retrouvez ici manuels, spécifications et tutoriels pour chaque produit Juxi Technology, avec un accès direct à la boutique officielle.</p>

<p class="hub-cta">
  <a href="https://juxitechnology.taobao.com" target="_blank" rel="noopener" class="hero-btn taobao">🛒 Boutique Taobao</a>
  <a href="https://www.juxitech.com/fr/?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=hero-store" target="_blank" rel="noopener" class="hero-btn shop">🛍️ Boutique officielle</a>
</p>

<nav class="hub-side">
  <span class="hub-side-title">Sommaire</span>
  <button class="hub-side-btn active" aria-pressed="true" data-filter="all" @click="applyFilter('all')">Tous</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="robot" @click="applyFilter('robot')">Systèmes robotiques</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="compute-vision" @click="applyFilter('compute-vision')">Calcul IA et vision</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="sensor" @click="applyFilter('sensor')">Capteurs et positionnement</button>
  <button class="hub-side-btn" aria-pressed="false" data-filter="accessory" @click="applyFilter('accessory')">Accessoires et outils</button>
</nav>

<p class="hub-filters">
  <button class="hub-chip active" aria-pressed="true" data-filter="all" @click="applyFilter('all')">Tous</button>
  <button class="hub-chip" aria-pressed="false" data-filter="robot" @click="applyFilter('robot')">Systèmes robotiques</button>
  <button class="hub-chip" aria-pressed="false" data-filter="compute-vision" @click="applyFilter('compute-vision')">Calcul IA et vision</button>
  <button class="hub-chip" aria-pressed="false" data-filter="sensor" @click="applyFilter('sensor')">Capteurs et positionnement</button>
  <button class="hub-chip" aria-pressed="false" data-filter="accessory" @click="applyFilter('accessory')">Accessoires et outils</button>
</p>

## Systèmes robotiques

<div class="product-grid">
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/so-arm101')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101.webp')" :srcset="withBase('/images/categories/SO-ARM101-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de développement SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Kit de développement SO-ARM101</span>
      <p class="pc-desc">Bras robotique open source à 6 degrés de liberté ; l'incontournable de l'écosystème LeRobot pour la téléopération, la collecte de données et l'apprentissage par imitation.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/so-arm101-developers-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/so-arm101-7dof')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101-7DOF.webp')" :srcset="withBase('/images/categories/SO-ARM101-7DOF-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101-7DOF.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Bras robotique SO-ARM101 à 7 axes" loading="lazy" decoding="async">
      <span class="pc-title">Bras robotique SO-ARM101 à 7 axes</span>
      <p class="pc-desc">Le classique 6 axes, complété par une rotation de poignet à 90° ; servos à bus 12V, pré-assemblé en usine, série de tutoriels complète.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/so-arm101-open-source-7-dof-robotic-arm?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101-7dof" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/amazinghand')" class="pc-link">
      <img :src="withBase('/images/categories/AmazingHand.webp')" :srcset="withBase('/images/categories/AmazingHand-400.webp') + ' 400w, ' + withBase('/images/categories/AmazingHand.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Main dexterous AmazingHand" loading="lazy" decoding="async">
      <span class="pc-title">Main dexterous AmazingHand</span>
      <p class="pc-desc">Main dextre open source à 4 doigts : contrôle par bus TTL et CAO ouverte, conçue pour la recherche en IA incarnée et en interaction humain-robot.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/amazinghand?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=amazinghand" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/xlerobot')" class="pc-link">
      <img :src="withBase('/images/categories/XLeRobot.webp')" :srcset="withBase('/images/categories/XLeRobot-400.webp') + ' 400w, ' + withBase('/images/categories/XLeRobot.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Robot mobile à deux bras XLeRobot" loading="lazy" decoding="async">
      <span class="pc-title">Robot mobile à deux bras XLeRobot</span>
      <p class="pc-desc">Robot mobile à deux bras : deux bras SO-ARM101 sur base omnidirectionnelle ; disponible assemblé ou en kit, entièrement compatible avec l'écosystème LeRobot.</p>
    </a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/lekiwi')" class="pc-link">
      <img :src="withBase('/images/categories/Lekiwi.webp')" :srcset="withBase('/images/categories/Lekiwi-400.webp') + ' 400w, ' + withBase('/images/categories/Lekiwi.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Robot mobile à intelligence incarnée Lekiwi" loading="lazy" decoding="async">
      <span class="pc-title">Robot mobile à intelligence incarnée Lekiwi</span>
      <p class="pc-desc">Plateforme mobile d'IA incarnée abordable : base omnidirectionnelle et bras pédagogique — la passerelle économique vers LeRobot.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/lekiwi-embodied-intelligence-mobile-robotic-car?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=lekiwi" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/tpu-flexible-gripper')" class="pc-link">
      <img :src="withBase('/images/categories/TPU-Gripper.webp')" :srcset="withBase('/images/categories/TPU-Gripper-400.webp') + ' 400w, ' + withBase('/images/categories/TPU-Gripper.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Pince flexible en TPU SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Pince flexible en TPU SO-ARM101</span>
      <p class="pc-desc">Pince souple en TPU pour manipuler en toute sécurité les objets irréguliers et fragiles, avec caméra montée sur le bras en option.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/so-arm101-tpu-flexible-gripper?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=tpu-flexible-gripper" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/robot-vision-kit')" class="pc-link">
      <img :src="withBase('/images/categories/Robot-Vision-Kit.webp')" :srcset="withBase('/images/categories/Robot-Vision-Kit-400.webp') + ' 400w, ' + withBase('/images/categories/Robot-Vision-Kit.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit vision bras robotique SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Kit vision bras robotique SO-ARM101</span>
      <p class="pc-desc">Trois points de montage — poignet, latéral ou aérien — avec option 60 FPS à focale fixe ou zoom autofocus ; compatible avec ACT, SmolVLA, Pi0 et GR00T.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/so-arm101-wrist-camera-mount?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=robot-vision-kit" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/overhead-camera-mount')" class="pc-link">
      <img :src="withBase('/images/categories/Overhead-Camera-Mount.webp')" :srcset="withBase('/images/categories/Overhead-Camera-Mount-400.webp') + ' 400w, ' + withBase('/images/categories/Overhead-Camera-Mount.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Support caméra aérienne SO-ARM101" loading="lazy" decoding="async">
      <span class="pc-title">Support caméra aérienne SO-ARM101</span>
      <p class="pc-desc">Support de collecte de données en vue aérienne, compatible RealSense : comblez les angles morts de l'entraînement visuel du bras robotique.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/overhead-camera-mount-for-so-arm100-so-arm101-realsense-compatible?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=overhead-camera-mount" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/servo-driver-board')" class="pc-link">
      <img :src="withBase('/images/categories/Servo-Driver-Board.webp')" :srcset="withBase('/images/categories/Servo-Driver-Board-400.webp') + ' 400w, ' + withBase('/images/categories/Servo-Driver-Board.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Carte driver de servos bus JUXI" loading="lazy" decoding="async">
      <span class="pc-title">Carte driver de servos bus JUXI</span>
      <p class="pc-desc">Carte driver qui pilote jusqu'à 253 servos sur un seul bus ; plug-and-play en Type-C, conçue spécialement pour le SO-ARM de LeRobot.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/bus-servo-driver-board?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=servo-driver-board" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/pincopen')" class="pc-link">
      <img :src="withBase('/images/categories/PincOpen.webp')" :srcset="withBase('/images/categories/PincOpen-400.webp') + ' 400w, ' + withBase('/images/categories/PincOpen.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Préhenseur parallèle open source PincOpen" loading="lazy" decoding="async">
      <span class="pc-title">Préhenseur parallèle open source PincOpen</span>
      <p class="pc-desc">PincOpen : Pince parallèle open-source — pour rendre la préhension robotique accessible à tous !</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/pincopen-open-source-parallel-gripper?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=pincopen" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="robot">
    <a :href="withBase('/fr/products/so-arm101-amazinghand')" class="pc-link">
      <img :src="withBase('/images/categories/SO-ARM101-AmazingHand.webp')" :srcset="withBase('/images/categories/SO-ARM101-AmazingHand-400.webp') + ' 400w, ' + withBase('/images/categories/SO-ARM101-AmazingHand.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Bras robotique avec main dextre open source SO-ARM101 & AmazingHand" loading="lazy" decoding="async">
      <span class="pc-title">Bras robotique avec main dextre open source SO-ARM101 & AmazingHand</span>
      <p class="pc-desc">Le SO-ARM101 & AmazingHand est une plateforme d'IA incarnée open-source complète qui associe le bras robotique 6 axes SO-ARM101 à la main dextre à quatre doigts AmazingHand (8 degrés de liberté).</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/so-arm101-amazinghand-open-source-dexterous-hand-robotic-arm?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=so-arm101-amazinghand" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
</div>

## Calcul IA et vision

<div class="product-grid">
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/jetson-agx-orin-devkit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-AGX-Orin.webp')" :srcset="withBase('/images/categories/Jetson-AGX-Orin-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-AGX-Orin.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de développement Jetson AGX Orin (64GB)" loading="lazy" decoding="async">
      <span class="pc-title">Kit de développement Jetson AGX Orin (64GB)</span>
      <p class="pc-desc">Kit d'IA en périphérie haut de gamme à 275 TOPS ; préflashé et prêt à l'emploi, avec la documentation complète JetPack 7.2.</p>
    </a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/jetson-orin-nano-devkit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-Nano.webp')" :srcset="withBase('/images/categories/Jetson-Orin-Nano-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-Nano.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de développement Jetson Orin Nano Super (8GB)" loading="lazy" decoding="async">
      <span class="pc-title">Kit de développement Jetson Orin Nano Super (8GB)</span>
      <p class="pc-desc">IA en périphérie d'entrée de gamme à 67 TOPS, 8 GB de mémoire unifiée ; une documentation complète, du premier flashage à l'IA agentique.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/nvidia-jetson-orin-nano-super-development-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-nano-devkit" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/jetson-orin-nx-super-kit')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-NX.webp')" :srcset="withBase('/images/categories/Jetson-Orin-NX-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-NX.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Kit de développement Jetson Orin NX Super" loading="lazy" decoding="async">
      <span class="pc-title">Kit de développement Jetson Orin NX Super</span>
      <p class="pc-desc">Plateforme d'IA en périphérie à 117/157 TOPS, préinstallée avec Ubuntu 22.04 et un SSD NVMe de 256 GB ; entraînez de grands modèles dès le premier jour.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/nvidia-jetson-orin-nx-super-developer-kit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-nx-super-kit" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/realsense-depth-camera')" class="pc-link">
      <img :src="withBase('/images/categories/RealSense-D435i.webp')" :srcset="withBase('/images/categories/RealSense-D435i-400.webp') + ' 400w, ' + withBase('/images/categories/RealSense-D435i.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Caméra de profondeur 3D RealSense" loading="lazy" decoding="async">
      <span class="pc-title">Caméra de profondeur 3D RealSense</span>
      <p class="pc-desc">Choisissez entre D435i, D405 et D405CB ; une vision de profondeur haute précision pour XLeRobot et SO-ARM101.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/3d-realsense-depth-camera?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=realsense-depth-camera" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/esp32-s3-wifi-module')" class="pc-link">
      <img :src="withBase('/images/categories/ESP32-NanoCam.webp')" :srcset="withBase('/images/categories/ESP32-NanoCam-400.webp') + ' 400w, ' + withBase('/images/categories/ESP32-NanoCam.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module vidéo WiFi ESP32-S3" loading="lazy" decoding="async">
      <span class="pc-title">Module vidéo WiFi ESP32-S3</span>
      <p class="pc-desc">Flux vidéo WiFi en direct en 2 MP avec 8 modes de vision IA embarqués ; une vue à la première personne légère pour n'importe quel robot.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/esp32-s3-wifi-video-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=esp32-s3-wifi-module" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/imx219-csi-camera')" class="pc-link">
      <img :src="withBase('/images/categories/CSI-Camera.webp')" :srcset="withBase('/images/categories/CSI-Camera-400.webp') + ' 400w, ' + withBase('/images/categories/CSI-Camera.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Caméra CSI IMX219 79°" loading="lazy" decoding="async">
      <span class="pc-title">Caméra CSI IMX219 79°</span>
      <p class="pc-desc">Interface CSI native en direct sur Jetson ; 77° de champ de vision, faible latence — l'objectif au meilleur rapport qualité-prix pour la vision en périphérie.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/79-imx219-csi-camera?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=imx219-csi-camera" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="compute-vision">
    <a :href="withBase('/fr/products/usb-auto-focus-camera')" class="pc-link">
      <img :src="withBase('/images/categories/USB-AutoFocus-Camera.webp')" :srcset="withBase('/images/categories/USB-AutoFocus-Camera-400.webp') + ' 400w, ' + withBase('/images/categories/USB-AutoFocus-Camera.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Caméra USB à autofocus" loading="lazy" decoding="async">
      <span class="pc-title">Caméra USB à autofocus</span>
      <p class="pc-desc">1080P, grand-angle 86°, sans pilote ; plug-and-play sous Windows, Linux, Jetson et Raspberry Pi.</p>
    </a>
  </div>
</div>

## Capteurs et positionnement

<div class="product-grid">
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/fr/products/imu-module')" class="pc-link">
      <img :src="withBase('/images/categories/IMU.webp')" :srcset="withBase('/images/categories/IMU-400.webp') + ' 400w, ' + withBase('/images/categories/IMU.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module IMU inertiel de haute précision" loading="lazy" decoding="async">
      <span class="pc-title">Module IMU inertiel de haute précision</span>
      <p class="pc-desc">Estimation d'attitude à 100 Hz, versions 6/9/10 axes, IIC + UART ; intégration ROS prête à l'emploi.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/imu-module-ahrs-attitude-and-heading-angle-sensor?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=imu-module" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/fr/products/gps-beidou-module')" class="pc-link">
      <img :src="withBase('/images/categories/GPS.webp')" :srcset="withBase('/images/categories/GPS-400.webp') + ' 400w, ' + withBase('/images/categories/GPS.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module de positionnement GNSS GPS & Beidou" loading="lazy" decoding="async">
      <span class="pc-title">Module de positionnement GNSS GPS & Beidou</span>
      <p class="pc-desc">Positionnement combinant quatre constellations à 2.5 m de précision, prêt pour ROS ; la référence d'entrée de gamme pour la localisation des robots en extérieur.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/gps-beidou-gnss-positioning-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=gps-beidou-module" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="sensor">
    <a :href="withBase('/fr/products/heart-rate-spo2')" class="pc-link">
      <img :src="withBase('/images/categories/Heart-Rate-SpO2.webp')" :srcset="withBase('/images/categories/Heart-Rate-SpO2-400.webp') + ' 400w, ' + withBase('/images/categories/Heart-Rate-SpO2.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module capteur de fréquence cardiaque et SpO2" loading="lazy" decoding="async">
      <span class="pc-title">Module capteur de fréquence cardiaque et SpO2</span>
      <p class="pc-desc">Module capteur de fréquence cardiaque & SpO2 — Détection haute précision | Sortie directe fréquence cardiaque & SpO2 | Compatible multi-plateformes</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/heart-rate-spo2-sensor-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=heart-rate-spo2" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
</div>

## Accessoires et outils

<div class="product-grid">
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/ai-voice-module')" class="pc-link">
      <img :src="withBase('/images/categories/AI-Voice-Module.webp')" :srcset="withBase('/images/categories/AI-Voice-Module-400.webp') + ' 400w, ' + withBase('/images/categories/AI-Voice-Module.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module d'interaction vocale IA" loading="lazy" decoding="async">
      <span class="pc-title">Module d'interaction vocale IA</span>
      <p class="pc-desc">Plus de 110 commandes hors ligne, 99 % de reconnaissance à moins de 5 m ; connexion série/IIC vers Arduino, Jetson et Raspberry Pi.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/ai-voice-recognition-module?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=ai-voice-module" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/kws-voice-module')" class="pc-link">
      <img :src="withBase('/images/categories/KWS-Voice-Module.webp')" :srcset="withBase('/images/categories/KWS-Voice-Module-400.webp') + ' 400w, ' + withBase('/images/categories/KWS-Voice-Module.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Module d'interaction vocale KWS" loading="lazy" decoding="async">
      <span class="pc-title">Module d'interaction vocale KWS</span>
      <p class="pc-desc">Reconnaissance de mots de réveil en chinois et en anglais, firmware open source ; sortie UART et visualisation RViz2.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/usb-kws-voice-interaction-module-english-translation-for-independent-station?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=kws-voice-module" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/usb-sound-card')" class="pc-link">
      <img :src="withBase('/images/categories/AI_SoundCard.webp')" :srcset="withBase('/images/categories/AI_SoundCard-400.webp') + ' 400w, ' + withBase('/images/categories/AI_SoundCard.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Carte son USB sans pilote" loading="lazy" decoding="async">
      <span class="pc-title">Carte son USB sans pilote</span>
      <p class="pc-desc">Carte son sans pilote avec micro et haut-parleur intégrés ; la pièce manquante pour l'interaction vocale du Raspberry Pi et du Jetson.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/usb-2-0-driver-free-sound-card-onboard-mic-speaker-for-ai-voice-interaction?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=usb-sound-card" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/2dof-gimbal')" class="pc-link">
      <img :src="withBase('/images/categories/2DOF-Gimbal.webp')" :srcset="withBase('/images/categories/2DOF-Gimbal-400.webp') + ' 400w, ' + withBase('/images/categories/2DOF-Gimbal.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Unité pan-tilt servo 2 DDL" loading="lazy" decoding="async">
      <span class="pc-title">Unité pan-tilt servo 2 DDL</span>
      <p class="pc-desc">Unité pan-tilt à deux axes avec caméra 2 MP ; suivi de couleurs, détection de visages et suivi automatique, entièrement en Python.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/2-dof-servo-pan-tilt-unit?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=2dof-gimbal" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/4k-hdmi-capture')" class="pc-link">
      <img :src="withBase('/images/categories/4K-HDMI-Capture.webp')" :srcset="withBase('/images/categories/4K-HDMI-Capture-400.webp') + ' 400w, ' + withBase('/images/categories/4K-HDMI-Capture.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Carte de capture HDMI 4K" loading="lazy" decoding="async">
      <span class="pc-title">Carte de capture HDMI 4K</span>
      <p class="pc-desc">Capture 4K via HDMI/DP vers USB ; diffusion en direct, enregistrement d'écran et capture de données visuelles.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/4k-hd-hdmi-capture-card?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=4k-hdmi-capture" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/feetech-servo')" class="pc-link">
      <img :src="withBase('/images/categories/Feetech-Servo.webp')" :srcset="withBase('/images/categories/Feetech-Servo-400.webp') + ' 400w, ' + withBase('/images/categories/Feetech-Servo.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Servos bus Feetech (SCS0009 / STS3215)" loading="lazy" decoding="async">
      <span class="pc-title">Servos bus Feetech (SCS0009 / STS3215)</span>
      <p class="pc-desc">Servos bus SCS0009 et STS3215, versions à encodeur magnétique ou à potentiomètre, avec outils de débogage côté hôte.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/feetech-serial-bus-servo-sts3215-scs0009?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=feetech-servo" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/kvm-switch')" class="pc-link">
      <img :src="withBase('/images/categories/KVM-Switch.webp')" :srcset="withBase('/images/categories/KVM-Switch-400.webp') + ' 400w, ' + withBase('/images/categories/KVM-Switch.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Switch KVM 4-en-1" loading="lazy" decoding="async">
      <span class="pc-title">Switch KVM 4-en-1</span>
      <p class="pc-desc">Switch KVM 4-en-1 : port série TTL et extension Bluetooth, commutation multi-appareils en un clic — l'outil d'efficacité du poste de débogage robotique.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/4-in-1-kvm-switch-hub-ttl-serial-bluetooth-docking-station?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=kvm-switch" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/jetson-orin-radiator')" class="pc-link">
      <img :src="withBase('/images/categories/Jetson-Orin-Radiator.webp')" :srcset="withBase('/images/categories/Jetson-Orin-Radiator-400.webp') + ' 400w, ' + withBase('/images/categories/Jetson-Orin-Radiator.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Radiateur Jetson Orin" loading="lazy" decoding="async">
      <span class="pc-title">Radiateur Jetson Orin</span>
      <p class="pc-desc">Le dissipateur thermique Jetson Orin est une solution de refroidissement tout métal haute performance conçue spécifiquement pour les kits de développement NVIDIA Jetson Orin NX SUPER et Jetson…</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/jetson-orin-radiator?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=jetson-orin-radiator" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
  </div>
  <div class="product-card" data-cat="accessory">
    <a :href="withBase('/fr/products/feetech-scs0009-servo')" class="pc-link">
      <img :src="withBase('/images/categories/Feetech-SCS0009.webp')" :srcset="withBase('/images/categories/Feetech-SCS0009-400.webp') + ' 400w, ' + withBase('/images/categories/Feetech-SCS0009.webp') + ' 800w'" sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 280px, 300px" width="800" height="400" alt="Servo à bus série FEETECH SCS0009" loading="lazy" decoding="async">
      <span class="pc-title">Servo à bus série FEETECH SCS0009</span>
      <p class="pc-desc">Ce servo à bus série FEETECH SCS0009 est un actionneur robotique adapté aux mains dextres AmazingHand.</p>
    </a>
    <a href="https://www.juxitech.com/fr/products/feetech-scs0009-serial-bus-servo?utm_source=wiki&utm_medium=referral&utm_campaign=products-hub&utm_content=feetech-scs0009-servo" target="_blank" rel="noopener" class="pc-buy">Acheter</a>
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
