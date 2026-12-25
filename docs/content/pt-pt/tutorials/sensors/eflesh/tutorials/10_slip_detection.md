---
title: "Passo 10: Utilizar a notificação de escorregamento e compreender o âmbito do alerta"
description: "Executar a função de notificação de escorregamento e compreender que um alerta indica apenas uma perturbação mecânica."
---

# Passo 10: Utilizar a notificação de escorregamento e compreender o âmbito do alerta

> **Objetivo**: Executar a função de notificação de escorregamento e compreender que um alerta indica apenas uma perturbação mecânica.
>
> **Antes de começar**: Conclua o passo 07, com o sistema calibrado e o ficheiro do classificador de escorregamento disponível.
>
> **Estado final**: A função de notificação de escorregamento é executada; os alertas não controlam uma pinça e não provam, por si só, a existência de escorregamento real.

[Voltar ao índice dos tutoriais](README.md)

## 10. Notificação de escorregamento

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

O programa lê 15 eixos magnéticos, aplica suavização e uma janela temporal e emite uma notificação de escorregamento do lado do PC. Quando há um alerta, o terminal imprime `SLIP ALARM` e regista o resultado no ficheiro CSV especificado.

Utilização:

- Esta função indica uma alteração rápida do estado de contacto. Não deve continuar a emitir alertas quando o objeto está imóvel ou é mantido normalmente.
- Pressões fortes, libertações rápidas ou impactos também podem acionar um alerta. Um alerta significa que foi detetada uma perturbação significativa; não prova, por si só, que um objeto está a escorregar.
- O programa não se liga a uma pinça nem a controla. Não utilize o alerta diretamente para abrir uma pinça, acionar uma paragem de emergência ou comandar outro atuador.
- Para uma tarefa de preensão específica, observe o comportamento do alerta com a velocidade, a força e o material de contacto reais antes de decidir se deve utilizar esta função.

## Verificações de conclusão

- [ ] O script lê a configuração e conclui a inferência a 50 Hz
- [ ] Compreende-se que as pressões fortes também acionam alarmes
- [ ] O alarme não está ligado diretamente a um atuador

## Passo seguinte

- Tutorial seguinte: [Passo 11: Treinar os modelos oficiais de caracterização](11_characterization_training.md)
- Tutorial anterior: [Passo 09: Executar a inferência de força normal e de posição espacial](09_model_inference.md)
