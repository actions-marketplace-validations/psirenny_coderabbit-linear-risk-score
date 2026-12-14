/* v8 ignore file */
import { receiveGitHubWebhook } from "../index.ts";

const handler = { fetch: receiveGitHubWebhook };

// eslint-disable-next-line import/no-default-export
export default handler;
