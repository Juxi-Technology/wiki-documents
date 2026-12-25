---
title: "Passo 09: Executar a inferência de força normal e de posição espacial"
description: "Carregar os ficheiros de modelo MLP128 no PC e compreender o significado, o estado e os limites de ambos os tipos de saída."
---

# Passo 09: Executar a inferência de força normal e de posição espacial

> **Objetivo**: Carregar os ficheiros de modelo MLP128 no PC e compreender o significado, o estado e os limites de ambos os tipos de saída.
>
> **Antes de começar**: Conclua o passo 07. A configuração de execução e os ficheiros de modelo estão disponíveis e a porta local correta está indicada.
>
> **Estado final**: A inferência é executada e é possível guardar CSV; a saída normal é utilizada como resposta relativa e a saída espacial destina-se apenas à observação no âmbito da investigação.

[Voltar ao índice dos tutoriais](README.md)

## 9. Respostas normal e espacial

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Para utilizar apenas o modelo normal, altere `--model both` para `--model normal`. Para utilizar apenas o modelo espacial, utilize `--model spatial`.

O programa lê 15 eixos magnéticos, aplica a ordem e os sinais configurados, subtrai a linha de base sem carga e gera uma resposta normal unidimensional ou uma resposta espacial tridimensional. Os modelos são executados no PC; a placa de desenvolvimento apenas adquire os sinais magnéticos.

- **Resposta normal**: o valor aumenta durante uma pressão e diminui após a libertação. Não é convertido em newtons ou gramas. Utilize-a para determinar a direção e a variação relativa da pressão, não como um valor de força calibrado.
- **Resposta espacial**: a saída é uma variação em três eixos `x/y/z` para observação no âmbito da investigação. Não foi estabelecida uma correspondência fiável entre a posição e o valor numérico. Não a utilize para medição dimensional, posicionamento preciso ou controlo em ciclo fechado.

Quando `--csv` está definido, o ficheiro de previsões contém o tempo, 15 diferenças mapeadas, a saída normal e a saída espacial `x/y/z`.

## Verificações de conclusão

- [ ] O modo normal ou o modo both é executado
- [ ] O CSV contém o tempo, 15 diferenças mapeadas e as saídas dos modelos
- [ ] A saída normal não é interpretada como N/g e a saída espacial não é tratada como coordenadas calibradas

## Passo seguinte

- Tutorial seguinte: [Passo 10: Utilizar a notificação de escorregamento e compreender o âmbito do alerta](10_slip_detection.md)
- Tutorial anterior: [Passo 08: Comparar linhas de base de campo nulo entre placas 5X](08_compare_boards.md)
