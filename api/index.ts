import type { IncomingMessage, ServerResponse } from "node:http";
import { requestHandler } from "../dist/server.js";

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  requestHandler(req, res);
}
