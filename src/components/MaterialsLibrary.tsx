import React, { useState, useEffect } from 'react';
import { Material, MaterialType } from '../types';
import { downloadMaterialFile } from '../utils/downloadHelper';
import { getAssetUrl } from '../utils/assetUrl';
import { Search, Filter, Play, Download, ExternalLink, Sparkles, Tag, PlusCircle, Layers, Calendar, User, CheckCircle2, Brain, Image as ImageIcon, Eye } from 'lucide-react';
import { YapayZekaGame } from './YapayZekaGame';
import { DigitalIdentityTest } from './DigitalIdentityTest';
import { PostersView } from './PostersView';

interface MaterialsLibraryProps {
  materials: Material[];
  onOpenMaterial: (mat: Material) => void;
  onOpenAddModal: () => void;
  onPlayGame: (gameKey?: string) => void;
  initialSelectedType?: string;
  initialTestId?: string | null;
  onNavigateToTests?: () => void;
  initialSection?: 'materyaller' | 'posterler' | 'testler';
  onSelectTab?: (tab: string) => void;
}

export const MaterialsLibrary: React.FC<MaterialsLibraryProps> = ({
  materials,
  onOpenMaterial,
  onOpenAddModal,
  onPlayGame,
  initialSelectedType = 'all',
  initialTestId = null,
  initialSection = 'materyaller',
  onSelectTab,
  onNavigateToTests
}) => {
  const [subSection, setSubSection] = useState<'materyaller' | 'posterler' | 'testler'>(initialSection || 'materyaller');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>(initialSelectedType || 'all');
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [activeInteractiveTestId, setActiveInteractiveTestId] = useState<string>('yapay-zeka');

  useEffect(() => {
    if (initialSection) {
      setSubSection(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    if (initialSelectedType) {
      setSelectedType(initialSelectedType);
    }
  }, [initialSelectedType]);

  useEffect(() => {
    if (initialTestId) {
      setActiveInteractiveTestId(initialTestId);
      setSelectedType('test');
    }
  }, [initialTestId]);

  // Extract unique units for filter dropdown
  const units = Array.from(new Set(materials.map(m => m.unit))).filter(Boolean);

  const filteredMaterials = materials.filter(mat => {
    if (selectedType !== 'all' && mat.type !== selectedType) return false;
    if (selectedUnit !== 'all' && mat.unit !== selectedUnit) return false;
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      const match =
        mat.title.toLowerCase().includes(q) ||
        mat.description.toLowerCase().includes(q) ||
        mat.unit.toLowerCase().includes(q) ||
        mat.tags.some(t => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  const getTypeIcon = (type: MaterialType) => {
    switch (type) {
      case 'test': return '📝';
      case 'oyun': return '🎮';
      case 'sunum': return '📊';
      case 'dokuman': return '📄';
      case 'video': return '🎬';
      case 'etkinlik': return '🧩';
      default: return '📁';
    }
  };

  const getTypeName = (type: MaterialType) => {
    switch (type) {
      case 'test': return 'Online Test';
      case 'oyun': return 'Eğitsel Oyun';
      case 'sunum': return 'Ders Sunumu';
      case 'dokuman': return 'Belge / Kılavuz';
      case 'video': return 'Eğitici Video';
      case 'etkinlik': return 'Etkinlik / Kâğıt';
      default: return 'Materyal';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls Card */}
      <div className="bg-white border-2 border-pink-100 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-900 bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200 px-3 py-1 rounded-full">
              Hilal KURTOĞLU Ders Deposu
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 mt-1.5">
              Ders Materyalleri Kütüphanesi
            </h2>
            <p className="text-sm md:text-base text-slate-600 mt-1">
              5. Sınıf Bilişim Teknolojileri ve Yazılım dersi için hazırlanan sunumlar, oyunlar, videolar ve dokümanlar.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap self-start md:self-auto">
            <button
              onClick={() => {
                setSelectedType('test');
                setActiveInteractiveTestId('yapay-zeka');
              }}
              className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-bold rounded-2xl transition flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>📝 Testler (3. &amp; 4. Hafta)</span>
            </button>

            <button
              onClick={onOpenAddModal}
              className="px-5 py-3 bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#3B82F6] hover:opacity-95 text-white font-bold rounded-2xl transition flex items-center gap-2 shadow-sm shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Yeni Materyal Ekle</span>
            </button>
          </div>
        </div>

        {/* ALT BÖLÜM SEÇİCİ BAŞLIKLARI: MATERYALLER | SUNUMLAR | POSTERLER | ETKİNLİK KÂĞITLARI | TESTLER */}
        <div className="pt-2 border-t border-pink-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <button
              onClick={() => {
                setSubSection('materyaller');
                setSelectedType('all');
              }}
              className={`p-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-2 ${
                subSection === 'materyaller' && selectedType !== 'etkinlik' && selectedType !== 'sunum'
                  ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white border-transparent shadow-md shadow-pink-500/20'
                  : 'bg-pink-50/50 hover:bg-pink-100/70 text-slate-700 border-pink-200/60'
              }`}
            >
              <span>📚 Tüm Materyaller</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                subSection === 'materyaller' && selectedType !== 'etkinlik' && selectedType !== 'sunum' ? 'bg-white/20 text-white' : 'bg-pink-200/60 text-purple-900'
              }`}>
                {materials.length}
              </span>
            </button>

            <button
              onClick={() => {
                setSubSection('materyaller');
                setSelectedType('sunum');
              }}
              className={`p-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-2 ${
                subSection === 'materyaller' && selectedType === 'sunum'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-transparent shadow-md shadow-blue-500/20'
                  : 'bg-blue-50/50 hover:bg-blue-100/70 text-slate-700 border-blue-200/60'
              }`}
            >
              <span>📊 Sunumlar</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                subSection === 'materyaller' && selectedType === 'sunum' ? 'bg-white/20 text-white' : 'bg-blue-200/60 text-blue-900'
              }`}>
                {materials.filter(m => m.type === 'sunum').length} Sunum
              </span>
            </button>

            <button
              onClick={() => setSubSection('posterler')}
              className={`p-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-2 ${
                subSection === 'posterler'
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white border-transparent shadow-md shadow-purple-500/20'
                  : 'bg-purple-50/50 hover:bg-purple-100/70 text-slate-700 border-purple-200/60'
              }`}
            >
              <span>🖼️ Posterler &amp; Panolar</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                subSection === 'posterler' ? 'bg-white/20 text-white' : 'bg-purple-200/60 text-purple-900'
              }`}>
                Seçil Gökçe &bull; 6. Hafta
              </span>
            </button>

            <button
              onClick={() => {
                setSubSection('materyaller');
                setSelectedType('etkinlik');
              }}
              className={`p-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-2 ${
                subSection === 'materyaller' && selectedType === 'etkinlik'
                  ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white border-transparent shadow-md shadow-teal-500/20'
                  : 'bg-emerald-50/50 hover:bg-emerald-100/70 text-slate-700 border-emerald-200/60'
              }`}
            >
              <span>🧩 Etkinlik Kâğıtları</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                subSection === 'materyaller' && selectedType === 'etkinlik' ? 'bg-white/20 text-white' : 'bg-emerald-200/60 text-emerald-950'
              }`}>
                Tam Sayfa &bull; İndir
              </span>
            </button>

            <button
              onClick={() => {
                if (onNavigateToTests) {
                  onNavigateToTests();
                } else if (onSelectTab) {
                  onSelectTab('testler');
                } else {
                  setSelectedType('test');
                  setSubSection('materyaller');
                }
              }}
              className="p-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-2 bg-indigo-50/50 hover:bg-indigo-100/70 text-slate-700 border-indigo-200/60"
            >
              <span>📝 Online Testler Bölümü</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-200/60 text-indigo-900">
                Giriş-Çıkış &bull; YZ
              </span>
            </button>
          </div>
        </div>

        {/* Search & Filters Bar (Only shown in 'materyaller' sub-section) */}
        {subSection === 'materyaller' && (
        <div className="pt-2 border-t border-pink-100 space-y-4">
          {/* Top filter row: Type pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap ${
                selectedType === 'all'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#3B82F6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              Tüm Türler ({materials.length})
            </button>
            <button
              onClick={() => setSelectedType('test')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'test'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs'
                  : 'bg-indigo-50/70 text-indigo-900 hover:bg-indigo-100/80 border border-indigo-200/60'
              }`}
            >
              <span>📝 Testler &amp; Bilgini Ölç</span>
            </button>
            <button
              onClick={() => setSelectedType('oyun')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'oyun'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              <span>🎮 Oyunlar</span>
            </button>
            <button
              onClick={() => setSelectedType('sunum')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'sunum'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              <span>📊 Sunumlar (html/pptx/pdf)</span>
            </button>
            <button
              onClick={() => setSelectedType('dokuman')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'dokuman'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#3B82F6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              <span>📄 Belgeler (docx/pdf)</span>
            </button>
            <button
              onClick={() => setSelectedType('video')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'video'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              <span>🎬 Videolar</span>
            </button>
            <button
              onClick={() => setSelectedType('etkinlik')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedType === 'etkinlik'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white shadow-xs'
                  : 'bg-pink-50/50 text-slate-600 hover:bg-pink-100/60'
              }`}
            >
              <span>🧩 Etkinlik Kâğıtları</span>
            </button>
          </div>

          {/* Search bar & Unit Dropdown */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Materyal adı, konu veya etiket ara..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/30 text-sm focus:bg-white focus:outline-none focus:border-purple-400 text-slate-800"
              />
            </div>

            <div className="w-full sm:w-64 shrink-0">
              <select
                aria-label="Üniteye Göre Filtrele"
                value={selectedUnit}
                onChange={e => setSelectedUnit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-pink-200 bg-pink-50/30 text-xs md:text-sm font-semibold text-slate-700 focus:outline-none focus:border-purple-400"
              >
                <option value="all">Tüm Üniteler</option>
                {units.map((u, i) => (
                  <option key={i} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* 1. EĞER POSTERLER SEKMESİ SEÇİLDİYSE: SEÇİL GÖKÇE VE 6. HAFTA POSTERLERİ */}
      {subSection === 'posterler' && (
        <PostersView onSelectTab={onSelectTab} />
      )}

      {/* 2. EĞER DERS MATERYALLERİ SEÇİLDİYSE: MATERYAL KARTLARI VE TEST SAHNESİ */}
      {subSection === 'materyaller' && (
        <>
      {/* İNTERAKTİF TEST ÇÖZÜCÜ SAHNESİ (TESTLER FİLTRESİ AKTİFKEN GÖSTERİLİR) */}
      {selectedType === 'test' && (
        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border-2 border-indigo-400/50 rounded-3xl p-5 sm:p-7 text-white shadow-md space-y-5 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-indigo-400 text-slate-950">
                  Ders Materyalleri &bull; Testler Bölümü
                </span>
                <span className="text-xs text-indigo-200 font-bold hidden sm:inline">
                  5. Sınıf Bilişim Teknolojileri ve Yazılım
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1 flex items-center gap-2">
                <span>📝 Online Testi Çöz &amp; Bilgini Ölç</span>
              </h3>
            </div>

            {/* Test Değiştirici Düğmeler (3. ve 4. Hafta) */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setActiveInteractiveTestId('yapay-zeka')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  activeInteractiveTestId === 'yapay-zeka'
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white ring-2 ring-blue-300'
                    : 'bg-white/10 text-slate-300 hover:text-white hover:bg-white/20'
                }`}
              >
                <span>🤖 4. Hafta: Yapay Zekâ Testi</span>
              </button>

              <button
                onClick={() => setActiveInteractiveTestId('dijital-kimlik')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  activeInteractiveTestId === 'dijital-kimlik'
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white ring-2 ring-teal-300'
                    : 'bg-white/10 text-slate-300 hover:text-white hover:bg-white/20'
                }`}
              >
                <span>🆔 3. Hafta: Dijital Kimlik Testi</span>
              </button>
            </div>
          </div>

          {/* Dış Bağlantılar (4. Hafta için Bağımsız Sayfa / İndir) */}
          {activeInteractiveTestId === 'yapay-zeka' && (
            <div className="flex items-center justify-between gap-3 text-xs text-indigo-200 flex-wrap bg-white/5 p-3 rounded-2xl border border-white/10">
              <span className="font-semibold">
                📌 16 Özgün Soru &bull; Akıllı Tekrar Modu &bull; Kazanım: BTY.5.1.4
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={getAssetUrl('oyun-4-hafta-yapay-zeka.html')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-blue-500/30 hover:bg-blue-500/40 border border-blue-400/40 text-blue-200 font-bold transition flex items-center gap-1.5"
                  title="Testi ayrı pencerede aç"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Ayrı Sekmede Aç</span>
                </a>
                <a
                  href={getAssetUrl('oyun-4-hafta-yapay-zeka.html')}
                  download="4_Hafta_Yapay_Zeka_Testi.html"
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold transition flex items-center gap-1.5"
                  title="Test dosyasını bilgisayara indir"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>İndir</span>
                </a>
              </div>
            </div>
          )}

          {activeInteractiveTestId === 'dijital-kimlik' && (
            <div className="flex items-center justify-between gap-3 text-xs text-teal-200 flex-wrap bg-white/5 p-3 rounded-2xl border border-white/10">
              <span className="font-semibold">
                📌 10 Soru &bull; Dijital Kimlik, Siber Ayak İzi ve e-Vatandaşlık &bull; Kazanım: BTY.5.1.3
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={getAssetUrl('test-3-hafta-dijital-kimlik.html')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-teal-500/30 hover:bg-teal-500/40 border border-teal-400/40 text-teal-200 font-bold transition flex items-center gap-1.5"
                  title="Testi ayrı pencerede aç"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Ayrı Sekmede Aç</span>
                </a>
                <a
                  href={getAssetUrl('test-3-hafta-dijital-kimlik.html')}
                  download="3_Hafta_Dijital_Kimlik_Testi.html"
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold transition flex items-center gap-1.5"
                  title="Test dosyasını bilgisayara indir"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>İndir</span>
                </a>
              </div>
            </div>
          )}

          {/* Seçili Test Bileşeni Gövdesi */}
          <div className="bg-white rounded-3xl p-3 sm:p-6 text-slate-900 shadow-lg">
            {activeInteractiveTestId === 'dijital-kimlik' ? (
              <DigitalIdentityTest />
            ) : (
              <YapayZekaGame />
            )}
          </div>
        </div>
      )}

      {/* Materials Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMaterials.map(mat => {
          const isGame = mat.type === 'oyun';
          return (
            <div
              key={mat.id}
              className="bg-white border-2 border-pink-100 hover:border-purple-300 rounded-3xl p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between group"
            >
              <div>
                {/* Header: Icon, format & type */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-pink-50 to-blue-50 border border-pink-200 flex items-center justify-center text-2xl group-hover:scale-110 transition shrink-0">
                    {getTypeIcon(mat.type)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-pink-50 text-purple-900 border border-pink-200">
                      {mat.fileFormat}
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold">
                      {mat.fileSize}
                    </span>
                  </div>
                </div>

                {/* Badges: Grade & Unit */}
                <div className="flex items-center gap-1.5 flex-wrap mb-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-pink-100/70 text-pink-700">
                    {mat.grade}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100/70 text-blue-800 truncate max-w-[200px]">
                    {mat.unit}
                  </span>
                </div>

                {/* Image Preview Thumbnail (for Posters & Visual Documents) */}
                {mat.previewUrl && /\.(jpg|jpeg|png|webp)/i.test(mat.previewUrl) && (
                  <div
                    onClick={() => onOpenMaterial(mat)}
                    className="relative my-2.5 rounded-2xl overflow-hidden bg-slate-50 border border-pink-100 aspect-16/10 flex items-center justify-center cursor-pointer group/img"
                  >
                    <img
                      src={getAssetUrl(mat.previewUrl)}
                      alt={mat.title}
                      className="w-full h-full object-contain group-hover/img:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-2xs">
                      <span className="px-3 py-1.5 rounded-full bg-white text-slate-900 font-bold text-xs flex items-center gap-1.5 shadow-md">
                        <Eye className="w-3.5 h-3.5 text-[#EC4899]" />
                        <span>Tam Sayfa İncele</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* Title (Clickable to open full page) */}
                <h3 
                  onClick={() => onOpenMaterial(mat)}
                  className="text-lg font-extrabold text-slate-800 group-hover:text-purple-700 leading-snug cursor-pointer transition flex items-center justify-between gap-1"
                  title="Tam Sayfa Görüntülemek İçin Tıklayın"
                >
                  <span>{mat.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-purple-600 transition shrink-0" />
                </h3>

                {/* Description */}
                <p 
                  onClick={() => onOpenMaterial(mat)}
                  className="text-xs md:text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed cursor-pointer"
                >
                  {mat.description}
                </p>

                {/* Tags */}
                <div className="flex items-center gap-1.5 flex-wrap mt-3 pt-2">
                  {mat.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-medium text-slate-600 bg-pink-50/50 px-2 py-0.5 rounded-md border border-pink-100">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 mt-4 border-t border-pink-100 flex items-center justify-between gap-2">
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#EC4899]" />
                  <span>{mat.dateAdded}</span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {mat.type === 'test' ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onOpenMaterial(mat)}
                        className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 text-xs font-bold rounded-xl flex items-center gap-1 transition shadow-xs cursor-pointer"
                        title="Testi Tam Sayfa İncele"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Tam Sayfa</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedType('test');
                          if (mat.interactiveGameKey) {
                            setActiveInteractiveTestId(mat.interactiveGameKey);
                          }
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs font-black rounded-xl flex items-center gap-1 transition shadow-xs cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Çöz</span>
                      </button>
                    </div>
                  ) : isGame ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onOpenMaterial(mat)}
                        className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold rounded-xl flex items-center gap-1 transition shadow-xs cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-purple-600" />
                        <span>Tam Sayfa</span>
                      </button>
                      <button
                        onClick={() => onPlayGame(mat.interactiveGameKey)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] hover:opacity-95 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition shadow-xs cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Oyna</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => onOpenMaterial(mat)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:opacity-95 text-white font-bold text-xs rounded-xl flex items-center gap-1 transition shadow-xs cursor-pointer"
                        title="Materyali Tam Sayfada Aç ve İncele"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Tam Sayfa Aç</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadMaterialFile(mat);
                        }}
                        className="px-3 py-1.5 bg-pink-50 hover:bg-pink-100 text-purple-900 border border-pink-200 text-xs font-bold rounded-xl flex items-center gap-1 transition shadow-2xs cursor-pointer"
                        title="Dosyayı doğrudan bilgisayarına indir"
                      >
                        <Download className="w-3.5 h-3.5 text-pink-600" />
                        <span>
                          {mat.fileFormat === 'JPG' || mat.fileFormat === 'PNG' || (mat.downloadUrl && /\.(jpg|png)$/i.test(mat.downloadUrl))
                            ? 'JPG İndir'
                            : mat.fileFormat === 'PDF' || (mat.downloadUrl && mat.downloadUrl.endsWith('.pdf'))
                            ? 'PDF İndir'
                            : mat.fileFormat?.includes('HTML') || (mat.downloadUrl && mat.downloadUrl.endsWith('.html'))
                            ? 'HTML İndir'
                            : 'İndir'}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="bg-white border border-[#cfe6f5] rounded-3xl p-12 text-center space-y-3">
          <p className="text-base font-bold text-[#1B4965]">Aradığınız kriterlere uygun materyal bulunamadı.</p>
          <p className="text-xs text-[#385777]">Filtreleri sıfırlayarak tekrar deneyebilir veya yeni bir materyal yükleyebilirsiniz.</p>
          <button
            onClick={() => { setSelectedType('all'); setSelectedUnit('all'); setSearchTerm(''); }}
            className="px-4 py-2 bg-[#EAF6FF] text-[#2E6F95] font-bold text-xs rounded-xl"
          >
            Filtreleri Temizle
          </button>
        </div>
      )}
        </>
      )}
    </div>
  );
};
