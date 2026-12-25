---
title: "Guia do utilizador do eFlesh"
description: "Este projeto é uma implementação local da abordagem de sensorização táctil magnética eFlesh, de código aberto. Este guia destina-se a clientes e utilizadores em geral e explica as ligações, a gravação de firmware, a captura de dados, a calibração, as saídas dos modelos e as notificações de escorregamento."
---

# Guia do utilizador do eFlesh

Via oficial QT Py/SAMD21 e via local ESP32-S3 Super Mini

> Tutoriais passo a passo: [Índice ordenado dos tutoriais](tutorials/README.md)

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

## 3. Ambiente no PC

O Windows é suportado. Recomenda-se Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

A compilação do firmware requer PlatformIO 6. O PlatformIO descarrega a plataforma, o framework e o compilador necessários na primeira compilação. Os scripts do Blender requerem uma instalação autónoma do Blender e são executados no ambiente Python do Blender.

## 4. Ligações de hardware

Nos comandos abaixo, `COMx` é um marcador de posição para a porta série real apresentada no Gestor de Dispositivos, por exemplo `COM3`. A configuração fornecida utiliza `port: null` e não pré-seleciona uma porta para um computador específico.

### 4.1 ESP32-S3 Super Mini

Utilize os pinos I²C predefinidos da variante `esp32s3` do Arduino:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **apenas 3,3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Confirme os nomes dos sinais e a ordem dos pinos em vez de confiar na cor dos fios. O firmware fornecido comunica por USB nativo com o ID do dispositivo `VID:PID=303A:1001`. Desligue a alimentação antes de substituir a PCB 5X.

### 4.2 QT Py SAMD21 oficial

Utilize uma Adafruit QT Py SAMD21 (produto 4600) ou uma Trinket M0. Ligue a PCB 5X à placa com um cabo Qwiic/STEMMA e ligue a placa ao PC com USB-C. Nesta via, o firmware utiliza automaticamente o caminho oficial `SERIAL_PORT_USBVIRTUAL`.

## 5. Compilar e gravar

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Ambas as placas utilizam o mesmo código-fonte de firmware; o ambiente de compilação seleciona a implementação correspondente.

A placa ESP32-S3 utiliza `boards/esp32s3_supermini.json`, com 4 MB de Flash e partições `default.csv`. Utilize o ambiente `esp32s3_supermini` fornecido com o projeto. Não o substitua por uma configuração genérica de 8 MB ou sem PSRAM.

Após a gravação, ambas as vias utilizam 115200 baud. A placa ESP32-S3 emite dados a cerca de 100 Hz. A via oficial QT Py mantém a temporização original.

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

## 7. Capturar dados CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

As colunas são `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` regista o momento em que o PC recebeu a trama.

No final, o programa indica o número de tramas, a taxa e a duração, e apresenta a média inicial, a média final e o desvio-padrão de cada eixo. Utilize estes valores para verificar o ruído em repouso e a deriva da linha de base.

## 8. Calibração e substituição de hardware

### 8.1 Calibração sem carga

Remova todo o contacto, mantenha o conjunto imóvel e deixe-o aquecer durante alguns minutos antes de executar:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` mantém a ordem e os sinais atuais dos canais e atualiza apenas a porta, a linha de base sem carga e as estatísticas de calibração. Execute novamente a calibração sem carga após mudar de porta no PC, deixar a estrutura atingir uma temperatura estável ou corrigir a deriva da linha de base.

### 8.2 Mapeamento e substituição da placa

O ficheiro `scripts/eflesh_runtime_config.json` fornecido já contém a ordem dos canais, os sinais XYZ e a linha de base sem carga do conjunto montado. A inferência normal e espacial utiliza diretamente esta configuração.

Se substituir a PCB 5X ou se alterar a orientação da PCB, a polaridade dos ímanes, a ordem da cablagem ou a ordem dos endereços dos sensores, confirme novamente o mapeamento dos canais e as direções da pressão. Não utilize diretamente a configuração de uma placa antiga para inferência numa placa nova.

### 8.3 Comparar dados de campo nulo de diferentes placas 5X

Para comparar duas placas, guarde um instantâneo separado para cada placa e não altere a configuração de execução ativa:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

O resultado apresenta os desvios de campo nulo, o ruído, a temperatura e a correlação para cada sensor. Esta ferramenta compara apenas dados sem carga e não determina as direções da pressão. Antes de executar a inferência numa placa nova, volte a calibrá-la e confirme o mapeamento direcional.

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

## 11. Treino de modelos (para fins de desenvolvimento)

O treino de modelos não é necessário para a utilização diária. Para voltar a treinar com dados personalizados, utilize `characterization/train.py`. Faça primeiro uma cópia de segurança dos pesos existentes no diretório `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

O programa de treino lê `states.csv` e `sensor_post_baselines.csv` e guarda `eflesh_<mode>_mlp128.pt`.

- `normal` utiliza 15 entradas e gera uma resposta normal relativa.
- `spatial` utiliza 15 entradas e gera uma resposta espacial de três eixos para uso em investigação.
- Os dados oficiais de `shear` utilizam 30 entradas. Uma única placa 5X não pode treinar nem executar diretamente o modelo oficial de corte; são necessárias duas entradas tácteis ou uma estrutura de modelo modificada.

## 12. Recursos de investigação a montante e de desenvolvimento de estruturas

