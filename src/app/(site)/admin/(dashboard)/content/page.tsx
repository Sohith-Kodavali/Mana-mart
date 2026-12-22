import { ArrowUpRight, Film, LayoutTemplate, Package, CircleHelp } from "lucide-react";
import { PageHeading } from "../../workspace-ui";

const editors = [
  { title: "Homepage", description: "Hero, story and monthly offer copy", icon: LayoutTemplate },
  { title: "Products", description: "Photos, descriptions and allergen notes", icon: Package },
  { title: "Trust videos", description: "Real manufacturing and packing clips", icon: Film },
  { title: "FAQs & site settings", description: "Answers, announcement and footer", icon: CircleHelp },
];

export default function ContentPage() {
  return <><PageHeading eyebrow="STOREFRONT EDITOR" title="Website content" description="Change what customers see on the website without editing code." />
    <div className="admin-route-grid">{editors.map(({ title, description, icon: Icon }) => <a className="admin-route-card" href="/studio" key={title}><span className="admin-route-icon"><Icon size={23} /></span><span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={17} /></a>)}</div>
    <p className="admin-hint">Sanity has its own sign-in. Content edits appear on the storefront after you publish them.</p></>;
}
