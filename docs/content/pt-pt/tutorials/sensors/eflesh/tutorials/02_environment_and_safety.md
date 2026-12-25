---
title: "Passo 02: Preparar o ambiente de execução e os limites de segurança"
description: "Instalar as dependências do PC e rever os limites de segurança relativos à alimentação, aos ímanes e às saídas dos modelos."
---

# Passo 02: Preparar o ambiente de execução e os limites de segurança

> **Objetivo**: Instalar as dependências do PC e rever os limites de segurança relativos à alimentação, aos ímanes e às saídas dos modelos.
>
> **Antes de começar**: Conclua o passo 01 e compreenda os componentes do sistema.
>
> **Estado final**: As dependências do PC estão instaladas, está compreendido que o VDD é apenas de 3,3 V e as saídas dos modelos podem ser interpretadas corretamente.

[Voltar ao índice dos tutoriais](README.md)

## 3. Ambiente no PC

O Windows é suportado. Recomenda-se Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

A compilação do firmware requer PlatformIO 6. O PlatformIO descarrega a plataforma, o framework e o compilador necessários na primeira compilação. Os scripts do Blender requerem uma instalação autónoma do Blender e são executados no ambiente Python do Blender.

## 16. Segurança e limitações

- Ligue o VDD **apenas a 3,3 V**, nunca a 5 V.
- Os ímanes N52 estão encapsulados e não requerem alimentação. Não os desmonte, aqueça nem perfure. Mantenha-os afastados de crianças, cartões magnéticos, implantes médicos e dispositivos sensíveis a campos magnéticos.
- Motores, codificadores magnéticos, altifalantes, ferramentas magnéticas fortes e materiais ferromagnéticos podem perturbar as leituras.
- A resposta normal não é um valor calibrado em newtons ou gramas. A resposta espacial não serve de base para posicionamento ou medição dimensional. Um alerta de escorregamento, por si só, não prova a existência de escorregamento real e não deve ser usado como sinal de controlo de um atuador.
- O produto não inclui inferência de modelos a bordo, alarmes de escorregamento a bordo, transferência de dados por Wi-Fi/BLE nem controlo de pinça.

## Verificações de conclusão

- [ ] O Python e as dependências do PC estão instalados
- [ ] Está confirmado que o VDD é apenas de 3,3 V, nunca de 5 V
- [ ] Está confirmado que a saída do modelo normal não é um valor calibrado em N nem em g

## Passo seguinte

- Tutorial seguinte: [Passo 03: Ligar o hardware (via ESP32-S3 e via oficial QT Py/SAMD21)](03_hardware_connections.md)
- Tutorial anterior: [Passo 01: Compreender o sistema eFlesh e o âmbito de utilização](01_project_overview.md)
