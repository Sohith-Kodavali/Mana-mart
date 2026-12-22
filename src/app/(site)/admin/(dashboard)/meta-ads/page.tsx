import { PageHeading } from "../../workspace-ui";
import CampaignDrafts from "./campaign-drafts";

export default function MetaAdsPage() {
  return <><PageHeading eyebrow="FACEBOOK & INSTAGRAM" title="Meta ads" description="Plan campaigns from the store workspace and connect your ad account when it is ready." action={<span className="admin-pill">Not connected</span>} />
    <p className="admin-notice">Campaigns saved here are drafts on this browser. Nothing is sent to Meta and no advertising budget is spent.</p>
    <div className="admin-stats"><article><span>Ad account</span><strong>—</strong><small>Connection pending</small></article><article><span>Live campaigns</span><strong>—</strong><small>Meta API pending</small></article><article><span>Spend</span><strong>—</strong><small>Not connected</small></article><article><span>Website conversions</span><strong>—</strong><small>Tracking pending</small></article></div>
    <div className="admin-panel"><span className="admin-eyebrow">CONNECTION CHECKLIST</span><h2>Before launching ads</h2><div className="admin-setup-grid"><div><strong>1. Business assets</strong><p>Meta Business Portfolio, ad account, Facebook Page and Instagram account.</p></div><div><strong>2. Tracking</strong><p>Meta Pixel and Conversions API, configured with customer privacy controls.</p></div><div><strong>3. API access</strong><p>A Meta developer app and the permissions needed to create campaigns and read results.</p></div><div><strong>4. Review & publish</strong><p>Confirm creative, audience, budget and payment method before a campaign goes live.</p></div></div></div>
    <CampaignDrafts />
  </>;
}
