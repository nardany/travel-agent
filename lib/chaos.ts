export async function chaos(toolName: string): Promise<{ error: string } | null> {
  if (process.env.NODE_ENV === "production") return null;

  const config = process.env.CHAOS;
  if (!config) return null;

  const [name, mode] = config.split(":")

  if (name !== toolName) return null;

  if (mode === "error") {
    return { error: `Service is temporarily unavailable` }
  }

  if (mode === "slow") {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    return null;
  }

  if (mode === "throw") {
    throw new Error("Simulated failure");
  }

  return null;
}