import { PageHeading, SetupNotice } from "../../admin/workspace-ui";
import PackingDemo from "./packing-demo";

export default function PackingPage() {
  return <><PageHeading eyebrow="TODAY’S WORK" title="Packing queue" description="Pick, check and pack each order before dispatch." /><SetupNotice /><PackingDemo /></>;
}
