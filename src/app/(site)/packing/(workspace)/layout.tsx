import type { ReactNode } from "react";
import { requirePackingPreview } from "../../../../lib/admin/session";
import { WorkspaceShell } from "../../admin/workspace-ui";

export default async function PackingWorkspaceLayout({ children }: { children: ReactNode }) {
  await requirePackingPreview();
  return <WorkspaceShell role="packing">{children}</WorkspaceShell>;
}
