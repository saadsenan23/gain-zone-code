// src/components/admin/AdminPanel.jsx
import { useCallback, useRef, useState } from 'react';
import { HiXMark, HiPlus, HiPencil, HiTrash, HiArrowDownTray, HiArrowPath,
         HiClipboardDocument, HiCheck, HiCodeBracket, HiLockClosed, HiUser,
         HiEye, HiEyeSlash, HiExclamationTriangle, HiShieldCheck } from 'react-icons/hi2';
import { RiFlashlightFill } from 'react-icons/ri';
import { useProducts } from '../../context/ProductsContext';
import { useLang } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { formatPrice } from '../../utils/format';
import { Badge, Toast } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input, Textarea, Select } from '../ui/Input';

// ─── Credentials (internal, never exposed in UI) ─────────────────────────────
const ADMIN_CREDENTIALS = {
  username: 'bogamer2006@gmail.com',
  password: '123qweasdzxc',
};
const VERIFICATION_CODE = '1357';

const EMPTY_FORM = {
  title: '', titleAr: '', price: '', category: 'protein',
  image: '', description: '', descriptionAr: '', stock: '',
  featured: false, badge: '',
};

const CATEGORY_OPTIONS = [
  { value: 'protein',     label: 'Protein' },
  { value: 'creatine',    label: 'Creatine' },
  { value: 'pre-workout', label: 'Pre-Workout' },
  { value: 'mass-gainer', label: 'Mass Gainer' },
  { value: 'recovery',    label: 'Recovery' },
  { value: 'vitamins',    label: 'Vitamins' },
  { value: 'fat-burner',  label: 'Fat Burner' },
];

// ─── Step indicator ───────────────────────────────────────────────────────────
function StepIndicator({ step }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <div className="flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${step === 1 ? 'bg-brand-600' : 'bg-green-500'}`} />
        <span className={`text-[11px] font-semibold transition-colors duration-300 ${step === 1 ? 'text-brand-600' : 'text-green-600 dark:text-green-400'}`}>
          {step === 1 ? 'Credentials' : 'Credentials ✓'}
        </span>
      </div>
      <div className={`w-8 h-px transition-colors duration-500 ${step === 2 ? 'bg-brand-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
      <div className="flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${step === 2 ? 'bg-brand-600 animate-pulse' : 'bg-slate-200 dark:bg-slate-700'}`} />
        <span className={`text-[11px] transition-colors duration-300 ${step === 2 ? 'font-semibold text-brand-600' : 'text-slate-400'}`}>
          Verification
        </span>
      </div>
    </div>
  );
}

// ─── Step 1: Credentials ──────────────────────────────────────────────────────
function CredentialsStep({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState('');
  const [shaking, setShaking]     = useState(false);
  const usernameRef = useRef(null);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (username.trim() === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setError('');
      onSuccess();
    } else {
      setError('Invalid credentials. Please try again.');
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
      setPassword('');
      usernameRef.current?.focus();
    }
  }, [username, password, onSuccess]);

  return (
    <div className={shaking ? 'animate-[shake_0.5s_ease]' : ''}>
      <div className="flex flex-col items-center mb-7">
        <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-4 shadow-lg shadow-brand-600/30">
          <HiLockClosed className="w-7 h-7 text-white" />
        </div>
        <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">Admin Access</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sign in to continue</p>
      </div>

      <StepIndicator step={1} />

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Username</label>
          <div className="relative">
            <HiUser className="absolute inset-y-0 start-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
            <input ref={usernameRef} type="text" value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              autoComplete="username" className="input-field ps-10"
              placeholder="Enter your username" autoFocus />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
          <div className="relative">
            <HiLockClosed className="absolute inset-y-0 start-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
            <input type={showPass ? 'text' : 'password'} value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              autoComplete="current-password" className="input-field ps-10 pe-10"
              placeholder="Enter your password" />
            <button type="button" onClick={() => setShowPass(v => !v)}
              className="absolute inset-y-0 end-3 my-auto p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors focus-visible:outline-none"
              aria-label={showPass ? 'Hide password' : 'Show password'}>
              {showPass ? <HiEyeSlash className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {error && (
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
            <HiExclamationTriangle className="w-4 h-4 shrink-0" />{error}
          </div>
        )}
        <button type="submit" className="btn-primary w-full justify-center py-3 mt-2">
          <HiLockClosed className="w-4 h-4" /> Continue
        </button>
      </form>
    </div>
  );
}

