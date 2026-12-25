---
title: "Manual do usuário do eFlesh"
description: "Este projeto é uma implementação local da abordagem de código aberto eFlesh para sensoriamento tátil magnético. Este guia, voltado a clientes e usuários em seu uso diário, explica fiação, gravação de firmware, captura de dados, calibração, saídas dos modelos e notificações de deslizamento."
---

# Manual do usuário do eFlesh

Rota oficial QT Py/SAMD21 e rota local ESP32-S3 Super Mini

> Tutoriais passo a passo: [Índice ordenado dos tutoriais](tutorials/README.md)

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

## 3. Ambiente no PC

Compatível com Windows. Recomenda-se Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

A compilação do firmware requer PlatformIO 6. O PlatformIO baixa a plataforma, o framework e o compilador necessários na primeira compilação. Os scripts do Blender requerem uma instalação separada do Blender e são executados no ambiente Python do Blender.

## 4. Conexões de hardware

Nos comandos abaixo, `COMx` é um espaço reservado para a porta serial real exibida no Gerenciador de Dispositivos, por exemplo `COM3`. A configuração fornecida usa `port: null` e não pré-seleciona uma porta para um computador específico.

### 4.1 ESP32-S3 Super Mini

Use os pinos I²C padrão da variante `esp32s3` do Arduino:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Somente 3,3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verifique os nomes dos sinais e a ordem dos pinos em vez de confiar na cor do fio. O firmware fornecido se comunica por USB nativo com o ID de dispositivo `VID:PID=303A:1001`. Desligue antes de substituir a PCB 5X.

### 4.2 QT Py SAMD21 oficial

Use uma Adafruit QT Py SAMD21 (produto 4600) ou uma Trinket M0. Conecte a PCB 5X à placa com um cabo Qwiic/STEMMA e conecte a placa ao PC com USB-C. Nesta rota, o firmware usa automaticamente o caminho oficial `SERIAL_PORT_USBVIRTUAL`.

## 5. Compilação e gravação

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

As duas placas usam o mesmo código-fonte de firmware; o ambiente de compilação seleciona a implementação correspondente.

O ESP32-S3 usa `boards/esp32s3_supermini.json` com 4 MB de Flash e partições `default.csv`. Use o ambiente `esp32s3_supermini` fornecido com o projeto. Não o substitua por uma configuração genérica de 8 MB ou sem PSRAM.

Após a gravação, as duas rotas usam 115200 baud. O ESP32-S3 gera dados a cerca de 100 Hz. A rota QT Py oficial mantém sua temporização original.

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

## 7. Captura de dados CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

As colunas são `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra o momento em que o PC recebeu o quadro.

Ao final, o programa informa a contagem de quadros, a taxa e a duração, e lista a média inicial, a média final e o desvio padrão de cada eixo. Use esses valores para verificar o ruído em repouso e a deriva da linha de base.

## 8. Calibração e substituição de hardware

### 8.1 Calibração sem carga

Remova todo contato, mantenha o conjunto parado e aguarde alguns minutos de aquecimento antes de executar:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` mantém a ordem e os sinais atuais dos canais e atualiza apenas a porta, a linha de base sem carga e as estatísticas de calibração. Execute a calibração sem carga novamente depois de alterar a porta do PC, deixar a estrutura alcançar uma temperatura estável ou corrigir a deriva da linha de base.

### 8.2 Mapeamento e substituição de placa

O arquivo `scripts/eflesh_runtime_config.json` fornecido já contém a ordem dos canais, os sinais XYZ e a linha de base sem carga da unidade montada. A inferência normal e a espacial usam essa configuração diretamente.

Se a PCB 5X for substituída, ou se a orientação da PCB, a polaridade dos ímãs, a ordem da fiação ou a ordem dos endereços dos sensores mudarem, confirme novamente o mapeamento dos canais e as direções de pressão. Não use diretamente a configuração de uma placa antiga para inferência em uma placa nova.

### 8.3 Comparação de dados de campo zero entre placas 5X diferentes

Para comparar duas placas, salve um instantâneo separado para cada placa e deixe a configuração de execução ativa intacta:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

O resultado lista deslocamentos de campo zero, ruído, temperatura e correlação para cada sensor. Esta ferramenta compara apenas dados sem carga e não determina direções de pressão. Antes da inferência em uma placa nova, recalibre-a e confirme o mapeamento direcional.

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

## 11. Treinamento de modelos (para desenvolvedores)

O treinamento de modelos não é necessário para o uso cotidiano. Para treinar novamente com dados próprios, use `characterization/train.py`. Faça uma cópia de segurança dos pesos existentes no diretório `artifacts` antes.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

O script de treinamento lê `states.csv` e `sensor_post_baselines.csv` e salva `eflesh_<mode>_mlp128.pt`.

- `normal` usa 15 entradas e gera uma resposta normal relativa.
- `spatial` usa 15 entradas e gera uma resposta espacial de três eixos para uso em pesquisa.
- Os dados oficiais de `shear` usam 30 entradas. Uma única placa 5X não pode treinar nem executar diretamente o modelo oficial de cisalhamento; são necessárias duas entradas táteis ou uma estrutura modificada do modelo.

## 12. Pesquisa do projeto original e recursos de desenvolvimento estrutural

