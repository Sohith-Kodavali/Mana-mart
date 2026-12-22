import type { ReactNode } from "react";
import { requireAdminPreview } from "../../../../lib/admin/session";
import { WorkspaceShell } from "../workspace-ui";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  await requireAdminPreview();
  return <WorkspaceShell role="admin">{children}</WorkspaceShell>;
}
