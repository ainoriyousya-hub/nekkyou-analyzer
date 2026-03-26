'use client';

import { useState } from 'react';

// ─── パレット ───────────────────────────────────────────────
const C = {
  pageBg:       '#7a5c96',
  cardBg:       '#faf7f2',
  cardBorder:   '#d4c9b8',
  text:         '#3d3530',
  subtext:      '#7a6e65',
  toggleWrap:   '#ede8df',
  toggleBorder: '#c9bfb3',
  toggleActive: '#5c4f45',
  toggleInactive:'#7a6e65',
  btnBg:        '#5c4f45',
  btnText:      '#faf7f2',
  meterTrack:   '#d4c9b8',
  meterStrength:'#9e7b5a',
  meterRisk:    '#9e5c5c',
  meterPull:    '#7a6e65',
  badgeExistsBg:'#e4d9cc',
  badgeExistsTx:'#5c4f45',
  badgeNoneBg:  '#e8e4df',
  badgeNoneTx:  '#7a6e65',
  skeletonBg:   '#e8e2d8',
} as const;

// ─── 型 ─────────────────────────────────────────────────────
type Mode = 'nekkyou' | 'inryoku';

type NekkyouResult = {
  center_emotion: { value: string; detail: string };
  promise:        { value: string; detail: string };
  fear:           { value: string; detail: string };
  us_vs_them:     { exists: boolean; value: string; detail: string };
  ritual:         { exists: boolean; value: string; detail: string };
  intensity:      { strength: number; risk: number; value: string; detail: string };
};

type InryokuResult = {
  grip:             { value: string; detail: string };
  experience:       { value: string; detail: string };
  emotional_shift:  { value: string; detail: string };
  narrator_strategy:{ value: string; detail: string };
  discomfort:       { value: string; detail: string };
  pull:             { strength: number; type: string; detail: string };
};

// ─── 共通コンポーネント ──────────────────────────────────────
function MeterBar({ value, fillColor }: { value: number; fillColor: string }) {
  const pct = Math.min(100, Math.max(0, (value / 10) * 100));
  return (
    <div style={{ background: C.meterTrack }} className="w-full rounded-full h-3 mt-1">
      <div
        style={{ width: `${pct}%`, background: fillColor }}
        className="h-3 rounded-full transition-all duration-500"
      />
    </div>
  );
}

function Badge({ exists }: { exists: boolean }) {
  return (
    <span
      style={{
        background: exists ? C.badgeExistsBg : C.badgeNoneBg,
        color:      exists ? C.badgeExistsTx : C.badgeNoneTx,
      }}
      className="inline-block px-2 py-0.5 rounded text-xs font-bold ml-2"
    >
      {exists ? 'あり' : 'なし'}
    </span>
  );
}

function Card({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      style={{ background: C.cardBg, borderColor: C.cardBorder }}
      className="rounded-2xl shadow-sm border p-5"
    >
      <p
        style={{ color: C.subtext }}
        className="text-xs font-semibold uppercase tracking-widest mb-2"
      >
        {label}
      </p>
      {children}
    </div>
  );
}

function SkeletonCards() {
  return (
    <div className="grid grid-cols-1 gap-4">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          style={{ background: C.cardBg, borderColor: C.cardBorder }}
          className="rounded-2xl shadow-sm border p-5 animate-pulse"
        >
          <div style={{ background: C.skeletonBg }} className="h-3 rounded w-1/4 mb-3" />
          <div style={{ background: C.skeletonBg }} className="h-5 rounded w-1/2 mb-2" />
          <div style={{ background: C.skeletonBg, opacity: 0.6 }} className="h-3 rounded w-3/4" />
        </div>
      ))}
    </div>
  );
}

// ─── 熱狂分析カード群 ────────────────────────────────────────
function NekkyouCards({ result }: { result: NekkyouResult }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <Card label="中心感情">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.center_emotion.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.center_emotion.detail}</p>
      </Card>

      <Card label="約束しているもの">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.promise.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.promise.detail}</p>
      </Card>

      <Card label="怖がらせているもの">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.fear.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.fear.detail}</p>
      </Card>

      <Card label="仲間と敵の構図">
        <div className="flex items-center">
          <p style={{ color: C.text }} className="text-lg font-bold">{result.us_vs_them.value}</p>
          <Badge exists={result.us_vs_them.exists} />
        </div>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.us_vs_them.detail}</p>
      </Card>

      <Card label="儀式性">
        <div className="flex items-center">
          <p style={{ color: C.text }} className="text-lg font-bold">{result.ritual.value}</p>
          <Badge exists={result.ritual.exists} />
        </div>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.ritual.detail}</p>
      </Card>

      <Card label="熱狂の強さと危うさ">
        <p style={{ color: C.text }} className="text-lg font-bold mb-3">{result.intensity.value}</p>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs" style={{ color: C.subtext }}>
              <span>巻き込みやすさ</span>
              <span className="font-bold">{result.intensity.strength} / 10</span>
            </div>
            <MeterBar value={result.intensity.strength} fillColor={C.meterStrength} />
          </div>
          <div>
            <div className="flex justify-between text-xs" style={{ color: C.subtext }}>
              <span>危うさ</span>
              <span className="font-bold">{result.intensity.risk} / 10</span>
            </div>
            <MeterBar value={result.intensity.risk} fillColor={C.meterRisk} />
          </div>
        </div>
        <p style={{ color: C.subtext }} className="text-sm mt-2">{result.intensity.detail}</p>
      </Card>
    </div>
  );
}

