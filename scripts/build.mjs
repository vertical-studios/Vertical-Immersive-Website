// Builds the TinaCMS editor only once Tina Cloud is connected (env vars set in
// Vercel). Until then the public site still builds and deploys normally.
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

if (process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  console.log("Tina Cloud connected: building editor at /admin");
  run("npx tinacms build");
} else {
  console.log("Tina Cloud not connected yet: skipping /admin (see README step 3)");
}
run("npx astro build");
