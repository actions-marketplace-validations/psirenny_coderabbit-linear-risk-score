import { n as receiveGitHubWebhook } from "../src.js";
// src/webhooks/vercel.ts
/* v8 ignore file */
const handler = { fetch: receiveGitHubWebhook };
export { handler as default };
