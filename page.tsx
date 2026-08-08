'use client';

import type { ReactNode } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Activity, Users, ShieldCheck, AlertTriangle, Siren, Pill, Stethoscope } from 'lucide-react';
import { getOverallStatus, type HealthStatus, type VitalSigns } from '@/lib/health-status';

// ─────────────────────────────────────────────────────────────────────────
// DUMMY DATA — diambil dari sample di Format_Laporan_HSE_Futuristik_v1.xlsx
// Status TIDAK di-hardcode: dihitung live lewat getOverallStatus() dari lib/health-status.ts
// supaya konsisten dengan ambang batas yang Anda konfirmasi.
//
// CATATAN: beberapa hasil hitung otomatis di sini bisa berbeda dari label Status pada
// file Excel asli (mis. Budi Santoso, tensi 150/95 → dihitung "Kritis" oleh ambang batas
// Anda, meski di file Excel tertulis "Waspada"). Ini karena data contoh di Excel dibuat
// sebagai ilustrasi sebelum ambang batas resmi ini ditentukan — jadi versi terhitung di
// sini yang mengikuti aturan Kemenkes/WHO yang baru Anda berikan.
//
// Nanti dummy data ini diganti fetch dari Prisma (SQLite) setelah skema DB kita buat.
// ─────────────────────────────────────────────────────────────────────────

interface PatientRecord {
  id: number;
  waktu: string;
  nama: string;
  departemen: string;
  posisi: string;
  kategori: 'Cek Kesehatan' | 'Sakit';
  keluhan: string;
  vitals: VitalSigns;
}

const dummyPatients: PatientRecord[] = [
  {
    id: 1,
    waktu: '2026-08-01 08:30',
    nama: 'Budi Santoso',
    departemen: 'Operasional',
    posisi: 'Operator Excavator',
    kategori: 'Sakit',
    keluhan: 'Sakit kepala kronis',
    vitals: { tensiSistolik: 150, tensiDiastolik: 95, gulaDarah: 105, asamUrat: 5.5, kolesterol: 210 },
  },
  {
    id: 2,
    waktu: '2026-08-02 09:15',
    nama: 'Siti Aminah',
    departemen: 'Administrasi',
    posisi: 'Staf Admin',
    kategori: 'Cek Kesehatan',
    keluhan: 'Tidak ada',
    vitals: { tensiSistolik: 110, tensiDiastolik: 70, gulaDarah: 95, asamUrat: 4.2, kolesterol: 180 },
  },
  {
    id: 3,
    waktu: '2026-08-03 10:00',
    nama: 'Joko Widodo',
    departemen: 'Maintenance',
    posisi: 'Mekanik Heavy Equip',
    kategori: 'Sakit',
    keluhan: 'Nyeri sendi lutut',
    vitals: { tensiSistolik: 130, tensiDiastolik: 85, gulaDarah: 145, asamUrat: 8.5, kolesterol: 245 },
  },
  {
    id: 4,
    waktu: '2026-08-04 13:45',
    nama: 'Andi Pratama',
    departemen: 'Logistik',
    posisi: 'Driver',
    kategori: 'Cek Kesehatan',
    keluhan: 'Tidak ada',
    vitals: { tensiSistolik: 120, tensiDiastolik: 80, gulaDarah: 110, asamUrat: 5.0, kolesterol: 190 },
  },
  {
    id: 5,
    waktu: '2026-08-05 15:30',
    nama: 'Rina Marlina',
    departemen: 'HSE',
    posisi: 'Safety Officer',
    kategori: 'Cek Kesehatan',
    keluhan: 'Pegal-pegal',
    vitals: { tensiSistolik: 115, tensiDiastolik: 75, gulaDarah: 98, asamUrat: 4.8, kolesterol: 175 },
  },
  {
    id: 6,
    waktu: '2026-08-06 08:45',
    nama: 'Hendra Gunawan',
    departemen: 'Operasional',
    posisi: 'Operator Dump Truck',
    kategori: 'Sakit',
    keluhan: 'Tengkuk terasa berat',
    vitals: { tensiSistolik: 160, tensiDiastolik: 100, gulaDarah: 210, asamUrat: 6.2, kolesterol: 260 },
  },
  {
    id: 7,
    waktu: '2026-08-07 11:20',
    nama: 'Dewi Lestari',
    departemen: 'HRD',
    posisi: 'HR Manager',
    kategori: 'Cek Kesehatan',
    keluhan: 'Tidak ada',
    vitals: { tensiSistolik: 125, tensiDiastolik: 80, gulaDarah: 102, asamUrat: 5.1, kolesterol: 185 },
  },
];

