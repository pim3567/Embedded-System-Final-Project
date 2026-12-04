# Current Data and Command Protocol

This document describes the protocol currently used by the firmware and application. It is based on the code in `firmware/stm32/Project/Core/Src/main.c`, `firmware/esp32/esp32.ino`, `backend/server.js`, and `frontend/src`.

## 1. STM32 to ESP32-S3: UART telemetry

- USART1 runs at `115200 baud, 8N1`. The STM32 sends a JSON object followed by CRLF (`\r\n`); the ESP32 reads through newline.
- The STM32 payload contains `btn`, `x`, `y`, and `sw`. `x` and `y` are 12-bit ADC values (`0`-`4095`); button fields are `0` or `1`.
- The ESP32 publishes at most once every 300 ms to NETPIE topic `@msg/data`, wrapped in a `data` object.

STM32 UART example:

```json
{"btn":0,"x":2048,"y":2048,"sw":0}
```

NETPIE MQTT payload example:

```json
{"data":{"btn":0,"joy_x":2048,"joy_y":2048,"sw":0,"status":"on"}}
```

The ESP32 maps STM32 `x`/`y` to `joy_x`/`joy_y`. NETPIE Device Shadow is not used by the current firmware.

## 2. NETPIE to backend to frontend: telemetry

The backend subscribes to NETPIE topic `@msg/data`. It emits the `data` object (or the whole payload if there is no `data` property) to all Socket.IO clients as `sensor_update`.

Frontend sensor fields:

| Field | Type / values | Meaning |
| --- | --- | --- |
| `joy_x`, `joy_y` | Number, `0`-`4095` | Joystick axes |
| `btn` | Number or boolean, `0`/`1` | Button signal used by the game for the hint hold |
| `sw` | Number or boolean, `0`/`1` | Switch signal used by the game to confirm |
| `status` | String | Bridge status (`"on"` in current ESP32 firmware) |

The frontend also accepts axis aliases `x` and `y`. Button values are debounced in the frontend before game actions are triggered.

## 3. Frontend to STM32: RGB LED command

The frontend emits a Socket.IO `send_command` event with a `color` value. The backend serializes the object and publishes it to NETPIE `@msg/cmd`. The ESP32 forwards the message to the STM32 over UART.

```json
{"color":2}
```

The STM32 currently accepts the compact 11-byte command `{"color":N}` where `N` is `0`-`4`. `0` turns the LED off; `1`-`4` select red, purple, blue, and green respectively. Use compact JSON so the command matches the STM32's fixed-length UART receive parser.

## 4. Hardware and signal mapping

The ESP32 bridge uses `Serial2` at `115200 baud, 8N1`: ESP32-S3 GPIO 18 is RX (connect to STM32 USART1 TX), GPIO 17 is TX (connect to STM32 USART1 RX), and both boards need a common ground. Verify the signal voltage levels and board pinout before connecting.

The STM32 project reads joystick axes on ADC channels 0 and 1 (PA0 and PA1), `btn` from PA4, and `sw` from PC0. The game expects `btn` to be the hint button and `sw` to be the confirm switch. Verify that the physical wiring matches these roles; the current STM32 source comments describe PA4 as the joystick switch, which may not match the frontend's role naming.

For ESP32 Wi-Fi and NETPIE credentials, follow [ESP32-S3 Bridge Setup](esp32.md). Keep credentials out of tracked source files.

[Back to README](../README.md)
