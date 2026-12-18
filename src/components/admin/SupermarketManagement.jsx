import { useEffect, useState } from 'react';
import { Download, Loader2, PackagePlus, RefreshCw, Settings } from 'lucide-react';
import {
  assignSupermarketRider,
  createSupermarketTestOrder,
  deleteSupermarketTestOrders,
  getSupermarketDashboard,
  getSupermarketDeliveries,
  getSupermarketIntegrationSettings,
  getSupermarketOrders,
  getSupermarketReports,
  getSupermarketRiders,
  saveSupermarketIntegrationSettings,
  syncSupermarketOrders,
  updateSupermarketStatus,
} from '../../services/api.js';

const sections = [
  ['overview', 'Overview'],
  ['incoming', 'Incoming Orders'],
  ['all', 'All Orders'],
  ['assign', 'Assign Deliveries'],
  ['active', 'Active Deliveries'],
  ['completed', 'Completed Deliveries'],
  ['failed', 'Failed / Cancelled'],
  ['reports', 'Delivery Reports'],
  ['settings', 'API Settings'],
];
const statuses = [
  'NEW_ORDER',
  'AWAITING_ASSIGNMENT',
  'ASSIGNED',
  'RIDER_ACCEPTED',
  'REACHED_STORE',
  'PICKED_UP',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'DELIVERY_FAILED',
  'CANCELLED',
];
const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
const date = (value) => (value ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—');
const badge = (value) => (
  <span className="inline-block whitespace-nowrap rounded-full bg-brand-light px-2.5 py-1 text-xs font-bold text-brand-dark">
    {String(value || '').replaceAll('_', ' ')}
  </span>
);

function Table({ items, onSelect, onAssign, riders }) {
  if (!items.length) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center text-brand-muted shadow-soft ring-1 ring-black/5 sm:p-12">
        No supermarket orders found.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {items.map((o) => (
          <div key={o._id} className="flex min-w-0 flex-col justify-between rounded-3xl bg-white p-3.5 shadow-soft ring-1 ring-black/5 sm:p-4">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-1.5">
                <span className="break-all font-mono text-xs font-bold text-brand-green sm:text-sm">{o.internalOrderId}</span>
                {badge(o.status)}
              </div>
              <div className="mt-2.5 space-y-0.5 text-xs sm:text-sm">
                <div className="truncate font-bold text-brand-dark">{o.customer?.name || '—'}</div>
                <div className="truncate text-xs text-brand-muted">{o.customer?.phone || '—'}</div>
                <p className="line-clamp-2 break-words pt-1 text-xs text-brand-muted">{o.deliveryAddress?.address || '—'}</p>
              </div>
            </div>
            <div>
              <div className="mt-3 space-y-1.5 rounded-2xl bg-brand-light/70 p-2.5 text-xs">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold uppercase text-brand-muted">Amount</span>
                  <span className="font-extrabold text-brand-dark">{money(o.totalAmount)}</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold uppercase text-brand-muted">Rider</span>
                  <span className="truncate font-semibold text-brand-dark">{o.assignedRider?.personalInformation?.fullName || 'Unassigned'}</span>
                </div>
                <div className="text-[11px] text-brand-muted">{date(o.createdAt)}</div>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onSelect(o)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-brand-light px-3 py-2 text-xs font-bold text-brand-green"
                >
                  Details
                </button>
                {onAssign && (
                  <select
                    aria-label={`Assign rider for ${o.internalOrderId}`}
                    className="w-full rounded-xl border border-black/10 bg-white px-2.5 py-2 text-xs font-bold text-brand-dark"
                    value=""
                    onChange={(e) => e.target.value && onAssign(o, e.target.value)}
                  >
                    <option value="">Assign rider</option>
                    {riders.map((r) => (
                      <option key={r._id} value={r._id}>{r.personalInformation?.fullName}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label="Supermarket orders"
        className="hidden overflow-x-auto rounded-3xl bg-white shadow-soft ring-1 ring-black/5 md:block"
      >
        <table className="min-w-full text-left text-sm">
          <thead className="bg-brand-dark text-xs uppercase tracking-wide text-white/70">
            <tr>
              {['Order', 'Customer', 'Address', 'Amount', 'Status', 'Rider', 'Date', 'Action'].map((h) => (
                <th key={h} className="whitespace-nowrap px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((o) => (
              <tr key={o._id} className="border-t border-black/5">
                <td className="whitespace-nowrap px-4 py-4 font-mono font-bold text-brand-green">{o.internalOrderId}</td>
                <td className="px-4 py-4">
                  <div className="font-bold text-brand-dark">{o.customer?.name}</div>
                  <div className="text-xs text-brand-muted">{o.customer?.phone}</div>
                </td>
                <td className="max-w-xs break-words px-4 py-4 text-brand-muted">{o.deliveryAddress?.address}</td>
                <td className="whitespace-nowrap px-4 py-4 font-bold">{money(o.totalAmount)}</td>
                <td className="px-4 py-4">{badge(o.status)}</td>
                <td className="px-4 py-4">{o.assignedRider?.personalInformation?.fullName || 'Unassigned'}</td>
                <td className="whitespace-nowrap px-4 py-4 text-xs text-brand-muted">{date(o.createdAt)}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <button type="button" onClick={() => onSelect(o)} className="font-bold text-brand-green">Details</button>
                  {onAssign && (
                    <select
                      aria-label={`Assign rider for ${o.internalOrderId}`}
                      className="ml-2 max-w-32 rounded-lg border p-1 text-xs"
                      value=""
                      onChange={(e) => e.target.value && onAssign(o, e.target.value)}
                    >
                      <option value="">Assign</option>
                      {riders.map((r) => (
                        <option key={r._id} value={r._id}>{r.personalInformation?.fullName}</option>
                      ))}
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function SupermarketManagement({ apiKey, onUnauthorized }) {
  const [section, setSection] = useState(new URLSearchParams(window.location.search).get('supermarket') || 'overview');
  const [data, setData] = useState(null);
  const [items, setItems] = useState([]);
  const [riders, setRiders] = useState([]);
  const [reports, setReports] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  const go = (next) => {
    setSection(next);
    window.history.replaceState({}, '', `${window.location.pathname}?supermarket=${next}`);
  };

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      if (section === 'overview') {
        setData((await getSupermarketDashboard(apiKey)).data);
      } else if (section === 'settings') {
        setSettings((await getSupermarketIntegrationSettings(apiKey)).data);
      } else if (section === 'reports') {
        setReports((await getSupermarketReports(apiKey)).data);
      } else {
        const type = ['active', 'completed', 'failed'].includes(section) ? section : '';
        const response = type
          ? await getSupermarketDeliveries(apiKey, type)
          : await getSupermarketOrders(apiKey, { limit: 100, status: section === 'incoming' ? 'NEW_ORDER' : '' });
        setItems(response.data.items || response.data || []);
        setRiders((await getSupermarketRiders(apiKey)).data);
      }
    } catch (e) {
      if (e.status === 401) onUnauthorized();
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [section]);

  const createTest = async () => {
    try {
      await createSupermarketTestOrder(apiKey, {
        externalOrderId: `TEST-${Date.now()}`,
        customer: { name: 'Test Customer', phone: '9876543210' },
        deliveryAddress: { address: '12 Test Market Road', area: 'Vellore', city: 'Vellore', pincode: '632001' },
        items: [{ name: 'Rice 5kg', quantity: 1, price: 450 }],
      });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const removeTests = async () => {
    if (!window.confirm('Remove all test supermarket orders?')) return;
    try {
      await deleteSupermarketTestOrders(apiKey);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const syncOrders = async () => {
    try {
      await syncSupermarketOrders(apiKey);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const assign = async (order, riderId) => {
    try {
      await assignSupermarketRider(apiKey, order._id, riderId, Boolean(order.assignedRider));
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const exportCsv = () => {
    const rows = (reports?.orders || []).map((o) => [o.internalOrderId, o.customer?.name, o.status, o.totalAmount, o.createdAt].join(','));
    const blob = new Blob([['Order ID,Customer,Status,Amount,Created At', ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'supermarket-delivery-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const syncButton = (
    <button
      type="button"
      onClick={syncOrders}
      className="inline-flex w-full items-center justify-center rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800 sm:w-auto"
    >
      Sync Karpagam Orders
    </button>
  );

  return (
    <section className="mt-6">
      <div className="rounded-4xl bg-brand-dark p-5 text-white shadow-lift sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-yellow">Karpagam CO-OP SuperMarket</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Supermarket Management</h2>
            <p className="mt-2 text-sm text-white/65 sm:text-base">Delivery operations and integration readiness</p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex w-full items-center justify-center gap-2 self-start rounded-full bg-white/10 px-4 py-2 text-sm font-bold transition hover:bg-white/20 sm:w-auto"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>
        <nav className="mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap" aria-label="Supermarket sections">
          {sections.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => go(key)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition ${section === key ? 'bg-brand-yellow text-brand-dark' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {error && <div role="alert" className="mt-4 rounded-2xl bg-red-50 p-4 font-semibold text-red-700">{error}</div>}

      {loading ? (
        <div className="mt-6 flex justify-center rounded-3xl bg-white p-12 text-brand-muted">
          <Loader2 className="animate-spin" />
        </div>
      ) : (
        <div className="mt-6">
          {section === 'overview' && data && (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {Object.entries(data.stats).map(([key, value]) => (
                  <div key={key} className="min-w-0 rounded-3xl bg-white p-4 shadow-soft sm:p-5">
                    <p className="break-words text-xs font-bold uppercase tracking-wide text-brand-muted">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-brand-dark sm:text-3xl">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mb-4 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-xl font-extrabold text-brand-dark">Recent Orders</h3>
                {syncButton}
              </div>
              <Table items={data.recentOrders || []} onSelect={setSelected} riders={riders} />
            </>
          )}

          {['incoming', 'all', 'active', 'completed', 'failed', 'assign'].includes(section) && (
            <>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <h3 className="text-xl font-extrabold text-brand-dark">{sections.find((s) => s[0] === section)?.[1]}</h3>
                {section === 'incoming' && (
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    {syncButton}
                    <button type="button" onClick={createTest} className="btn w-full justify-center sm:w-auto">
                      <PackagePlus size={17} /> Create Test Order
                    </button>
                    <button type="button" onClick={removeTests} className="inline-flex w-full items-center justify-center rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700 sm:w-auto">
                      Remove Test Orders
                    </button>
                  </div>
                )}
              </div>
              <Table items={items} onSelect={setSelected} onAssign={section === 'assign' ? assign : null} riders={riders} />
            </>
          )}

          {section === 'reports' && reports && (
            <div className="rounded-3xl bg-white p-4 shadow-soft sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-xl font-extrabold">Delivery Reports</h3>
                <button type="button" onClick={exportCsv} className="btn w-full justify-center sm:w-auto">
                  <Download size={16} /> Export CSV
                </button>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {Object.entries(reports.totals).map(([key, value]) => (
                  <div key={key} className="min-w-0 rounded-2xl bg-brand-light p-4">
                    <p className="break-words text-xs font-bold uppercase text-brand-muted">{key}</p>
                    <p className="mt-1 text-xl font-extrabold sm:text-2xl">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'settings' && settings && (
            <SettingsPanel apiKey={apiKey} settings={settings} setSettings={setSettings} onSaved={load} />
          )}
        </div>
      )}

      {selected && (
        <OrderDetail
          order={selected}
          apiKey={apiKey}
          onClose={() => setSelected(null)}
          onUpdated={(next) => { setSelected(next); load(); }}
          onError={setError}
        />
      )}
    </section>
  );
}

function OrderDetail({ order, apiKey, onClose, onUpdated, onError }) {
  const update = async (status) => {
    try {
      const response = await updateSupermarketStatus(apiKey, order._id, { status });
      onUpdated({ ...order, ...response.data });
    } catch (e) {
      onError(e.message);
    }
  };

  return (
    <div className="mt-5 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-black/5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-extrabold text-brand-dark">{order.internalOrderId}</h3>
            {badge(order.status)}
            <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-800">{order.source}</span>
          </div>
          <p className="mt-2 break-words text-sm text-brand-muted">
            Karpagam order: {order.externalOrderId} · Received {date(order.createdAt)}
          </p>
        </div>
        <button type="button" onClick={onClose} className="font-bold text-brand-green">Close</button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
        <Info title="Customer">
          <p className="font-bold">{order.customer?.name}</p>
          <p>{order.customer?.phone}</p>
          {order.customer?.email && <p className="break-all">{order.customer.email}</p>}
        </Info>
        <Info title="Delivery address">
          <p>{order.deliveryAddress?.address}</p>
          <p>{[order.deliveryAddress?.area, order.deliveryAddress?.city, order.deliveryAddress?.pincode].filter(Boolean).join(' · ')}</p>
          {order.deliveryAddress?.instructions && <p>Instructions: {order.deliveryAddress.instructions}</p>}
        </Info>
        <Info title="Delivery slot">
          <p>{order.deliverySlot?.date || '—'} · {order.deliverySlot?.label || '—'}</p>
          <p>Location: {order.deliveryLocation?.latitude}, {order.deliveryLocation?.longitude}</p>
          <p>Distance: {order.deliveryLocation?.distanceKm || 0} km</p>
        </Info>
        <Info title="Payment">
          <p>Method: <strong>{order.payment?.method}</strong></p>
          <p>Status: <strong>{order.payment?.status}</strong></p>
          <p>To collect: <strong>{money(order.toCollect)}</strong></p>
          <p>Total: <strong>{money(order.totalAmount)}</strong></p>
        </Info>
      </div>

      <div className="mt-5">
        <h4 className="mb-2 font-extrabold text-brand-dark">Products</h4>
        <div className="grid grid-cols-2 gap-2 md:hidden">
          {(order.items || []).map((item, index) => (
            <div key={`${item.name}-${index}`} className="rounded-2xl bg-brand-light/70 p-3 text-sm">
              <div className="font-bold text-brand-dark">{item.name}</div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-muted">
                <span>Qty: <strong className="text-brand-dark">{item.quantity}</strong></span>
                <span>Price: <strong className="text-brand-dark">{money(item.price)}</strong></span>
                <span>GST: <strong className="text-brand-dark">{item.gstRate}%</strong></span>
                <span>Total: <strong className="text-brand-dark">{money(item.total)}</strong></span>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-brand-light text-xs uppercase">
              <tr>
                <th className="px-3 py-2">Product</th>
                <th className="px-3 py-2">Qty</th>
                <th className="px-3 py-2">Price</th>
                <th className="px-3 py-2">GST</th>
                <th className="px-3 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {(order.items || []).map((item, index) => (
                <tr key={`${item.name}-${index}`} className="border-t">
                  <td className="px-3 py-2 font-semibold">{item.name}</td>
                  <td className="px-3 py-2">{item.quantity}</td>
                  <td className="px-3 py-2">{money(item.price)}</td>
                  <td className="px-3 py-2">{item.gstRate}%</td>
                  <td className="px-3 py-2 font-bold">{money(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            disabled={status === order.status}
            onClick={() => update(status)}
            className="rounded-full bg-brand-light px-3 py-2 text-xs font-bold disabled:opacity-40"
          >
            {status.replaceAll('_', ' ')}
          </button>
        ))}
      </div>
    </div>
  );
}

function Info({ title, children }) {
  return (
    <div className="min-w-0 rounded-2xl bg-brand-light/70 p-4">
      <h4 className="text-xs font-extrabold uppercase tracking-wide text-brand-muted">{title}</h4>
      <div className="mt-2 space-y-1 break-words text-sm text-brand-text">{children}</div>
    </div>
  );
}

function SettingsPanel({ apiKey, settings, setSettings, onSaved }) {
  const [form, setForm] = useState({ ...settings });
  const [message, setMessage] = useState('');

  const save = async () => {
    const response = await saveSupermarketIntegrationSettings(apiKey, form);
    setForm(response.data);
    setSettings(response.data);
    setMessage('Settings saved. Credentials are encrypted on the server and never returned to the browser.');
    onSaved();
  };

  return (
    <div className="max-w-3xl rounded-3xl bg-white p-4 shadow-soft sm:p-6">
      <div className="flex items-start gap-3 sm:items-center">
        <Settings className="mt-0.5 shrink-0 text-brand-green sm:mt-0" />
        <div className="min-w-0">
          <h3 className="text-xl font-extrabold">API Integration Settings</h3>
          <p className="text-sm text-brand-muted">No external calls are made until official documentation is provided.</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          ['baseUrl', 'API Base URL'],
          ['incomingOrderEndpoint', 'Incoming Order Endpoint'],
          ['deliveryStatusEndpoint', 'Delivery Status Endpoint'],
          ['apiToken', 'API Token'],
          ['apiKey', 'API Key'],
          ['webhookSecret', 'Webhook Secret'],
        ].map(([key, label]) => (
          <label key={key} className="block min-w-0 text-sm font-bold">
            {label}
            <input
              type={key === 'apiToken' || key === 'apiKey' || key === 'webhookSecret' ? 'password' : 'text'}
              className="field mt-1 w-full"
              placeholder={key === 'apiToken' || key === 'apiKey' || key === 'webhookSecret' ? 'Leave blank to keep the saved secret' : ''}
              value={form[key] || ''}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          </label>
        ))}
        <label className="block min-w-0 text-sm font-bold">
          Authentication Type
          <select
            className="field mt-1 w-full"
            value={form.authenticationType || 'NONE'}
            onChange={(e) => setForm({ ...form, authenticationType: e.target.value })}
          >
            <option>NONE</option>
            <option>BEARER_TOKEN</option>
            <option>API_KEY</option>
            <option>WEBHOOK</option>
          </select>
        </label>
      </div>
      <p className="mt-5 text-sm font-bold">Status: {badge(settings.status)}</p>
      <button type="button" onClick={save} className="btn mt-5 w-full justify-center sm:w-auto">Save settings</button>
      {message && <p className="mt-3 text-sm font-semibold text-emerald-700">{message}</p>}
    </div>
  );
}
