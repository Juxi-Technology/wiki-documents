---
title: "Passo 03: Ligar o hardware (via ESP32-S3 e via oficial QT Py/SAMD21)"
description: "Ligar a PCB 5X, a alimentação e o PC à placa controladora selecionada."
---

# Passo 03: Ligar o hardware (via ESP32-S3 e via oficial QT Py/SAMD21)

> **Objetivo**: Ligar a PCB 5X, a alimentação e o PC à placa controladora selecionada.
>
> **Antes de começar**: Conclua o passo 02 e prepare a PCB 5X, a placa controladora, o cabo de ligação e o cabo USB de dados.
>
> **Estado final**: Está selecionada uma via do controlador, as ligações foram verificadas e o PC deteta a porta série correspondente.

[Voltar ao índice dos tutoriais](README.md)

## 4. Ligações de hardware

Nos comandos abaixo, `COMx` é um marcador de posição para a porta série real apresentada no Gestor de Dispositivos, por exemplo `COM3`. A configuração fornecida utiliza `port: null` e não pré-seleciona uma porta para um computador específico.

### 4.1 ESP32-S3 Super Mini

Utilize os pinos I²C predefinidos da variante `esp32s3` do Arduino:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **apenas 3,3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Confirme os nomes dos sinais e a ordem dos pinos em vez de confiar na cor dos fios. O firmware fornecido comunica por USB nativo com o ID do dispositivo `VID:PID=303A:1001`. Desligue a alimentação antes de substituir a PCB 5X.

### 4.2 QT Py SAMD21 oficial

Utilize uma Adafruit QT Py SAMD21 (produto 4600) ou uma Trinket M0. Ligue a PCB 5X à placa com um cabo Qwiic/STEMMA e ligue a placa ao PC com USB-C. Nesta via, o firmware utiliza automaticamente o caminho oficial `SERIAL_PORT_USBVIRTUAL`.

## Verificações de conclusão

- [ ] Está selecionada a via ESP32-S3 Super Mini ou a via oficial QT Py/SAMD21
- [ ] Foram verificados os pinos I²C, a massa comum e a alimentação de 3,3 V
- [ ] A porta série local correta está identificada e está confirmado que COMx é apenas um marcador de posição

## Passo seguinte

- Tutorial seguinte: [Passo 04: Compilar e gravar firmware para ambas as vias](04_build_and_flash.md)
- Tutorial anterior: [Passo 02: Preparar o ambiente de execução e os limites de segurança](02_environment_and_safety.md)
