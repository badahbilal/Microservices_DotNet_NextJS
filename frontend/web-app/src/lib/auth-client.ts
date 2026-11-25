import { createAuthClient } from "better-auth/react";
import { InferServerPlugin } from "better-auth/client/plugins";
import type { auth } from "./auth";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
  plugins: [InferServerPlugin<typeof auth, "generic-oauth">()],
});
