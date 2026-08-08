'use client';
import { useState } from 'react';
import { Activity, Users, ShieldCheck, AlertTriangle, Siren, Download } from 'lucide-react';
import { getOverallStatus, type HealthStatus, type VitalSigns } from '../lib/health-status';
import { jsPDF } from 'jspdf';

interface PatientRecord {
  id: number;
  waktu: string;
  nama: string;
  departemen: string;
  posisi: string;
  kategori: string;
  keluhan: string;
  vitals: VitalSigns;
}

const dummyPatients: PatientRecord[] = [
  { "id": 1, "waktu": "2026-07-16", "nama": "Iqbal", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 128, "tensiDiastolik": 74, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 2, "waktu": "2026-07-16", "nama": "Kasrudin", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 103, "tensiDiastolik": 70, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 3, "waktu": "2026-07-16", "nama": "Zulfan", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 111, "tensiDiastolik": 67, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 4, "waktu": "2026-07-16", "nama": "Agung Saputra", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 108, "tensiDiastolik": 67, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 5, "waktu": "2026-07-16", "nama": "Hamirudin", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 118, "tensiDiastolik": 80, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 6, "waktu": "2026-07-16", "nama": "Kasno", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 115, "tensiDiastolik": 73, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 7, "waktu": "2026-07-16", "nama": "Risman Saleh", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 114, "tensiDiastolik": 55, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 8, "waktu": "2026-07-16", "nama": "Firman Mahyudin", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 107, "tensiDiastolik": 61, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 9, "waktu": "2026-07-16", "nama": "Huseno Haedar", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 143, "tensiDiastolik": 72, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 10, "waktu": "2026-07-16", "nama": "Richdan", "departemen": "CV", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 127, "tensiDiastolik": 83, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 11, "waktu": "2026-07-17", "nama": "Zulkifli", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Flu Demam", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 78, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 12, "waktu": "2026-07-18", "nama": "Yuba Melderik", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Flu Demam", "vitals": { "tensiSistolik": 117, "tensiDiastolik": 78, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 13, "waktu": "2026-07-20", "nama": "Archi Dody", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 112, "asamUrat": 10.4, "kolesterol": 200 } },
  { "id": 14, "waktu": "2026-07-20", "nama": "Yopie Wibisono", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 104, "tensiDiastolik": 85, "gulaDarah": 105, "asamUrat": 5.6, "kolesterol": 180 } },
  { "id": 15, "waktu": "2026-07-20", "nama": "Leonardus HS.", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 77, "gulaDarah": 131, "asamUrat": 9.0, "kolesterol": 126 } },
  { "id": 16, "waktu": "2026-07-20", "nama": "Heri Mulyadi", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 147, "tensiDiastolik": 92, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 17, "waktu": "2026-07-21", "nama": "Kasrudin Lukman", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Tenggorokan", "vitals": { "tensiSistolik": 108, "tensiDiastolik": 66, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 18, "waktu": "2026-07-21", "nama": "Riani", "departemen": "HRGA", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Batuk", "vitals": { "tensiSistolik": 113, "tensiDiastolik": 76, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 19, "waktu": "2026-07-21", "nama": "Richdan", "departemen": "CE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 129, "tensiDiastolik": 79, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 20, "waktu": "2026-07-21", "nama": "Heri Mulyadi", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 125, "tensiDiastolik": 79, "gulaDarah": 114, "asamUrat": 5.2, "kolesterol": 218 } },
  { "id": 21, "waktu": "2026-07-21", "nama": "Septian J", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 113, "tensiDiastolik": 76, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 22, "waktu": "2026-07-21", "nama": "Gilang NP", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 131, "tensiDiastolik": 88, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 23, "waktu": "2026-07-21", "nama": "Herman", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Flu Batuk", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 89, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 24, "waktu": "2026-07-22", "nama": "Heri Mulyadi", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 25, "waktu": "2026-07-22", "nama": "Zulfan", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "-", "vitals": { "tensiSistolik": 111, "tensiDiastolik": 71, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 26, "waktu": "2026-07-23", "nama": "Hendra HA.", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 120, "tensiDiastolik": 77, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 27, "waktu": "2026-07-23", "nama": "Yansur I.", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 106, "tensiDiastolik": 74, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 28, "waktu": "2026-07-23", "nama": "Lamsani", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 123, "tensiDiastolik": 81, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 29, "waktu": "2026-07-23", "nama": "Lawengka", "departemen": "PLT", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "Safety Induction", "vitals": { "tensiSistolik": 108, "tensiDiastolik": 65, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 30, "waktu": "2026-07-23", "nama": "Aris H", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "-", "vitals": { "tensiSistolik": 134, "tensiDiastolik": 86, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 31, "waktu": "2026-07-23", "nama": "Kasno", "departemen": "PLT", "posisi": "N/A", "kategori": "Sakit", "keluhan": "-", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 32, "waktu": "2026-07-23", "nama": "Huseno Haedar", "departemen": "IE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Flu demam batuk", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 33, "waktu": "2026-07-25", "nama": "ARCHI DODY", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "TENGGOROKAN", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 34, "waktu": "2025-07-26", "nama": "Zulkifli", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Mata Pedih", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 35, "waktu": "2026-07-26", "nama": "Aris Harianto", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 116, "asamUrat": 7.8, "kolesterol": 225 } },
  { "id": 36, "waktu": "2026-07-29", "nama": "Indaris C", "departemen": "IE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 117, "asamUrat": 6.8, "kolesterol": 220 } },
  { "id": 37, "waktu": "2026-07-29", "nama": "HERMAN", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 116, "tensiDiastolik": 86, "gulaDarah": 0, "asamUrat": 5.4, "kolesterol": 215 } },
  { "id": 38, "waktu": "2026-07-29", "nama": "DIDI ED.", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 132, "tensiDiastolik": 94, "gulaDarah": 146, "asamUrat": 6.8, "kolesterol": 128 } },
  { "id": 39, "waktu": "2026-07-29", "nama": "IDRIS TOANDE", "departemen": "ERLA", "posisi": "N/A", "kategori": "Sakit", "keluhan": "MENCRET", "vitals": { "tensiSistolik": 118, "tensiDiastolik": 85, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 40, "waktu": "2026-07-29", "nama": "SAMIYO", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "GUSI BENGKAK", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 41, "waktu": "2026-07-29", "nama": "JIMMI SAKARIA", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "MAAG/ ASAM LAMBUNG", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 42, "waktu": "2026-07-29", "nama": "M YANSUR I.", "departemen": "IE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "ASAM LAMBUNG", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 43, "waktu": "2026-07-29", "nama": "HAMIRUDIN", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "UNFIT", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 44, "waktu": "2026-07-30", "nama": "Zulfan", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "TELINGA BENGKAK", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 45, "waktu": "2026-07-30", "nama": "FAUZI", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 121, "tensiDiastolik": 80, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 46, "waktu": "2026-07-30", "nama": "SARLINA ODE RUNGA", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 131, "tensiDiastolik": 86, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 47, "waktu": "2026-07-30", "nama": "ANING", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 97, "tensiDiastolik": 71, "gulaDarah": 0, "asamUrat": 4.5, "kolesterol": 0 } },
  { "id": 48, "waktu": "2026-07-31", "nama": "Sarlina Ode Runga", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 7.0, "kolesterol": 226 } },
  { "id": 49, "waktu": "2026-07-31", "nama": "Arif Irjadi", "departemen": "ERLA", "posisi": "N/A", "kategori": "Sakit", "keluhan": "ASAM URAT", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 9.2, "kolesterol": 0 } },
  { "id": 50, "waktu": "2026-08-01", "nama": "Lamsani", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 118, "tensiDiastolik": 76, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 51, "waktu": "2026-08-04", "nama": "Jimmi Sakaria", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "BISUL di LEHER", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 52, "waktu": "2026-08-05", "nama": "Josep Moeljono A.", "departemen": "ERLA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 148, "asamUrat": 7.6, "kolesterol": 127 } },
  { "id": 53, "waktu": "2026-08-05", "nama": "Aning", "departemen": "HRGA", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Diare", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 54, "waktu": "2026-08-05", "nama": "Josep Moeljono", "departemen": "ERLA", "posisi": "N/A", "kategori": "Sakit", "keluhan": "Demam", "vitals": { "tensiSistolik": 0, "tensiDiastolik": 0, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 55, "waktu": "2026-08-06", "nama": "Agung Hardianto", "departemen": "PLANTATION", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 80, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 56, "waktu": "2026-08-06", "nama": "Rafdikal Matorang", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 75, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 57, "waktu": "2026-08-06", "nama": "Agung Mulyono", "departemen": "HRGA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 108, "tensiDiastolik": 80, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 58, "waktu": "2026-08-06", "nama": "Idris Toande", "departemen": "ERLA", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 126, "tensiDiastolik": 86, "gulaDarah": 118, "asamUrat": 7.7, "kolesterol": 189 } },
  { "id": 59, "waktu": "2026-08-07", "nama": "Zulkifli", "departemen": "HE", "posisi": "N/A", "kategori": "Sakit", "keluhan": "GIGI", "vitals": { "tensiSistolik": 138, "tensiDiastolik": 115, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } },
  { "id": 60, "waktu": "2026-08-07", "nama": "Kasrudin Lukman", "departemen": "HE", "posisi": "N/A", "kategori": "Cek Kesehatan", "keluhan": "nan", "vitals": { "tensiSistolik": 99, "tensiDiastolik": 70, "gulaDarah": 0, "asamUrat": 0, "kolesterol": 0 } }
];

