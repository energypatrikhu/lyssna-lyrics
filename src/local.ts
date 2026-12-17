export {};

const spice = () => (globalThis as { Spicetify?: Record<string, any> }).Spicetify;

// The plugin reads Spotify's React when it is imported, so import it only once the host is ready.
async function waitForHost() {
  const deadline = Date.now() + 30_000;
  for (;;) {
    const host = spice();
    if (host?.React && host.ReactDOM && host.Player && host.Playbar?.Button && host.Platform?.History?.listen) return;
    if (Date.now() > deadline) throw new Error("Spicetify did not become ready");
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

try {
  await waitForHost();
  const { default: start } = await import("./plugin");
  start({ channel: "canary", channels: { stable: null, beta: null, canary: null }, selectChannel: async () => {} });
} catch (error) {
  console.error("[Lyssna Lyrics] Could not start", error);
}
