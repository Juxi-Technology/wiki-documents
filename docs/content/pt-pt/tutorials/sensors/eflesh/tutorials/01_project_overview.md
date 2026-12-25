---
title: "Passo 01: Compreender o sistema eFlesh e o âmbito de utilização"
description: "Compreender a cadeia de sinal do sistema, os pontos de entrada das funcionalidades e o âmbito de utilização."
---

# Passo 01: Compreender o sistema eFlesh e o âmbito de utilização

> **Objetivo**: Compreender a cadeia de sinal do sistema, os pontos de entrada das funcionalidades e o âmbito de utilização.
>
> **Antes de começar**: Nenhum. Leia este passo primeiro; não é necessária qualquer ligação de hardware.
>
> **Estado final**: É capaz de explicar como os sinais chegam dos sensores magnéticos ao PC e de compreender a finalidade e os limites de cada função.

[Voltar ao índice dos tutoriais](README.md)

Este projeto é uma implementação local da abordagem de sensorização táctil magnética **eFlesh**, de código aberto. Este guia destina-se a clientes e utilizadores em geral e explica as ligações, a gravação de firmware, a captura de dados, a calibração, as saídas dos modelos e as notificações de escorregamento. Os autores originais do eFlesh, o artigo, a licença e os nomes dos ficheiros são preservados.

## 1. Funções e âmbito de utilização

| Função | Ponto de entrada | Utilização |
|---|---|---|
| Via do controlador ESP32-S3 | `esp32s3_supermini` | Via local fornecida com o produto; regista dados a uma taxa fixa de 100 Hz |
| Via oficial QT Py | `qt_py_samd21` | Para Adafruit QT Py SAMD21 ou Trinket M0 com suporte oficial; utiliza o caminho oficial de série USB e a temporização oficial |
| Leitura de sinais magnéticos | `check_eflesh_stream.py` | Lê cinco dispositivos MLX90393 e apresenta 15 eixos magnéticos e cinco campos de temperatura |
| Captura de CSV | `capture_tactile.py` | Guarda a hora de receção, o rótulo, os dados dos eixos e as estatísticas de ruído |
| Visualização em tempo real | `visualizer/viz_eflesh.py` | Mostra as variações magnéticas em cinco posições de sensor e permite redefinir a linha de base |
| Calibração sem carga | `calibrate_eflesh.py` | Atualiza a linha de base sem carga, preservando o mapeamento atual dos canais |
| Resposta normal | `run_characterization.py --model normal` | Mostra a resposta normal relativa à pressão; não representa um valor em newtons ou gramas |
| Resposta espacial | `run_characterization.py --model spatial` | Apenas para observação no âmbito da investigação; não se destina a posicionamento, medição de distância ou coordenadas calibradas |
| Notificação de escorregamento | `run_slip.py` | Gera um alerta no PC em caso de perturbação mecânica. As pressões fortes também podem acioná-lo. Não prova que exista escorregamento real e não deve controlar diretamente uma pinça |
| Função de força de corte | Fluxo de treino oficial | O modelo oficial requer 30 entradas e não pode ser executado diretamente a partir de uma única placa 5X |
| Treino de modelos | `characterization/train.py` | Para fins de desenvolvimento; permite voltar a treinar os modelos normal, espacial ou de corte |
| Ferramentas de estrutura | `scripts/make_*.py` | Para fins de desenvolvimento; requerem Blender e geram alojamentos para ímanes, bases, peças separadas e componentes SO-101 |
| Recursos de microestrutura | `microstructure/` | Recursos de desenvolvimento a montante para a geração e impressão de microestruturas |

As saídas normal e espacial são valores do modelo, sem conversão para unidades de medida físicas. Na utilização do produto, baseie-se nas variações relativas e nas orientações de funcionamento deste manual.

## 2. Componentes do sistema

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Cada trama contém cinco grupos `float32`: `t, x, y, z`. `t` é a temperatura do chip e `x/y/z` são os eixos magnéticos. Os modelos executados no PC utilizam os 15 eixos magnéticos e não usam a temperatura.

## Verificações de conclusão

- [ ] Ambas as vias do controlador estão identificadas: ESP32-S3 e via oficial QT Py/SAMD21
- [ ] Está compreendido o caminho dos 15 eixos magnéticos desde a PCB 5X até ao programa no PC
- [ ] A finalidade e os limites das saídas de cada função são compreendidos

## Passo seguinte

- Tutorial seguinte: [Passo 02: Preparar o ambiente de execução e os limites de segurança](02_environment_and_safety.md)
