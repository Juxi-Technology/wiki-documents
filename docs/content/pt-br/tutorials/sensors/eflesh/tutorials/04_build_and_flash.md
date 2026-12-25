---
title: "Etapa 04: Compile e grave o firmware para as duas rotas"
description: "Compile o mesmo firmware para a rota ESP32-S3 e para a rota oficial QT Py/SAMD21 e grave-o na placa selecionada."
---

# Etapa 04: Compile e grave o firmware para as duas rotas

> **Objetivo**: Compilar o mesmo firmware para a rota ESP32-S3 e para a rota oficial QT Py/SAMD21 e gravá-lo na placa selecionada.
>
> **Antes de começar**: Conclua a Etapa 03. O PlatformIO e o suporte às placas necessários estão disponíveis, e a porta local real foi identificada.
>
> **Resultado esperado**: A compilação do ambiente de destino é concluída, o firmware é gravado na placa selecionada e o protocolo serial está em 115200 baud.

[Voltar ao índice dos tutoriais](README.md)

## 5. Compilação e gravação

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

As duas placas usam o mesmo código-fonte de firmware; o ambiente de compilação seleciona a implementação correspondente.

O ESP32-S3 usa `boards/esp32s3_supermini.json` com 4 MB de Flash e partições `default.csv`. Use o ambiente `esp32s3_supermini` fornecido com o projeto. Não o substitua por uma configuração genérica de 8 MB ou sem PSRAM.

Após a gravação, as duas rotas usam 115200 baud. O ESP32-S3 gera dados a cerca de 100 Hz. A rota QT Py oficial mantém sua temporização original.

## Verificações finais

- [ ] O ambiente ESP32-S3 compila
- [ ] O ambiente QT Py/SAMD21 oficial compila
- [ ] Você gravou o firmware na placa da rota pretendida

## Próxima etapa

- Próximo tutorial: [Etapa 05: Verifique o primeiro fluxo e a visualização em tempo real](05_stream_and_visualize.md)
- Tutorial anterior: [Etapa 03: Conecte o hardware (rota ESP32-S3 e rota oficial QT Py/SAMD21)](03_hardware_connections.md)
