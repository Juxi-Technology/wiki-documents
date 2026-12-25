---
title: "Etapa 05: Verifique o primeiro fluxo e a visualização em tempo real"
description: "Confirme que o PC recebe quadros com dados de 5 sensores a cerca de 100 Hz e observe as mudanças magnéticas no Pygame."
---

# Etapa 05: Verifique o primeiro fluxo e a visualização em tempo real

> **Objetivo**: Confirmar que o PC recebe quadros com dados de 5 sensores a cerca de 100 Hz e observar as mudanças magnéticas no Pygame.
>
> **Antes de começar**: Conclua a Etapa 04. A rota selecionada está gravada, conectada ao PC e sua porta serial está livre.
>
> **Resultado esperado**: A verificação do fluxo informa cerca de 100 Hz e as médias dos cinco sensores; a janela de visualização abre e permite redefinir a linha de base.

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

O leitor exibe a porta, a taxa de quadros, a faixa de valores e as médias de temperatura e de X/Y/Z para S0–S4. Um fluxo normal do ESP32-S3 fica em cerca de 100 Hz, e os cinco sensores devem apresentar valores normais, sem longos períodos em zero nem valores anormais fixos.

A janela de visualização mostra mudanças magnéticas nas cinco posições dos sensores: linhas verdes indicam mudanças em XY, círculos vermelhos indicam mudanças em Z e `No Contact` aparece quando a mudança total é pequena. Clique na janela ou pressione `B` para capturar uma nova linha de base. Feche a janela para encerrar o programa. Feche outros programas que estejam usando a porta serial antes de iniciar o visualizador.

## Verificações finais

- [ ] A taxa do fluxo é de cerca de 100 Hz
- [ ] S0–S4 mostram valores normais dos eixos magnéticos
- [ ] Você captura uma nova linha de base ao clicar na janela ou pressionar B

## Próxima etapa

- Próximo tutorial: [Etapa 06: Capture e inspecione dados CSV](06_capture_csv.md)
- Tutorial anterior: [Etapa 04: Compile e grave o firmware para as duas rotas](04_build_and_flash.md)
