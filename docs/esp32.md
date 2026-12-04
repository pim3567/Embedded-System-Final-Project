# ESP32-S3 Wi-Fi Bridge Firmware

This repository contains the Arduino/C++ firmware for **ESP32-S3 (NodeMCU-32S / N16R8)**. It functions as an IoT gateway bridge between the **STM32 NUCLEO-F411RE** (via UART) and **NETPIE 2020 Cloud** (via MQTT over Wi-Fi).

---

## 🌟 Key Features

1. **Wi-Fi Connectivity:** Auto-reconnects to configured Wi-Fi Hotspot.
2. **NETPIE 2020 MQTT Client:** Publishes telemetry to `@msg/data` and subscribes to incoming commands on `@msg/cmd`.
3. **Hardware UART Interfacing (Serial2):** Reads raw JSON string from STM32, validates/parses JSON payload, and passes parsed telemetry to the Cloud.
4. **Cloud-to-Board Forwarding:** Forwards incoming commands from NETPIE topic `@msg/cmd` to STM32 via `Serial2`.
5. **Periodic Telemetry:** Publishes valid sensor data at a 300 ms interval while connected.

---

## 🔌 Hardware Wiring Guide

Connect the ESP32-S3 to the STM32 NUCLEO-F411RE using `Serial2` and USART1:

| ESP32-S3 Pin | Signal | STM32 NUCLEO-F411RE Pin   | Note                          |
| :----------- | :----- | :------------------------ | :---------------------------- |
| **GPIO 18**  | RX2    | **USART1 TX (PA9)** | Connect RX to TX |
| **GPIO 17**  | TX2    | **USART1 RX (PA10)** | Connect TX to RX |
| **GND**      | Ground | **GND** | Common ground is required |

> ⚠️ **Note:** Always ensure both boards share a common GND to reference voltage levels accurately.

---

## 🛠️ Software Requirements & Libraries

- **IDE:** Arduino IDE 2.x or VS Code with PlatformIO
- **Board Manager:** ESP32 by Espressif Systems (v2.0.x or higher)
- **Required Libraries:**
  - `WiFi` (Built-in ESP32)
  - `PubSubClient` by Nick O'Leary (MQTT protocol)
  - `ArduinoJson` by Benoit Blanchon (JSON parser version 6.x)

---

## ⚙️ Configuration Setup (`config.h`)

Before flashing the code to ESP32-S3, create/update the `config.h` file with your Wi-Fi credentials and NETPIE 2020 Device Keys:

```cpp
#ifndef CONFIG_H
#define CONFIG_H

// Wi-Fi Configuration
#define WIFI_SSID     "YOUR_WIFI_HOTSPOT_NAME"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// NETPIE 2020 MQTT Broker Credentials
#define MQTT_SERVER    "broker.netpie.io"
#define MQTT_PORT      1883
#define MQTT_CLIENT_ID "YOUR_ESP32_CLIENT_ID"
#define MQTT_TOKEN     "YOUR_ESP32_TOKEN"
#define MQTT_SECRET    "YOUR_ESP32_SECRET"

#endif
```

---

## 📑 Data Protocol & Payload Structure

### 1. STM32 ➔ ESP32-S3 (USART1 / Serial2 @ 115200 Baud)

STM32 sends JSON strings terminated with CRLF (`\r\n`). The ESP32 reads through newline:

```json
{"btn":0,"x":2048,"y":2048,"sw":0}
```

### 2. ESP32-S3 ➔ NETPIE (`@msg/data`)

The ESP32 maps `x` and `y` to `joy_x` and `joy_y`, adds a bridge status, and publishes at most once every 300 ms:

```json
{
  "data": {
    "btn": 0,
    "joy_x": 2048,
    "joy_y": 2048,
    "sw": 0,
    "status": "on"
  }
}
```

The current firmware publishes to `@msg/data`; it does not update the NETPIE Device Shadow.

### 3. NETPIE ➔ ESP32-S3 ➔ STM32 (`@msg/cmd`)

Incoming commands on topic `@msg/cmd` are received in `callback()` and forwarded via `Serial2.print(message)` to STM32. The STM32 currently expects a compact command such as `{"color":2}`.

---

## 📂 Folder Structure

```text
firmware/esp32/
├── esp32.ino          # Main Arduino firmware source code
└── config.h.example   # Template for Wi-Fi and NETPIE credentials
```
