"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Emblem from "@/components/Emblem";
import { useLang } from "@/context/LanguageContext";
import type { Product } from "@/types";
import { dict } from "../dict";
import {
  SalesIcon,
  ReceiptIcon,
  UnitsIcon,
  ChartIcon,
  TrashIcon,
  CloseIcon,
  UserIcon,
  PhoneIcon,
  MailIcon,
  PinIcon,
  CreditCardIcon,
} from "../icons";

interface Order {
  id: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
  customerCity?: string;
  paymentMethod?: "cod" | "visa";
  cardLast4?: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  size: string;
  status: string;
  createdAt: string;
}

interface OrdersResponse {
  orderCount: number;
  revenue: number;
  unitsSold: number;
  avgOrderValue: number;
  orders: Order[];
}

const fmt = (n: number) => n.toLocaleString();
const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"] as const;

const statusStyle: Record<string, string> = {
  pending: "text-amber-700 border-amber-600/40 bg-amber-500/10",
  paid: "text-emerald-700 border-emerald-600/40 bg-emerald-500/10",
  shipped: "text-sky-700 border-sky-600/40 bg-sky-500/10",
  delivered: "text-crimson border-crimson/40 bg-crimson/10",
  cancelled: "text-obsidian/45 border-obsidian/25 bg-obsidian/5",
};

// Dot colour per status (paired with the pill above).
const statusDot: Record<string, string> = {
  pending: "bg-amber-600",
  paid: "bg-emerald-600",
  shipped: "bg-sky-600",
  delivered: "bg-crimson",
  cancelled: "bg-obsidian/40",
};

const inputCls =
  "w-full bg-transparent border-b border-obsidian/20 focus:border-crimson py-2.5 text-sm font-body text-obsidian placeholder-obsidian/30 focus:outline-none transition-colors";
const labelCls = "eyebrow text-[9px] text-obsidian/45 mb-2 block";

