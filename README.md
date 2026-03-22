# Gain Zone — مكملات غذائية احترافية

<div align="center">

![Gain Zone](https://img.shields.io/badge/Gain%20Zone-v2.1.0-2563eb?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.2-646cff?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)

**متجر إلكتروني احترافي للمكملات الغذائية الرياضية — مبني بـ React + Vite + Tailwind CSS**

</div>

---

## 📋 نظرة عامة

Gain Zone هو متجر إلكتروني متكامل مخصص لبيع المكملات الغذائية الرياضية في سوريا. يدعم اللغتين العربية والإنجليزية، ويعمل بالكامل من جهة العميل (Frontend Only) مع نظام طلبات مدمج عبر واتساب.

---

## ✨ المميزات

### 🛍️ تجربة التسوق
- **صفحة المنتجات** — عرض شبكي مع فلترة حسب الفئة والبحث والترتيب
- **صفحة المنتج** — صور، وصف، اختيار الكمية، منتجات مشابهة
- **سلة التسوق** — درج جانبي + صفحة كاملة مع ملخص الطلب
- **انتقالات سلسة** — Skeleton loading عند فتح أي منتج
- **Scroll to Top** تلقائي عند كل تنقل بين الصفحات

### 📲 نظام الطلبات عبر واتساب
- **3 خطوات**: بيانات العميل ← تأكيد الطلب ← فتح واتساب
- بناء رسالة نصية منسقة تحتوي: الاسم، الهاتف، المدينة، العنوان، الموقع على الخريطة، المنتجات، الإجمالي
- إرسال الطلب مباشرة عبر `wa.me/963980506304`
- تحذير واضح قبل التأكيد بعدم إمكانية الإلغاء

### 🌐 ثنائية اللغة (i18n)
- دعم كامل للعربية (RTL) والإنجليزية (LTR)
- تبديل فوري بدون إعادة تحميل الصفحة
- خط Cairo للعربية + DM Sans للإنجليزية

### 💱 تحويل العملات
- عرض الأسعار بالدولار الأمريكي أو الليرة السورية
- تحويل تلقائي بسعر 12,000 ل.س = 1$
- تبديل فوري من شريط التنقل

### 🎨 الواجهة
- وضع فاتح / داكن (Dark Mode)
- تصميم متجاوب لجميع أحجام الشاشات
- خلفية متحركة بتأثيرات Blur وGlow
- بطاقات المنتجات مع Lazy Loading للصور

### 🔐 لوحة الإدارة
- دخول بخطوتين: بيانات + رمز تحقق
- إضافة / تعديل / حذف المنتجات
- تصدير البيانات كـ JSON لحفظ التغييرات بشكل دائم
- اختصار لوحة المفاتيح لفتح اللوحة

---

## 🗂️ هيكل المشروع

```
gain-zone-checkout/
├── public/
│   └── logo.png
├── src/
│   ├── animations/
│   │   └── AnimatedBackground.jsx   # خلفية الـ Glow المتحركة
│   ├── components/
│   │   ├── admin/
│   │   │   └── AdminPanel.jsx       # لوحة إدارة المنتجات
│   │   ├── cart/
│   │   │   ├── CartDrawer.jsx       # الدرج الجانبي للسلة
│   │   │   └── CartItem.jsx         # عنصر داخل السلة
│   │   ├── checkout/
│   │   │   ├── CheckoutModal.jsx    # نافذة إتمام الطلب (3 خطوات)
│   │   │   └── InvoiceTemplate.jsx  # قالب الفاتورة (غير مستخدم في الواجهة)
│   │   ├── layout/
│   │   │   ├── Layout.jsx           # الهيكل العام (Navbar + Footer + Drawer)
│   │   │   ├── Navbar.jsx           # شريط التنقل العلوي
│   │   │   ├── Footer.jsx           # تذييل الصفحة
│   │   │   └── MobileSidebar.jsx    # القائمة الجانبية للجوال
│   │   ├── product/
│   │   │   ├── ProductCard.jsx      # بطاقة المنتج
│   │   │   ├── ProductGrid.jsx      # شبكة عرض المنتجات
│   │   │   ├── FilterSidebar.jsx    # الفلتر الجانبي (Desktop)
│   │   │   ├── FilterModal.jsx      # الفلتر المنبثق (Mobile)
│   │   │   └── ProductTransitionLoader.jsx  # انتقال سلس بين المنتجات
│   │   ├── skeleton/
│   │   │   └── Skeletons.jsx        # مكونات التحميل
│   │   └── ui/
│   │       ├── Badge.jsx            # الشارات + النجوم + Toast
│   │       ├── Button.jsx           # زر موحد
│   │       └── Input.jsx            # حقل إدخال + Textarea + Select
│   ├── context/
│   │   ├── CartContext.jsx          # حالة السلة (localStorage)
│   │   ├── CheckoutContext.jsx      # حالة نافذة الدفع
│   │   ├── CurrencyContext.jsx      # تحويل العملات
│   │   ├── LanguageContext.jsx      # إدارة اللغة و RTL/LTR
│   │   ├── ProductsContext.jsx      # إدارة المنتجات (CRUD)
│   │   └── ThemeContext.jsx         # الوضع الفاتح / الداكن
│   ├── data/
│   │   └── products.js              # بيانات المنتجات الأولية
│   ├── features/
│   │   └── i18n/
│   │       └── translations.js      # ترجمات EN / AR
│   ├── hooks/
│   │   ├── useAdminShortcut.js      # اختصار لوحة الإدارة
│   │   ├── useDebounce.js           # تأخير البحث
│   │   ├── useFilteredProducts.js   # فلترة وترتيب المنتجات
│   │   └── useToast.js              # إشعارات Toast
│   ├── pages/
│   │   ├── HomePage.jsx             # الصفحة الرئيسية
│   │   ├── ProductsPage.jsx         # صفحة المنتجات
│   │   ├── ProductDetailPage.jsx    # صفحة تفاصيل المنتج
│   │   └── CartPage.jsx             # صفحة السلة
│   ├── utils/
│   │   └── format.js                # تنسيق الأسعار
│   ├── App.jsx                      # التطبيق الرئيسي + Router + ScrollToTop
│   ├── index.css                    # Tailwind + CSS المخصص
│   └── main.jsx                     # نقطة الدخول
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 تشغيل المشروع

### المتطلبات
- Node.js 18 أو أحدث
- npm أو yarn

### خطوات التشغيل

```bash
# 1. فك ضغط المشروع وادخل إلى المجلد
cd gain-zone-checkout

# 2. تثبيت الحزم
npm install

# 3. تشغيل بيئة التطوير
npm run dev
```

المشروع سيعمل على: **http://localhost:5173**

### أوامر أخرى

```bash
# بناء نسخة الإنتاج
npm run build

# معاينة نسخة الإنتاج محلياً
npm run preview
```

---

## 📦 التقنيات المستخدمة

| التقنية | الإصدار | الاستخدام |
|---------|---------|-----------|
| React | 18.2 | مكتبة الواجهة الأمامية |
| Vite | 5.2 | أداة البناء والتطوير |
| Tailwind CSS | 3.4 | التصميم والتنسيق |
| React Router DOM | 6.22 | التنقل بين الصفحات |
| React Icons | 5.2 | الأيقونات |
| html-to-image | 1.11 | تحويل HTML لصورة (غير مفعّل في الوضع الحالي) |

---

## 🛒 فئات المنتجات

| الفئة | الوصف |
|-------|-------|
| `protein` | بروتين |
| `creatine` | كرياتين |
| `pre-workout` | ما قبل التمرين |
| `mass-gainer` | زيادة الكتلة |
| `recovery` | التعافي |
| `vitamins` | الفيتامينات |
| `fat-burner` | حرق الدهون |

---

## ➕ إضافة منتجات جديدة

### الطريقة الأولى: لوحة الإدارة (مؤقت)
1. افتح الموقع
2. اضغط **Ctrl + Shift + A** (أو **Cmd + Shift + A** على Mac)
3. أدخل بيانات الدخول ثم رمز التحقق
4. أضف / عدّل / احذف المنتجات
5. اضغط **Export JSON** وانسخ الكود
6. الصقه في `src/data/products.js` للحفظ الدائم

### الطريقة الثانية: تعديل مباشر
افتح `src/data/products.js` وأضف منتجاً بهذا الشكل:

```js
{
  "id": 123456789,
  "title": "اسم المنتج بالإنجليزية",
  "titleAr": "اسم المنتج بالعربية",
  "price": 29.99,              // السعر بالدولار
  "category": "protein",       // فئة من الجدول أعلاه
  "image": "https://...",      // رابط الصورة
  "description": "...",        // وصف بالإنجليزية
  "descriptionAr": "...",      // وصف بالعربية
  "stock": 50,                 // الكمية المتاحة
  "featured": true,            // ظهور في الصفحة الرئيسية
  "badge": "Best Seller",      // شارة اختيارية
  "rating": 4.5,
  "reviewCount": 120,
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

---

## 📲 إعداد الطلبات (واتساب)

رقم الواتساب الذي تصله الطلبات محدد في:

```
src/components/checkout/CheckoutModal.jsx
```

```js
const WA_NUMBER = '963980506304';
```

غيّره برقمك بالصيغة الدولية بدون `+`.

---

## 🌍 نشر المشروع (مجاناً)

### Vercel (الأسرع)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# ارفع مجلد dist/ على netlify.com
```

---

## 🏗️ قرارات معمارية مهمة

| القرار | السبب |
|--------|-------|
| `CheckoutModal` يُعرض في `App.jsx` خارج `Layout` | تجنب مشكلة الـ z-index الناتجة عن `filter:blur` في `AnimatedBackground` |
| `CheckoutContext` لإدارة حالة النافذة | فصل منطق الفتح (CartPage) عن مكان العرض (AppShell) |
| `ScrollToTop` في `App.jsx` | يعمل لجميع الصفحات من مكان واحد، ويتزامن مع `ProductTransitionLoader` |
| `position:fixed` + `zIndex` inline للـ Modal | مقاوم لأي مشاكل مع Tailwind Purge ويضمن الأولوية المطلقة |

---

## 📞 التواصل

- **واتساب:** [+963 980 562 304](https://wa.me/963980506304)
- **إنستغرام:** [@gainzone.sy](https://instagram.com/gainzone.sy)

---

<div align="center">
صُنع بـ ❤️ لـ Gain Zone Syria
</div>