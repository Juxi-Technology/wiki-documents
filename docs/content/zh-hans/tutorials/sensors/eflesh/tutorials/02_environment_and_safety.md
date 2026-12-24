---
title: "第 02 步：准备运行环境并确认安全边界"
description: "安装主机端依赖，并确认供电、磁体与模型输出的安全边界。"
---

# 第 02 步：准备运行环境并确认安全边界

> **本步目标**：安装主机端依赖，并确认供电、磁体与模型输出的安全边界。
>
> **开始前**：完成第 01 步，已了解系统组成。
>
> **完成后**：依赖安装完成，知道 VDD 只能接 3.3 V，并能正确解释模型输出。

[返回分步教程目录](README.md)

## 3. 电脑端环境

支持 Windows 主机。推荐 Python 3.10，并安装：

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

固件编译需要 PlatformIO 6。PlatformIO 首次编译时会下载对应平台、框架和编译器。Blender 脚本需要单独安装 Blender，并在 Blender 的 Python 环境中运行。

## 16. 安全与使用限制

- VDD 仅接 **3.3 V**，禁止接 5 V。
- N52 磁铁已封装且不需要供电。不要拆解、加热或刺穿；远离儿童、磁卡、医疗植入设备和磁场敏感器件。
- 电机、磁编码器、扬声器、强磁工具和铁磁材料可能干扰读数。
- 法向响应不是计量后的牛顿值或克数；空间响应不能作为定位或尺寸依据；滑移提示不能单独作为真实滑移判断或执行器控制信号。
- 当前不提供开发板端模型推理、板端滑移报警、Wi-Fi/BLE 数据传输和夹爪控制功能。

## 完成检查

- [ ] Python 与主机端依赖已安装
- [ ] 已确认 VDD 仅接 3.3 V，禁止 5 V
- [ ] 已确认法向模型输出不是标定后的 N 或 g

## 下一步

- 下一教程：[第 03 步：连接硬件（ESP32-S3 与官方 QT Py/SAMD21 两条路线）](03_hardware_connections.md)
- 上一教程：[第 01 步：认识 eFlesh 系统与使用范围](01_project_overview.md)
