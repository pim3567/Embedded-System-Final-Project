export type JoystickDirection = "up" | "down" | "left" | "right";

export type JoystickCalibration = {
  centerX: number;
  centerY: number;
  deadZoneX: number;
  deadZoneY: number;
  invertX: boolean;
  invertY: boolean;
  swapAxes: boolean;
};

export type GridPosition = 1 | 2 | 3 | 4;

export const DEFAULT_JOYSTICK_CALIBRATION: JoystickCalibration = {
  centerX: 2048,
  centerY: 2048,
  deadZoneX: 600,
  deadZoneY: 600,
  invertX: true,
  invertY: false,
  swapAxes: true,
};

export function deriveJoystickDirection(
  x: number | null | undefined,
  y: number | null | undefined,
  calibration: JoystickCalibration,
): JoystickDirection | null {
  if (typeof x !== "number" || typeof y !== "number") {
    return null;
  }

  const effectiveX = calibration.swapAxes ? y : x;
  const effectiveY = calibration.swapAxes ? x : y;
  const effectiveCenterX = calibration.swapAxes
    ? calibration.centerY
    : calibration.centerX;
  const effectiveCenterY = calibration.swapAxes
    ? calibration.centerX
    : calibration.centerY;
  const effectiveDeadZoneX = calibration.swapAxes
    ? calibration.deadZoneY
    : calibration.deadZoneX;
  const effectiveDeadZoneY = calibration.swapAxes
    ? calibration.deadZoneX
    : calibration.deadZoneY;

  const offsetX =
    (effectiveX - effectiveCenterX) * (calibration.invertX ? -1 : 1);
  const offsetY =
    (effectiveY - effectiveCenterY) * (calibration.invertY ? -1 : 1);
  const absX = Math.abs(offsetX);
  const absY = Math.abs(offsetY);

  if (absX >= absY && absX > effectiveDeadZoneX) {
    return offsetX < 0 ? "left" : "right";
  }

  if (absY > absX && absY > effectiveDeadZoneY) {
    return offsetY < 0 ? "up" : "down";
  }

  return null;
}

export function moveGridPosition(
  current: GridPosition,
  direction: JoystickDirection,
): GridPosition {
  if (current === 1) {
    if (direction === "right") return 2;
    if (direction === "down") return 3;
  }
  if (current === 2) {
    if (direction === "left") return 1;
    if (direction === "down") return 4;
  }
  if (current === 3) {
    if (direction === "up") return 1;
    if (direction === "right") return 4;
  }
  if (current === 4) {
    if (direction === "up") return 2;
    if (direction === "left") return 3;
  }
  return current;
}
