import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Link2,
  RotateCcw,
} from 'lucide-react';
import { AREA2_MATERIALS, AREA2_PAIRS } from '../data/missionData';
import { evaluateArea2Match } from '../game/engine';
import { TopicIcon } from './FortressArt';

interface Area2WallProps {
  onBackDashboard: () => void;
  onUpdateDefense: (delta: number) => void;
  onCompleteArea: (firstTryCorrect: number) => void;
  onNextArea: () => void;
}

const PROTECTION_ORDER = ['p3', 'p1', 'p5', 'p2', 'p4'];

export const Area2Wall: React.FC<Area2WallProps> = ({
  onBackDashboard,
  onUpdateDefense,
  onCompleteArea,
  onNextArea,
}) => {
  const [phase, setPhase] = useState<'material' | 'activity' | 'summary'>('material');
  const [selectedThreatId, setSelectedThreatId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});
  const [wrongThreatAttempts, setWrongThreatAttempts] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const orderedProtections = useMemo(() => {
    return PROTECTION_ORDER.map((id) => AREA2_PAIRS.find((p) => p.id === id)!).filter(Boolean);
  }, []);

  const matchedCount = Object.keys(matchedIds).length;
  const allMatched = matchedCount === AREA2_PAIRS.length;

  const handleResetArea = () => {
    setPhase('material');
    setSelectedThreatId(null);
    setMatchedIds({});
    setWrongThreatAttempts({});
    setFeedback(null);
  };

  const handleSelectThreat = (id: string) => {
    if (matchedIds[id]) return;
    setSelectedThreatId(id);
    setFeedback(null);
  };

  const handleSelectProtection = (protectionId: string) => {
    if (matchedIds[protectionId]) return;
    if (!selectedThreatId) {
      setFeedback({
        type: 'error',
        text: 'Pilih satu kotak Ancaman di kolom kiri terlebih dahulu, lalu klik Perlindungan yang cocok.',
      });
      return;
    }

    const result = evaluateArea2Match(selectedThreatId, protectionId);
    if (result.isMatch) {
      const nextMatched = { ...matchedIds, [selectedThreatId]: true };
      setMatchedIds(nextMatched);
      setSelectedThreatId(null);
      setFeedback({
        type: 'success',
        text: `${result.feedback} (+${result.defenseDelta}% Daya Pertahanan)`,
      });
      onUpdateDefense(result.defenseDelta);
    } else {
      setWrongThreatAttempts((prev) => ({ ...prev, [selectedThreatId]: true }));
      setFeedback({
        type: 'error',
        text: result.feedback,
      });
    }
  };

  const handleFinishActivity = () => {
    const cleanMatches = AREA2_PAIRS.filter((p) => !wrongThreatAttempts[p.id]).length;
    onCompleteArea(cleanMatches);
    setPhase('summary');
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">
            Area 2 · Dinding Perlindungan
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Memilih Cara Melindungi Sistem
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackDashboard}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </button>
      </div>

      {phase === 'material' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sky-800 font-bold text-lg">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <h2>Enam Pilar Dinding Perlindungan</h2>
            </div>
            <p className="text-slate-600 text-base">
              Setelah mengenali ancaman, benteng membutuhkan perlindungan berlapis agar akun, perangkat, dan data tetap aman.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {AREA2_MATERIALS.map((item) => (
                <article
                  key={item.id}
                  className="border border-slate-200 bg-slate-50/70 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <TopicIcon iconKey={item.iconKey} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {item.example}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setPhase('activity')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
            >
              <span>Mulai Pasangkan Perlindungan</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {phase === 'activity' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Pasangkan Ancaman dengan Perlindungan
              </h2>
              <p className="text-sm text-slate-600">
                Klik satu <strong className="text-slate-800">Ancaman</strong> di kiri, lalu klik <strong className="text-slate-800">Perlindungan</strong> yang tepat di kanan.
              </p>
            </div>
            <span className="text-sm font-bold text-sky-700 tabular-nums">
              Terpasang {matchedCount} / {AREA2_PAIRS.length}
            </span>
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-xl p-4 border flex items-start gap-3 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <p className="text-sm sm:text-base leading-relaxed">{feedback.text}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Threats Column */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-700">1. Pilih Ancaman atau Risiko</h3>
              {AREA2_PAIRS.map((pair) => {
                const isMatched = Boolean(matchedIds[pair.id]);
                const isSelected = selectedThreatId === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectThreat(pair.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-colors min-h-[76px] ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 cursor-default'
                        : isSelected
                          ? 'bg-sky-50 border-sky-600 text-slate-900 cursor-pointer'
                          : 'bg-white border-slate-200 hover:border-sky-400 text-slate-900 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm sm:text-base">{pair.threatTitle}</span>
                      {isMatched ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                      ) : isSelected ? (
                        <Link2 className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
                      ) : null}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{pair.threatDetail}</p>
                  </button>
                );
              })}
            </div>

            {/* Protections Column */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-700">2. Pilih Langkah Perlindungan</h3>
              {orderedProtections.map((pair) => {
                const isMatched = Boolean(matchedIds[pair.id]);
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectProtection(pair.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-colors min-h-[76px] ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 cursor-default'
                        : selectedThreatId
                          ? 'bg-white border-sky-300 hover:border-sky-600 hover:bg-sky-50 text-slate-900 cursor-pointer'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm sm:text-base">{pair.protectionTitle}</span>
                      {isMatched && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{pair.protectionDetail}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setPhase('material')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Materi</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetArea}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi</span>
              </button>

              {allMatched && (
                <button
                  type="button"
                  onClick={handleFinishActivity}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm sm:text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Selesaikan Area 2</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {phase === 'summary' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Dinding Perlindungan Kini Terpasang Kokoh!
            </h2>
            <p className="text-slate-600 text-base">
              Seluruh {AREA2_PAIRS.length} ancaman berhasil kamu pasangkan dengan langkah perlindungan yang tepat. Area 3: Menara Pengawas siap dibuka!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetArea}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Area 2</span>
            </button>
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
            >
              <span>Kembali ke Dashboard</span>
            </button>
            <button
              type="button"
              onClick={onNextArea}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-base font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors cursor-pointer"
            >
              <span>Lanjut ke Area 3</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
