"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { productPrice as price, type Product } from "./lib/products";
import { usePersistedState } from "./lib/use-persisted-state";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  ShoppingBag,
  UserRound,
  X,
  Plus,
  Minus,
  Check,
  Truck,
  Sprout,
  Droplets,
  Menu,
  Package,
  ChevronDown,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

type CartItem = { id: string; size: number; qty: number; plan: boolean };
type Order = {
  id: string;
  date: string;
  total: number;
  items: CartItem[];
  name: string;
};
const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const emptyCart: CartItem[] = [];
const emptyOrders: Order[] = [];
function validCart(data: unknown, products: Product[]): CartItem[] {
  if (!Array.isArray(data)) return emptyCart;
  return data.filter(
    (i): i is CartItem =>
      i &&
      typeof i === "object" &&
      products.some((p) => p.id === i.id) &&
      products.some(
        (p) => p.id === i.id && p.variants.some((v) => v.size === i.size),
      ) &&
      Number.isInteger(i.qty) &&
      i.qty > 0 &&
      i.qty <= 20 &&
      typeof i.plan === "boolean",
  );
}
function validOrders(data: unknown, products: Product[]): Order[] {
  if (!Array.isArray(data)) return emptyOrders;
  return data.filter(
    (o): o is Order =>
      o &&
      typeof o.id === "string" &&
      typeof o.name === "string" &&
      typeof o.date === "string" &&
      Number.isFinite(Date.parse(o.date)) &&
      typeof o.total === "number" &&
      Number.isFinite(o.total) &&
      o.total >= 0 &&
      Array.isArray(o.items) &&
      o.items.length > 0 &&
      validCart(o.items, products).length === o.items.length,
  );
}
function Bottle({
  product,
  small = false,
}: {
  product: Product;
  small?: boolean;
}) {
  return (
    <div
      className={`bottle-stage ${small ? "small" : ""}`}
      style={{ "--oil": product.color } as React.CSSProperties}
      aria-label={`${product.name} sample bottle`}
      role="img"
    >
      <div className="bottle-shadow" />
      <div className="bottle">
        <div className="cap" />
        <div className="neck" />
        <div className="glass">
          <div className="oil" />
          <div className="bottle-label">
            <span className="bottle-brand">
              <Leaf size={12} /> MANA MART
            </span>
            <span className="label-line" />
            <span className="label-small">SLOWLY PRESSED. SIMPLY GOOD.</span>
            <span className="label-product">
              {product.name.split(" ")[0]}
              <br />
              <i>oil</i>
            </span>
            <Sprout className="label-sprout" size={24} strokeWidth={0.8} />
            <span className="label-bottom">COLD PRESSED · 1 LITRE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
function App({
  currentYear,
  products,
}: {
  currentYear: number;
  products: Product[];
}) {
  const validateCart = useCallback(
    (data: unknown) => validCart(data, products),
    [products],
  );
  const validateOrders = useCallback(
    (data: unknown) => validOrders(data, products),
    [products],
  );
  const [cart, setCart] = usePersistedState(
    "oil-cart",
    emptyCart,
    validateCart,
  );
  const [orders, setOrders] = usePersistedState(
    "oil-orders",
    emptyOrders,
    validateOrders,
  );
  const [panel, setPanel] = useState<
    "cart" | "checkout" | "account" | "success" | null
  >(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const [plans, setPlans] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState("");
  const [menu, setMenu] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [formError, setFormError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce(
    (n, i) =>
      n +
      price(
        products.find((p) => p.id === i.id)!,
        i.size,
        i.plan,
      ) *
        i.qty,
    0,
  );
  const shipping = subtotal >= 999 || !cart.length ? 0 : 60;
  const total = subtotal + shipping;
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (!panel && !selected) return;
    const previous = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const t = setTimeout(
      () =>
        dialogRef.current
          ?.querySelector<HTMLElement>("button, input, select")
          ?.focus(),
      40,
    );
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setSelected(null);
      }
      if (e.key === "Tab") {
        const els = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not(:disabled), input, select, a[href]",
        );
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, [panel, selected]);
  function add(p: Product, plan = false) {
    const size = sizes[p.id] || 1;
    setCart((prev) => {
      const found = prev.find(
        (i) => i.id === p.id && i.size === size && i.plan === plan,
      );
      return found
        ? prev.map((i) =>
            i === found ? { ...i, qty: Math.min(20, i.qty + 1) } : i,
          )
        : [...prev, { id: p.id, size, qty: 1, plan }];
    });
    setToast(`${p.name} added to your bag`);
  }
  function update(index: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i, n) =>
          n === index ? { ...i, qty: Math.min(20, i.qty + delta) } : i,
        )
        .filter((i) => i.qty > 0),
    );
  }
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const pin = String(data.get("pincode"));
    const phone = String(data.get("phone"));
    if (
      String(data.get("name")).trim().length < 2 ||
      String(data.get("address")).trim().length < 5 ||
      !String(data.get("city")).trim()
    ) {
      setFormError("Please enter your name and complete delivery address.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFormError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (
      !/^[1-9]\d{5}$/.test(pin) ||
      !["50", "51", "52", "53"].some((prefix) => pin.startsWith(prefix))
    ) {
      setFormError(
        "This prototype delivers to Andhra Pradesh and Telangana only. Please use a service-area pincode.",
      );
      return;
    }
    if (!cart.length) return;
    const order: Order = {
      id: `DEMO-${Date.now().toString(36).toUpperCase()}`,
      date: new Date().toISOString(),
      total,
      items: cart.map((i) => ({ ...i })),
      name: String(data.get("name")).trim(),
    };
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
    setCart([]);
    setFormError("");
    setPanel("success");
  }
  const close = () => {
    setPanel(null);
    setSelected(null);
    setFormError("");
  };
  const cartRows = (
    <div className="cart-rows">
      {cart.map((item, index) => {
        const p = products.find((p) => p.id === item.id)!;
        return (
          <div
            className="cart-row"
            key={`${item.id}-${item.size}-${item.plan}`}
          >
            <div className="cart-bottle">
              <Bottle product={p} small />
            </div>
            <div className="cart-item-info">
              <h3>{p.name}</h3>
              <p>
                {item.size * 1000} ml ·{" "}
                {item.plan ? "Every month · save 5%" : "One-time purchase"}
              </p>
              <div className="cart-row-bottom">
                <div className="stepper">
                  <button
                    aria-label={`Decrease ${p.name}`}
                    onClick={() => update(index, -1)}
                  >
                    <Minus size={13} />
                  </button>
                  <span>{item.qty}</span>
                  <button
                    disabled={item.qty >= 20}
                    aria-label={`Increase ${p.name}`}
                    onClick={() => update(index, 1)}
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <strong>
                  {money(price(p, item.size, item.plan) * item.qty)}
                </strong>
              </div>
            </div>
            <button
              className="remove"
              aria-label={`Remove ${p.name}`}
              onClick={() =>
                setCart((prev) => prev.filter((_, n) => n !== index))
              }
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
  const totals = (
    <div className="totals">
      <div>
        <span>Subtotal</span>
        <span>{money(subtotal)}</span>
      </div>
      <div>
        <span>Delivery</span>
        <span>{shipping ? money(shipping) : "On us"}</span>
      </div>
      <div className="total">
        <strong>Total</strong>
        <strong>{money(total)}</strong>
      </div>
      <small>Sample prices inclusive of taxes.</small>
    </div>
  );
  return (
    <>
      <a className="skip-link" href="#shop">
        Skip to shop
      </a>
      <div className="announcement">
        <span>A little closer to nature. A little better every day.</span>
        <span className="announcement-right">
          Complimentary delivery above ₹999 <ArrowUpRight size={12} />
        </span>
      </div>
      <header>
        <a href="#" className="brand" aria-label="Mana Mart home">
          <span className="brand-mark">
            <Sprout size={24} strokeWidth={1.3} />
          </span>
          <span>
            MANA MART<small>NATURALLY, YOURS.</small>
          </span>
        </a>
        <nav className={menu ? "open" : ""} aria-label="Main navigation">
          <a href="#shop" onClick={() => setMenu(false)}>
            Our oils
          </a>
          <a href="#story" onClick={() => setMenu(false)}>
            Our way
          </a>
          <a href="#plans" onClick={() => setMenu(false)}>
            The monthly ritual <span className="tiny-tag">SAVE 5%</span>
          </a>
        </nav>
        <div className="header-actions">
          <button
            aria-label="View demo order history"
            onClick={() => setPanel("account")}
          >
            <UserRound size={20} strokeWidth={1.5} />
          </button>
          <button
            className="bag-button"
            onClick={() => setPanel("cart")}
            aria-label={`Open shopping bag, ${count} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="bag-count">{count}</span>
          </button>
          <button
            className="menu-button"
            aria-label="Toggle menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="little-line" /> GOODNESS, IN ITS SIMPLEST FORM
            </span>
            <h1>
              Nature did
              <br />
              the hard part.
              <br />
              <em>We kept it pure.</em>
            </h1>
            <p>
              Thoughtfully pressed oils for the food you love
              <br className="desktop-br" /> and the people you cook it for.
            </p>
            <a className="button primary" href="#shop">
              Find your everyday oil <ArrowUpRight size={18} />
            </a>
            <div className="hero-footnote">
              <span className="mini-leaf">
                <Leaf size={17} />
              </span>
              <span>
                Simple ingredients. A slower process.
                <br />
                <strong>A little more care in every drop.</strong>
              </span>
            </div>
          </div>
          <div className="hero-image">
            <Image
              src="/images/hero.webp"
              alt="Golden cooking oils in glass bottles, with seeds and soft botanical shadows"
              fill
              sizes="(max-width: 600px) 100vw, 50vw"
              preload
            />
            <span className="image-caption">
              FROM A GOOD SEED, TO A GOOD MEAL.
            </span>
            <div className="round-stamp">
              <Leaf size={19} strokeWidth={1.2} />
              <span>
                ROOTED IN
                <br />
                THE SIMPLE
                <br />
                <i>things.</i>
              </span>
            </div>
          </div>
        </section>
        <div className="values-strip">
          <span>
            <Sprout /> Whole-seed goodness
          </span>
          <span>
            <Droplets /> Slowly cold pressed
          </span>
          <span>
            <Leaf /> Nothing unnecessary
          </span>
          <span>
            <Truck /> From our press to your pantry
          </span>
        </div>
        <section className="shop section-wrap" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
              <h2>
                Your kitchen. <em>Our everyday essentials.</em>
              </h2>
            </div>
            <span className="section-aside">
              Four simple oils.
              <br />
              So many good things to make.
            </span>
          </div>
          <div className="product-grid">
            {!products.length && (
              <p>No oils are available right now. Please check back soon.</p>
            )}
            {products.map((p, i) => (
              <article className={`product-card product-${p.id}`} key={p.id}>
                <button
                  className="product-visual"
                  onClick={() => setSelected(p)}
                  aria-label={`View ${p.name} details`}
                >
                  <span className="product-badge">
                    {i === 0
                      ? "EVERYDAY FAVOURITE"
                      : i === 2
                        ? "PANTRY ESSENTIAL"
                        : "COLD PRESSED"}
                  </span>
                  <Bottle product={p} />
                  <span className={`seed-decoration seed-${p.id}`}>
                    {p.id === "groundnut"
                      ? "◒ ◓"
                      : p.id === "coconut"
                        ? "◉"
                        : p.id === "sesame"
                          ? "⁙ ⁙ ⁙"
                          : "✺"}
                  </span>
                  <span className="quick-view">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
                <div className="product-info">
                  <span className="product-kicker">
                    100% {p.seed} · SAMPLE PRODUCT
                  </span>
                  <button
                    className="product-title"
                    onClick={() => setSelected(p)}
                  >
                    {p.name}
                  </button>
                  <p>{p.note}</p>
                  <div className="product-buy">
                    <label className="size-select">
                      <select
                        aria-label={`${p.name} bottle size`}
                        value={sizes[p.id] || 1}
                        onChange={(e) =>
                          setSizes((prev) => ({
                            ...prev,
                            [p.id]: Number(e.target.value),
                          }))
                        }
                      >
                        {p.variants.map((variant) => (
                          <option key={variant.size} value={variant.size}>
                            {variant.size < 1
                              ? `${variant.size * 1000} ml`
                              : `${variant.size} ${variant.size === 1 ? "litre" : "litres"}`}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={12} />
                    </label>
                    <strong>{money(price(p, sizes[p.id] || 1, false))}</strong>
                  </div>
                  <button className="add-button" onClick={() => add(p)}>
                    Add to bag <Plus size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="sample-note">
            A preview of what’s to come. Product details, packaging and prices
            are illustrative.
          </p>
        </section>
        <section className="story section-wrap" id="story">
          <div className="story-art">
            <div className="story-rings" />
            <div className="story-art-content">
              <Sprout size={82} strokeWidth={0.7} />
              <span>
                GOOD THINGS
                <br />
                TAKE THEIR TIME.
              </span>
              <i>Including us.</i>
            </div>
            <span className="story-art-label">
              THE SLOWER WAY, SINCE DAY ONE.
            </span>
          </div>
          <div className="story-copy">
            <span className="eyebrow">LESS PROCESS. MORE PURPOSE.</span>
            <h2>
              Nothing to hide.
              <br />
              <em>Just something good.</em>
            </h2>
            <p>
              We believe the best things in your kitchen start with simple
              ingredients and a little patience. Our vision is oil that stays
              close to the seed it came from.
            </p>
            <div className="story-points">
              {[
                [
                  "Start with the seed",
                  "A thoughtful beginning for every bottle.",
                ],
                [
                  "Take the slower route",
                  "Gentle pressing. No hurry to the finish.",
                ],
                [
                  "Make everyday feel good",
                  "From the first tadka to the last shared bite.",
                ],
              ].map(([title, text], i) => (
                <div key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="ritual section-wrap" id="plans">
          <div className="ritual-top">
            <span className="eyebrow">ONE LESS THING ON YOUR LIST</span>
            <span className="pill">
              <Leaf size={13} /> A LITTLE ROUTINE. A LOT OF GOOD.
            </span>
          </div>
          <div className="ritual-content">
            <div>
              <h2>
                Good oil.
                <br />
                <em>Right on time.</em>
              </h2>
              <p>
                Make room for a little ritual. Choose your oil, and
                <br className="desktop-br" /> we’ll keep your kitchen in good
                company.
              </p>
              <button
                className="button primary"
                disabled={!products.length}
                onClick={() => {
                  const first = products[0];
                  if (!first) return;
                  setPlans((prev) => ({ ...prev, [first.id]: true }));
                  setSelected(first);
                }}
              >
                Build your monthly ritual <ArrowUpRight size={18} />
              </button>
            </div>
            <div className="ritual-card">
              <span className="ritual-icon">
                <Package size={29} strokeWidth={1} />
              </span>
              <span className="ritual-card-kicker">THE MONTHLY RITUAL</span>
              <h3>
                Your favourites.
                <br />A fresh beginning, every month.
              </h3>
              <div className="ritual-benefits">
                <span>
                  <Check size={15} /> Save 5% on every bottle
                </span>
                <span>
                  <Check size={15} /> Choose your oil and quantity
                </span>
                <span>
                  <Check size={15} /> Skip, pause or cancel anytime
                </span>
              </div>
              <small>Planned benefits · demo only, no automatic charges</small>
            </div>
          </div>
        </section>
        <section className="faq section-wrap">
          <div>
            <span className="eyebrow">A FEW THINGS, SIMPLY ANSWERED</span>
            <h2>
              A little more
              <br />
              <em>peace of mind.</em>
            </h2>
          </div>
          <div className="faq-list">
            {[
              [
                "Where will you deliver?",
                "We’re planning to begin in Andhra Pradesh and Telangana. The prototype accepts regional pincodes for testing; actual delivery coverage will be confirmed before launch.",
              ],
              [
                "Can I order without a monthly plan?",
                "Of course. Every oil is available as a one-time purchase. Choose a monthly plan only when it suits your kitchen.",
              ],
              [
                "How does the monthly ritual work?",
                "Choose an oil and bottle size, then select monthly delivery in the product details. This prototype shows a 5% saving. It does not create a payment mandate or charge you.",
              ],
              [
                "Is this store accepting real orders?",
                "This is a design prototype. All products, claims, packaging and prices are examples. Checkout creates a demo order on this browser only; no money is collected and nothing is shipped.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={17} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing">
          <Leaf size={24} strokeWidth={1} />
          <p>A good meal starts with a little care.</p>
          <a href="#shop">
            Bring some home <ArrowRight size={16} />
          </a>
        </section>
      </main>
      <footer className="section-wrap">
        <div className="footer-top">
          <a className="brand" href="#">
            <span className="brand-mark">
              <Sprout size={24} />
            </span>
            <span>
              MANA MART<small>NATURALLY, YOURS.</small>
            </span>
          </a>
          <span>
            Good seeds. Simple oils.
            <br />
            Everyday moments, made better.
          </span>
          <div>
            <a href="#shop">Shop oils</a>
            <a href="#story">Our way</a>
            <a href="#plans">Monthly ritual</a>
            <button onClick={() => setPanel("account")}>
              Demo order history
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} Mana Mart · Logo placeholder</span>
          <span>Made with care. Designed for everyday.</span>
        </div>
        <p className="prototype-disclaimer">
          DESIGN PROTOTYPE · No real payments or shipments. Demo orders are
          stored only on this device. Please use fictional checkout details.
        </p>
      </footer>
      {toast && !panel && (
        <div className="toast" role="status">
          <Check size={17} />
          {toast}
          <button
            onClick={() => {
              setSelected(null);
              setPanel("cart");
              setToast("");
            }}
          >
            View bag <ArrowRight size={14} />
          </button>
        </div>
      )}
      {(panel || selected) && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            className={`dialog ${selected ? "product-dialog" : panel === "checkout" ? "checkout-dialog" : "drawer"}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            ref={dialogRef}
          >
            <div className="dialog-heading">
              <span className="eyebrow">
                {selected
                  ? "FIND YOUR EVERYDAY"
                  : panel === "checkout"
                    ? "ONE LAST LITTLE STEP"
                    : "NATURALLY, YOURS"}
              </span>
              <button
                className="close"
                aria-label="Close dialog"
                onClick={close}
              >
                <X size={23} />
              </button>
            </div>
            {selected && (
              <div className="product-detail">
                <div className={`detail-visual product-${selected.id}`}>
                  <Bottle product={selected} />
                </div>
                <div>
                  <span className="eyebrow">{selected.tag}</span>
                  <h2 id="dialog-title">{selected.name}</h2>
                  <p>
                    {selected.note} A sample cold-pressed oil for your everyday
                    kitchen.
                  </p>
                  <p className="allergen">
                    {selected.id === "groundnut"
                      ? "Allergen information: contains peanuts."
                      : selected.id === "sesame"
                        ? "Allergen information: contains sesame."
                        : "Check final product packaging for ingredients and allergen information."}
                  </p>
                  <label className="field">
                    Bottle size
                    <select
                      value={sizes[selected.id] || 1}
                      onChange={(e) =>
                        setSizes((prev) => ({
                          ...prev,
                          [selected.id]: Number(e.target.value),
                        }))
                      }
                    >
                      {selected.variants.map((variant) => (
                        <option key={variant.size} value={variant.size}>
                          {variant.size < 1
                            ? `${variant.size * 1000} ml`
                            : `${variant.size} ${variant.size === 1 ? "litre" : "litres"}`}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="purchase-options">
                    <label className={!plans[selected.id] ? "chosen" : ""}>
                      <input
                        type="radio"
                        name="purchase"
                        checked={!plans[selected.id]}
                        onChange={() =>
                          setPlans((prev) => ({
                            ...prev,
                            [selected.id]: false,
                          }))
                        }
                      />
                      <span>One-time purchase</span>
                      <strong>
                        {money(price(selected, sizes[selected.id] || 1, false))}
                      </strong>
                    </label>
                    <label className={plans[selected.id] ? "chosen" : ""}>
                      <input
                        type="radio"
                        name="purchase"
                        checked={!!plans[selected.id]}
                        onChange={() =>
                          setPlans((prev) => ({ ...prev, [selected.id]: true }))
                        }
                      />
                      <span>
                        Every month <small>Save 5% · flexible deliveries</small>
                      </span>
                      <strong>
                        {money(price(selected, sizes[selected.id] || 1, true))}
                      </strong>
                    </label>
                  </div>
                  <button
                    className="button primary full"
                    onClick={() => add(selected, plans[selected.id] || false)}
                  >
                    Add to bag <Plus size={17} />
                  </button>
                  <small className="detail-note">
                    Illustrative product · no real subscription or charge
                  </small>
                </div>
              </div>
            )}
            {panel === "cart" && (
              <>
                <h2 id="dialog-title">
                  Your little <em>bag of good.</em>
                  <span className="title-count">{count}</span>
                </h2>
                {cart.length ? (
                  <>
                    <div className="delivery-progress">
                      <p>
                        {subtotal >= 999
                          ? "Lovely! Complimentary delivery is yours."
                          : `${money(999 - subtotal)} away from complimentary delivery`}
                      </p>
                      <div>
                        <span
                          style={{
                            width: `${Math.min(100, (subtotal / 999) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                    {cartRows}
                    <div className="drawer-bottom">
                      {totals}
                      <button
                        className="button primary full"
                        onClick={() => setPanel("checkout")}
                      >
                        Continue to checkout <ArrowRight size={17} />
                      </button>
                      <p className="secure-note">
                        <ShieldCheck size={13} /> Demo checkout. No payment
                        required.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="empty-state">
                    <ShoppingBag size={49} strokeWidth={0.8} />
                    <h3>A little goodness belongs here.</h3>
                    <p>Find a new everyday favourite for your kitchen.</p>
                    <button
                      className="button primary"
                      onClick={() => {
                        close();
                        document
                          .getElementById("shop")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Explore our oils <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
            {panel === "checkout" && (
              <>
                <button
                  className="back-button"
                  onClick={() => setPanel("cart")}
                >
                  <ArrowLeft size={14} /> Back to your bag
                </button>
                <h2 id="dialog-title">
                  Goodness, <em>on its way.</em>
                </h2>
                <p className="checkout-intro">
                  Demo checkout — please use fictional details. No payment will
                  be collected.
                </p>
                <div className="checkout-grid">
                  <form onSubmit={submit}>
                    <h3>Your details</h3>
                    <label className="field">
                      Full name
                      <input
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={80}
                        placeholder="e.g. Alex Kumar"
                      />
                    </label>
                    <label className="field">
                      Mobile number
                      <input
                        name="phone"
                        autoComplete="tel-national"
                        type="tel"
                        inputMode="numeric"
                        required
                        placeholder="10-digit mobile number"
                        maxLength={10}
                      />
                    </label>
                    <label className="field">
                      Email <span>(optional)</span>
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </label>
                    <h3>Delivery address</h3>
                    <label className="field">
                      House / flat and street
                      <input
                        name="address"
                        autoComplete="street-address"
                        required
                        minLength={5}
                        placeholder="House number, building, street"
                      />
                    </label>
                    <div className="form-row">
                      <label className="field">
                        City / town
                        <input
                          name="city"
                          required
                          autoComplete="address-level2"
                          placeholder="e.g. Hyderabad"
                        />
                      </label>
                      <label className="field">
                        Pincode
                        <input
                          name="pincode"
                          required
                          inputMode="numeric"
                          maxLength={6}
                          pattern="[1-9][0-9]{5}"
                          autoComplete="postal-code"
                          placeholder="e.g. 500001"
                        />
                      </label>
                    </div>
                    <p className="form-hint">
                      Demo delivery area: Andhra Pradesh & Telangana. Real
                      serviceability will be checked at launch.
                    </p>
                    <div className="demo-payment">
                      <ShieldCheck size={19} />
                      <div>
                        <strong>Demo payment</strong>
                        <p>No card, UPI or bank details needed.</p>
                      </div>
                    </div>
                    {cart.some((i) => i.plan) && (
                      <label className="consent">
                        <input type="checkbox" required />I understand my bag
                        includes a demo monthly plan. No recurring payment will
                        be activated.
                      </label>
                    )}
                    {formError && (
                      <p className="form-error" role="alert">
                        {formError}
                      </p>
                    )}
                    <button
                      className="button primary full"
                      type="submit"
                      disabled={!cart.length}
                    >
                      Place demo order · {money(total)}
                      <ArrowRight size={16} />
                    </button>
                  </form>
                  <aside className="checkout-summary">
                    <h3>
                      Your order <span>({count})</span>
                    </h3>
                    {cartRows}
                    {totals}
                  </aside>
                </div>
              </>
            )}
            {panel === "success" && lastOrder && (
              <div className="success-state">
                <span className="success-icon">
                  <Check size={35} strokeWidth={1} />
                </span>
                <span className="eyebrow">A LITTLE GOODNESS, CONFIRMED</span>
                <h2 id="dialog-title">
                  Thank you,
                  <br />
                  <em>{lastOrder.name.split(" ")[0]}.</em>
                </h2>
                <p>
                  Your demo order has been created.
                  <br />
                  No payment was collected and no shipment will be sent.
                </p>
                <div className="order-receipt">
                  <span>{lastOrder.id}</span>
                  <strong>{money(lastOrder.total)}</strong>
                </div>
                <button
                  className="button primary full"
                  onClick={() => setPanel("account")}
                >
                  View demo order history <ArrowRight size={17} />
                </button>
                <button className="text-button" onClick={close}>
                  Keep exploring
                </button>
              </div>
            )}
            {panel === "account" && (
              <>
                <h2 id="dialog-title">
                  Your everyday <em>goodness.</em>
                </h2>
                <div className="demo-account-note">
                  <UserRound size={20} />
                  <p>
                    <strong>Demo order history</strong>
                    <br />
                    Stored on this browser only. Real sign-in will be added with
                    Supabase.
                  </p>
                </div>
                {orders.length ? (
                  <div className="order-list">
                    {orders.map((o) => (
                      <article key={o.id}>
                        <div>
                          <span className="order-id">{o.id}</span>
                          <span className="status">Demo confirmed</span>
                        </div>
                        <p>
                          {new Date(o.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}{" "}
                          · {o.items.reduce((n, i) => n + i.qty, 0)} bottles
                        </p>
                        {o.items.map((i, n) => (
                          <p className="order-product" key={n}>
                            {products.find((p) => p.id === i.id)?.name} ·{" "}
                            {i.size * 1000} ml × {i.qty}
                            {i.plan ? " · Monthly plan" : ""}
                          </p>
                        ))}
                        <div className="order-bottom">
                          <strong>{money(o.total)}</strong>
                          <button
                            onClick={() => {
                              setCart((prev) => {
                                const next = [...prev];
                                o.items.forEach((i) => {
                                  const at = next.findIndex(
                                    (x) =>
                                      x.id === i.id &&
                                      x.size === i.size &&
                                      x.plan === i.plan,
                                  );
                                  if (at >= 0)
                                    next[at] = {
                                      ...next[at],
                                      qty: Math.min(20, next[at].qty + i.qty),
                                    };
                                  else next.push({ ...i });
                                });
                                return next;
                              });
                              setPanel("cart");
                            }}
                          >
                            Buy again <ArrowRight size={14} />
                          </button>
                        </div>
                      </article>
                    ))}
                    <button
                      className="text-button clear-history"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Clear demo order history from this browser?",
                          )
                        )
                          setOrders([]);
                      }}
                    >
                      Clear demo history
                    </button>
                  </div>
                ) : (
                  <div className="empty-state">
                    <Package size={48} strokeWidth={0.8} />
                    <h3>Your story starts with a bottle.</h3>
                    <p>Place a demo order to see how order history feels.</p>
                    <button className="button primary" onClick={close}>
                      Explore the store <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
export default App;