A demonstração robótica em `slip_detection/` requer um robô Stretch, câmaras, serviços AnySkin/reskin, `openteach` e outra infraestrutura externa. `visuoskin/` é um módulo separado de investigação sobre políticas visuotácteis. A configuração predefinida requer quatro vistas de câmara, dois sensores tácteis de 15 dimensões, demonstrações com xArm e uma GPU, mas não inclui pesos da política prontos a utilizar. Estes recursos destinam-se a programadores e não fazem parte do funcionamento diário.

## 13. Ferramentas de estrutura em Blender (para fins de desenvolvimento)

No dia a dia, a recolha de dados, a inferência e a notificação de escorregamento não requerem Blender. Os seguintes scripts modificam estruturas, verificam a geometria do conjunto e requerem Blender. `lattice.obj` é um marcador de posição para o ficheiro OBJ real da treliça; `out\...` é um diretório de saída de exemplo.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: cria quatro alojamentos para ímanes, a base e a ranhura da PCB, e exporta STL, Blend e pré-visualizações. `--pouch-z`, `--slot-width` e `--slot-depth` ajustam a estrutura.
- `make_split_parts.py`: cria a treliça superior, a bandeja inferior, o entalhe para o cabo e a pré-visualização da secção.
- `make_so101_pad.py`, `make_so101_jaw.py` e `make_so101_adapter.py`: criam almofadas, garras e placas adaptadoras SO-101.
- `render_preview.py`: gera pré-visualizações a partir de um modelo estrutural existente.
- `check_axes.py`, `check_slot.py` e `check_split.py`: verificam a orientação de importação, a ranhura da PCB, a bandeja inferior, o entalhe para o cabo e o ajuste das peças separadas.

Os scripts produzem protótipos estruturais. Antes de imprimir, verifique no software de fatiamento as paredes finas, as saliências, os suportes, a polaridade dos ímanes e as tolerâncias de montagem da PCB.

## 14. Recursos de microestrutura

`microstructure/` contém o fluxo de trabalho do eFlesh para a geração e impressão de microestruturas. `cut-cell.ipynb` e `regular.ipynb` dependem de ferramentas C++/CGAL/Eigen compiladas em Linux. O Blender ou o TinkerCAD é utilizado para adicionar alojamentos para ímanes e o OrcaSlicer com TPU 95A é utilizado para a impressão. Os ficheiros STL oficiais disponibilizados separadamente pelo projeto a montante não fazem parte desta árvore de código-fonte e não é garantido que correspondam à estrutura atual do produto eFlesh.

## 15. Problemas comuns

| Sintoma | Verificação e ação |
|---|---|
| Nenhuma porta COM | Verifique o cabo de dados e o modo USB. O Gestor de Dispositivos do Windows deve mostrar um dispositivo série USB com `303A:1001`. Utilize `esptool chip_id` para uma verificação apenas de leitura do chip. |
| A porta existe, mas não chegam dados | Confirme que nenhum outro software está a utilizar a porta e que o firmware deste projeto está gravado. Para a placa ESP32-S3, ative a opção USB CDC On Boot ou utilize a UART correta. |
| A taxa de tramas não é de 100 Hz | Confirme que a placa ESP32-S3 utiliza o ambiente `esp32s3_supermini` e a definição de placa fornecida com o projeto. |
| Alguns canais ficam a zero ou todos parecem anómalos | Desligue a alimentação e verifique os 3,3 V, GND, SDA/SCL, os conetores e as ligações dos sensores. |
| O ruído ou a linha de base apresenta uma deriva lenta | Deixe aquecer durante vários minutos, mantenha o conjunto sem carga e imóvel e calibre novamente. Durante a utilização, mantenha afastados as mãos, os objetos ferromagnéticos e as ferramentas magnéticas fortes. |
| A direção normal ou espacial parece incorreta | Verifique a ordem e os sinais em `scripts/eflesh_runtime_config.json`. Confirme que a orientação da PCB, a polaridade dos ímanes e a ordem da cablagem não foram alteradas. |
| A saída normal é ligeiramente negativa sem carga | O modelo apresenta um desvio sem carga. Volte a calibrar com o conjunto sem carga e estável. A saída não é um valor de força calibrado. |
| A saída espacial varia bruscamente | A entrada está fora do intervalo adequado do modelo espacial. Reduza a força da pressão. A saída espacial destina-se apenas à observação no âmbito da investigação. |
| A notificação de escorregamento surge em repouso ou durante pressões fortes | Em repouso, verifique primeiro as ligações e a linha de base. Durante pressões fortes, o alerta é uma notificação de perturbação e não prova a existência de escorregamento real. |

## 16. Segurança e limitações

- Ligue o VDD **apenas a 3,3 V**, nunca a 5 V.
- Os ímanes N52 estão encapsulados e não requerem alimentação. Não os desmonte, aqueça nem perfure. Mantenha-os afastados de crianças, cartões magnéticos, implantes médicos e dispositivos sensíveis a campos magnéticos.
- Motores, codificadores magnéticos, altifalantes, ferramentas magnéticas fortes e materiais ferromagnéticos podem perturbar as leituras.
- A resposta normal não é um valor calibrado em newtons ou gramas. A resposta espacial não serve de base para posicionamento ou medição dimensional. Um alerta de escorregamento, por si só, não prova a existência de escorregamento real e não deve ser usado como sinal de controlo de um atuador.
- O produto não inclui inferência de modelos a bordo, alarmes de escorregamento a bordo, transferência de dados por Wi-Fi/BLE nem controlo de pinça.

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

Este repositório corresponde à versão de engenharia local do eFlesh. O artigo, o código, a licença e os nomes originais dos ficheiros do eFlesh a montante continuam a ser atribuídos às respetivas fontes.

