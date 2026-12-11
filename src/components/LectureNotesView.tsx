import React, { useState } from 'react';
import { LECTURE_NOTES } from '../data/lectureNotesData';
import { FileText, Printer, Search, Sparkles, BookOpen, CheckCircle2, Lightbulb, ClipboardCheck, ArrowRight, Gamepad2, ExternalLink, Download, Eye, Maximize2, X, ChevronDown, FolderOpen } from 'lucide-react';
import { ComputerSystemHierarchy } from './ComputerSystemHierarchy';
import { getAssetUrl } from '../utils/assetUrl';

type PeriodKey = '1-1' | '1-2' | '2-1' | '2-2';

const PERIOD_GROUPS: {
  key: PeriodKey;
  term: '1. Dönem' | '2. Dönem';
  period: '1. Ara' | '2. Ara';
  title: string;
  subtitle: string;
  gradient: string;
}[] = [
  {
    key: '1-1',
    term: '1. Dönem',
    period: '1. Ara',
    title: '1. Dönem 1. Ara',
    subtitle: '1 – 9. Haftalar',
    gradient: 'from-[#EC4899] to-[#8B5CF6]'
  },
  {
    key: '1-2',
    term: '1. Dönem',
    period: '2. Ara',
    title: '1. Dönem 2. Ara',
    subtitle: '10 – 18. Haftalar',
    gradient: 'from-[#8B5CF6] to-[#3B82F6]'
  },
  {
    key: '2-1',
    term: '2. Dönem',
    period: '1. Ara',
    title: '2. Dönem 1. Ara',
    subtitle: '19 – 26. Haftalar',
    gradient: 'from-[#0EA5E9] to-[#6366F1]'
  },
  {
    key: '2-2',
    term: '2. Dönem',
    period: '2. Ara',
    title: '2. Dönem 2. Ara',
    subtitle: '27 – 36. Haftalar',
    gradient: 'from-[#10B981] to-[#0284C7]'
  }
];

const getNotePeriodKey = (note: { term: '1. Dönem' | '2. Dönem'; period?: '1. Ara' | '2. Ara' }): PeriodKey => {
  const termNum = note.term === '2. Dönem' ? '2' : '1';
  const periodNum = note.period === '2. Ara' ? '2' : '1';
  return `${termNum}-${periodNum}` as PeriodKey;
};

interface LectureNotesViewProps {
  onSelectTab?: (tab: string) => void;
  selectedNoteId?: string | null;
}

