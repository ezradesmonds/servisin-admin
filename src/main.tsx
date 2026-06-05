import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, CreditCard, FileText, LayoutDashboard, Megaphone, Settings, ShieldCheck, Star, Users } from 'lucide-react';
import './styles.css';

const stats = [
  ['Total users', '421'],
  ['Teknisi aktif', '38'],
  ['Booking bulan ini', '1.284'],
  ['Revenue mock', 'Rp 184,2 jt'],
  ['Pending payout', '7'],
  ['Komplain terbuka', '4'],
];

const technicians = ['Budi Santoso', 'Rina Septiani', 'Andi Pratama', 'Siti Aminah'];
const complaints = ['AC masih bocor setelah servis', 'Kulkas belum dingin optimal', 'Teknisi terlambat datang'];
const nav = [
  ['Dashboard', LayoutDashboard],
  ['Teknisi', ShieldCheck],
  ['Booking', CreditCard],
  ['Komplain', Bell],
  ['Payout', Users],
  ['Review', Star],
  ['Broadcast', Megaphone],
  ['CMS', FileText],
  ['Settings', Settings],
] as const;

function Badge({ children, tone = 'blue' }: { children: React.ReactNode; tone?: 'blue' | 'green' | 'red' | 'yellow' }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function LoginMock({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="login">
      <div>
        <h1>Servisin Admin</h1>
        <p>Masuk sebagai admin untuk verifikasi teknisi, monitoring booking, penyelesaian komplain, payout, CMS, dan pengaturan platform.</p>
        <button onClick={onLogin}>Login demo admin</button>
        <small>admin@servisin.test / password</small>
      </div>
    </main>
  );
}

function Dashboard() {
  return (
    <>
      <div className="stats">{stats.map(([label, value]) => <Card key={label}><p>{label}</p><strong>{value}</strong></Card>)}</div>
      <div className="split">
        <Card><h2>Volume Transaksi Harian</h2><div className="bars">{[32, 48, 26, 64, 74, 52, 88].map((h, i) => <i key={i} style={{ height: h }} />)}</div></Card>
        <Card><h2>Antrian Prioritas</h2>{['3 teknisi menunggu verifikasi', '4 komplain butuh keputusan', '7 payout siap diproses'].map((i) => <p className="row" key={i}><span>{i}</span><Badge tone="yellow">Perlu aksi</Badge></p>)}</Card>
      </div>
    </>
  );
}

function TechnicianVerification() {
  return <Card><h2>Technician Verification</h2>{technicians.map((name, i) => <div className="list-row" key={name}><div><b>{name}</b><p>KTP, sertifikat, radius layanan, dan pricing setup tersedia.</p></div><Badge tone={i === 0 ? 'yellow' : 'green'}>{i === 0 ? 'Pending' : 'Approved'}</Badge><button>Approve</button><button className="ghost">Reject</button></div>)}</Card>;
}

function ComplaintCenter() {
  return <Card><h2>Complaint / Dispute Resolution</h2>{complaints.map((item) => <div className="list-row" key={item}><div><b>{item}</b><p>Bukti foto, histori teknisi, invoice, dan opsi resolusi mock.</p></div><button>Refund</button><button>Redispatch</button><button className="ghost">Reject</button></div>)}</Card>;
}

function Payouts() {
  return <Card><h2>Payout Requests</h2>{['Rp 750.000 - Technician Demo', 'Rp 1.200.000 - Rina Septiani', 'Rp 925.000 - Andi Pratama'].map((item) => <div className="list-row" key={item}><b>{item}</b><Badge>Requested</Badge><button>Process payout</button></div>)}</Card>;
}

function CmsSettings({ page }: { page: string }) {
  const title = page === 'CMS' ? 'CMS Content Management' : page === 'Broadcast' ? 'Broadcast Notification' : 'Settings';
  return <Card><h2>{title}</h2><div className="form-grid"><input placeholder="Judul / key" /><textarea placeholder="Konten / value" /><button>Simpan perubahan mock</button></div></Card>;
}

function App() {
  const [authed, setAuthed] = useState(false);
  const [page, setPage] = useState('Dashboard');
  const content = useMemo(() => {
    if (page === 'Dashboard') return <Dashboard />;
    if (page === 'Teknisi') return <TechnicianVerification />;
    if (page === 'Komplain') return <ComplaintCenter />;
    if (page === 'Payout') return <Payouts />;
    return <CmsSettings page={page} />;
  }, [page]);

  if (!authed) return <LoginMock onLogin={() => setAuthed(true)} />;

  return (
    <main className="shell">
      <aside>
        <h1>Servisin</h1>
        {nav.map(([label, Icon]) => <button className={page === label ? 'active' : ''} onClick={() => setPage(label)} key={label}><Icon size={18} />{label}</button>)}
      </aside>
      <section className="content">
        <header><div><h1>{page}</h1><p>Dashboard operasional marketplace servis elektronik.</p></div><Badge tone="green">API ready + mock fallback</Badge></header>
        {content}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