export default function DashboardPage() {
  const [selectedDept, setSelectedDept] = useState('Semua');

  const filteredPatients = selectedDept === 'Semua' 
    ? dummyPatients 
    : dummyPatients.filter(p => p.departemen === selectedDept);

  const patients = filteredPatients.map(p => ({
    ...p,
    status: getOverallStatus(p.vitals)
  }));

  const depts = ['Semua', ...Array.from(new Set(dummyPatients.map(p => p.departemen)))];

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Laporan Kesehatan HSE - Command Center", 14, 20);
    doc.setFontSize(10);
    doc.text(`Total Data Ditampilkan: ${patients.length} Karyawan`, 14, 28);
    
    let y = 40;
    patients.slice(0, 25).forEach((p, index) => {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(`${index + 1}. ${p.nama} (${p.departemen}) - Tensi: ${p.vitals.tensiSistolik}/${p.vitals.tensiDiastolik} [Status: ${p.status}]`, 14, y);
      y += 8;
    });
    
    doc.save("Laporan_Kesehatan_HSE.pdf");
  };

  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#0B1017] text-white">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-800 pb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-cyan-400 font-mono">HSE Health Monitoring</p>
          <h1 className="text-3xl font-bold mt-1">Command Center</h1>
        </div>
        <div className="flex items-center gap-3">
          <select 
            className="bg-gray-900 border border-gray-700 px-4 py-2 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-400"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            {depts.map(d => <option key={d} value={d}>Departemen: {d}</option>)}
          </select>
          <button 
            onClick={downloadPDF}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard icon={<Users className="w-5 h-5 text-cyan-400" />} label="Total Pasien" value={patients.length} />
        <KpiCard icon={<ShieldCheck className="w-5 h-5 text-green-400" />} label="Normal" value={patients.filter(p => p.status === 'Normal').length} />
        <KpiCard icon={<AlertTriangle className="w-5 h-5 text-yellow-400" />} label="Waspada" value={patients.filter(p => p.status === 'Waspada').length} />
        <KpiCard icon={<Siren className="w-5 h-5 text-red-400" />} label="Kritis" value={patients.filter(p => p.status === 'Kritis').length} />
      </div>

      <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 overflow-x-auto backdrop-blur-sm">
        <h2 className="text-lg font-semibold mb-4 text-cyan-300">Log Pemeriksaan Karyawan</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 uppercase text-xs">
              <th className="pb-3">Tanggal</th>
              <th className="pb-3">Nama Karyawan</th>
              <th className="pb-3">Departemen</th>
              <th className="pb-3">Keluhan</th>
              <th className="pb-3">Tensi (mmHg)</th>
              <th className="pb-3">Status Klinis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {patients.map(p => (
              <tr key={p.id} className="hover:bg-gray-800/30 transition">
                <td className="py-3 font-mono text-xs text-gray-400">{p.waktu}</td>
                <td className="py-3 font-medium text-white">{p.nama}</td>
                <td className="py-3 text-gray-300">{p.departemen}</td>
                <td className="py-3 text-gray-400">{p.keluhan}</td>
                <td className="py-3 font-mono">{p.vitals.tensiSistolik > 0 ? `${p.vitals.tensiSistolik}/${p.vitals.tensiDiastolik}` : '-'}</td>
                <td className="py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    p.status === 'Kritis' ? 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse' :
                    p.status === 'Waspada' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' :
                    'bg-green-500/10 text-green-400 border-green-500/30'
                  }`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function KpiCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs uppercase tracking-wider">
        {icon} <span>{label}</span>
      </div>
      <p className="text-3xl font-mono font-bold text-white">{value}</p>
    </div>
  );
}