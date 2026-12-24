---
title: 传感器与感知
description: "钜犀科技传感器与感知教程首页：汇总 IMU 姿态传感器、GPS 北斗定位模块等感知产品的使用教程与资料。"
---

# 传感器与感知

欢迎来到传感器与感知教程！这里包含各类传感器和感知模块的使用指南。

---

## 产品列表

### IMU惯性导航模块

高精度6/9/10轴惯性测量单元，内置传感器融合算法，提供稳定实时姿态数据。

- [IMU模块首页](./imu/index.md)
- [IMU产品信息](./imu/product-info.md)
- [网页上位机](./imu/web-host-console.md)
- [MicroDuck 集成](./imu/microduck-integration.md)
- [ROS1示例](./imu/ros-examples/ros1.md)
- [ROS2示例](./imu/ros-examples/ros2.md)
- [多板卡示例](./imu/multi-board-examples/overview.md)

#### IMU 惯性导航模块
- [IMU 校准](./imu/calibration.md)
- [文件远程传输](./imu/remote-file-transfer.md)
- [SSH文件传输](./imu/ssh-file-transfer.md)

#### 多板卡示例
- [PC 通信](./imu/multi-board-examples/pc-communication.md)

#### I2C 通信
- [Arduino](./imu/multi-board-examples/i2c-communication/arduino.md)
- [Jetson系列](./imu/multi-board-examples/i2c-communication/jetson.md)
- [树莓派5](./imu/multi-board-examples/i2c-communication/raspberry-pi.md)
- [RDK系列](./imu/multi-board-examples/i2c-communication/rdk.md)
- [STM32 F103C8T6](./imu/multi-board-examples/i2c-communication/stm32.md)

#### 串口通信
- [Arduino](./imu/multi-board-examples/serial-communication/arduino.md)
- [Jetson系列](./imu/multi-board-examples/serial-communication/jetson.md)
- [树莓派5](./imu/multi-board-examples/serial-communication/raspberry-pi.md)
- [RDK系列](./imu/multi-board-examples/serial-communication/rdk.md)
- [STM32 F103C8T6](./imu/multi-board-examples/serial-communication/stm32.md)

### GPS 北斗定位模块

GPS & 北斗定位模块全平台教程:51 单片机、Arduino、STM32、Jetson、树莓派与 ROS,含 AGNSS 辅助定位与地图定位误差排查。

- [模块资料](./gps/GPS-Module-Info.md)
- [51 单片机:GPS 数据解析](./gps/51-MCU-GPS-Parsing.md)
- [Arduino:位置信息读取](./gps/Arduino-Location-Reading.md)
- [Arduino:位置信息解析](./gps/Arduino-Location-Parsing.md)
- [STM32F103:GPS 解析输出](./gps/STM32F103-GPS-Parsing.md)
- [Jetson:位置信息解析](./gps/Jetson-GPS-Parsing.md)
- [Jetson:AGNSS 辅助定位](./gps/Jetson-AGNSS.md)
- [Jetson:百度地图 API 申请](./gps/Jetson-Baidu-Map-API.md)
- [树莓派:位置信息解析](./gps/RaspberryPi-GPS-Parsing.md)
- [树莓派:AGNSS 辅助定位](./gps/RaspberryPi-AGNSS.md)
- [树莓派:百度地图 API 申请](./gps/RaspberryPi-Baidu-Map-API.md)
- [ROS:使用前准备](./gps/ROS-Preparation.md)
- [ROS:读取 GPS 数据](./gps/ROS-Read-GPS-Data.md)
- [ROS:绘制 GPS 轨迹](./gps/ROS-Draw-GPS-Track.md)
- [地图定位误差排查](./gps/Map-Location-Error.md)

### eFlesh 磁感应模块

eFlesh 磁感应模块：包含完整使用教程与 14 步分步教程，覆盖硬件连接、固件烧录、数据采集、校准、模型推理和滑移提示。

- [eFlesh 使用教程](./eflesh/eFlesh_User_Guide.md)
- [分步教程](./eflesh/tutorials/README.md)
- [01 认识系统与使用范围](./eflesh/tutorials/01_project_overview.md)
- [02 准备环境与安全](./eflesh/tutorials/02_environment_and_safety.md)
- [03 硬件连接](./eflesh/tutorials/03_hardware_connections.md)
- [04 编译与烧录](./eflesh/tutorials/04_build_and_flash.md)
- [05 读取数据与可视化](./eflesh/tutorials/05_stream_and_visualize.md)
- [06 采集 CSV](./eflesh/tutorials/06_capture_csv.md)
- [07 空载校准与当前映射](./eflesh/tutorials/07_calibration_and_mapping.md)
- [08 更换板卡时的零场对比](./eflesh/tutorials/08_compare_boards.md)
- [09 法向与空间响应](./eflesh/tutorials/09_model_inference.md)
- [10 滑移提示](./eflesh/tutorials/10_slip_detection.md)
- [11 模型训练](./eflesh/tutorials/11_characterization_training.md)
- [12 研究与结构开发资源](./eflesh/tutorials/12_upstream_research.md)
- [13 结构与微结构工具](./eflesh/tutorials/13_structure_and_microstructure.md)
- [14 常见问题与命令速查](./eflesh/tutorials/14_troubleshooting_reference.md)

---

## 技术支持

如有问题，请联系：

- 📧 邮箱：support@juxitech.com
- 💬 GitHub Issues：[问题反馈](https://github.com/Juxi-Technology/wiki-documents/issues)