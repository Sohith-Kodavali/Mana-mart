import { defineCliConfig } from "sanity/cli";
import { projectId, dataset } from "./src/sanity/env";

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: "mxfpzaagsuh83f1cxe51oiun" },
  typegen: {
    path: "./src/**/*.{ts,tsx}",
    schema: "./sanity.schema.json",
    generates: "./src/sanity/types.generated.ts",
    overloadClientMethods: true,
  },
});
