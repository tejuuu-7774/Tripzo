export function validateEnvironment(config: Record<string, unknown>) {
  for (const key of ["DATABASE_URL", "REDIS_URL"] as const) {
    if (typeof config[key] !== "string" || config[key] === "") {
      throw new Error(`${key} is required`);
    }
  }
  return config;
}
