---
title: "Etapa 01: Entenda o sistema eFlesh e o escopo de uso"
description: "Entenda a cadeia de sinais do sistema, os pontos de entrada dos recursos e o escopo de uso."
---

# Etapa 01: Entenda o sistema eFlesh e o escopo de uso

> **Objetivo**: Entender a cadeia de sinais do sistema, os pontos de entrada dos recursos e o escopo de uso.
>
> **Antes de começar**: Nenhum. Leia esta etapa primeiro; nenhuma conexão de hardware é necessária.
>
> **Resultado esperado**: Você explica como os sinais percorrem o caminho dos sensores magnéticos até o PC e entende a finalidade e os limites de cada função.

[Voltar ao índice dos tutoriais](README.md)

Este projeto é uma implementação local da abordagem de código aberto **eFlesh** para sensoriamento tátil magnético. Este guia se destina a clientes e usuários em seu uso diário e explica a fiação, a gravação do firmware, a captura de dados, a calibração, as saídas dos modelos e as notificações de deslizamento. Os autores originais do eFlesh, o artigo, a licença e os nomes de arquivo originais são mantidos.

## 1. Funcionalidades e escopo

| Função | Ponto de entrada | Uso |
|---|---|---|
| Rota do controlador ESP32-S3 | `esp32s3_supermini` | Rota local fornecida com o produto; registra dados a uma taxa fixa de 100 Hz |
| Rota QT Py oficial | `qt_py_samd21` | Para Adafruit QT Py SAMD21 ou Trinket M0 com suporte oficial; usa o caminho serial USB oficial e a temporização oficial |
| Leitura de sinais magnéticos | `check_eflesh_stream.py` | Lê cinco dispositivos MLX90393 e gera 15 eixos magnéticos, além de cinco valores de temperatura |
| Captura de CSV | `capture_tactile.py` | Salva o horário de recebimento, o rótulo, os dados dos eixos e as estatísticas de ruído |
| Visualização em tempo real | `visualizer/viz_eflesh.py` | Mostra as mudanças magnéticas nas cinco posições dos sensores e permite redefinir a linha de base |
| Calibração sem carga | `calibrate_eflesh.py` | Atualiza a linha de base sem carga e preserva o mapeamento atual dos canais |
| Resposta normal | `run_characterization.py --model normal` | Mostra a resposta normal relativa à pressão; não é um valor em newtons ou gramas |
| Resposta espacial | `run_characterization.py --model spatial` | Exclusivamente para observação em pesquisa; não serve para posicionamento, medição de distância ou coordenadas calibradas |
| Notificação de deslizamento | `run_slip.py` | Gera um alerta no PC para perturbação mecânica. Pressões fortes também podem disparar o alerta. Não é prova de deslizamento real e não deve controlar uma garra diretamente |
| Função de força de cisalhamento | Fluxo de treinamento oficial | O modelo oficial requer 30 entradas e não pode ser executado diretamente com uma única placa 5X |
| Treinamento de modelos | `characterization/train.py` | Uso para desenvolvedores; treina novamente os modelos normal, espacial ou de cisalhamento |
| Ferramentas estruturais | `scripts/make_*.py` | Uso para desenvolvedores; requerem Blender e geram compartimentos para ímãs, bases, peças divididas e componentes SO-101 |
| Recursos de microestrutura | `microstructure/` | Recursos de desenvolvimento do projeto original para geração e impressão de microestruturas |

As saídas normal e espacial são valores de modelo sem conversão para unidades físicas de medição. Para uso do produto, baseie-se nas mudanças relativas e nas orientações de operação deste manual.

## 2. Componentes do sistema

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Cada quadro contém cinco grupos `float32`: `t, x, y, z`. `t` é a temperatura do chip e `x/y/z` são os eixos magnéticos. Os modelos no PC usam os 15 eixos magnéticos e não usam a temperatura.

## Verificações finais

- [ ] Você identificou as duas rotas de controlador: ESP32-S3 e QT Py/SAMD21 oficial
- [ ] Você entende o caminho dos 15 eixos magnéticos, da PCB 5X ao programa no PC
- [ ] Você entende a finalidade e os limites de saída de cada função

## Próxima etapa

- Próximo tutorial: [Etapa 02: Prepare o ambiente de execução e os limites de segurança](02_environment_and_safety.md)
