# Embedded System Final Project

A sensor-controlled color-memory game built around an STM32 NUCLEO-F411RE, an ESP32-S3 Wi-Fi bridge, a Node.js backend, and a Next.js web frontend. The player watches a sequence on the STM32 RGB LED, then repeats it using the joystick.

## System Architecture

```mermaid
flowchart LR
    SENSORS["Joystick axes and switches"] --> STM["STM32 NUCLEO-F411RE"]
    STM -->|UART JSON telemetry| ESP["ESP32-S3"]
    ESP -->|MQTT @msg/data| CLOUD["NETPIE"]
    CLOUD -->|MQTT| API["Node.js backend"]
    API -->|Socket.IO sensor_update| WEB["Next.js frontend"]
    WEB -->|Socket.IO send_command| API
    API -->|MQTT @msg/cmd| CLOUD
    CLOUD -->|MQTT| ESP
    ESP -->|UART color command| STM
    STM --> LED["RGB LED"]
```

The STM32 samples the joystick axes and switches and controls the RGB LED. The ESP32-S3 bridges the STM32's UART messages to NETPIE MQTT. The backend relays telemetry to the frontend over Socket.IO and forwards color commands in the reverse direction. The frontend handles the game rules and score locally; this implementation does not store scores in a backend database.

## Repository Layout

```text
firmware/
  stm32/Project/         STM32CubeIDE project and input/LED firmware
  esp32/                 ESP32-S3 UART-to-NETPIE bridge
backend/                 Express, Socket.IO, and NETPIE MQTT service
frontend/                Next.js color-memory game and sensor UI
docs/
  backend.md             Backend setup and Socket.IO events
  esp32.md               ESP32 setup, wiring, and message flow
  gameplay.md            Game rules and sensor-driven controls
  protocol-examples.md   Current UART, MQTT, and Socket.IO payloads
```

## Getting Started

1. Configure and flash the STM32CubeIDE project in `firmware/stm32/Project`.
2. Copy `firmware/esp32/config.h.example` to `firmware/esp32/config.h`, set the Wi-Fi and NETPIE credentials, then flash `firmware/esp32/esp32.ino`.
3. Configure and start the backend as described in [Backend Setup](docs/backend.md).
4. In `frontend/`, install dependencies with `npm install`, set `NEXT_PUBLIC_SOCKET_URL` (see `.env.example`), and run `npm run dev`.

The frontend defaults to `http://localhost:4000` for the backend. Start and configure all device, cloud, backend, and frontend components for hardware gameplay. The web color buttons are also available for selecting answers.

## Documentation

- [How to Play with the Sensors](docs/gameplay.md)
- [Current Data Protocol](docs/protocol-examples.md)
- [ESP32-S3 Bridge Setup](docs/esp32.md)
- [Backend Setup and Socket.IO API](docs/backend.md)
