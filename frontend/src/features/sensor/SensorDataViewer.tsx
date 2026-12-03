type SensorDataViewerProps = {
  sensorData: unknown;
};

export function SensorDataViewer({ sensorData }: SensorDataViewerProps) {
  return (
    <section className="raw-sensor-panel">
      <h2>Latest Raw Payload</h2>
      <pre>{JSON.stringify(sensorData, null, 2) ?? "null"}</pre>
    </section>
  );
}
