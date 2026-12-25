---
title: "Passo 05: Verificar o primeiro fluxo de dados e a visualização em tempo real"
description: "Confirmar que o PC recebe tramas de 5 sensores a cerca de 100 Hz e observar as variações magnéticas no Pygame."
---

# Passo 05: Verificar o primeiro fluxo de dados e a visualização em tempo real

> **Objetivo**: Confirmar que o PC recebe tramas de 5 sensores a cerca de 100 Hz e observar as variações magnéticas no Pygame.
>
> **Antes de começar**: Conclua o passo 04. A via selecionada está gravada, ligada ao PC e a respetiva porta série está livre.
>
> **Estado final**: A verificação do fluxo indica cerca de 100 Hz e as médias dos cinco sensores; a visualização abre e permite redefinir a linha de base.

[Voltar ao índice dos tutoriais](README.md)

## 6. Leitura de dados e visualização em tempo real

Execute a partir da raiz do projeto:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

O programa de leitura apresenta a porta, a taxa de tramas, o intervalo de valores e as médias de temperatura e de X/Y/Z para S0–S4. Um fluxo normal da placa ESP32-S3 situa-se em torno de 100 Hz e os cinco sensores devem apresentar valores normais, sem longos períodos a zero nem valores anómalos fixos.

A janela de visualização mostra variações magnéticas em cinco posições de sensor: as linhas verdes mostram alterações em XY, os círculos vermelhos mostram alterações em Z e `No Contact` aparece quando a variação total é pequena. Clique na janela ou prima `B` para capturar uma nova linha de base. Feche a janela para parar o programa. Feche outro software que esteja a utilizar a porta série antes de iniciar o visualizador.

## Verificações de conclusão

- [ ] A taxa do fluxo é de cerca de 100 Hz
- [ ] Todos os sensores S0–S4 apresentam valores normais nos eixos magnéticos
- [ ] Clicar na janela ou premir B captura uma nova linha de base

## Passo seguinte

- Tutorial seguinte: [Passo 06: Capturar e inspecionar dados CSV](06_capture_csv.md)
- Tutorial anterior: [Passo 04: Compilar e gravar firmware para ambas as vias](04_build_and_flash.md)
