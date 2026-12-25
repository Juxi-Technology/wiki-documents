---
title: "Etapa 02: Prepare o ambiente de execução e os limites de segurança"
description: "Instale as dependências no PC e revise os limites de segurança de alimentação, ímãs e saídas dos modelos."
---

# Etapa 02: Prepare o ambiente de execução e os limites de segurança

> **Objetivo**: Instalar as dependências no PC e revisar os limites de segurança de alimentação, ímãs e saídas dos modelos.
>
> **Antes de começar**: Conclua a Etapa 01 e entenda os componentes do sistema.
>
> **Resultado esperado**: Você instalou as dependências no PC, entende que o VDD deve ser alimentado somente com 3,3 V e sabe interpretar corretamente as saídas dos modelos.

[Voltar ao índice dos tutoriais](README.md)

## 3. Ambiente no PC

Compatível com Windows. Recomenda-se Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

A compilação do firmware requer PlatformIO 6. O PlatformIO baixa a plataforma, o framework e o compilador necessários na primeira compilação. Os scripts do Blender requerem uma instalação separada do Blender e são executados no ambiente Python do Blender.

## 16. Segurança e limitações

- Conecte o VDD **somente a 3,3 V**, nunca a 5 V.
- Os ímãs N52 são encapsulados e não precisam de alimentação. Não os desmonte, não os aqueça nem os perfure. Mantenha-os longe de crianças, cartões magnéticos, implantes médicos e dispositivos sensíveis a campos magnéticos.
- Motores, codificadores magnéticos, alto-falantes, ferramentas magnéticas fortes e materiais ferromagnéticos podem perturbar as leituras.
- A resposta normal não é um valor calibrado em newtons ou gramas. A resposta espacial não é base para posicionamento ou medição dimensional. Um alerta de deslizamento, isoladamente, não é prova de deslizamento real e não deve ser usado como sinal de controle de atuador.
- Não há inferência de modelos na placa, alertas de deslizamento na placa, transferência de dados por Wi-Fi/BLE nem controle de garra.

## Verificações finais

- [ ] Você instalou o Python e as dependências no PC
- [ ] Você confirmou que o VDD deve ser alimentado somente com 3,3 V, nunca com 5 V
- [ ] Você confirmou que a saída do modelo normal não é um valor calibrado em N ou g

## Próxima etapa

- Próximo tutorial: [Etapa 03: Conecte o hardware (rota ESP32-S3 e rota oficial QT Py/SAMD21)](03_hardware_connections.md)
- Tutorial anterior: [Etapa 01: Entenda o sistema eFlesh e o escopo de uso](01_project_overview.md)
