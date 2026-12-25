---
title: "Etapa 10: Use a notificação de deslizamento e entenda o escopo do alerta"
description: "Execute a função de notificação de deslizamento e entenda que um alerta indica apenas perturbação mecânica."
---

# Etapa 10: Use a notificação de deslizamento e entenda o escopo do alerta

> **Objetivo**: Executar a função de notificação de deslizamento e entender que um alerta indica apenas perturbação mecânica.
>
> **Antes de começar**: Conclua a Etapa 07, com o sistema calibrado e o arquivo do classificador de deslizamento disponível.
>
> **Resultado esperado**: Você executa a função de notificação de deslizamento; os alertas não controlam uma garra e não comprovam, por si só, deslizamento real.

[Voltar ao índice dos tutoriais](README.md)

## 10. Notificação de deslizamento

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

O programa lê 15 eixos magnéticos, aplica suavização e uma janela temporal e emite uma notificação de deslizamento no PC. Quando há um alerta, o terminal imprime `SLIP ALARM` e registra o resultado no arquivo CSV especificado.

Uso:

- Esta função indica uma mudança rápida no estado de contato. Ela não deve continuar gerando alertas enquanto o objeto estiver parado ou for segurado normalmente.
- Pressões fortes, solturas rápidas ou impactos também podem disparar um alerta. Um alerta significa que foi detectada uma perturbação perceptível; ele não comprova, por si só, que um objeto está deslizando.
- O programa não se conecta a uma garra nem a controla. Não use o alerta diretamente para abrir uma garra, acionar uma parada de emergência ou movimentar outro atuador.
- Para uma tarefa de preensão específica, observe o comportamento do alerta nas condições reais de velocidade, força e material em contato antes de decidir se deve usá-lo.

## Verificações finais

- [ ] O script lê a configuração e executa a inferência a 50 Hz
- [ ] Você entende que pressões fortes também disparam alertas
- [ ] O alerta não está conectado diretamente a um atuador

## Próxima etapa

- Próximo tutorial: [Etapa 11: Treine os modelos de caracterização oficiais](11_characterization_training.md)
- Tutorial anterior: [Etapa 09: Execute a inferência de força normal e posição espacial](09_model_inference.md)
