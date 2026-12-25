---
title: "Passo 04: Compilar e gravar firmware para ambas as vias"
description: "Compilar o mesmo firmware para as vias ESP32-S3 e oficial QT Py/SAMD21 e, em seguida, gravar a placa selecionada."
---

# Passo 04: Compilar e gravar firmware para ambas as vias

> **Objetivo**: Compilar o mesmo firmware para as vias ESP32-S3 e oficial QT Py/SAMD21 e, em seguida, gravar a placa selecionada.
>
> **Antes de começar**: Conclua o passo 03. O PlatformIO e o suporte de placas necessário estão disponíveis e a porta local correta foi identificada.
>
> **Estado final**: O ambiente de destino conclui a compilação, a placa selecionada é gravada e o protocolo série está definido para 115200 baud.

[Voltar ao índice dos tutoriais](README.md)

## 5. Compilar e gravar

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Ambas as placas utilizam o mesmo código-fonte de firmware; o ambiente de compilação seleciona a implementação correspondente.

A placa ESP32-S3 utiliza `boards/esp32s3_supermini.json`, com 4 MB de Flash e partições `default.csv`. Utilize o ambiente `esp32s3_supermini` fornecido com o projeto. Não o substitua por uma configuração genérica de 8 MB ou sem PSRAM.

Após a gravação, ambas as vias utilizam 115200 baud. A placa ESP32-S3 emite dados a cerca de 100 Hz. A via oficial QT Py mantém a temporização original.

## Verificações de conclusão

- [ ] O ambiente ESP32-S3 compila
- [ ] O ambiente oficial QT Py/SAMD21 compila
- [ ] A via pretendida está gravada

## Passo seguinte

- Tutorial seguinte: [Passo 05: Verificar o primeiro fluxo de dados e a visualização em tempo real](05_stream_and_visualize.md)
- Tutorial anterior: [Passo 03: Ligar o hardware (via ESP32-S3 e via oficial QT Py/SAMD21)](03_hardware_connections.md)
