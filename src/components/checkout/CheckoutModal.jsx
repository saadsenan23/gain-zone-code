// src/components/checkout/CheckoutModal.jsx
// No backend — sends order via WhatsApp URL scheme (wa.me)
import { useCallback, useState } from 'react';
import {
  HiXMark, HiUser, HiPhone, HiMapPin, HiCheckCircle,
  HiExclamationTriangle, HiShieldCheck, HiArrowRight,
  HiArrowLeft, HiMap,
} from 'react-icons/hi2';
import { RiWhatsappLine } from 'react-icons/ri';
import { useCart }     from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';

// ─── Config ───────────────────────────────────────────────────────────────────
const WA_NUMBER = '963980562304'; // 0980562304 → international format (no +)

function generateOrderId() {
  const ts   = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `GZ-${ts}-${rand}`;
}

// ─── WhatsApp message builder ─────────────────────────────────────────────────
function buildWhatsAppMessage({ orderId, form, items, total, formatPrice }) {
  const date = new Date().toLocaleDateString('ar-SY', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const productLines = items
    .map(i => `  • ${i.title} × ${i.quantity}  (${formatPrice(i.price * i.quantity)})`)
    .join('\n');

  const lines = [
    ' *طلب جديد من Gain Zone*',
    '',
    ` رقم الطلب: ${orderId}`,
    ` التاريخ: ${date}`,
    '',
    ' *معلومات العميل:*',
    `الاسم: ${form.name}`,
    `رقم الهاتف: ${form.phone}`,
    `المحافظة: ${form.city}`,
    `العنوان: ${form.address}`,
    form.mapsLink ? `الموقع: ${form.mapsLink}` : null,
    '',
    ' *المنتجات:*',
    productLines,
    '',
    ` *الإجمالي: ${formatPrice(total)}*`,
    '',
    ' في حال تم تثبيت الطلب سوف يصل إليك المندوب خلال ٢٤ ساعة ولا يمكن إلغاء الطلب',
  ]
    .filter(l => l !== null)
    .join('\n');

  return lines;
}

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WA_NUMBER}?text=${encoded}`, '_blank', 'noopener,noreferrer');
}

// ─── Step indicator ───────────────────────────────────────────────────────────
function Steps({ current }) {
  const steps = ['بياناتك', 'التأكيد', 'تم الإرسال'];
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((label, i) => {
        const idx    = i + 1;
        const done   = idx < current;
        const active = idx === current;
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                ${done   ? 'bg-green-500 text-white'
                  : active ? 'bg-brand-600 text-white ring-4 ring-brand-100 dark:ring-brand-900/40'
                           : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                {done ? '✓' : idx}
              </div>
              <span className={`text-[11px] font-semibold whitespace-nowrap
                ${active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-10 h-0.5 mx-1 mb-5 transition-colors duration-300
                ${done ? 'bg-green-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Field ────────────────────────────────────────────────────────────────────
function Field({ label, icon, error, hint, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        {icon && <span className="text-brand-500">{icon}</span>}
        {label}
      </label>
      {children}
      {hint  && <p className="mt-1 text-[11px] text-slate-400">{hint}</p>}
      {error && (
        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
          <HiExclamationTriangle className="w-3 h-3 shrink-0" />{error}
        </p>
      )}
    </div>
  );
}

// ─── Step 1: Customer form ────────────────────────────────────────────────────
function CustomerForm({ form, setForm, errors, onNext }) {
  const change = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="الاسم الكامل *" icon={<HiUser className="w-4 h-4" />} error={errors.name}>
          <input type="text" value={form.name} onChange={change('name')}
            className="input-field text-right" placeholder="مثال: أحمد محمد" dir="rtl" />
        </Field>

        <Field label="رقم الهاتف *" icon={<HiPhone className="w-4 h-4" />} error={errors.phone}>
          <input type="tel" value={form.phone} onChange={change('phone')}
            className="input-field" placeholder="09XXXXXXXX" dir="ltr" />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="المحافظة *" icon={<HiMapPin className="w-4 h-4" />} error={errors.city}>
          <input type="text" value={form.city} onChange={change('city')}
            className="input-field text-right" placeholder="دمشق، حلب، حمص..." dir="rtl" />
        </Field>

        <Field label="العنوان التفصيلي *" icon={<HiMapPin className="w-4 h-4" />} error={errors.address}>
          <input type="text" value={form.address} onChange={change('address')}
            className="input-field text-right" placeholder="الحي، الشارع، رقم البناء" dir="rtl" />
        </Field>
      </div>

      <Field
        label="رابط الموقع على Google Maps (اختياري)"
        icon={<HiMap className="w-4 h-4" />}
        hint='افتح Google Maps ← اضغط على موقعك ← "مشاركة" ← انسخ الرابط'
      >
        <div className="flex gap-2">
          <input type="url" value={form.mapsLink} onChange={change('mapsLink')}
            className="input-field flex-1" placeholder="https://maps.google.com/..." dir="ltr" />
          <button type="button"
            onClick={() => window.open('https://maps.google.com', '_blank')}
            className="shrink-0 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-600 transition-all text-xs font-semibold flex items-center gap-1.5">
            <HiMap className="w-4 h-4" />
            <span className="hidden sm:inline">فتح</span>
          </button>
        </div>
      </Field>

      <button onClick={onNext} className="btn-primary w-full py-3.5 justify-center text-base mt-2">
        متابعة للتأكيد
        <HiArrowLeft className="w-5 h-5" />
      </button>
    </div>
  );
}

// ─── Step 2: Confirmation ─────────────────────────────────────────────────────
function ConfirmStep({ form, items, subtotal, total, formatPrice, onBack, onConfirm, sending }) {
  return (
    <div className="space-y-4">
      {/* Arabic warning */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
        <HiExclamationTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800 dark:text-amber-300 font-semibold leading-relaxed" dir="rtl">
          في حال تم تثبيت الطلب سوف يصل إليك المندوب خلال ٢٤ ساعة ولا يمكن إلغاء الطلب
        </p>
      </div>

      {/* Customer summary */}
      <div className="card p-4 space-y-2.5 text-sm" dir="rtl">
        <p className="font-bold text-slate-900 dark:text-white mb-1">ملخص بياناتك</p>
        <SummaryRow label="الاسم"      value={form.name} />
        <SummaryRow label="الهاتف"     value={form.phone} />
        <SummaryRow label="المحافظة"   value={form.city} />
        <SummaryRow label="العنوان"    value={form.address} />
        {form.mapsLink && (
          <SummaryRow label="الموقع" value={
            <a href={form.mapsLink} target="_blank" rel="noopener noreferrer"
               className="text-brand-600 dark:text-brand-400 underline text-xs break-all">
              رابط الخريطة
            </a>
          } />
        )}
      </div>

      {/* Products */}
      <div className="card overflow-hidden" dir="rtl">
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/60 text-xs font-bold text-slate-500 uppercase tracking-wider">
          المنتجات
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {items.map(item => (
            <div key={item.id} className="flex items-center justify-between px-4 py-3 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {item.image && (
                  <img src={item.image} alt={item.title}
                    className="w-10 h-10 rounded-xl object-cover shrink-0 bg-slate-100 dark:bg-slate-800" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{item.title}</p>
                  <p className="text-xs text-slate-500">×{item.quantity}</p>
                </div>
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white shrink-0">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 space-y-1.5">
          <div className="flex justify-between font-bold text-base text-slate-900 dark:text-white">
            <span>الإجمالي</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* WhatsApp note */}
      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-xs font-medium">
        <RiWhatsappLine className="w-4 h-4 shrink-0" />
        <span dir="rtl">سيتم فتح واتساب لإرسال الطلب — تأكد من الضغط على "إرسال"</span>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} disabled={sending}
          className="btn-secondary flex-1 py-3 justify-center">
          <HiArrowRight className="w-4 h-4" />
          رجوع
        </button>
        <button onClick={onConfirm} disabled={sending}
          className="btn-primary flex-1 py-3 justify-center disabled:opacity-70">
          {sending ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              جاري الفتح…
            </>
          ) : (
            <>
              <RiWhatsappLine className="w-5 h-5" />
              إرسال عبر واتساب
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-slate-500 shrink-0 text-xs">{label}</span>
      <span className="font-semibold text-slate-900 dark:text-white text-right text-sm">{value}</span>
    </div>
  );
}

// ─── Step 3: Success ──────────────────────────────────────────────────────────
function SuccessStep({ orderId, onClose }) {
  return (
    <div className="flex flex-col items-center text-center py-6 gap-5">
      <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
        <HiCheckCircle className="w-10 h-10 text-green-500" />
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-2">
          تم فتح واتساب! 🎉
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs" dir="rtl">
          تأكد من إرسال الرسالة في واتساب. سيتواصل معك المندوب خلال ٢٤ ساعة.
        </p>
      </div>

      <div className="card px-6 py-3 text-center">
        <p className="text-xs text-slate-400 mb-1">رقم الطلب</p>
        <p className="font-mono font-bold text-brand-600 dark:text-brand-400 text-base">{orderId}</p>
      </div>

      <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-semibold">
        <RiWhatsappLine className="w-4 h-4" />
        تم فتح واتساب بالطلب
      </div>

      <button onClick={onClose} className="btn-primary px-8 py-3">
        إغلاق
      </button>
    </div>
  );
}

// ─── Main CheckoutModal ───────────────────────────────────────────────────────
export function CheckoutModal({ open, onClose }) {
  const { items, subtotal, clearCart } = useCart();
  const { formatPrice } = useCurrency();

  const [step,    setStep]    = useState(1);
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    name: '', phone: '', address: '', city: '', mapsLink: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const total = subtotal; // No tax

  // ── Validation ──────────────────────────────────────────────────────────────
  const validateForm = useCallback(() => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'الاسم مطلوب';
    if (!form.phone.trim())   errs.phone   = 'رقم الهاتف مطلوب';
    if (!form.city.trim())    errs.city    = 'المحافظة مطلوبة';
    if (!form.address.trim()) errs.address = 'العنوان مطلوب';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  }, [form]);

  const handleNext = useCallback(() => {
    if (!validateForm()) return;
    setOrderId(generateOrderId());
    setStep(2);
  }, [validateForm]);

  // ── WhatsApp send ────────────────────────────────────────────────────────────
  const handleConfirm = useCallback(() => {
    setSending(true);

    const message = buildWhatsAppMessage({ orderId, form, items, total, formatPrice });
    openWhatsApp(message);

    // Short delay so spinner is visible, then advance to success
    setTimeout(() => {
      clearCart();
      setStep(3);
      setSending(false);
    }, 800);
  }, [orderId, form, items, total, formatPrice, clearCart]);

  // ── Reset & close ────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    if (sending) return;
    setStep(1);
    setForm({ name: '', phone: '', address: '', city: '', mapsLink: '' });
    setFormErrors({});
    setOrderId('');
    onClose();
  }, [sending, onClose]);

  if (!open) return null;

  return (
    /*
     * Z-INDEX HIERARCHY (fixed, so no stacking-context bleed from parents):
     *   Navbar          → z-40  (sticky — lowered to sit below modal layer)
     *   Cart drawer     → z-[50] backdrop / z-[55] panel
     *   Mobile sidebar  → z-[60] backdrop / z-[65] panel
     *   Modal overlay   → z-[200]   ← this component
     *   Modal card      → z-[201]   ← inside overlay, but explicitly higher
     *
     * Using position:fixed + inset-0 guarantees the overlay is removed from
     * the document flow entirely, so no parent transform/overflow can clip it.
     */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="إتمام الطلب"
      style={{ position: 'fixed', inset: 0, zIndex: 200 }}
      className="flex items-center justify-center p-4"
    >
      {/* Dim overlay */}
      <div
        aria-hidden="true"
        onClick={step === 3 ? handleClose : undefined}
        style={{ position: 'fixed', inset: 0, zIndex: 200 }}
        className="bg-black/70 backdrop-blur-md"
      />

      {/* Modal card — sits on top of overlay */}
      <div
        style={{ position: 'relative', zIndex: 201 }}
        className="w-full max-w-lg max-h-[92vh] flex flex-col card animate-scale-in overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-brand-700 to-brand-600 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <RiWhatsappLine className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-white text-lg leading-tight">إتمام الطلب</h2>
              <p className="text-xs text-blue-200">Gain Zone · توصيل خلال ٢٤ ساعة</p>
            </div>
          </div>
          {step !== 3 && !sending && (
            <button onClick={handleClose}
              className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="إغلاق">
              <HiXMark className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 overscroll-contain">
          {step !== 3 && <Steps current={step} />}

          {step === 1 && (
            <CustomerForm
              form={form}
              setForm={setForm}
              errors={formErrors}
              onNext={handleNext}
            />
          )}

          {step === 2 && (
            <ConfirmStep
              form={form}
              items={items}
              subtotal={subtotal}
              total={total}
              formatPrice={formatPrice}
              onBack={() => setStep(1)}
              onConfirm={handleConfirm}
              sending={sending}
            />
          )}

          {step === 3 && (
            <SuccessStep orderId={orderId} onClose={handleClose} />
          )}
        </div>

        {/* Footer trust bar */}
        {step < 3 && (
          <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-6 text-xs text-slate-400 shrink-0">
            <span className="flex items-center gap-1.5">
              <HiShieldCheck className="w-3.5 h-3.5" />آمن 100%
            </span>
            <span className="flex items-center gap-1.5">
              <RiWhatsappLine className="w-3.5 h-3.5" />واتساب مباشر
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
