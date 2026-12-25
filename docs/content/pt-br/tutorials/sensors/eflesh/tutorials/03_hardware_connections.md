---
title: "Etapa 03: Conecte o hardware (rota ESP32-S3 e rota oficial QT Py/SAMD21)"
description: "Conecte a PCB 5X, a alimentação e o PC à placa controladora selecionada."
---

# Etapa 03: Conecte o hardware (rota ESP32-S3 e rota oficial QT Py/SAMD21)

> **Objetivo**: Conectar a PCB 5X, a alimentação e o PC à placa controladora selecionada.
>
> **Antes de começar**: Conclua a Etapa 02 e prepare a PCB 5X, a placa controladora, o cabo e o cabo USB de dados.
>
> **Resultado esperado**: Você seleciona uma rota de controlador, verifica a fiação e o PC detecta a porta serial correspondente.

[Voltar ao índice dos tutoriais](README.md)

## 4. Conexões de hardware

Nos comandos abaixo, `COMx` é um espaço reservado para a porta serial real exibida no Gerenciador de Dispositivos, por exemplo `COM3`. A configuração fornecida usa `port: null` e não pré-seleciona uma porta para um computador específico.

### 4.1 ESP32-S3 Super Mini

Use os pinos I²C padrão da variante `esp32s3` do Arduino:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Somente 3,3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verifique os nomes dos sinais e a ordem dos pinos em vez de confiar na cor do fio. O firmware fornecido se comunica por USB nativo com o ID de dispositivo `VID:PID=303A:1001`. Desligue antes de substituir a PCB 5X.

### 4.2 QT Py SAMD21 oficial

Use uma Adafruit QT Py SAMD21 (produto 4600) ou uma Trinket M0. Conecte a PCB 5X à placa com um cabo Qwiic/STEMMA e conecte a placa ao PC com USB-C. Nesta rota, o firmware usa automaticamente o caminho oficial `SERIAL_PORT_USBVIRTUAL`.

## Verificações finais

- [ ] Você selecionou a rota ESP32-S3 Super Mini ou a rota oficial QT Py/SAMD21
- [ ] Você verificou os pinos I²C, o terra comum e a alimentação de 3,3 V
- [ ] Você identificou a porta serial local real e confirmou que COMx é apenas um espaço reservado

## Próxima etapa

- Próximo tutorial: [Etapa 04: Compile e grave o firmware para as duas rotas](04_build_and_flash.md)
- Tutorial anterior: [Etapa 02: Prepare o ambiente de execução e os limites de segurança](02_environment_and_safety.md)
