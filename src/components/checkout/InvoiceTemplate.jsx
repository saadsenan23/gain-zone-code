// src/components/checkout/InvoiceTemplate.jsx
// This component renders off-screen and is captured as a PNG via html-to-image.
// It is purely presentational — no hooks, no context, just props → HTML.

import { forwardRef } from 'react';

const STORE_NAME   = 'Gain Zone';
const STORE_PHONE  = '+963 980 562 304';
const STORE_IG     = '@gainzone.sy';
const BRAND_COLOR  = '#2563eb';
const BRAND_DARK   = '#1e3a8a';

function formatSYP(usd) {
  const syp = Math.round(usd * 12000);
  return `${new Intl.NumberFormat('en-US').format(syp)} ل.س`;
}

export const InvoiceTemplate = forwardRef(function InvoiceTemplate({ order }, ref) {
  const {
    orderId,
    date,
    customer,  // { name, phone, address, city, mapsLink }
    items,     // [{ title, price, quantity, image }]
    subtotal,
    tax,
    total,
  } = order;

  return (
    <div
      ref={ref}
      style={{
        width: '700px',
        fontFamily: "'Cairo', 'DM Sans', sans-serif",
        background: '#ffffff',
        color: '#0f172a',
        direction: 'rtl',
        overflow: 'hidden',
      }}
    >
      {/* ── Header ── */}
      <div style={{
        background: `linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND_COLOR} 100%)`,
        padding: '32px 36px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: '28px', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>
            {STORE_NAME}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)', marginTop: '4px' }}>
            {STORE_PHONE} · {STORE_IG}
          </div>
        </div>
        <div style={{ textAlign: 'left' }}>
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '12px',
            padding: '10px 18px',
            backdropFilter: 'blur(8px)',
          }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginBottom: '2px' }}>رقم الطلب</div>
            <div style={{ fontSize: '16px', fontWeight: '800', color: '#fff' }}>#{orderId}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>{date}</div>
          </div>
        </div>
      </div>

      {/* ── Customer Info ── */}
      <div style={{ padding: '24px 36px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#64748b', marginBottom: '14px', letterSpacing: '0.05em' }}>
          معلومات العميل
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <InfoRow label="الاسم الكامل" value={customer.name} />
          <InfoRow label="رقم الهاتف"   value={customer.phone} />
          <InfoRow label="المدينة"       value={customer.city} />
          <InfoRow label="العنوان"       value={customer.address} />
        </div>
        {customer.mapsLink && (
          <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>الموقع:</div>
            <div style={{
              fontSize: '11px', color: BRAND_COLOR,
              background: '#eff6ff', borderRadius: '6px',
              padding: '3px 10px', fontWeight: '600',
              wordBreak: 'break-all', direction: 'ltr',
            }}>
              {customer.mapsLink}
            </div>
          </div>
        )}
      </div>

      {/* ── Products Table ── */}
      <div style={{ padding: '24px 36px' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#64748b', marginBottom: '14px', letterSpacing: '0.05em' }}>
          المنتجات
        </div>

        {/* Table header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          background: BRAND_COLOR,
          borderRadius: '10px 10px 0 0',
          padding: '10px 16px',
          gap: '8px',
        }}>
          {['المنتج', 'الكمية', 'السعر', 'الإجمالي'].map(h => (
            <div key={h} style={{ fontSize: '12px', fontWeight: '700', color: '#fff' }}>{h}</div>
          ))}
        </div>

        {/* Rows */}
        {items.map((item, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            padding: '12px 16px',
            gap: '8px',
            background: i % 2 === 0 ? '#f8fafc' : '#ffffff',
            borderLeft: '1px solid #e2e8f0',
            borderRight: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b' }}>{item.title}</div>
              {item.badge && (
                <div style={{ fontSize: '10px', color: BRAND_COLOR, fontWeight: '600', marginTop: '2px' }}>
                  {item.badge}
                </div>
              )}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', fontWeight: '600' }}>×{item.quantity}</div>
            <div style={{ fontSize: '13px', color: '#334155', direction: 'ltr' }}>{formatSYP(item.price)}</div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b', direction: 'ltr' }}>
              {formatSYP(item.price * item.quantity)}
            </div>
          </div>
        ))}

        {/* Totals */}
        <div style={{
          borderRadius: '0 0 10px 10px',
          border: '1px solid #e2e8f0',
          borderTop: 'none',
          overflow: 'hidden',
        }}>
          <TotalRow label="المجموع الفرعي" value={formatSYP(subtotal)} />
          <TotalRow label="التوصيل" value="مجاني" valueColor="#16a34a" />
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '14px 16px',
            background: `linear-gradient(135deg, ${BRAND_DARK}, ${BRAND_COLOR})`,
          }}>
            <div style={{ fontSize: '16px', fontWeight: '900', color: '#fff' }}>الإجمالي</div>
            <div style={{ fontSize: '18px', fontWeight: '900', color: '#fff', direction: 'ltr' }}>
              {formatSYP(total)}
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div style={{
        padding: '20px 36px',
        background: '#f1f5f9',
        borderTop: '1px solid #e2e8f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          شكراً لتسوقك مع Gain Zone
        </div>
        <div style={{
          background: '#fef3c7',
          borderRadius: '8px',
          padding: '8px 14px',
          border: '1px solid #fcd34d',
        }}>
          <div style={{ fontSize: '11px', color: '#92400e', fontWeight: '700', textAlign: 'center' }}>
            ⚠️ سيتم التواصل معك خلال ٢٤ ساعة
          </div>
        </div>
      </div>
    </div>
  );
});

function InfoRow({ label, value }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
      <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600' }}>{label}</div>
      <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b' }}>{value || '—'}</div>
    </div>
  );
}

function TotalRow({ label, value, valueColor = '#1e293b' }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 16px',
      background: '#f8fafc',
      borderBottom: '1px solid #e2e8f0',
    }}>
      <div style={{ fontSize: '13px', color: '#64748b' }}>{label}</div>
      <div style={{ fontSize: '13px', fontWeight: '700', color: valueColor, direction: 'ltr' }}>{value}</div>
    </div>
  );
}