interface MedicineStock {
  kode: string;
  nama: string;
  uom: string;
  stokAkhir: number;
  ambangMinimum: number;
}

// ambangMinimum: nilai contoh/asumsi (100 unit) — sesuaikan dengan kebijakan stok minimum Anda.
const dummyInventory: MedicineStock[] = [
  { kode: 'OBT-001', nama: 'Amlodipine 5mg', uom: 'Tablet', stokAkhir: 140, ambangMinimum: 100 },
  { kode: 'OBT-002', nama: 'Allopurinol 100mg', uom: 'Tablet', stokAkhir: 140, ambangMinimum: 100 },
  { kode: 'OBT-003', nama: 'Metformin 500mg', uom: 'Tablet', stokAkhir: 110, ambangMinimum: 100 },
  { kode: 'OBT-004', nama: 'Paracetamol 500mg', uom: 'Tablet', stokAkhir: 295, ambangMinimum: 100 },
  { kode: 'OBT-005', nama: 'Vitamin C 500mg', uom: 'Tablet', stokAkhir: 290, ambangMinimum: 100 },
];

const STATUS_COLOR: Record<HealthStatus, string> = {
  Normal: '#00FF9C',
  Waspada: '#FFB800',
  Kritis: '#FF3B5C',
};

const STATUS_BADGE_CLASS: Record<HealthStatus, string> = {
  Normal: 'bg-status-normal/10 text-status-normal border-status-normal/30',
  Waspada: 'bg-status-waspada/10 text-status-waspada border-status-waspada/30',
  Kritis: 'bg-status-kritis/10 text-status-kritis border-status-kritis/30 animate-pulse-dot',
};

