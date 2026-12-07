# How to Play: Sensor-Controlled Color Memory

The game uses the STM32 joystick, two digital button signals, and RGB LED. The browser runs the game rules; the STM32 reads the hardware and displays the color sequence. Sensor updates travel through the ESP32-S3 and NETPIE to the backend, then reach the browser over Socket.IO. LED commands travel back along the same path.

## Starting a Game

Open the frontend and select **Play**. The STM32 LED displays a sequence of colors. Watch the order, then reproduce it using the color grid. A new color is added after each correctly completed sequence, so the sequence gets longer each round.

The score counts completed sequences. The best score is saved in the browser's local storage. An incorrect selection ends the game.

## Sensor Controls

| Action | Sensor input | How to use it |
| --- | --- | --- |
| Move the selection | Joystick X/Y axes (`joy_x`, `joy_y`) | Push the joystick to move around the 2-by-2 color grid. Release it toward the center before moving in the same direction again. |
| Confirm a color or menu choice | Confirm switch (`sw`) | Press and release the switch to submit the selected color or activate the selected menu action. |
| Reveal a hint | Hint button (`btn`) | Hold while answering for about 700 ms. It reveals the next expected color and consumes one hint. Each game starts with three hints. |

The four grid positions and LED command values are:

| Position | Color | STM32 LED command |
| --- | --- | --- |
| 1 (top-left) | Red | `1` |
| 2 (top-right) | Purple | `2` |
| 3 (bottom-left) | Blue | `3` |
| 4 (bottom-right) | Green | `4` |

The center of each joystick axis is calibrated to `2048`, with a `600`-count dead zone. The frontend swaps the axes and inverts the horizontal direction to match the current setup. If movement directions do not match the physical joystick, check the calibration and wiring.

The browser's color buttons can also be clicked to select a color. Hardware navigation and LED playback require the sensor bridge and backend to be connected.

## Hardware Signal Roles

The firmware currently sends `btn` from STM32 PA4 and `sw` from PC0. The frontend interprets `btn` as the hint control and `sw` as the confirm control. However, the STM32 source comment identifies PA4 as the joystick switch. Confirm the real wiring against these roles before play; if the joystick switch is wired to PA4 and the separate button to PC0, update the firmware field mapping or connect the controls to match the expected roles.

See [Current Data Protocol](protocol-examples.md) for sensor payloads and the LED command path, and [ESP32-S3 Bridge Setup](esp32.md) for the bridge wiring.

[Back to README](../README.md)