export const LectureNotesView: React.FC<LectureNotesViewProps> = ({ onSelectTab, selectedNoteId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [periodFilter, setPeriodFilter] = useState<'all' | PeriodKey>('all');
  const [openPeriods, setOpenPeriods] = useState<Record<PeriodKey, boolean>>({
    '1-1': false,
    '1-2': false,
    '2-1': false,
    '2-2': false
  });
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  // Reliable Binary Blob Download to prevent SPA HTML fallback corruption
  const handleDownloadBlob = async (url: string, filename: string) => {
    const resolvedUrl = getAssetUrl(url);
    try {
      const res = await fetch(resolvedUrl);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 2000);
    } catch (err) {
      console.error('Download error, falling back:', err);
      window.open(resolvedUrl, '_blank');
    }
  };

  // If a note was selected from the homepage or sidebar menu, expand its period and smoothly scroll down to it
  React.useEffect(() => {
    if (selectedNoteId) {
      const targetNote = LECTURE_NOTES.find(n => n.id === selectedNoteId);
      setPeriodFilter('all');
      setSearchTerm('');
      if (targetNote) {
        const key = getNotePeriodKey(targetNote);
        setOpenPeriods(prev => ({ ...prev, [key]: true }));
      }
      const timer = setTimeout(() => {
        const el = document.getElementById(`lecture-note-${selectedNoteId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('ring-4', 'ring-purple-400', 'ring-offset-2');
          setTimeout(() => {
            el.classList.remove('ring-4', 'ring-purple-400', 'ring-offset-2');
          }, 2500);
        }
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [selectedNoteId]);

  const togglePeriod = (key: PeriodKey) => {
    setOpenPeriods(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectPeriodTab = (filter: 'all' | PeriodKey) => {
    setPeriodFilter(filter);
    if (filter !== 'all') {
      setOpenPeriods(prev => ({ ...prev, [filter]: true }));
    }
  };

  const isSearching = searchTerm.trim() !== '';

  const filteredNotes = LECTURE_NOTES.filter(note => {
    if (periodFilter !== 'all' && getNotePeriodKey(note) !== periodFilter) return false;
    if (isSearching) {
      const q = searchTerm.toLowerCase();
      const match =
        note.title.toLowerCase().includes(q) ||
        note.unit.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        (note.subtitle && note.subtitle.toLowerCase().includes(q)) ||
        (note.keyPoints && note.keyPoints.some(k => k.toLowerCase().includes(q))) ||
        (note.sections && note.sections.some(s =>
          s.heading.toLowerCase().includes(q) ||
          (s.description && s.description.toLowerCase().includes(q)) ||
          (s.items && s.items.some(i => i.label.toLowerCase().includes(q) || i.text.toLowerCase().includes(q))) ||
          (s.points && s.points.some(p => p.toLowerCase().includes(q))) ||
          (s.table && (s.table.headers.some(h => h.toLowerCase().includes(q)) || s.table.rows.some(r => r.some(c => c.toLowerCase().includes(q))))) ||
          (s.columns && s.columns.some(c => c.title.toLowerCase().includes(q) || c.points.some(p => p.toLowerCase().includes(q))))
        ));
      if (!match) return false;
    }
    return true;
  });

  const visibleGroups = PERIOD_GROUPS.filter(g => periodFilter === 'all' || periodFilter === g.key);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border-2 border-pink-100 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-900 bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200 px-3 py-1 rounded-full">
              Ders Takviyesi &bull; Hilal KURTOĞLU
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 mt-2">
              5. Sınıf Bilişim Teknolojileri ve Yazılım Ders Notları
            </h2>
            <p className="text-sm md:text-base text-slate-600 mt-1">
              Dönem ve ara dönem başlıkları altında ünite özetleri, görsel sayfalar ve indirilebilir PDF ders notları.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="self-start md:self-auto px-4 py-2.5 bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#3B82F6] hover:opacity-95 text-white font-bold rounded-xl text-xs md:text-sm transition flex items-center gap-2 shadow-xs shrink-0 print:hidden cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Notları Yazdır / PDF</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="pt-4 border-t border-pink-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleSelectPeriodTab('all')}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs md:text-sm transition cursor-pointer ${
                periodFilter === 'all'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#3B82F6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              Tüm Başlıklar ({LECTURE_NOTES.length})
            </button>
            {PERIOD_GROUPS.map(group => {
              const count = LECTURE_NOTES.filter(n => getNotePeriodKey(n) === group.key).length;
              return (
                <button
                  key={group.key}
                  onClick={() => handleSelectPeriodTab(group.key)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold text-xs md:text-sm transition cursor-pointer flex items-center gap-1.5 ${
                    periodFilter === group.key
                      ? `bg-gradient-to-r ${group.gradient} text-white shadow-xs`
                      : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
                  }`}
                >
                  <span>{group.title}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                    periodFilter === group.key ? 'bg-white/25 text-white' : 'bg-white text-purple-800 border border-pink-200'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Konularda veya kavramlarda ara..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs md:text-sm rounded-xl border border-pink-200 bg-pink-50/30 focus:bg-white focus:outline-none focus:border-purple-400 text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* 4 Period Headings + Notes Cards */}
      <div className="space-y-4">
        {visibleGroups.map(group => {
          const groupNotes = filteredNotes.filter(n => getNotePeriodKey(n) === group.key);
          const isExpanded = periodFilter !== 'all' || isSearching || openPeriods[group.key];

          return (
            <section
              key={group.key}
              className="bg-white/85 border-2 border-pink-100 rounded-3xl overflow-hidden shadow-xs"
            >
              {/* Dönem / Ara Dönem Başlığı */}
              <button
                type="button"
                onClick={() => {
                  if (periodFilter !== 'all') {
                    setPeriodFilter('all');
                    setOpenPeriods(prev => ({ ...prev, [group.key]: true }));
                  } else {
                    togglePeriod(group.key);
                  }
                }}
                className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left hover:bg-pink-50/40 transition cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${group.gradient} text-white flex items-center justify-center shrink-0 shadow-xs`}>
                    <FolderOpen className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-black text-slate-800">
                        {group.title}
                      </h3>
                      <span className="text-xs font-bold text-purple-900 bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200 px-2.5 py-0.5 rounded-full">
                        {groupNotes.length} Ders Notu
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                      {group.subtitle} &bull; {groupNotes.length > 0 ? 'İçerikleri görüntülemek için tıklayın' : 'Henüz ders notu eklenmedi'}
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-purple-700 shrink-0 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dönem Altındaki Ders Notları */}
              {isExpanded && (
                <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-pink-100 space-y-6 bg-gradient-to-b from-pink-50/20 to-white">
                  {groupNotes.length === 0 ? (
                    <div className="bg-white border border-dashed border-pink-200 rounded-2xl p-6 text-center space-y-1.5">
                      <span className="text-2xl block">📝</span>
                      <p className="text-sm font-black text-slate-700">
                        {group.title} için henüz ders notu eklenmemiştir.
                      </p>
                      <p className="text-xs text-slate-500">
                        Ders işlendikçe bu ara döneme ait PDF ve özet notlar burada listelenecektir.
                      </p>
                    </div>
                  ) : (
                    groupNotes.map(note => (
          <div
            key={note.id}
            id={`lecture-note-${note.id}`}
            className="scroll-mt-24 bg-white border-2 border-pink-100 hover:border-purple-300 rounded-3xl p-6 md:p-8 shadow-xs transition space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-pink-100 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{note.icon}</span>
                <div>
                  <span className="text-xs font-bold text-[#EC4899] uppercase">
                    {note.term} &bull; {note.recommendedWeek}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
                    {note.title}
                  </h3>
                  {note.subtitle && (
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      {note.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <span className="text-xs font-extrabold px-3 py-1 bg-gradient-to-r from-pink-50 to-blue-50 text-purple-900 border border-pink-200 rounded-full self-start sm:self-auto">
                {note.unit}
              </span>
            </div>

            <p className="text-sm md:text-base font-semibold text-slate-700 bg-pink-50/30 p-3.5 rounded-2xl border border-pink-100">
              {note.summary}
            </p>

            {/* Key Points */}
            {note.keyPoints && note.keyPoints.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                  <span>📌</span>
                  <span>Önemli Bilgiler &amp; Temel Kavramlar:</span>
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {note.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="bg-white p-3 rounded-2xl border border-pink-100 text-xs md:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5 shadow-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 6. Hafta Hiyerarşik Şeması veya Diğer Notların Bölümleri */}
            {note.id === 'not-6-hafta-bilgisayar-sistemleri' ? (
              <ComputerSystemHierarchy />
            ) : (
              note.sections && note.sections.map((sec, secIdx) => (
              <div key={secIdx} className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                    <span>{sec.icon || '🌐'}</span>
                    <span>{sec.heading}:</span>
                  </h4>
                  {sec.badge && (
                    <span className="text-[11px] font-bold text-pink-700 bg-pink-50 border border-pink-200 px-3 py-0.5 rounded-full">
                      {sec.badge}
                    </span>
                  )}
                </div>

                {/* Section Description */}
                {sec.description && (
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {sec.description}
                  </p>
                )}

                {/* If section has a table */}
                {sec.table && (
                  <div className="overflow-x-auto rounded-2xl border-2 border-pink-100/90 shadow-2xs">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white">
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-2.5 px-4 font-black tracking-wide border-r last:border-r-0 border-white/20">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pink-100 bg-white">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={`transition hover:bg-pink-50/40 ${rIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}`}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-4 text-slate-800 leading-relaxed border-r last:border-r-0 border-pink-50 ${
                                  cIdx === 0 ? 'font-bold text-slate-900 sm:w-1/3' : 'font-medium'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* If section has columns (e.g. Faydaları vs Dikkat Edilmesi Gerekenler) */}
                {sec.columns && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sec.columns.map((col, colIdx) => {
                      const isGreen = col.color === 'green';
                      return (
                        <div
                          key={colIdx}
                          className={`p-4 rounded-2xl border-2 space-y-2.5 shadow-2xs ${
                            isGreen
                              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                              : 'bg-amber-50/70 border-amber-200 text-amber-950'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 border-b pb-2 border-current/20">
                            <span className="font-black text-xs sm:text-sm uppercase tracking-wide flex items-center gap-1.5">
                              {isGreen ? '✨' : '⚠️'} {col.title}
                            </span>
                            {col.badge && (
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                isGreen ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                              }`}>
                                {col.badge}
                              </span>
                            )}
                          </div>
                          <ul className="space-y-1.5">
                            {col.points.map((pt, ptIdx) => (
                              <li key={ptIdx} className="text-xs sm:text-sm font-medium flex items-start gap-2 leading-relaxed">
                                <span className="font-bold text-base leading-none mt-0.5">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* If section has items (label + text pairs) */}
                {sec.items && sec.items.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2.5">
                    {sec.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="bg-gradient-to-br from-pink-50/40 via-white to-blue-50/40 p-3.5 rounded-2xl border border-pink-200/80 shadow-2xs flex flex-col justify-start"
                      >
                        <span className="font-extrabold text-xs sm:text-sm text-purple-950 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#EC4899]"></span>
                          {item.label}:
                        </span>
                        <span className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* If section has points (bullet list) */}
                {sec.points && sec.points.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sec.points.map((point, ptIdx) => (
                      <li
                        key={ptIdx}
                        className="bg-gradient-to-br from-pink-50/20 via-white to-purple-50/20 p-3 rounded-2xl border border-pink-100 hover:border-pink-300 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5 shadow-2xs transition"
                      >
                        <span className="w-5 h-5 rounded-full bg-pink-100 text-[#EC4899] font-black text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                          •
                        </span>
                        <span className="font-medium text-slate-800">{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )))}

            {/* BİT'in Faydaları Section */}
            {note.benefits && note.benefits.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                  <span>✨</span>
                  <span>BİT'in Temel Faydaları:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {note.benefits.map((benefit, benIdx) => (
                    <div
                      key={benIdx}
                      className="bg-emerald-50/60 border border-emerald-200 p-3 rounded-2xl flex items-center gap-2.5 text-xs sm:text-sm text-emerald-950 font-bold shadow-2xs"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-2xs">
                        {benIdx + 1}
                      </span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Homework Assignment Highlight Box */}
            {note.homework && (
              <div className="bg-gradient-to-r from-yellow-100 via-amber-100 to-yellow-200 border-2 border-amber-400 p-4 rounded-2xl shadow-2xs space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-950 bg-amber-300/80 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>Haftalık Ödev Görevi</span>
                  </span>
                  {onSelectTab && (
                    <button
                      onClick={() => onSelectTab('odev')}
                      className="text-xs font-black text-amber-950 bg-white hover:bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-xl shadow-2xs transition flex items-center gap-1"
                    >
                      <span>Ödev Sekmesini Aç</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-black text-slate-900 leading-relaxed">
                  {note.homework}
                </p>
              </div>
            )}

            {/* 4. Hafta Eğitsel Oyun ve Web Sitesi Bağlantı Alanı */}
            {note.id === 'not-4-hafta-yapay-zeka' && (
              <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white p-5 rounded-2xl shadow-md border border-blue-400/30 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-400 text-slate-950">
                        🎮 4. Hafta Eğitsel Ders Oyunu
                      </span>
                      <span className="text-xs text-blue-200 font-bold">BTY.5.1.4 Kazanımı</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-white">
                      Yapay Zekâ Temelleri – Bilgini Ölç (16 Soru)
                    </h4>
                    <p className="text-xs text-slate-300">
                      Öğrendiğiniz kavramları ve makine öğrenmesi kurallarını bu interaktif web oyunuyla hemen test edin!
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {onSelectTab && (
                      <button
                        onClick={() => onSelectTab('oyunlar')}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:opacity-95 text-slate-950 font-black text-xs transition shadow-md flex items-center gap-1.5 cursor-pointer"
                      >
                        <Gamepad2 className="w-4 h-4" />
                        <span>Oyunu Başlat</span>
                      </button>
                    )}
                    <a
                      href={getAssetUrl('/oyun-4-hafta-yapay-zeka.html')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5"
                      title="Orijinal Web Oyunu HTML dosyasını yeni sekmede aç"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Web Sitesinde Oyna</span>
                    </a>
                    <a
                      href={getAssetUrl('/ders-notu-4-hafta-yapay-zeka.html')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5"
                      title="Defter Notunu HTML Belgesi Olarak Aç / Yazdır"
                    >
                      <FileText className="w-3.5 h-3.5 text-pink-300" />
                      <span>HTML Notu Aç / Yazdır</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Hafta Donanım Avcısı Eğitsel Oyun ve Web Sitesi Bağlantı Alanı */}
            {note.id === 'not-6-hafta-bilgisayar-sistemleri' && (
              <div className="bg-gradient-to-r from-sky-900 via-indigo-900 to-teal-950 text-white p-5 rounded-2xl shadow-md border border-cyan-400/30 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-400 text-slate-950">
                        🎮 6. Hafta Eğitsel Ders Oyunu
                      </span>
                      <span className="text-xs text-cyan-200 font-bold">BTY.5.1.5 Kazanımı</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-white">
                      Donanım Avcısı: İç ve Dış Donanım Macerası
                    </h4>
                    <p className="text-xs text-slate-300">
                      İç donanım parçalarını tanı, görevlerini eşleştir ve giriş-çıkış birimlerini sürükle-bırak kategorilerine ayır!
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {onSelectTab && (
                      <button
                        onClick={() => onSelectTab('oyunlar')}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-500 hover:opacity-95 text-slate-950 font-black text-xs transition shadow-md flex items-center gap-1.5 cursor-pointer"
                      >
                        <Gamepad2 className="w-4 h-4" />
                        <span>Oyunu Başlat</span>
                      </button>
                    )}
                    <a
                      href={getAssetUrl('/oyun-6-hafta-donanim-avcisi.html')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5"
                      title="Orijinal Donanım Avcısı HTML dosyasını yeni sekmede aç"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Web Sitesinde Oyna</span>
                    </a>
                    <a
                      href={getAssetUrl('/ders-notu-6-hafta-bilgisayar-sistemleri.html')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5"
                      title="6. Hafta Defter Notunu HTML Belgesi Olarak Aç / Yazdır"
                    >
                      <FileText className="w-3.5 h-3.5 text-pink-300" />
                      <span>HTML Notu Aç / Yazdır</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDownloadBlob('/assets/aistudio/6.Hafta_Ders_Notu__1__107d93b2.pdf', '6.Hafta_Ders_Notu_BTY_5_1_5.pdf')}
                      className="px-3.5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
                      title="Orijinal PDF Belgesini İndir"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-300" />
                      <span>PDF İndir</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* İndirilebilir / Görüntülenebilir Görsel Ders Notu (Örn: 7. Hafta Klavye Tuşları ve Görevleri - Sadece Resim Olanlar) */}
            {note.imageSrc && !note.pdfSrc && (
              <div className="bg-gradient-to-r from-violet-900 via-purple-900 to-indigo-950 text-white p-5 rounded-2xl shadow-md border border-purple-400/30 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-pink-400 text-slate-950">
                        🖼️ İndirilebilir &amp; Görsel Ders Notu
                      </span>
                      <span className="text-xs text-purple-200 font-bold">{note.recommendedWeek}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-white">
                      {note.title}
                    </h4>
                    <p className="text-xs text-slate-300">
                      {note.subtitle || "Öğrencilerimiz için hazırlanan renkli şematik ders görseli. İnceleyebilir, indirebilir ve defterinize yapıştırabilirsiniz."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewImage({ src: getAssetUrl(note.imageSrc!), title: note.title })}
                      className="px-3.5 py-2.5 rounded-xl bg-purple-500/30 hover:bg-purple-500/50 border border-purple-300/40 text-purple-100 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-pink-300" />
                      <span>Büyüt &amp; İncele</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadBlob(note.imageSrc!, note.downloadName?.replace(/\.pdf$/i, '.jpg') || `${note.id}.jpg`)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-95 text-white font-black text-xs transition shadow-md flex items-center gap-1.5 cursor-pointer"
                      title="Görseli orijinal JPEG olarak bilgisayarına indir"
                    >
                      <Download className="w-4 h-4" />
                      <span>Görsel Notu İndir (JPG)</span>
                    </button>
                    <a
                      href={getAssetUrl(note.imageSrc)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Yeni Sekmede Aç</span>
                    </a>
                  </div>
                </div>

                <div
                  onClick={() => setPreviewImage({ src: getAssetUrl(note.imageSrc!), title: note.title })}
                  className="relative group rounded-xl overflow-hidden border border-white/20 bg-slate-900/60 cursor-pointer max-h-96 flex items-center justify-center p-2"
                >
                  <img
                    src={getAssetUrl(note.imageSrc)}
                    alt={note.title}
                    className="w-full h-auto object-contain max-h-96 transition duration-300 group-hover:scale-102"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                    <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4 text-purple-600" />
                      Büyük Boyutta İncelemek İçin Tıklayın
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* İndirilebilir Görsel Sayfalı Orijinal PDF Ders Notu (7. Hafta Yazılım & 8. Hafta Dosya-Klasör) */}
            {note.pdfSrc && (
              <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-rose-950 text-white p-5 sm:p-6 rounded-2xl shadow-md border border-rose-400/30 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500 text-white">
                        📕 PDF Ders Notu &bull; Orijinal Belge
                      </span>
                      <span className="text-xs text-rose-200 font-bold">{note.recommendedWeek}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-white">
                      {note.title}
                    </h4>
                    <p className="text-xs text-slate-300">
                      {note.subtitle || "Öğretmenimiz tarafından hazırlanan orijinal ders notu belgesi."} Sayfalara tıklayarak tam ekran inceleyebilir, aşağıdaki düğmelerden PDF dosyasını indirebilir veya tarayıcıda açabilirsiniz.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownloadBlob(note.pdfSrc!, note.downloadName || `${note.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:opacity-95 text-white font-black text-xs transition shadow-md flex items-center gap-1.5 cursor-pointer"
                      title="PDF dosyasını bilgisayarına indir"
                    >
                      <Download className="w-4 h-4" />
                      <span>PDF Notu İndir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open(getAssetUrl(note.pdfSrc), '_blank')}
                      className="px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
                      title="PDF belgesini yeni sekmede tam ekran görüntüle"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-rose-300" />
                      <span>Tarayıcıda Görüntüle</span>
                    </button>
                  </div>
                </div>

                {/* Ekranda Görünen Ders Notu Sayfaları (Görsel Önizleme) */}
                {note.previewPages && note.previewPages.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-rose-200">
                      <span className="font-semibold flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-pink-300" />
                        Ders Notu Sayfa Önizlemeleri (Tam Ekran Büyütmek İçin Sayfaya Tıklayınız)
                      </span>
                      <span className="text-[11px] opacity-75">{note.previewPages.length} Sayfa</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {note.previewPages.map((pageSrc, pageIdx) => (
                        <div
                          key={pageIdx}
                          onClick={() => setPreviewImage({ src: getAssetUrl(pageSrc), title: `${note.title} - Sayfa ${pageIdx + 1}` })}
                          className="relative group rounded-xl overflow-hidden border border-white/20 bg-slate-900/80 cursor-pointer flex flex-col items-center justify-center p-2.5 hover:border-pink-400/60 transition shadow-md"
                        >
                          <div className="w-full flex items-center justify-between text-[11px] font-bold text-pink-300 mb-2 px-1">
                            <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10">
                              📄 Sayfa {pageIdx + 1}
                            </span>
                            <span className="text-[10px] text-slate-300 group-hover:text-pink-200 flex items-center gap-1">
                              <Maximize2 className="w-3 h-3 text-pink-400" /> Tam Ekran İncele
                            </span>
                          </div>
                          <img
                            src={getAssetUrl(pageSrc)}
                            alt={`${note.title} Sayfa ${pageIdx + 1}`}
                            className="w-full h-auto object-contain max-h-[550px] rounded-lg transition duration-300 group-hover:scale-102 bg-white"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                            <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                              <Maximize2 className="w-4 h-4 text-purple-600" />
                              Sayfayı Büyüt &amp; İncele
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Teacher Tip */}
            {note.tip && (
              <div className="bg-gradient-to-r from-pink-50 via-purple-50/40 to-blue-50 border border-pink-200 p-3.5 rounded-2xl text-xs md:text-sm text-purple-900 font-medium flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#EC4899] shrink-0" />
                <span>{note.tip}</span>
              </div>
            )}

            {/* Teacher Footer Signature */}
            <div className="pt-2 border-t border-pink-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span className="text-[#EC4899] font-bold">5. Sınıf BTY Defter Notu</span>
              <span className="text-purple-900 font-extrabold">Hilal KURTOĞLU &bull; Bilgisayar ve Öğretim Teknolojileri Öğretmeni</span>
            </div>
          </div>
                    ))
                  )}
                </div>
              )}
            </section>
          );
        })}

        {filteredNotes.length === 0 && isSearching && (
          <div className="bg-white border-2 border-pink-100 rounded-3xl p-10 text-center space-y-3 shadow-xs">
            <span className="text-4xl block">📝</span>
            <h3 className="text-lg font-black text-slate-800">Henüz Not Bulunamadı</h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Arama kriterlerinize ait ders notu bulunamadı.
            </p>
          </div>
        )}
      </div>

      {/* Büyük Görsel İnceleme Modalı */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[92vh] w-full bg-slate-900 rounded-3xl p-4 sm:p-6 overflow-hidden flex flex-col shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-white">
              <div className="flex items-center gap-2">
                <span className="text-pink-400 font-black">🖼️</span>
                <h3 className="font-bold text-sm sm:text-base truncate">{previewImage.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadBlob(previewImage.src, `${previewImage.title.replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ_-]/g, '_')}.jpg`)}
                  className="px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  title="Görseli orijinal JPEG olarak bilgisayarına indir"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>JPG İndir</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-2 flex items-center justify-center">
              <img
                src={getAssetUrl(previewImage.src)}
                alt={previewImage.title}
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