// ─── Step 2: Verification Code ────────────────────────────────────────────────
function VerificationStep({ onSuccess, onBack }) {
  const [code, setCode]           = useState('');
  const [error, setError]         = useState('');
  const [shaking, setShaking]     = useState(false);
  const [verifying, setVerifying] = useState(false);
  const codeRef = useRef(null);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (code.trim() === VERIFICATION_CODE) {
      setError('');
      setVerifying(true);
      await new Promise(r => setTimeout(r, 500));
      onSuccess();
    } else {
      setError('Invalid verification code. Please try again.');
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
      setCode('');
      codeRef.current?.focus();
    }
  }, [code, onSuccess]);

  return (
    <div className={shaking ? 'animate-[shake_0.5s_ease]' : ''}>
      <div className="flex flex-col items-center mb-7">
        <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-4 shadow-lg shadow-brand-600/30 relative">
          <HiShieldCheck className="w-7 h-7 text-white" />
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shadow">
            <HiCheck className="w-3 h-3 text-white" />
          </div>
        </div>
        <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">Verification</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Enter your verification code</p>
      </div>

      <StepIndicator step={2} />

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Verification Code</label>
          <div className="relative">
            <HiShieldCheck className="absolute inset-y-0 start-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
            <input ref={codeRef} type="text" inputMode="numeric" value={code}
              onChange={e => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }}
              className="input-field ps-10 tracking-[0.5em] font-mono text-center text-lg"
              placeholder="· · · ·" maxLength={6} autoFocus />
          </div>
        </div>
        {error && (
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
            <HiExclamationTriangle className="w-4 h-4 shrink-0" />{error}
          </div>
        )}
        <button type="submit" disabled={verifying}
          className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-70">
          {verifying ? (
            <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>Verifying…</>
          ) : (
            <><HiShieldCheck className="w-4 h-4" />Verify &amp; Enter</>
          )}
        </button>
        <button type="button" onClick={onBack}
          className="w-full text-center text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors py-1">
          ← Back to credentials
        </button>
      </form>
    </div>
  );
}

// ─── Login Gate (orchestrates 2-step flow) ────────────────────────────────────
function AdminLogin({ onSuccess, onClose }) {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-sm card p-8 animate-scale-in">
        <button onClick={onClose} className="absolute top-4 end-4 btn-ghost p-2" aria-label="Close">
          <HiXMark className="w-4 h-4" />
        </button>
        <div key={step} style={{ animation: 'fadeSlideIn 0.3s cubic-bezier(0.16,1,0.3,1) both' }}>
          {step === 1
            ? <CredentialsStep onSuccess={() => setStep(2)} />
            : <VerificationStep onSuccess={onSuccess} onBack={() => setStep(1)} />
          }
        </div>
      </div>
      <style>{`
        @keyframes shake {
          0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)}
        }
        @keyframes fadeSlideIn {
          from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)}
        }
      `}</style>
    </div>
  );
}

