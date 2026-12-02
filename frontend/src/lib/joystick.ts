export type JoystickDirection = "up" | "down" | "left" | "right";

export type JoystickCalibration = {
  centerX: number;
  centerY: number;
  deadZoneX: number;
  deadZoneY: number;
  invertX: boolean;
  invertY: boolean;
};

export type GridPosition = "A" | "B" | "C" | "D";

export const DEFAULT_JOYSTICK_CALIBRATION: JoystickCalibration = {
  centerX: 2048,
  centerY: 2048,
  deadZoneX: 600,
  deadZoneY: 600,
  invertX: false,
  invertY: false,
};

export function deriveJoystickDirection(
  x: number | null | undefined,
  y: number | null | undefined,
  calibration: JoystickCalibration,
): JoystickDirection | null {
  if (typeof x !== "number" || typeof y !== "number") {
    return null;
  }

  const offsetX = (x - calibration.centerX) * (calibration.invertX ? -1 : 1);
  const offsetY = (y - calibration.centerY) * (calibration.invertY ? -1 : 1);
  const absX = Math.abs(offsetX);
  const absY = Math.abs(offsetY);

  if (absX >= absY && absX > calibration.deadZoneX) {
    return offsetX < 0 ? "left" : "right";
  }

  if (absY > absX && absY > calibration.deadZoneY) {
    return offsetY < 0 ? "up" : "down";
  }

  return null;
}

export function moveGridPosition(
  current: GridPosition,
  direction: JoystickDirection,
): GridPosition {
  if (current === "A") {
    if (direction === "right") return "B";
    if (direction === "down") return "C";
  }
  if (current === "B") {
    if (direction === "left") return "A";
    if (direction === "down") return "D";
  }
  if (current === "C") {
    if (direction === "up") return "A";
    if (direction === "right") return "D";
  }
  if (current === "D") {
    if (direction === "up") return "B";
    if (direction === "left") return "C";
  }
  return current;
}
