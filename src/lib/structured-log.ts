type LogContext = Record<string, unknown>;

function write(level: "info" | "error", event: string, context: LogContext = {}) {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    service: "adam-clinic",
    event,
    ...context,
  });
  if (level === "error") console.error(entry);
  else console.log(entry);
}

export const structuredLog = {
  info: (event: string, context?: LogContext) => write("info", event, context),
  error: (event: string, context?: LogContext) => write("error", event, context),
};