// ─── Admin Panel export ───────────────────────────────────────────────────────
export function AdminPanel({ open, onClose }) {
  const [authenticated, setAuthenticated] = useState(false);
  const { t } = useLang();

  const handleClose = useCallback(() => {
    setAuthenticated(false);
    onClose();
  }, [onClose]);

  if (!open) return null;
  if (!authenticated) return <AdminLogin onSuccess={() => setAuthenticated(true)} onClose={handleClose} />;
  return <AdminDashboard onClose={handleClose} />;
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard({ onClose }) {
  const { products, addProduct, updateProduct, deleteProduct, exportJSON, resetToDefault } = useProducts();
  const { t } = useLang();
  const { toast, showToast, dismissToast } = useToast();

  const [form, setForm]               = useState(EMPTY_FORM);
  const [editingId, setEditingId]     = useState(null);
  const [errors, setErrors]           = useState({});
  const [showForm, setShowForm]       = useState(false);
  const [showExport, setShowExport]   = useState(false);
  const [exportContent, setExportContent] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [copied, setCopied]           = useState(false);
  const [activeTab, setActiveTab]     = useState('products');

  const validate = useCallback(() => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Required';
    if (!form.price || isNaN(+form.price) || +form.price <= 0) errs.price = 'Valid price required';
    if (!form.stock || isNaN(+form.stock) || +form.stock < 0)  errs.stock = 'Valid stock required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [form]);

  const handleChange = useCallback((field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const handleSubmit = useCallback(() => {
    if (!validate()) return;
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock, 10) };
    if (editingId) { updateProduct(editingId, payload); showToast(t('productUpdated')); }
    else { addProduct(payload); showToast(t('productAdded')); }
    setForm(EMPTY_FORM); setEditingId(null); setShowForm(false); setErrors({});
  }, [validate, form, editingId, updateProduct, addProduct, showToast, t]);

  const handleEdit = useCallback((product) => {
    setForm({
      title: product.title, titleAr: product.titleAr || '',
      price: String(product.price), category: product.category,
      image: product.image || '', description: product.description || '',
      descriptionAr: product.descriptionAr || '',
      stock: String(product.stock || 0), featured: product.featured || false,
      badge: product.badge || '',
    });
    setEditingId(product.id); setShowForm(true);
  }, []);

  const handleDelete = useCallback((id) => {
    deleteProduct(id); setDeleteConfirm(null); showToast(t('productDeleted'), 'info');
  }, [deleteProduct, showToast, t]);

  const handleExport = useCallback(() => { setExportContent(exportJSON()); setShowExport(true); }, [exportJSON]);
  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(exportContent);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  }, [exportContent]);

  const DEPLOY_STEPS = [t('deployStep1'), t('deployStep2'), t('deployStep3'), t('deployStep4'), t('deployStep5'), t('deployStep6')];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col card animate-scale-in overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-brand-600 to-brand-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <RiFlashlightFill className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-white">{t('adminPanel')}</h2>
              <p className="text-xs text-blue-200">{t('adminWarning')} · Esc to close</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="orange" className="text-[10px]">LOCAL ONLY</Badge>
            <button onClick={onClose} className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors" aria-label="Close">
              <HiXMark className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-1 px-6 pt-4 border-b border-slate-100 dark:border-slate-800">
          {['products', 'guide'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-t-xl transition-all -mb-px border-b-2 ${activeTab === tab
                ? 'text-brand-600 dark:text-brand-400 border-brand-600 dark:border-brand-400 bg-brand-50/50 dark:bg-brand-900/20'
                : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-700 dark:hover:text-slate-300'}`}>
              {tab === 'products' ? `Products (${products.length})` : '🚀 Deploy Guide'}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === 'products' && (
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-6">
                {!showForm && (
                  <Button size="sm" onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true); }}>
                    <HiPlus className="w-3.5 h-3.5" /> {t('addProduct')}
                  </Button>
                )}
                <Button size="sm" variant="secondary" onClick={handleExport}><HiArrowDownTray className="w-3.5 h-3.5" /> {t('exportJSON')}</Button>
                <Button size="sm" variant="secondary" onClick={() => { resetToDefault(); showToast('Reset to defaults', 'info'); }}>
                  <HiArrowPath className="w-3.5 h-3.5" /> {t('resetDefault')}
                </Button>
              </div>

              {showForm && (
                <div className="card p-5 mb-6 border-brand-200 dark:border-brand-800 animate-slide-up">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{editingId ? t('editProduct') : t('addProduct')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label={`${t('productTitle')} (EN) *`} value={form.title} onChange={handleChange('title')} error={errors.title} placeholder="e.g. Whey Pro Isolate" />
                    <Input label={`${t('productTitle')} (AR)`} value={form.titleAr} onChange={handleChange('titleAr')} placeholder="الاسم بالعربية" dir="rtl" />
                    <Input label={`${t('productPrice')} *`} type="number" min="0" step="0.01" value={form.price} onChange={handleChange('price')} error={errors.price} placeholder="39.99" />
                    <Input label={`${t('productStock')} *`} type="number" min="0" value={form.stock} onChange={handleChange('stock')} error={errors.stock} placeholder="100" />
                    <Select label={t('productCategory')} value={form.category} onChange={handleChange('category')} options={CATEGORY_OPTIONS} />
                    <Input label="Badge (optional)" value={form.badge} onChange={handleChange('badge')} placeholder="Best Seller" />
                    <div className="sm:col-span-2"><Input label={t('productImage')} value={form.image} onChange={handleChange('image')} placeholder="https://…" type="url" /></div>
                    {form.image && (
                      <div className="sm:col-span-2">
                        <p className="text-xs text-slate-500 mb-1.5">Preview</p>
                        <img src={form.image} alt="Preview" className="w-24 h-24 object-cover rounded-xl border border-slate-200 dark:border-slate-700" onError={e => e.target.style.display = 'none'} />
                      </div>
                    )}
                    <div className="sm:col-span-2"><Textarea label={`${t('productDescription')} (EN)`} value={form.description} onChange={handleChange('description')} rows={3} placeholder="Describe the product…" /></div>
                    <div className="sm:col-span-2"><Textarea label={`${t('productDescription')} (AR)`} value={form.descriptionAr} onChange={handleChange('descriptionAr')} rows={3} placeholder="وصف المنتج…" dir="rtl" /></div>
                    <div className="sm:col-span-2 flex items-center gap-2">
                      <input id="featured" type="checkbox" checked={form.featured} onChange={handleChange('featured')} className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                      <label htmlFor="featured" className="text-sm font-medium text-slate-700 dark:text-slate-300">Mark as Featured</label>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Button onClick={handleSubmit}><HiCheck className="w-4 h-4" /> {t('saveProduct')}</Button>
                    <Button variant="secondary" onClick={() => { setShowForm(false); setForm(EMPTY_FORM); setEditingId(null); setErrors({}); }}>{t('cancel')}</Button>
                  </div>
                </div>
              )}

              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50">
                        {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                          <th key={h} className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                {p.image && <img src={p.image} alt={p.title} className="w-full h-full object-cover" />}
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900 dark:text-white truncate max-w-[180px]">{p.title}</p>
                                {p.featured && <Badge variant="blue" className="mt-0.5 text-[10px]">Featured</Badge>}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge variant="default" className="capitalize text-xs">{p.category}</Badge></td>
                          <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{formatPrice(p.price)}</td>
                          <td className="px-4 py-3"><Badge variant={p.stock === 0 ? 'red' : p.stock <= 10 ? 'orange' : 'green'}>{p.stock}</Badge></td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button onClick={() => handleEdit(p)} className="p-1.5 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-lg transition-colors"><HiPencil className="w-3.5 h-3.5" /></button>
                              <button onClick={() => setDeleteConfirm(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"><HiTrash className="w-3.5 h-3.5" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-4 py-2.5 text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800">
                  {products.length} products · Saved to localStorage · Export to persist permanently
                </div>
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                  <HiCodeBracket className="w-5 h-5 text-brand-600" />{t('deployGuideTitle')}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">How to make product changes permanent and deploy to production.</p>
              </div>
              <div className="space-y-3">
                {DEPLOY_STEPS.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 card border-slate-100 dark:border-slate-800">
                    <span className="text-xl font-black text-brand-600 shrink-0">{i + 1}</span>
                    <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{step}</p>
                  </div>
                ))}
              </div>
              <div className="card p-5 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
                <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-2 text-sm flex items-center gap-2">
                  <HiExclamationTriangle className="w-4 h-4" /> Why localStorage?
                </h4>
                <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">
                  Browsers cannot write to the filesystem directly. Use <strong>Export JSON</strong> to get the generated code, paste into <code className="font-mono bg-amber-100 dark:bg-amber-900/40 px-1.5 py-0.5 rounded text-xs">src/data/products.js</code>, commit and push to make changes permanent.
                </p>
              </div>
              <Button onClick={handleExport}><HiArrowDownTray className="w-4 h-4" /> Export JSON Now</Button>
            </div>
          )}
        </div>
      </div>

      {showExport && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowExport(false)} aria-hidden="true" />
          <div className="relative w-full max-w-2xl card p-6 animate-scale-in max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 dark:text-white">{t('exportJSON')}</h3>
              <button onClick={() => setShowExport(false)} className="btn-ghost p-2"><HiXMark className="w-4 h-4" /></button>
            </div>
            <p className="text-sm text-slate-500 mb-4">{t('exportInstructions')}</p>
            <div className="relative flex-1 overflow-hidden min-h-0">
              <pre className="h-64 overflow-y-auto p-4 rounded-xl bg-slate-950 text-green-400 text-xs font-mono leading-relaxed">{exportContent}</pre>
              <button onClick={handleCopy}
                className={`absolute top-3 end-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${copied ? 'bg-green-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`}>
                {copied ? <><HiCheck className="w-3 h-3" /> {t('copied')}</> : <><HiClipboardDocument className="w-3 h-3" /> {t('copyCode')}</>}
              </button>
            </div>
            <Button variant="secondary" className="mt-4 self-start" onClick={() => setShowExport(false)}>{t('cancel')}</Button>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setDeleteConfirm(null)} aria-hidden="true" />
          <div className="relative card p-6 max-w-sm w-full animate-scale-in text-center">
            <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
              <HiTrash className="w-7 h-7 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">{t('confirmDelete')}</h3>
            <p className="text-sm text-slate-500 mb-5">This cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <Button variant="danger" onClick={() => handleDelete(deleteConfirm)}><HiTrash className="w-4 h-4" /> {t('delete')}</Button>
              <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>{t('cancel')}</Button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={dismissToast} />}
    </div>
  );
}