A demonstração de robô em `slip_detection/` requer um robô Stretch, câmeras, serviços AnySkin/reskin, `openteach` e outra infraestrutura externa. `visuoskin/` é um módulo separado de pesquisa em políticas visuotáteis. Sua configuração padrão requer quatro vistas de câmera, dois sensores táteis 15-D, demonstrações com xArm e uma GPU, e não inclui pesos da política prontos para uso. Esses recursos são destinados a desenvolvedores e não fazem parte da operação diária.

## 13. Ferramentas estruturais no Blender (para desenvolvedores)

A coleta de dados, a inferência e a notificação de deslizamento para uso cotidiano não requerem o Blender. Os scripts a seguir modificam estruturas, verificam a geometria de montagem e requerem o Blender. `lattice.obj` é um espaço reservado para o OBJ da treliça real; `out\...` é um diretório de saída de exemplo.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: cria quatro compartimentos para ímãs, a base e a ranhura da PCB, e exporta STL, Blend e prévias. `--pouch-z`, `--slot-width` e `--slot-depth` ajustam a estrutura.
- `make_split_parts.py`: cria a treliça superior, a bandeja inferior, o entalhe para cabo e a prévia da seção.
- `make_so101_pad.py`, `make_so101_jaw.py` e `make_so101_adapter.py`: criam almofadas, mandíbulas e placas adaptadoras SO-101.
- `render_preview.py`: renderiza prévias de um modelo estrutural existente.
- `check_axes.py`, `check_slot.py` e `check_split.py`: verificam a orientação de importação, a ranhura da PCB, a bandeja inferior, o entalhe para cabo e o encaixe das peças divididas.

Os scripts geram protótipos estruturais. Antes de imprimir, verifique paredes finas, saliências, suportes, polaridade dos ímãs e tolerâncias de montagem da PCB no software de fatiamento.

## 14. Recursos de microestrutura

`microstructure/` contém o fluxo de geração e impressão de microestruturas do eFlesh. `cut-cell.ipynb` e `regular.ipynb` dependem de ferramentas C++/CGAL/Eigen compiladas no Linux. O Blender ou o TinkerCAD é usado para adicionar compartimentos para ímãs, e o OrcaSlicer com TPU 95A é usado para impressão. Os downloads oficiais de STL oferecidos separadamente pelo projeto original não fazem parte desta árvore de código-fonte e não têm garantia de corresponder à estrutura atual do produto eFlesh.

## 15. Problemas comuns

| Sintoma | Verificação e ação |
|---|---|
| Nenhuma porta COM | Verifique o cabo de dados e o modo USB. O Gerenciador de Dispositivos do Windows deve mostrar um dispositivo serial USB com `303A:1001`. Use `esptool chip_id` para uma verificação somente leitura do chip. |
| A porta existe, mas não chegam dados | Confirme que nenhum outro programa está usando a porta e que o firmware deste projeto está gravado. Para o ESP32-S3, use USB CDC On Boot ou a UART correta. |
| A taxa de quadros não é 100 Hz | Confirme que o ESP32-S3 usa o ambiente `esp32s3_supermini` e a definição de placa incluída no projeto. |
| Alguns canais ficam em zero ou todos parecem anormais | Desligue e verifique 3,3 V, GND, SDA/SCL, conectores e as conexões dos sensores. |
| Ruído ou linha de base com deriva lenta | Deixe aquecer por vários minutos, mantenha o conjunto sem carga e parado e depois recalibre. Mantenha mãos, objetos ferromagnéticos e ferramentas magnéticas fortes afastados durante o uso. |
| A direção normal ou espacial parece errada | Verifique a ordem e os sinais em `scripts/eflesh_runtime_config.json`. Confirme que a orientação da PCB, a polaridade dos ímãs e a ordem da fiação não mudaram. |
| A saída normal fica ligeiramente negativa sem carga | O modelo tem um deslocamento sem carga. Recalibre sem carga e com o conjunto estável. A saída não é um valor de força calibrado. |
| A saída espacial muda abruptamente | A entrada está fora da faixa adequada do modelo espacial. Reduza a força de pressão. A saída espacial destina-se apenas à observação em pesquisa. |
| A notificação de deslizamento aparece em repouso ou durante pressões fortes | Em repouso, verifique primeiro as conexões e a linha de base. Durante pressões fortes, o alerta é uma notificação de perturbação e não comprova deslizamento real. |

## 16. Segurança e limitações

- Conecte o VDD **somente a 3,3 V**, nunca a 5 V.
- Os ímãs N52 são encapsulados e não precisam de alimentação. Não os desmonte, não os aqueça nem os perfure. Mantenha-os longe de crianças, cartões magnéticos, implantes médicos e dispositivos sensíveis a campos magnéticos.
- Motores, codificadores magnéticos, alto-falantes, ferramentas magnéticas fortes e materiais ferromagnéticos podem perturbar as leituras.
- A resposta normal não é um valor calibrado em newtons ou gramas. A resposta espacial não é base para posicionamento ou medição dimensional. Um alerta de deslizamento, isoladamente, não é prova de deslizamento real e não deve ser usado como sinal de controle de atuador.
- Não há inferência de modelos na placa, alertas de deslizamento na placa, transferência de dados por Wi-Fi/BLE nem controle de garra.

## 17. Índice de comandos

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Este repositório é a versão de engenharia local do eFlesh. O artigo, o código, a licença e os nomes originais dos arquivos de modelo do projeto original do eFlesh continuam atribuídos às respectivas fontes.

