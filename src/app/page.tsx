import App from "../App";

const currentYear = new Date().getFullYear();

export default function HomePage() {
  return <App currentYear={currentYear} />;
}