// ─── 引力分析カード群 ────────────────────────────────────────
function InryokuCards({ result }: { result: InryokuResult }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <Card label="読み続けさせる力">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.grip.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.grip.detail}</p>
      </Card>

      <Card label="体験させているもの">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.experience.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.experience.detail}</p>
      </Card>

      <Card label="感情の動く場所">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.emotional_shift.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.emotional_shift.detail}</p>
      </Card>

      <Card label="語り手の戦略">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.narrator_strategy.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.narrator_strategy.detail}</p>
      </Card>

      <Card label="居心地の悪さ">
        <p style={{ color: C.text }} className="text-xl font-bold">{result.discomfort.value}</p>
        <p style={{ color: C.subtext }} className="text-sm mt-1">{result.discomfort.detail}</p>
      </Card>

      <Card label="引力の強さと種類">
        <p style={{ color: C.text }} className="text-lg font-bold mb-3">{result.pull.type}</p>
        <div>
          <div className="flex justify-between text-xs" style={{ color: C.subtext }}>
            <span>引力の強さ</span>
            <span className="font-bold">{result.pull.strength} / 10</span>
          </div>
          <MeterBar value={result.pull.strength} fillColor={C.meterPull} />
        </div>
        <p style={{ color: C.subtext }} className="text-sm mt-2">{result.pull.detail}</p>
      </Card>
    </div>
  );
}

// ─── メインページ ────────────────────────────────────────────
export default function Home() {
  const [mode, setMode] = useState<Mode>('nekkyou');
  const [text, setText] = useState('');
  const [nekkyouResult, setNekkyouResult] = useState<NekkyouResult | null>(null);
  const [inryokuResult, setInryokuResult] = useState<InryokuResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function analyze() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setNekkyouResult(null);
    setInryokuResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode }),
      });
      const data = await res.json();
      if (data.error) {
        setError('分析に失敗しました。もう一度お試しください。');
      } else if (mode === 'nekkyou') {
        setNekkyouResult(data);
      } else {
        setInryokuResult(data);
      }
    } catch {
      setError('通信エラーが発生しました。');
    } finally {
      setLoading(false);
    }
  }

  const hasResult = mode === 'nekkyou' ? !!nekkyouResult : !!inryokuResult;

  return (
    <main style={{ background: C.pageBg }} className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 style={{ color: C.text }} className="text-3xl font-bold mb-2">
            {mode === 'nekkyou' ? '人はなぜ熱狂するのか' : '何がコンテンツを引き寄せるのか'}
          </h1>
          <p style={{ color: C.subtext }} className="text-sm">
            {mode === 'nekkyou' ? '— 熱狂判別アプリ —' : '— 引力分析アプリ —'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center mb-8">
          <div
            style={{ background: C.toggleWrap, borderColor: C.toggleBorder }}
            className="inline-flex border rounded-xl p-1 shadow-sm"
          >
            {(['nekkyou', 'inryoku'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={
                  mode === m
                    ? { background: C.toggleActive, color: C.btnText }
                    : { background: 'transparent', color: C.toggleInactive }
                }
                className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                {m === 'nekkyou' ? '🔥 熱狂分析' : '📖 引力分析'}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div
          style={{ background: C.cardBg, borderColor: C.cardBorder }}
          className="rounded-2xl shadow-sm border p-6 mb-6"
        >
          <textarea
            style={{ color: C.text, background: 'transparent' }}
            className="w-full h-36 resize-none text-sm focus:outline-none placeholder:opacity-40"
            placeholder={
              mode === 'nekkyou'
                ? '分析したいテキストを入力してください（広告コピー、演説、キャッチフレーズなど）'
                : '分析したいテキストを入力してください（小説、エッセイ、記事の冒頭など）'
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex justify-end mt-3">
            <button
              onClick={analyze}
              disabled={loading || !text.trim()}
              style={{ background: C.btnBg, color: C.btnText }}
              className="px-6 py-2 text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              {loading ? '解剖中…' : '解剖する'}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-center mb-4" style={{ color: '#9e5c5c' }}>{error}</p>
        )}

        {/* Loading */}
        {loading && <SkeletonCards />}

        {/* Results */}
        {!loading && hasResult && (
          mode === 'nekkyou' && nekkyouResult
            ? <NekkyouCards result={nekkyouResult} />
            : inryokuResult
            ? <InryokuCards result={inryokuResult} />
            : null
        )}
      </div>
    </main>
  );
}
