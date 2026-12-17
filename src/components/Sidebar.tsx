import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronRight, FileText, FolderOpen, Gamepad2, GraduationCap, LayoutList, BookOpen, Sparkles, CheckSquare, Plus, FolderPlus, Megaphone, Bell, ClipboardList, Play, Layers, Brain } from 'lucide-react';
import { CURRICULUM_WEEKS } from '../data/curriculumData';
import { GAMES_REGISTRY } from '../data/gamesData';
import { LECTURE_NOTES } from '../data/lectureNotesData';
import { Material } from '../types';
import { getAssetUrl } from '../utils/assetUrl';

interface SidebarProps {
  onSelectWeek: (term: 1 | 2, period: 1 | 2, periodWeek: number) => void;
  onSelectTab: (tab: string) => void;
  onSelectGame?: (gameId: string) => void;
  onSelectNote?: (noteId: string) => void;
  activeTab: string;
  selectedWeekKey: string | null;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  materials?: Material[];
  onOpenAddForWeek?: (term: 1 | 2, period: 1 | 2, periodWeek: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onSelectWeek,
  onSelectTab,
  onSelectGame,
  onSelectNote,
  activeTab,
  selectedWeekKey,
  isOpenMobile,
  onCloseMobile,
  materials = [],
  onOpenAddForWeek
}) => {
  // State for toggling collapsible sections
  const [openPlanMenu, setOpenPlanMenu] = useState(false);
  const [openDuyuruMenu, setOpenDuyuruMenu] = useState(false);
  const [openOdevMenu, setOpenOdevMenu] = useState(false);
  const [openGamesMenu, setOpenGamesMenu] = useState(false);
  const [openNotesMenu, setOpenNotesMenu] = useState(false);
  const [openMaterialsMenu, setOpenMaterialsMenu] = useState(false);
  const [openTerm1, setOpenTerm1] = useState(true);
  const [openTerm1Ara1, setOpenTerm1Ara1] = useState(true);
  const [openTerm1Ara2, setOpenTerm1Ara2] = useState(false);

  const [openTerm2, setOpenTerm2] = useState(false);
  const [openTerm2Ara1, setOpenTerm2Ara1] = useState(false);
  const [openTerm2Ara2, setOpenTerm2Ara2] = useState(false);

  const weeksTerm1Ara1 = CURRICULUM_WEEKS.filter(w => w.term === 1 && w.period === 1);
  const weeksTerm1Ara2 = CURRICULUM_WEEKS.filter(w => w.term === 1 && w.period === 2);
  const weeksTerm2Ara1 = CURRICULUM_WEEKS.filter(w => w.term === 2 && w.period === 1);
  const weeksTerm2Ara2 = CURRICULUM_WEEKS.filter(w => w.term === 2 && w.period === 2);

  const getWeekMaterialCount = (term: 1 | 2, period: 1 | 2, periodWeek: number) => {
    const termLabel = term === 1 ? '1. Dönem' : '2. Dönem';
    const periodLabel = period === 1 ? '1. Ara' : '2. Ara';
    return materials.filter(m => m.term === termLabel && m.period === periodLabel && m.week === periodWeek).length;
  };

  const handleWeekClick = (term: 1 | 2, period: 1 | 2, periodWeek: number) => {
    onSelectWeek(term, period, periodWeek);
    onCloseMobile();
  };

  const handleTabClick = (tabName: string) => {
    onSelectTab(tabName);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-72 md:w-80 bg-white border-r-2 lg:border-2 border-pink-200/80 lg:rounded-3xl flex flex-col transition-transform duration-300 ease-in-out shadow-sm lg:shadow-none shrink-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-pink-200/80 bg-gradient-to-r from-pink-100/90 via-purple-50 to-blue-100/90 flex items-center justify-between lg:rounded-t-3xl">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-pink-300 shadow-2xs shrink-0 bg-pink-50">
              <img
                src="./teacher_logo.png"
                alt="Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-800">Ders Menüsü</div>
              <div className="text-[11px] text-purple-700 font-semibold">Müfredat &amp; Haftalık Plan</div>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-pink-100"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Nav Area */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm select-none">
          
          {/* A. YILLIK PLANLARIM AÇILIR MENÜSÜ (DROPDOWN / ACCORDION) */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenPlanMenu(true)}
            onMouseLeave={() => setOpenPlanMenu(false)}
          >
            {/* Ana Buton */}
            <div
              onClick={() => {
                handleTabClick('yillik-plan');
                setOpenPlanMenu(prev => !prev);
              }}
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'yillik-plan'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-500 shadow-sm'
                  : 'bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 text-white hover:opacity-95 border-emerald-400/50'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  📅
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">Yıllık Planlarım</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      37 Hafta
                    </span>
                  </div>
                  <span className="block text-[11px] text-emerald-100 font-medium truncate">
                    2026-2027 MEB &bull; Tıklayın
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openPlanMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Sekmeler / Plan Hızlı Bağlantıları (Dropdown) */}
            {openPlanMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-emerald-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Dönem Planları &amp; Haftalar</span>
                  <span className="text-[9px] bg-emerald-400/20 text-emerald-300 px-1.5 py-0.2 rounded-md">MEB BTY</span>
                </div>

                {/* 1. Dönem Planı */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('yillik-plan');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold shrink-0">
                    1.D
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-emerald-300">
                      1. Dönem Planı (1 - 18. Hafta)
                    </div>
                    <span className="block text-[10px] text-slate-300/80 truncate">
                      BİT Giriş, Sağlık, e-Devlet, Yapay Zekâ
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* 2. Dönem Planı */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('yillik-plan');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center text-xs font-bold shrink-0">
                    2.D
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-emerald-300">
                      2. Dönem Planı (19 - 37. Hafta)
                    </div>
                    <span className="block text-[10px] text-slate-300/80 truncate">
                      Problem Çözme, Algoritmalar, Scratch Kodlama
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* 4. Hafta Hızlı Geçiş Butonu */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWeekClick(1, 1, 4);
                  }}
                  className="w-full text-center py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 font-bold text-[11px] transition border border-emerald-500/30 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>✨ 4. Hafta Yapay Zekâ Detayını Aç</span>
                </button>
              </div>
            )}
          </div>

          {/* B. DUYURULAR MENÜSÜ AÇILIR MENÜSÜ (DROPDOWN / ACCORDION) */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenDuyuruMenu(true)}
            onMouseLeave={() => setOpenDuyuruMenu(false)}
          >
            {/* Ana Buton */}
            <div
              onClick={() => {
                handleTabClick('duyurular');
                setOpenDuyuruMenu(prev => !prev);
              }}
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'duyurular'
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 text-white border-rose-400 shadow-sm'
                  : 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white hover:opacity-95 border-pink-400/40'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  📢
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">Duyurular</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      Aktif
                    </span>
                  </div>
                  <span className="block text-[11px] text-pink-100 font-medium truncate">
                    Haber &amp; Kılavuzlar &bull; Tıklayın
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openDuyuruMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Duyurular Listesi (Dropdown) */}
            {openDuyuruMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-rose-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-rose-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Önemli Duyurular &amp; Kılavuzlar</span>
                  <span className="text-[9px] bg-rose-400/20 text-rose-300 px-1.5 py-0.2 rounded-md">Güncel</span>
                </div>

                {/* EBA Veli Şifre */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('duyurular');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs shrink-0">
                    🎬
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-rose-300">
                      EBA Veli Şifre Kılavuzu &amp; Video
                    </div>
                    <span className="block text-[10px] text-slate-300/80 truncate">
                      Adım adım e-Devlet &amp; EBA şifre alma
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-rose-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* Kod Haftası 2026 */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('duyurular');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-pink-500/20 text-pink-300 flex items-center justify-center text-xs shrink-0">
                    🇪🇺
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-rose-300">
                      Avrupa Kod Haftası 2026 (EU Code Week)
                    </div>
                    <span className="block text-[10px] text-slate-300/80 truncate">
                      KodlaBüyü &amp; Yapay Zekâ Etkinlikleri
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-rose-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* Bilişim Laboratuvarı Kuralları */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('duyurular');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs shrink-0">
                    💻
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-rose-300">
                      Laboratuvar Kuralları &amp; İhtiyaç Listesi
                    </div>
                    <span className="block text-[10px] text-slate-300/80 truncate">
                      Pardus &amp; Güvenli kullanım kuralları
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-rose-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* Tüm Duyuruları Gör Butonu */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('duyurular');
                    onCloseMobile();
                  }}
                  className="w-full text-center py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 font-bold text-[11px] transition border border-rose-500/30 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>📢 Tüm Duyuruları Gör</span>
                </button>
              </div>
            )}
          </div>

          {/* C. ÖDEV MENÜSÜ AÇILIR MENÜSÜ (DROPDOWN / ACCORDION) */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenOdevMenu(true)}
            onMouseLeave={() => setOpenOdevMenu(false)}
          >
            {/* Ana Buton */}
            <div
              onClick={() => {
                handleTabClick('odev');
                setOpenOdevMenu(prev => !prev);
              }}
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'odev'
                  ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white border-amber-400 shadow-sm'
                  : 'bg-gradient-to-r from-amber-500/95 via-orange-500/90 to-amber-600/95 text-white hover:opacity-95 border-amber-400/40'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  📋
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">ÖDEV</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      Performans
                    </span>
                  </div>
                  <span className="block text-[11px] text-amber-100 font-medium truncate">
                    Kelime İşlemci &bull; 25 Aralık 2026
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openOdevMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Ödev İçeriği ve Yönergeleri (Dropdown) */}
            {openOdevMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-amber-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-amber-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Aktif Performans Görevi</span>
                  <span className="text-[9px] bg-rose-500/30 text-rose-200 px-1.5 py-0.2 rounded-md font-bold">25 ARALIK</span>
                </div>

                {/* Performans Görevi Başlığı */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('odev');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs shrink-0">
                    📝
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-amber-300">
                      PERFORMANS GÖREVİ - Kelime İşlemci
                    </div>
                    <span className="block text-[10px] text-rose-300 font-semibold truncate">
                      Son Teslim Tarihi: 25 ARALIK 2026
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* 8. Hafta Ödevi */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('odev');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-1.5 px-2 rounded-xl hover:bg-white/5 transition-colors flex items-center gap-2 group cursor-pointer border-t border-white/5"
                >
                  <span className="text-xs">⌨️</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-slate-300 truncate block group-hover:text-amber-300">
                      8. Hafta: Açık Uçlu Sorular
                    </span>
                  </div>
                  <span className="text-[9px] bg-white/10 text-slate-400 px-1 rounded">Ödev</span>
                </button>

                {/* 4. Hafta Ödevi */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('odev');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-1.5 px-2 rounded-xl hover:bg-white/5 transition-colors flex items-center gap-2 group cursor-pointer border-t border-white/5"
                >
                  <span className="text-xs">🧠</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-slate-300 truncate block group-hover:text-amber-300">
                      4. Hafta: Yapay Zekâ Temelleri
                    </span>
                  </div>
                  <span className="text-[9px] bg-white/10 text-slate-400 px-1 rounded">Arşiv</span>
                </button>

                {/* 3. Hafta Önceki Ödev (Arşiv) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('odev');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-1.5 px-2 rounded-xl hover:bg-white/5 transition-colors flex items-center gap-2 group cursor-pointer border-t border-white/5"
                >
                  <span className="text-xs">🎨</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-slate-300 truncate block group-hover:text-pink-300">
                      3. Hafta: Dijital Vatandaşlık (Afiş)
                    </span>
                  </div>
                  <span className="text-[9px] bg-white/10 text-slate-400 px-1 rounded">Arşiv</span>
                </button>

                {/* Ödev Sayfasını Aç Butonu */}
                <div className="flex gap-1 pt-0.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTabClick('odev');
                      onCloseMobile();
                    }}
                    className="flex-1 text-center py-1.5 rounded-lg bg-gradient-to-r from-amber-500/30 to-orange-500/30 hover:from-amber-500/40 hover:to-orange-500/40 text-amber-200 font-bold text-[11px] transition border border-amber-500/40 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>📋 Ödev Sayfası</span>
                  </button>

                  <a
                    href={getAssetUrl('/Performans_Gorevi_Kelime_Islemci_Guvenli_Internet_Rehberim.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition flex items-center justify-center gap-1 shadow-xs"
                    title="Performans Görevi PDF belgesini görüntüle"
                  >
                    <span>📄 PDF Aç</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* C. OYUN BÖLÜMÜ MENÜSÜ & AÇILIR OYUN SEKMELERİ (DROPDOWN / ACCORDION ON HOVER & CLICK) */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenGamesMenu(true)}
            onMouseLeave={() => setOpenGamesMenu(false)}
          >
            {/* Ana Oyun Bölümü Butonu */}
            <div
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'oyunlar'
                  ? 'bg-gradient-to-r from-teal-600 via-emerald-600 to-indigo-600 text-white border-teal-400 shadow-sm'
                  : 'bg-gradient-to-r from-teal-600/90 via-emerald-600/90 to-purple-600/90 text-white hover:opacity-95 border-teal-300/40'
              }`}
              onClick={() => {
                handleTabClick('oyunlar');
                setOpenGamesMenu(prev => !prev);
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  🎮
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">Oyun Bölümü</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      {GAMES_REGISTRY.length} Oyun
                    </span>
                  </div>
                  <span className="block text-[11px] text-teal-100 font-medium truncate">
                    Üzerine gelin veya tıklayın
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openGamesMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Sekmeler / Alt Oyun Menüleri (Dropdown / Sub-menu) */}
            {openGamesMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-teal-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-teal-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Hazırlanan Oyunlar</span>
                  <span className="text-[9px] bg-teal-400/20 text-teal-300 px-1.5 py-0.2 rounded-md">Tam Ekran</span>
                </div>

                {GAMES_REGISTRY.map(game => (
                  <button
                    key={game.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectGame) {
                        onSelectGame(game.id);
                      } else {
                        handleTabClick('oyunlar');
                      }
                      onCloseMobile();
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                      {game.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-white truncate group-hover:text-teal-300 transition-colors">
                          {game.title}
                        </span>
                        <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-teal-400/20 text-teal-300 shrink-0">
                          {game.weekTag}
                        </span>
                      </div>
                      <span className="block text-[10px] text-slate-300/80 truncate">
                        {game.subtitle}
                      </span>
                    </div>
                    <Play className="w-3.5 h-3.5 text-teal-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0 fill-current" />
                  </button>
                ))}

                {/* Tümünü Gör Butonu */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('oyunlar');
                    onCloseMobile();
                  }}
                  className="w-full text-center py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 font-bold text-[11px] transition border border-teal-500/30 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Layers className="w-3 h-3" />
                  <span>Tüm Oyunları Alt Alta Gör</span>
                </button>
              </div>
            )}
          </div>

          {/* D. DERS NOTLARI AÇILIR MENÜSÜ & HAFTALIK KONU ÖZETLERİ (DROPDOWN / ACCORDION) */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenNotesMenu(true)}
            onMouseLeave={() => setOpenNotesMenu(false)}
          >
            {/* Ana Ders Notları Menü Başlığı */}
            <div
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'ders-notlari'
                  ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white border-pink-400 shadow-sm'
                  : 'bg-gradient-to-r from-pink-500/90 via-purple-600/90 to-blue-600/90 text-white hover:opacity-95 border-pink-300/40'
              }`}
              onClick={() => {
                handleTabClick('ders-notlari');
                setOpenNotesMenu(prev => !prev);
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  📝
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">Ders Notları</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      {LECTURE_NOTES.length} Hafta
                    </span>
                  </div>
                  <span className="block text-[11px] text-pink-100 font-medium truncate">
                    Haftalık konu özetleri &bull; Tıklayın
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openNotesMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Sekmeler / Haftalık Ders Notları Listesi (Dropdown / Accordion) */}
            {openNotesMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-purple-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-purple-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Haftalık Ders Notları</span>
                  <span className="text-[9px] bg-purple-400/20 text-purple-300 px-1.5 py-0.2 rounded-md">5. Sınıf BTY</span>
                </div>

                {[
                  { title: '1. Dönem 1. Ara', term: '1. Dönem', period: '1. Ara' },
                  { title: '1. Dönem 2. Ara', term: '1. Dönem', period: '2. Ara' },
                  { title: '2. Dönem 1. Ara', term: '2. Dönem', period: '1. Ara' },
                  { title: '2. Dönem 2. Ara', term: '2. Dönem', period: '2. Ara' }
                ].map(grp => {
                  const grpNotes = LECTURE_NOTES.filter(
                    n => n.term === grp.term && (n.period || '1. Ara') === grp.period
                  );
                  return (
                    <div key={grp.title} className="pt-1">
                      <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-pink-300/90 flex items-center justify-between border-b border-white/10">
                        <span>{grp.title}</span>
                        <span className="text-[9px] bg-white/10 text-slate-300 px-1.5 py-0.2 rounded-md">
                          {grpNotes.length}
                        </span>
                      </div>
                      {grpNotes.length === 0 ? (
                        <div className="px-2.5 py-1 text-[10px] text-slate-400 italic">
                          Henüz not eklenmedi
                        </div>
                      ) : (
                        grpNotes.map(note => (
                          <button
                            key={note.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onSelectNote) {
                                onSelectNote(note.id);
                              } else {
                                handleTabClick('ders-notlari');
                              }
                              onCloseMobile();
                            }}
                            className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer"
                          >
                            <span className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                              {note.icon || '📄'}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-xs text-white truncate group-hover:text-pink-300 transition-colors">
                                  {note.recommendedWeek}: {note.title}
                                </span>
                                {note.id === 'not-13-hafta-sunum-programlarina-giris' && (
                                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-pink-500/30 text-pink-300 shrink-0 animate-pulse">
                                    Yeni
                                  </span>
                                )}
                              </div>
                              <span className="block text-[10px] text-slate-300/80 truncate">
                                {note.unit}
                              </span>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-pink-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                          </button>
                        ))
                      )}
                    </div>
                  );
                })}

                {/* Tüm Ders Notlarını Gör Butonu */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('ders-notlari');
                    onCloseMobile();
                  }}
                  className="w-full text-center py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 font-bold text-[11px] transition border border-purple-500/30 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3 h-3 text-pink-400" />
                  <span>Tüm Ders Notlarını Listele &amp; Oku</span>
                </button>
              </div>
            )}
          </div>


          {/* D. DERS MATERYALLERİ KÜTÜPHANESİ AÇILIR MENÜSÜ */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenMaterialsMenu(true)}
            onMouseLeave={() => setOpenMaterialsMenu(false)}
          >
            {/* Ana Buton */}
            <div
              className={`w-full p-2.5 rounded-2xl font-bold transition flex items-center justify-between border shadow-2xs group cursor-pointer ${
                activeTab === 'materyaller' || activeTab === 'testler' || activeTab === 'sunumlar' || activeTab === 'posterler'
                  ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white border-indigo-400 shadow-sm'
                  : 'bg-gradient-to-r from-indigo-500/90 via-purple-500/90 to-blue-600/90 text-white hover:opacity-95 border-indigo-300/40'
              }`}
              onClick={() => {
                handleTabClick('materyaller');
                setOpenMaterialsMenu(prev => !prev);
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-2xs">
                  📚
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="block font-black text-xs sm:text-sm">Materyaller Kütüphanesi</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider text-white">
                      Kütüphane
                    </span>
                  </div>
                  <span className="block text-[11px] text-indigo-100 font-medium truncate">
                    Sunumlar, oyunlar &amp; belgeler
                  </span>
                </div>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-white/90 transition-transform duration-200 shrink-0 ${
                  openMaterialsMenu ? 'rotate-180' : ''
                }`} 
              />
            </div>

            {/* Açılır Sekmeler / Alt Menü */}
            {openMaterialsMenu && (
              <div className="mt-1.5 p-1.5 bg-slate-900/95 backdrop-blur-md border-2 border-indigo-400/40 rounded-2xl shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 z-20">
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-indigo-300/80 flex items-center justify-between border-b border-white/10">
                  <span>Ders Deposu &amp; Testler</span>
                  <span className="text-[9px] bg-indigo-400/20 text-indigo-300 px-1.5 py-0.2 rounded-md">5. Sınıf</span>
                </div>

                {/* TESTLER BÖLÜMÜ BAŞLIĞI & DOĞRUDAN LİNK */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('testler');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/30 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-indigo-400/30 text-indigo-200 flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                    📝
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs text-indigo-200 group-hover:text-white transition-colors">
                        Testler &amp; Bilgini Ölç Bölümü
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-yellow-400/20 text-yellow-300 shrink-0 animate-pulse">
                        4. Hafta
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-300/90 truncate">
                      Yapay Zekâ Temelleri Testi (16 Soru)
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* 6. HAFTA TESTİ: GİRİŞ-ÇIKIŞ, KLAVYE VE FARE TESTİ */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('testler');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/30 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-teal-400/30 text-teal-200 flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                    ⌨️
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs text-teal-200 group-hover:text-white transition-colors">
                        Giriş-Çıkış, Klavye ve Fare Testi
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-teal-400/30 text-teal-300 shrink-0 animate-pulse">
                        6. Hafta
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-300/90 truncate">
                      16 Soru &bull; Resimli Donanım Testi
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-teal-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* SUNUMLAR BÖLÜMÜ BAŞLIĞI */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('sunumlar');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-blue-400/30 text-blue-200 flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                    📊
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs text-blue-200 group-hover:text-white transition-colors">
                        Sunumlar
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-pink-500/30 text-pink-300 shrink-0 animate-pulse">
                        13. Hafta
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-300/90 truncate">
                      Sunum Programlarına Giriş (HTML5)
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-blue-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* POSTERLER & AFİŞLER BÖLÜMÜ BAŞLIĞI */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('posterler');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 transition-colors flex items-center gap-2.5 group cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-lg bg-purple-400/30 text-purple-200 flex items-center justify-center text-sm shrink-0 group-hover:scale-110 transition-transform">
                    🖼️
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs text-purple-200 group-hover:text-white transition-colors">
                        Posterler &amp; Panolar
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-pink-400/20 text-pink-300 shrink-0">
                        Seçil Gökçe
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-300/90 truncate">
                      Klavye, Fare &amp; Donanım Afişleri
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-purple-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition shrink-0" />
                </button>

                {/* 4. Hafta Yapay Zeka Testi Hızlı Çöz */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('testler');
                    onCloseMobile();
                  }}
                  className="w-full text-left p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2.5 group cursor-pointer pl-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs shrink-0">
                    🤖
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white truncate group-hover:text-cyan-300">
                      Yapay Zekâ Temelleri Testi
                    </div>
                    <span className="block text-[10px] text-slate-400 truncate">
                      16 soru &bull; Anında açıklamalı dönüt
                    </span>
                  </div>
                  <Play className="w-3 h-3 text-cyan-400 opacity-60 group-hover:opacity-100 transition shrink-0 fill-current" />
                </button>

                {/* Tüm Materyaller Kütüphanesini Gör */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTabClick('materyaller');
                    onCloseMobile();
                  }}
                  className="w-full text-center py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-indigo-200 font-bold text-[11px] transition border border-white/15 flex items-center justify-center gap-1 cursor-pointer mt-1"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>Ders Materyalleri Kütüphanesini Aç ({materials.length})</span>
                </button>
              </div>
            )}
          </div>

          {/* E. ÖĞRETMEN MENÜSÜ & HAFTALIK DERSLER */}
          <div className="pt-2 pb-1 border-t border-pink-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Öğretmen Menüsü
              </span>
              <span className="text-[10px] font-bold text-pink-600 bg-pink-100 px-2 py-0.2 rounded-full">
                Haftalık
              </span>
            </div>
            <span className="text-[11px] font-semibold text-slate-400">
              {materials.length} Dosya
            </span>
          </div>

          {/* 1. DÖNEM DERS İÇERİKLERİ */}
          <div className="rounded-2xl border border-pink-200/80 overflow-hidden bg-white shadow-2xs">
            <button
              onClick={() => setOpenTerm1(prev => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-r from-pink-50 to-purple-50 hover:bg-pink-100 text-slate-800 font-black text-left transition"
            >
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-pink-500" />
                <span className="text-xs sm:text-sm">1. Dönem Ders İçerikleri</span>
              </div>
              {openTerm1 ? <ChevronDown className="w-4 h-4 text-pink-500" /> : <ChevronRight className="w-4 h-4 text-pink-500" />}
            </button>

            {openTerm1 && (
              <div className="p-2 space-y-2 bg-white">
                {/* 1. Dönem - 1. Ara */}
                <div className="rounded-xl border border-pink-100 overflow-hidden">
                  <button
                    onClick={() => setOpenTerm1Ara1(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 bg-pink-50/40 hover:bg-pink-50 text-purple-900 font-bold text-xs"
                  >
                    <span>1. Ara (1. - 9. Hafta)</span>
                    {openTerm1Ara1 ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  {openTerm1Ara1 && (
                    <div className="p-1 space-y-0.5">
                      {weeksTerm1Ara1.map((w) => {
                        const isSelected = selectedWeekKey === `1-1-${w.periodWeek}` && activeTab === 'hafta-detay';
                        const count = getWeekMaterialCount(1, 1, w.periodWeek);
                        return (
                          <div key={w.weekNumber} className="group/item flex items-center gap-1">
                            <button
                              onClick={() => handleWeekClick(1, 1, w.periodWeek)}
                              className={`flex-1 text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between min-w-0 ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold'
                                  : 'text-slate-600 hover:bg-pink-50 hover:text-purple-900'
                              }`}
                            >
                              <span className="truncate">{w.weekNumber}. Hafta: {w.topicFramework}</span>
                              {count > 0 && (
                                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                                  isSelected ? 'bg-white text-purple-900' : 'bg-pink-100 text-pink-700'
                                }`}>
                                  {count}
                                </span>
                              )}
                            </button>
                            {onOpenAddForWeek && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenAddForWeek(1, 1, w.periodWeek);
                                }}
                                className="p-1 rounded-md text-slate-400 hover:text-purple-700 hover:bg-pink-100 opacity-60 group-hover/item:opacity-100 transition"
                                title={`1. Dönem ${w.weekNumber}. Haftaya Materyal Ekle`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 1. Dönem - 2. Ara */}
                <div className="rounded-xl border border-pink-100 overflow-hidden">
                  <button
                    onClick={() => setOpenTerm1Ara2(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 bg-pink-50/40 hover:bg-pink-50 text-purple-900 font-bold text-xs"
                  >
                    <span>2. Ara (10. - 18. Hafta)</span>
                    {openTerm1Ara2 ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  {openTerm1Ara2 && (
                    <div className="p-1 space-y-0.5">
                      {weeksTerm1Ara2.map((w) => {
                        const isSelected = selectedWeekKey === `1-2-${w.periodWeek}` && activeTab === 'hafta-detay';
                        const count = getWeekMaterialCount(1, 2, w.periodWeek);
                        return (
                          <div key={w.weekNumber} className="group/item flex items-center gap-1">
                            <button
                              onClick={() => handleWeekClick(1, 2, w.periodWeek)}
                              className={`flex-1 text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between min-w-0 ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold'
                                  : 'text-slate-600 hover:bg-pink-50 hover:text-purple-900'
                              }`}
                            >
                              <span className="truncate">{w.weekNumber}. Hafta: {w.topicFramework}</span>
                              {count > 0 && (
                                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                                  isSelected ? 'bg-white text-purple-900' : 'bg-pink-100 text-pink-700'
                                }`}>
                                  {count}
                                </span>
                              )}
                            </button>
                            {onOpenAddForWeek && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenAddForWeek(1, 2, w.periodWeek);
                                }}
                                className="p-1 rounded-md text-slate-400 hover:text-purple-700 hover:bg-pink-100 opacity-60 group-hover/item:opacity-100 transition"
                                title={`1. Dönem ${w.weekNumber}. Haftaya Materyal Ekle`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. DÖNEM DERS İÇERİKLERİ */}
          <div className="rounded-2xl border border-blue-200/80 overflow-hidden bg-white shadow-2xs">
            <button
              onClick={() => setOpenTerm2(prev => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-r from-purple-50 to-blue-50 hover:bg-blue-100 text-slate-800 font-black text-left transition"
            >
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-blue-500" />
                <span className="text-xs sm:text-sm">2. Dönem Ders İçerikleri</span>
              </div>
              {openTerm2 ? <ChevronDown className="w-4 h-4 text-blue-500" /> : <ChevronRight className="w-4 h-4 text-blue-500" />}
            </button>

            {openTerm2 && (
              <div className="p-2 space-y-2 bg-white">
                {/* 2. Dönem - 1. Ara */}
                <div className="rounded-xl border border-blue-100 overflow-hidden">
                  <button
                    onClick={() => setOpenTerm2Ara1(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 bg-blue-50/40 hover:bg-blue-50 text-blue-900 font-bold text-xs"
                  >
                    <span>1. Ara (19. - 22. Hafta)</span>
                    {openTerm2Ara1 ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  {openTerm2Ara1 && (
                    <div className="p-1 space-y-0.5">
                      {weeksTerm2Ara1.map((w) => {
                        const isSelected = selectedWeekKey === `2-1-${w.periodWeek}` && activeTab === 'hafta-detay';
                        const count = getWeekMaterialCount(2, 1, w.periodWeek);
                        return (
                          <div key={w.weekNumber} className="group/item flex items-center gap-1">
                            <button
                              key={w.weekNumber}
                              onClick={() => handleWeekClick(2, 1, w.periodWeek)}
                              className={`flex-1 text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between min-w-0 ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white font-bold'
                                  : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
                              }`}
                            >
                              <span className="truncate">{w.weekNumber}. Hafta: {w.topicFramework}</span>
                              {count > 0 && (
                                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                                  isSelected ? 'bg-white text-purple-900' : 'bg-blue-100 text-blue-700'
                                }`}>
                                  {count}
                                </span>
                              )}
                            </button>
                            {onOpenAddForWeek && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenAddForWeek(2, 1, w.periodWeek);
                                }}
                                className="p-1 rounded-md text-slate-400 hover:text-blue-700 hover:bg-blue-100 opacity-60 group-hover/item:opacity-100 transition"
                                title={`2. Dönem ${w.weekNumber}. Haftaya Materyal Ekle`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Dönem - 2. Ara */}
                <div className="rounded-xl border border-blue-100 overflow-hidden">
                  <button
                    onClick={() => setOpenTerm2Ara2(prev => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 bg-blue-50/40 hover:bg-blue-50 text-blue-900 font-bold text-xs"
                  >
                    <span>2. Ara (23. - 37. Hafta)</span>
                    {openTerm2Ara2 ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  {openTerm2Ara2 && (
                    <div className="p-1 space-y-0.5">
                      {weeksTerm2Ara2.map((w) => {
                        const isSelected = selectedWeekKey === `2-2-${w.periodWeek}` && activeTab === 'hafta-detay';
                        const count = getWeekMaterialCount(2, 2, w.periodWeek);
                        return (
                          <div key={w.weekNumber} className="group/item flex items-center gap-1">
                            <button
                              key={w.weekNumber}
                              onClick={() => handleWeekClick(2, 2, w.periodWeek)}
                              className={`flex-1 text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between min-w-0 ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white font-bold'
                                  : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
                              }`}
                            >
                              <span className="truncate">{w.weekNumber}. Hafta: {w.topicFramework}</span>
                              {count > 0 && (
                                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                                  isSelected ? 'bg-white text-purple-900' : 'bg-blue-100 text-blue-700'
                                }`}>
                                  {count}
                                </span>
                              )}
                            </button>
                            {onOpenAddForWeek && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenAddForWeek(2, 2, w.periodWeek);
                                }}
                                className="p-1 rounded-md text-slate-400 hover:text-blue-700 hover:bg-blue-100 opacity-60 group-hover/item:opacity-100 transition"
                                title={`2. Dönem ${w.weekNumber}. Haftaya Materyal Ekle`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>


        </div>

        {/* Sidebar Footer: Teacher badge */}
        <div className="p-3 border-t border-pink-200/80 bg-gradient-to-r from-pink-50/90 via-purple-50/60 to-blue-50/90 lg:rounded-b-3xl">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-pink-300 shadow-2xs shrink-0 bg-pink-50">
              <img
                src="./teacher_logo.png"
                alt="Hilal KURTOĞLU Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="font-extrabold text-xs text-slate-800 truncate">Hilal KURTOĞLU</div>
              <div className="text-[11px] text-purple-700 font-medium truncate">Ahi Evran Ortaokulu</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
