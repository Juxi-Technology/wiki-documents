---
title: "Etapa 09: Execute a inferência de força normal e posição espacial"
description: "Carregue os checkpoints MLP128 no PC e entenda o significado, o status e os limites dos dois tipos de saída."
---

# Etapa 09: Execute a inferência de força normal e posição espacial

> **Objetivo**: Carregar os checkpoints MLP128 no PC e entender o significado, o status e os limites dos dois tipos de saída.
>
> **Antes de começar**: Conclua a Etapa 07. A configuração de execução e os checkpoints dos modelos estão disponíveis, e a porta local real está preenchida.
>
> **Resultado esperado**: A inferência é executada e pode salvar um arquivo CSV; a saída normal é usada como resposta relativa, e a saída espacial destina-se apenas à observação em pesquisa.

[Voltar ao índice dos tutoriais](README.md)

## 9. Respostas normal e espacial

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Para usar somente o modelo normal, altere `--model both` para `--model normal`. Para usar somente o modelo espacial, use `--model spatial`.

O programa lê 15 eixos magnéticos, aplica a ordem e os sinais configurados, subtrai a linha de base sem carga e gera uma resposta normal unidimensional ou uma resposta espacial tridimensional. Os modelos são executados no PC; a placa de desenvolvimento apenas adquire os sinais magnéticos.

- **Resposta normal**: o valor aumenta durante uma pressão e diminui após a soltura. Não é convertido para newtons ou gramas. Use-a para a direção da pressão e a mudança relativa, não como um valor de força calibrado.
- **Resposta espacial**: a saída é uma mudança `x/y/z` em três eixos, para observação em pesquisa. Um mapeamento confiável de posição para valor numérico ainda não foi estabelecido. Não a use para medição dimensional, posicionamento preciso ou controle em malha fechada.

Quando `--csv` é definido, o arquivo de previsão contém tempo, 15 deltas mapeados, saída normal e `x/y/z` espaciais.

## Verificações finais

- [ ] Você executa o modo normal ou o modo both
- [ ] O CSV contém tempo, 15 deltas mapeados e saídas dos modelos
- [ ] Você não interpreta a saída normal como N/g nem trata a saída espacial como coordenadas calibradas

## Próxima etapa

- Próximo tutorial: [Etapa 10: Use a notificação de deslizamento e entenda o escopo do alerta](10_slip_detection.md)
- Tutorial anterior: [Etapa 08: Compare as linhas de base de campo zero entre placas 5X](08_compare_boards.md)