export default function DashboardPage() {
  const patients = dummyPatients.map((p) => ({
    ...p,
    status: getOverallStatus(p.vitals),
  }));

  const totalPasien = patients.length;
  const countByStatus = (status: HealthStatus) => patients.filter((p) => p.status === status).length;

  const statusChartData = (['Normal', 'Waspada', 'Kritis'] as HealthStatus[]).map((status) => ({
    name: status,
    value: countByStatus(status),
    fill: STATUS_COLOR[status],
  }));

  const kategoriChartData = [
    { name: 'Cek Kesehatan', jumlah: patients.filter((p) => p.kategori === 'Cek Kesehatan').length },
    { name: 'Sakit', jumlah: patients.filter((p) => p.kategori === 'Sakit').length },
  ];

  const obatPerluPerhatian = dummyInventory.filter((o) => o.stokAkhir <= o.ambangMinimum);

  return (
    <main className="min-h-screen px-6 py-8 md:px-10 md:py-10">
      {/* HERO / HEADER */}
      <header className="glass-panel relative mb-8 overflow-hidden px-6 py-6 md:px-8 md:py-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
        <div className="pointer-events-none absolute left-0 top-0 h-full w-px animate-scan bg-gradient-to-b from-transparent via-accent-cyan/70 to-transparent" />
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">
              HSE Health Monitoring
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Command Center
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Ringkasan kondisi kesehatan karyawan &amp; status inventaris obat secara real-time.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-status-normal" />
            SISTEM AKTIF · DATA DUMMY
          </div>
        </div>
      </header>

      {/* KPI CARDS */}
      <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={<Users className="h-5 w-5" />} label="Total Pasien Diperiksa" value={totalPasien} accent="cyan" />
        <KpiCard icon={<ShieldCheck className="h-5 w-5" />} label="Status Normal" value={countByStatus('Normal')} accent="normal" />
        <KpiCard icon={<AlertTriangle className="h-5 w-5" />} label="Status Waspada" value={countByStatus('Waspada')} accent="waspada" />
        <KpiCard icon={<Siren className="h-5 w-5" />} label="Status Kritis" value={countByStatus('Kritis')} accent="kritis" />
      </section>

      {/* CHARTS */}
      <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="glass-panel col-span-1 p-6 lg:col-span-2">
          <PanelTitle icon={<Activity className="h-4 w-4" />} title="Distribusi Status Kesehatan" />
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={statusChartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                strokeWidth={0}
              >
                {statusChartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#0F151E',
                  border: '1px solid rgba(0,217,255,0.25)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={32}
                formatter={(value: string) => <span className="text-xs text-ink-muted">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel col-span-1 p-6 lg:col-span-3">
          <PanelTitle icon={<Stethoscope className="h-4 w-4" />} title="Kategori Pemeriksaan" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={kategoriChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(122,134,153,0.15)" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#7A8699"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: 'rgba(122,134,153,0.2)' }}
              />
              <YAxis stroke="#7A8699" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip
                cursor={{ fill: 'rgba(0,217,255,0.06)' }}
                contentStyle={{
                  background: '#0F151E',
                  border: '1px solid rgba(0,217,255,0.25)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="jumlah" fill="#00D9FF" radius={[6, 6, 0, 0]} maxBarSize={64} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* LOG PEMERIKSAAN TERBARU + INVENTARIS */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="glass-panel col-span-1 overflow-hidden p-6 xl:col-span-2">
          <PanelTitle icon={<Activity className="h-4 w-4" />} title="Log Pemeriksaan Terbaru" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-surface-border/20 text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-2 pr-4 font-medium">Karyawan</th>
                  <th className="py-2 pr-4 font-medium">Departemen</th>
                  <th className="py-2 pr-4 font-medium">Tensi</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {patients
                  .slice(-5)
                  .reverse()
                  .map((p) => (
                    <tr key={p.id} className="border-b border-surface-border/10 last:border-0">
                      <td className="py-3 pr-4">
                        <p className="text-ink">{p.nama}</p>
                        <p className="text-xs text-ink-muted">{p.posisi}</p>
                      </td>
                      <td className="py-3 pr-4 text-ink-muted">{p.departemen}</td>
                      <td className="py-3 pr-4 font-mono text-ink">
                        {p.vitals.tensiSistolik}/{p.vitals.tensiDiastolik}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE_CLASS[p.status]}`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel col-span-1 p-6">
          <PanelTitle icon={<Pill className="h-4 w-4" />} title="Stok Obat Perlu Perhatian" />
          {obatPerluPerhatian.length === 0 ? (
            <p className="mt-4 text-sm text-ink-muted">Semua stok obat masih aman.</p>
          ) : (
            <ul className="mt-2 space-y-3">
              {obatPerluPerhatian.map((obat) => (
                <li key={obat.kode} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-ink">{obat.nama}</p>
                    <p className="font-mono text-xs text-ink-muted">{obat.kode}</p>
                  </div>
                  <span className="font-mono text-sm font-medium text-status-waspada">
                    {obat.stokAkhir} {obat.uom}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

function PanelTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-ink">
      <span className="text-accent-cyan">{icon}</span>
      <h2 className="font-display text-sm font-medium tracking-wide">{title}</h2>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: number;
  accent: 'cyan' | 'normal' | 'waspada' | 'kritis';
}) {
  const accentTextClass: Record<typeof accent, string> = {
    cyan: 'text-accent-cyan',
    normal: 'text-status-normal',
    waspada: 'text-status-waspada',
    kritis: 'text-status-kritis',
  };

  return (
    <div className="glass-panel p-5">
      <div className={`mb-3 flex items-center gap-2 ${accentTextClass[accent]}`}>
        {icon}
        <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">{label}</span>
      </div>
      <p className="font-mono text-3xl font-semibold text-ink">{value}</p>
    </div>
  );
}