export default function OrdersPage() {
  const { lang } = useLang();
  const d = dict[lang];

  const [data, setData] = useState<OrdersResponse | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);

  // form state
  const [customerName, setCustomerName] = useState("");
  const [productId, setProductId] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("pending");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === productId),
    [products, productId]
  );
  const estTotal = selectedProduct ? selectedProduct.price * quantity : 0;
  const name = (p: Product) => (lang === "ar" ? p.nameAr : p.nameEn);

  const load = async () => {
    const res = await fetch("/api/orders");
    setData((await res.json()) as OrdersResponse);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [o, p] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/products"),
        ]);
        const ordersData = (await o.json()) as OrdersResponse;
        const productsData = (await p.json()) as { products: Product[] };
        if (cancelled) return;
        setData(ordersData);
        setProducts(productsData.products);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (selectedProduct) setSize(selectedProduct.sizes[0] ?? "");
  }, [selectedProduct]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!customerName.trim()) return setFormError(d.orders.errCustomer);
    if (!productId) return setFormError(d.orders.errProduct);

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, productId, size, quantity, status }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error ?? "Failed to create order");
      }
      setCustomerName("");
      setProductId("");
      setQuantity(1);
      setStatus("pending");
      await load();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Error");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    await load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/orders/${id}`, { method: "DELETE" });
    setSelected((cur) => (cur?.id === id ? null : cur));
    await load();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5">
        <Emblem size={40} className="text-crimson animate-pulse" />
        <p className="eyebrow text-[10px] text-obsidian/40">{d.loading}</p>
      </div>
    );
  }

  const summary = [
    { label: d.kpi.totalSales, value: fmt(data?.revenue ?? 0), suffix: d.egp, Icon: SalesIcon },
    { label: d.kpi.orders, value: fmt(data?.orderCount ?? 0), suffix: "", Icon: ReceiptIcon },
    { label: d.kpi.unitsSold, value: fmt(data?.unitsSold ?? 0), suffix: "", Icon: UnitsIcon },
    { label: d.kpi.avgOrderValue, value: fmt(data?.avgOrderValue ?? 0), suffix: d.egp, Icon: ChartIcon },
  ];

  return (
    <div className="page-transition px-6 lg:px-12 py-10 lg:py-14">
      {/* Header */}
      <div className="border-b border-obsidian/12 pb-8 mb-12">
        <p className="eyebrow text-crimson mb-4">{d.administration}</p>
        <h1
          className="display text-4xl sm:text-5xl lg:text-6xl text-obsidian"
          style={{ fontWeight: 600 }}
        >
          {d.orders.title}
        </h1>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-obsidian/10 border border-obsidian/10 rounded-2xl overflow-hidden shadow-card mb-14">
        {summary.map((k) => (
          <div key={k.label} className="bg-ivory p-6 lg:p-7 flex flex-col gap-3 hover:bg-crimson/[0.02] transition-colors">
            <div className="flex items-center justify-between text-obsidian/40">
              <p className="eyebrow text-[9px]">{k.label}</p>
              <k.Icon size={16} className="text-crimson/60 shrink-0" />
            </div>
            <p
              className="display text-2xl lg:text-3xl text-obsidian"
              style={{ fontWeight: 500 }}
            >
              {k.value}
              {k.suffix && (
                <span className="font-body text-[10px] text-obsidian/40 ms-1.5 tracking-widest">
                  {k.suffix}
                </span>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* New order form */}
      <div className="border border-obsidian/10 bg-ivory p-8 mb-14 rounded-2xl shadow-card">
        <p className="eyebrow text-crimson mb-8">{d.orders.recordNew}</p>
        <form
          onSubmit={submit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end"
        >
          <div className="lg:col-span-1">
            <label className={labelCls}>{d.orders.customerName}</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={d.orders.fullName}
              className={inputCls}
            />
          </div>

          <div className="lg:col-span-1">
            <label className={labelCls}>{d.orders.product}</label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className={`${inputCls} cursor-pointer`}
            >
              <option value="">{d.orders.select}</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {name(p)} — {fmt(p.price)} {d.egp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>{d.orders.size}</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              disabled={!selectedProduct}
              className={`${inputCls} cursor-pointer disabled:opacity-40`}
            >
              {(selectedProduct?.sizes ?? ["—"]).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>{d.orders.quantity}</label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>{d.orders.status}</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={`${inputCls} cursor-pointer`}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {d.status[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4 border-t border-obsidian/10">
            <p className="font-body text-sm text-obsidian/60">
              {d.orders.estimatedTotal}{" "}
              <span className="display text-xl text-crimson ms-1">
                {fmt(estTotal)}
                <span className="font-body text-[10px] text-obsidian/40 ms-1">
                  {d.egp}
                </span>
              </span>
            </p>
            <div className="flex items-center gap-5">
              {formError && (
                <p className="eyebrow text-[9px] text-crimson">{formError}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="btn-crimson text-[10px] rounded-full hover:shadow-luxury transition-shadow disabled:opacity-50"
              >
                {submitting ? d.orders.saving : d.orders.addOrder}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Orders table */}
      <div className="flex items-baseline justify-between gap-4 mb-6 flex-wrap">
        <p className="eyebrow text-crimson">
          {d.orders.allOrders} — {String(data?.orderCount ?? 0).padStart(2, "0")}
        </p>
        {(data?.orders.length ?? 0) > 0 && (
          <p className="font-body text-[11px] text-obsidian/40">{d.orders.viewHint}</p>
        )}
      </div>

      {(data?.orders.length ?? 0) === 0 ? (
        <div className="border border-obsidian/10 rounded-2xl text-center py-16 flex flex-col items-center gap-4">
          <Emblem size={32} className="text-obsidian/20" />
          <p className="display text-xl text-obsidian/40">{d.orders.noOrders}</p>
          <p className="font-body text-sm text-obsidian/40">{d.orders.useForm}</p>
        </div>
      ) : (
        <div className="border border-obsidian/10 rounded-2xl overflow-hidden shadow-[0_2px_24px_rgba(21,20,21,0.04)] overflow-x-auto">
          <table className="w-full min-w-[820px]">
            <thead>
              <tr className="bg-obsidian/[0.03] border-b border-obsidian/10">
                {[
                  d.table.customer,
                  d.table.product,
                  d.table.size,
                  d.table.qty,
                  d.table.total,
                  d.table.status,
                  "",
                ].map((h, i) => (
                  <th
                    key={i}
                    className="eyebrow text-[9px] text-obsidian/40 text-start px-5 py-4 font-normal"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.orders.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-obsidian/8 hover:bg-crimson/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelected(o)}
                      className="group/name flex items-center gap-1.5 font-body text-sm text-obsidian hover:text-crimson transition-colors text-start"
                    >
                      <span className="border-b border-transparent group-hover/name:border-crimson/50">
                        {o.customerName}
                      </span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 group-hover/name:opacity-60 transition-opacity">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                    {(o.customerPhone || o.customerEmail) && (
                      <p className="font-body text-[10px] text-obsidian/45 mt-0.5" dir="ltr">
                        {[o.customerPhone, o.customerEmail].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    {(o.customerAddress || o.customerCity) && (
                      <p className="font-body text-[10px] text-obsidian/45 mt-0.5">
                        {[o.customerAddress, o.customerCity].filter(Boolean).join("، ")}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      {o.paymentMethod && (
                        <span className="eyebrow text-[8px] px-2 py-0.5 border border-crimson/30 text-crimson rounded-full" dir="ltr">
                          {o.paymentMethod === "visa"
                            ? `${lang === "ar" ? "فيزا" : "Visa"}${o.cardLast4 ? ` ···· ${o.cardLast4}` : ""}`
                            : lang === "ar" ? "دفع عند الاستلام" : "COD"}
                        </span>
                      )}
                      <span className="font-body text-[10px] text-obsidian/35">
                        {o.createdAt.slice(0, 10)}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 product-name text-base text-obsidian">
                    {o.productName}
                  </td>
                  <td className="px-5 py-4 font-body text-xs text-obsidian/60">
                    {o.size}
                  </td>
                  <td className="px-5 py-4 font-body text-sm text-obsidian/60">
                    {o.quantity}
                  </td>
                  <td className="px-5 py-4 display text-base text-obsidian whitespace-nowrap">
                    {fmt(o.total)}
                    <span className="font-body text-[10px] text-obsidian/40 ms-1">
                      {d.egp}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusSelect
                      value={o.status}
                      labels={d.status}
                      onChange={(s) => updateStatus(o.id, s)}
                    />
                  </td>
                  <td className="px-5 py-4 text-end">
                    <button
                      onClick={() => remove(o.id)}
                      aria-label={d.orders.deleteOrder}
                      className="text-obsidian/30 hover:text-crimson transition-colors"
                    >
                      <TrashIcon size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order detail modal */}
      {selected && (
        <OrderDetail
          order={selected}
          d={d}
          lang={lang}
          onClose={() => setSelected(null)}
          onDelete={() => remove(selected.id)}
        />
      )}
    </div>
  );
}

function OrderDetail({
  order,
  d,
  lang,
  onClose,
  onDelete,
}: {
  order: Order;
  d: (typeof dict)[keyof typeof dict];
  lang: "en" | "ar";
  onClose: () => void;
  onDelete: () => void;
}) {
  const o = order;
  const date = o.createdAt.slice(0, 10);
  const time = o.createdAt.slice(11, 16);
  const dash = (v?: string) =>
    v && v.trim() ? v : <span className="text-obsidian/30">{d.od.notProvided}</span>;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto bg-ivory rounded-2xl shadow-[0_30px_80px_rgba(21,20,21,0.4)] border border-obsidian/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-ivory text-obsidian px-7 py-6 flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[9px] text-crimson-light mb-2">{d.od.title}</p>
            <h3 className="display text-2xl text-obsidian" style={{ fontWeight: 500 }}>
              {o.customerName}
            </h3>
            <p className="font-body text-[11px] text-obsidian/45 mt-1.5" dir="ltr">
              {d.od.reference} {o.id} · {date} {time}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label={d.od.close}
            className="text-obsidian/60 hover:text-obsidian transition-colors shrink-0"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="p-7 flex flex-col gap-7">
          {/* Contact */}
          <Section title={d.od.contact}>
            <Row icon={<UserIcon size={15} />} label={d.od.customer} value={o.customerName} />
            <Row icon={<PhoneIcon size={15} />} label={d.od.phone} value={dash(o.customerPhone)} ltr />
            <Row icon={<MailIcon size={15} />} label={d.od.email} value={dash(o.customerEmail)} ltr />
          </Section>

          {/* Delivery */}
          <Section title={d.od.address}>
            <Row icon={<PinIcon size={15} />} label={d.od.address} value={dash(o.customerAddress)} />
            <Row icon={<PinIcon size={15} />} label={d.od.city} value={dash(o.customerCity)} />
          </Section>

          {/* Payment */}
          <Section title={d.od.payment}>
            <Row
              icon={<CreditCardIcon size={15} />}
              label={d.od.payment}
              value={
                o.paymentMethod === "visa"
                  ? d.od.paymentVisa
                  : o.paymentMethod === "cod"
                  ? d.od.paymentCod
                  : dash(undefined)
              }
            />
            {o.paymentMethod === "visa" && o.cardLast4 && (
              <Row
                icon={<CreditCardIcon size={15} />}
                label={d.od.card}
                value={`···· ···· ···· ${o.cardLast4}`}
                ltr
              />
            )}
          </Section>

          {/* Item */}
          <Section title={d.od.item}>
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="product-name text-lg text-obsidian">{o.productName}</p>
              <span className="eyebrow text-[9px] text-obsidian/50">{o.size}</span>
            </div>
            <div className="flex items-center justify-between font-body text-sm text-obsidian/65 border-t border-obsidian/10 pt-3">
              <span>
                {d.od.qty}: {o.quantity}
              </span>
              <span>
                {d.od.unitPrice}: {fmt(o.unitPrice)} {d.egp}
              </span>
            </div>
          </Section>

          {/* Total + status */}
          <div className="flex items-center justify-between border-t border-obsidian/12 pt-5">
            <div>
              <p className="eyebrow text-[9px] text-obsidian/40 mb-1">{d.od.total}</p>
              <p className="display text-3xl text-crimson" style={{ fontWeight: 500 }}>
                {fmt(o.total)}
                <span className="font-body text-xs text-obsidian/40 ms-1.5">{d.egp}</span>
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 eyebrow text-[9px] px-3 py-1.5 border rounded-full ${
                statusStyle[o.status] ?? "text-obsidian/50 border-obsidian/20 bg-obsidian/5"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  statusDot[o.status] ?? "bg-obsidian/40"
                }`}
              />
              {d.status[o.status as keyof typeof d.status] ?? o.status}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              onClick={onDelete}
              className="flex items-center gap-2 eyebrow text-[9px] text-obsidian/45 hover:text-crimson transition-colors"
            >
              <TrashIcon size={14} />
              {d.od.delete}
            </button>
            <button
              onClick={onClose}
              className="btn-crimson text-[10px] !py-3 !px-8 rounded-full"
            >
              {d.od.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusSelect({
  value,
  labels,
  onChange,
}: {
  value: string;
  labels: Record<string, string>;
  onChange: (status: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    if (!open && btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setCoords({ top: r.bottom + 6, left: r.left });
    }
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-full border ps-3 pe-2.5 py-1.5 transition-all hover:brightness-95 ${
          statusStyle[value] ?? "text-obsidian/50 border-obsidian/20 bg-obsidian/5"
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusDot[value] ?? "bg-obsidian/40"}`} />
        <span className="eyebrow text-[8px]">{labels[value] ?? value}</span>
        <svg
          width="9"
          height="9"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`pointer-events-none opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            role="listbox"
            className="fixed z-50 min-w-[170px] bg-ivory border border-obsidian/12 rounded-xl shadow-[0_16px_44px_rgba(21,20,21,0.2)] p-1.5"
            style={{ top: coords.top, left: coords.left }}
          >
            {STATUSES.map((s) => {
              const active = s === value;
              return (
                <button
                  key={s}
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(s);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-start transition-colors hover:bg-obsidian/[0.05] ${
                    active ? "bg-obsidian/[0.04]" : ""
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full shrink-0 ${statusDot[s] ?? "bg-obsidian/40"}`} />
                  <span className="eyebrow text-[9px] text-obsidian/75 flex-1">{labels[s] ?? s}</span>
                  {active && (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-crimson shrink-0">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-[9px] text-crimson mb-3">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function Row({
  icon,
  label,
  value,
  ltr,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  ltr?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-crimson/50 mt-0.5 shrink-0">{icon}</span>
      <div className="flex-1 min-w-0 flex items-baseline justify-between gap-3">
        <span className="font-body text-[11px] text-obsidian/45 shrink-0">{label}</span>
        <span
          className="font-body text-sm text-obsidian text-end break-words"
          dir={ltr ? "ltr" : undefined}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
