import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const isServer = typeof window === "undefined";

export const env = createEnv({
  server: {},
  clientPrefix: "VITE_",
  client: {
    VITE_IS_LOCAL: z.string().optional(),
  },
  runtimeEnv: isServer
    ? (process.env as Record<string, string | undefined>)
    : (import.meta.env as unknown as Record<string, string | undefined>),
  emptyStringAsUndefined: true,
  skipValidation: true,
});
