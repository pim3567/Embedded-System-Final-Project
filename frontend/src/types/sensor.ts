export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

export type SensorPayload = {
  btn?: number | boolean | null;
  joy_x?: number | null;
  joy_y?: number | null;
  status?: string | null;
  [key: string]: unknown;
};
