'use client';

import React, { useState } from 'react';
import { Printer, X, TrendingUp, Eye, EyeOff } from 'lucide-react';

export default function IncomeStatementPrintModal({
  isOpen,
  onClose,
  companySettings,
  totalOmzetPenjualan = 0,
  totalHPP = 0,
  totalLabaKotor = 0,
  totalBebanOperasional = 0,
  totalLabaBersih = 0,
  grossProfitMargin = '0.0',
  netProfitMargin = '0.0',
  salesInvoicesCount = 0,
  purchasesCount = 0,
  totalPembelianBayar = 0,
  totalKasMasuk = 0,
  totalKasBank = 0,
  totalAsetPersediaan = 0,
  totalPiutang = 0,
  totalHutang = 0,
  bebanAccounts = [],
  accountBalances = {},
}) {
  const [hideZeroAccounts, setHideZeroAccounts] = useState(true);

  if (!isOpen) return null;

  const company = companySettings || {
    namaPerusahaan: 'FAG KEMASAN',
    merkDagang: 'FAG Kemasan',
    alamat: 'Yogyakarta, Indonesia',
    telepon: '081353812030',
    email: 'fagkemasan@gmail.com',
  };

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const displayedBeban = hideZeroAccounts
    ? bebanAccounts.filter((a) => (accountBalances[a.id]?.saldoAkhir || 0) !== 0)
    : bebanAccounts;

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-2xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col max-h-[95vh]">
        {/* Top Action Bar (hidden on print) */}
        <div className="px-5 py-3 bg-slate-900 text-white flex items-center justify-between print:hidden shadow-md flex-wrap gap-2">
          <div className="flex items-center space-x-2 text-xs font-semibold">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Pratinjau Cetak / Ekspor PDF — Laporan Laba Rugi</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setHideZeroAccounts((prev) => !prev)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 border bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
              title="Tampilkan atau sembunyikan akun beban yang saldonya Rp 0"
            >
              {hideZeroAccounts ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
              <span>{hideZeroAccounts ? 'Tampilkan Semua Akun' : 'Sembunyikan Akun Rp 0'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-1.5 bg-[#0A3828] hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5 shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              title="Tutup Pratinjau"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 Sheet */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-slate-100/80 flex justify-center">
          <div
            id="print-area"
            className="bg-white w-full max-w-[210mm] min-h-[270mm] p-8 sm:p-10 shadow-sm border border-slate-200 text-slate-800 text-xs font-sans leading-relaxed flex flex-col justify-between"
          >
            <div className="space-y-6">
              {/* Official Letterhead */}
              <div className="flex justify-between items-start pb-4 border-b-2 border-emerald-900">
                <div className="flex items-center space-x-3.5">
                  <img
                    src="/logo-fag.png"
                    alt="Logo FAG Kemasan"
                    className="w-14 h-14 object-contain rounded-full border border-emerald-900/20 flex-shrink-0"
                  />
                  <div>
                    <h1 className="text-base sm:text-lg font-black text-emerald-950 tracking-tight uppercase">
                      {company.namaPerusahaan || 'FAG KEMASAN'}
                    </h1>
                    {company.merkDagang &&
                      company.merkDagang.trim().toLowerCase() !== (company.namaPerusahaan || '').trim().toLowerCase() && (
                        <p className="text-[11px] font-bold text-emerald-800">
                          Brand / Divisi: {company.merkDagang}
                        </p>
                      )}
                    <p className="text-[10px] text-slate-500 max-w-sm mt-0.5">{company.alamat}</p>
                    <p className="text-[10px] text-slate-500">
                      WhatsApp/Telp: <strong>{company.telepon}</strong> | Email: {company.email}
                    </p>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-300 font-extrabold text-[11px] rounded tracking-wide uppercase mb-1">
                    LAPORAN KEUANGAN RESMI
                  </span>
                  <h2 className="text-sm font-black text-slate-900 uppercase">LAPORAN LABA RUGI</h2>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">Dicetak: {todayFormatted}</p>
                  <p className="text-[10px] text-slate-500 font-mono">Mata Uang: IDR (Rp)</p>
                </div>
              </div>

              {/* 5 Summary Boxes */}
              <div className="grid grid-cols-5 gap-2">
                <div className="p-2.5 rounded-lg border border-slate-300 bg-slate-50/70">
                  <span className="text-[9px] font-bold text-slate-500 uppercase block">Pendapatan Bersih</span>
                  <span className="text-xs font-black text-slate-900 font-mono block mt-0.5">
                    Rp {totalOmzetPenjualan.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[9px] text-emerald-800 font-semibold">{salesInvoicesCount} Faktur</span>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-300 bg-slate-50/70">
                  <span className="text-[9px] font-bold text-slate-500 uppercase block">HPP Persediaan</span>
                  <span className="text-xs font-black text-slate-900 font-mono block mt-0.5">
                    Rp {totalHPP.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[9px] text-slate-500">Modal Barang</span>
                </div>
                <div className="p-2.5 rounded-lg border border-emerald-300 bg-emerald-50/50">
                  <span className="text-[9px] font-bold text-emerald-900 uppercase block">Laba Kotor</span>
                  <span className="text-xs font-black text-emerald-950 font-mono block mt-0.5">
                    Rp {totalLabaKotor.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[9px] text-emerald-800 font-bold">Margin: {grossProfitMargin}%</span>
                </div>
                <div className="p-2.5 rounded-lg border border-rose-200 bg-rose-50/40">
                  <span className="text-[9px] font-bold text-rose-900 uppercase block">Beban Usaha</span>
                  <span className="text-xs font-black text-rose-950 font-mono block mt-0.5">
                    Rp {totalBebanOperasional.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[9px] text-rose-800">Operasional</span>
                </div>
                <div className="p-2.5 rounded-lg border border-emerald-900 bg-[#07291D] text-white">
                  <span className="text-[9px] font-bold text-emerald-300 uppercase block">Laba Bersih</span>
                  <span className="text-xs font-black text-white font-mono block mt-0.5">
                    Rp {totalLabaBersih.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[9px] text-emerald-300 font-bold">Net: {netProfitMargin}%</span>
                </div>
              </div>

              {/* Comprehensive Income Statement Table */}
              <div className="space-y-4">
                {/* 1. Pendapatan */}
                <div className="space-y-1">
                  <div className="bg-slate-100 px-3 py-1.5 rounded flex justify-between items-center font-black text-xs text-slate-900 border border-slate-300">
                    <span className="uppercase tracking-wider">1. Pendapatan Penjualan Kemasan</span>
                    <span className="font-mono text-emerald-950">Rp {totalOmzetPenjualan.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="px-3 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-slate-100 text-slate-700">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-[10px] text-slate-400">4101-01</span>
                        <span>Penjualan Bersih Produk Kemasan ({salesInvoicesCount} Faktur Terbit)</span>
                      </div>
                      <span className="font-mono font-semibold">Rp {totalOmzetPenjualan.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                {/* 2. HPP */}
                <div className="space-y-1">
                  <div className="bg-slate-100 px-3 py-1.5 rounded flex justify-between items-center font-black text-xs text-slate-900 border border-slate-300">
                    <span className="uppercase tracking-wider">2. Beban Pokok Penjualan (HPP Persediaan)</span>
                    <span className="font-mono text-slate-900">(Rp {totalHPP.toLocaleString('id-ID')})</span>
                  </div>
                  <div className="px-3 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-slate-100 text-slate-700">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-[10px] text-slate-400">5101-01</span>
                        <span>Harga Pokok Penjualan Kemasan (Nilai Modal Barang Terjual)</span>
                      </div>
                      <span className="font-mono font-semibold text-slate-800">
                        (Rp {totalHPP.toLocaleString('id-ID')})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subtotal Laba Kotor */}
                <div className="bg-emerald-50/70 border-2 border-emerald-600/40 rounded-lg px-4 py-2.5 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-black text-emerald-950 uppercase tracking-wide block">
                      LABA KOTOR USAHA (GROSS PROFIT)
                    </span>
                    <span className="text-[10px] text-emerald-800 font-semibold">
                      Pendapatan Penjualan dikurangi HPP &bull; Margin Kotor: {grossProfitMargin}%
                    </span>
                  </div>
                  <span className="text-base font-black font-mono text-emerald-950">
                    Rp {totalLabaKotor.toLocaleString('id-ID')}
                  </span>
                </div>

                {/* 3. Beban Operasional */}
                <div className="space-y-1">
                  <div className="bg-slate-100 px-3 py-1.5 rounded flex justify-between items-center font-black text-xs text-slate-900 border border-slate-300">
                    <span className="uppercase tracking-wider">3. Beban Operasional &amp; Usaha Toko</span>
                    <span className="font-mono text-rose-900">(Rp {totalBebanOperasional.toLocaleString('id-ID')})</span>
                  </div>
                  <div className="px-3 divide-y divide-slate-100 text-xs">
                    {displayedBeban.length === 0 ? (
                      <div className="py-2 text-slate-400 text-center italic">
                        Tidak ada beban operasional tercatat pada periode ini.
                      </div>
                    ) : (
                      displayedBeban.map((a) => {
                        const bal = accountBalances[a.id]?.saldoAkhir || 0;
                        return (
                          <div key={a.id} className="flex justify-between py-1.5 text-slate-700">
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-[10px] text-slate-400">{a.kode_akun}</span>
                              <span className={bal > 0 ? 'font-semibold text-slate-900' : 'text-slate-500'}>
                                {a.nama_akun}
                              </span>
                            </div>
                            <span className={`font-mono ${bal > 0 ? 'font-bold text-rose-950' : 'text-slate-400'}`}>
                              {bal > 0 ? `Rp ${bal.toLocaleString('id-ID')}` : 'Rp 0'}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Laba Bersih */}
                <div className="bg-[#07291D] text-white rounded-lg p-4 flex justify-between items-center border border-emerald-800">
                  <div>
                    <span className="uppercase tracking-wider text-xs font-black block text-emerald-300">
                      LABA BERSIH USAHA BERJALAN (NET PROFIT)
                    </span>
                    <span className="text-[10px] text-emerald-200 mt-0.5 block">
                      Keuntungan bersih setelah HPP &amp; seluruh beban operasional &bull; Net Margin: {netProfitMargin}%
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xl font-black text-white block">
                      Rp {totalLabaBersih.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] text-emerald-300 font-mono uppercase tracking-wider">
                      {totalLabaBersih >= 0 ? '✓ PROFIT SURPLUS' : '⚠ DEFISIT'}
                    </span>
                  </div>
                </div>

                {/* 4. Rekonsiliasi Arus Kas Rekening & Posisi Stok */}
                <div className="space-y-1 pt-2">
                  <div className="bg-slate-100 px-3 py-1.5 rounded flex justify-between items-center font-black text-xs text-slate-900 border border-slate-300">
                    <span className="uppercase tracking-wider">4. Ringkasan Arus Kas Rekening &amp; Posisi Aset</span>
                    <span className="font-mono text-emerald-950">Saldo Rekening: Rp {totalKasBank.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="px-3 divide-y divide-slate-100 text-xs">
                    <div className="flex justify-between py-1.5 text-slate-700">
                      <span>Total Uang Masuk dari Penjualan Pelanggan</span>
                      <span className="font-mono font-semibold text-emerald-800">Rp {totalKasMasuk.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-700">
                      <span>
                        Pembayaran Pembelian Supplier ({purchasesCount} Faktur &bull; Sisa Hutang: Rp {totalHutang.toLocaleString('id-ID')})
                      </span>
                      <span className="font-mono font-semibold text-rose-800">(Rp {totalPembelianBayar.toLocaleString('id-ID')})</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-700">
                      <span>Pembayaran Beban Operasional (Ongkir, Perlengkapan, Operasional)</span>
                      <span className="font-mono font-semibold text-rose-800">(Rp {totalBebanOperasional.toLocaleString('id-ID')})</span>
                    </div>
                    <div className="flex justify-between py-1.5 font-bold text-slate-900 bg-slate-50/70 px-1 rounded">
                      <span>Saldo Uang Tunai / Rekening Bank Saat Ini (1101-01 &amp; 1102-01)</span>
                      <span className="font-mono text-emerald-950">Rp {totalKasBank.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-700">
                      <span>Nilai Stok Barang Tersisa di Gudang (1104-01)</span>
                      <span className="font-mono font-semibold text-slate-900">Rp {totalAsetPersediaan.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-700">
                      <span>Sisa Piutang Pelanggan Belum Terbayar (1103-01)</span>
                      <span className="font-mono font-semibold text-slate-900">Rp {totalPiutang.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer & Signature */}
            <div className="pt-8 mt-8 border-t border-slate-200 flex justify-between items-end text-[11px]">
              <div className="text-slate-500 max-w-md space-y-1">
                <p className="font-bold text-slate-700">Catatan Laporan:</p>
                <p>
                  Laporan ini disusun secara otomatis dan realtime berdasarkan data Jurnal Umum &amp; Buku Besar
                  pada Sistem Akuntansi {company.namaPerusahaan || 'FAG Kemasan'}.
                </p>
              </div>
              <div className="text-center min-w-[160px]">
                <p className="text-slate-600 mb-14">Mengetahui / Disetujui Oleh,</p>
                <p className="font-black text-slate-900 border-t border-slate-400 pt-1 uppercase">
                  {company.namaPerusahaan || 'FAG KEMASAN'}
                </p>
                <p className="text-[10px] text-slate-500">Owner / Pimpinan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
