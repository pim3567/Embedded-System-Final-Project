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

export type GridPosition = "A" | "B" | "C" | "D";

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
