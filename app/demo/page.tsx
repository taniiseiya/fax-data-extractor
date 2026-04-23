'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCode,
  FileSpreadsheet,
  Printer,
  Scan,
  Upload,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import {
  MOCK_JOBS,
  findMockJob,
  docTypeLabel,
  sourceLabel,
  formatCurrency,
  formatDate,
  formatConfidence,
} from '@/lib/mock-data';
import type { ExtractionJob } from '@/lib/types';
import styles from './page.module.css';

type Phase = 'idle' | 'uploading' | 'ocr' | 'parsing' | 'done';

const STEPS: { phase: Phase; label: string; pct: number }[] = [
  { phase: 'uploading', label: '画像を受信・前処理…', pct: 18 },
  { phase: 'uploading', label: '歪み補正・罫線検出…', pct: 34 },
  { phase: 'ocr', label: 'AI-OCR で文字を読み取り…', pct: 56 },
  { phase: 'ocr', label: '手書き文字を識別中…', pct: 70 },
  { phase: 'parsing', label: '明細行を構造化中…', pct: 86 },
  { phase: 'parsing', label: '合計と信頼度を検算…', pct: 96 },
];

export default function DemoPage() {
  const [selectedId, setSelectedId] = useState<string>(MOCK_JOBS[0].id);
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const job = useMemo(
    () => findMockJob(selectedId) ?? MOCK_JOBS[0],
    [selectedId],
  );

  const clearAllTimers = () => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  };

  useEffect(() => () => clearAllTimers(), []);

  const run = () => {
    clearAllTimers();
    setPhase('uploading');
    setStepIdx(0);
    STEPS.forEach((step, i) => {
      timersRef.current.push(
        setTimeout(() => {
          setPhase(step.phase);
          setStepIdx(i);
        }, 450 * (i + 1)),
      );
    });
    timersRef.current.push(
      setTimeout(() => setPhase('done'), 450 * (STEPS.length + 1)),
    );
  };

  const selectAndRun = (id: string) => {
    setSelectedId(id);
    clearAllTimers();
    setPhase('idle');
    setStepIdx(0);
    timersRef.current.push(setTimeout(() => run(), 50));
  };

  const isProcessing =
    phase === 'uploading' || phase === 'ocr' || phase === 'parsing';

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <div className={styles.header}>
            <div className={styles.num}>demo / live</div>
            <h1 className={styles.title}>
              伝票を投げると、
              <em>CSVが出てくる</em>。
            </h1>
          </div>
          <p className={styles.lead}>
            下をクリックするとサンプル伝票（
            {MOCK_JOBS[0].sender}／{docTypeLabel(MOCK_JOBS[0].docType)}
            ）が仮投入され、AI-OCRが20秒で項目を構造化します。複数サンプル切替可。
          </p>

          {phase === 'idle' && (
            <button className={styles.uploadArea} onClick={run}>
              <div className={styles.uploadIcon}>
                <Upload size={48} strokeWidth={1.25} />
              </div>
              <div className={styles.uploadTitle}>
                FAX / PDF / スキャン画像をアップロード
              </div>
              <div className={styles.uploadSub}>
                PDF / JPG / PNG / TIFF 対応
                <br />
                ここをクリックして、デモの発注書をAI-OCRに送信
              </div>
              <div className={styles.uploadServices}>
                <span className={styles.uploadService}>FAX 受信</span>
                <span className={styles.uploadService}>メール添付PDF</span>
                <span className={styles.uploadService}>スキャン紙伝票</span>
                <span className={styles.uploadService}>手動アップロード</span>
              </div>
            </button>
          )}

          {isProcessing && (
            <div className={styles.processing}>
              <div className={styles.spinner} aria-hidden="true" />
              <div className={styles.processingMeta}>
                <div className={styles.processingTitle}>
                  AI が伝票を読み取っています
                </div>
                <div className={styles.processingStep}>
                  {STEPS[stepIdx]?.label}
                </div>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${STEPS[stepIdx]?.pct ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {phase === 'done' && <ResultPanel job={job} />}

          {/* Sample switcher */}
          <section className={styles.switcher} aria-label="サンプル切替">
            <div className={styles.switcherHead}>
              <h2 className={styles.switcherTitle}>
                他のサンプル伝票も試す（{MOCK_JOBS.length}件）
              </h2>
              <span className={styles.switcherSub}>
                発注書 / 請求書 / 納品書 / 見積書（製造・商社・建設・卸）
              </span>
            </div>
            <div className={styles.switcherGrid}>
              {MOCK_JOBS.map((j) => (
                <button
                  key={j.id}
                  className={`${styles.switcherBtn} ${
                    selectedId === j.id && phase === 'done'
                      ? styles.switcherBtnActive
                      : ''
                  }`}
                  onClick={() => selectAndRun(j.id)}
                  disabled={isProcessing}
                >
                  <span className={styles.switcherBtnName}>{j.sender}</span>
                  <span className={styles.switcherBtnMeta}>
                    {docTypeLabel(j.docType)} · {formatDate(j.docDate)} ·{' '}
                    {formatCurrency(j.totalIncludingTax)}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ResultPanel({ job }: { job: ExtractionJob }) {
  const src = sourceLabel(job.source);
  return (
    <article className={styles.result}>
      <header className={styles.resultHead}>
        <div>
          <div className={styles.resultTitle}>
            {docTypeLabel(job.docType)} {job.docNumber}
          </div>
          <div className={styles.resultSub}>
            {job.sender} · {src.label} · 発行 {formatDate(job.docDate)} ·{' '}
            抽出精度 {formatConfidence(job.confidenceAvg)}
          </div>
        </div>
        <span className={styles.resultStatus}>
          {job.reviewFlags.length > 0 ? (
            <>
              <AlertTriangle size={12} strokeWidth={2.5} />
              要確認あり
            </>
          ) : (
            <>
              <CheckCircle2 size={12} strokeWidth={2.5} />
              抽出完了
            </>
          )}
        </span>
      </header>

      <div
        className={styles.tabBody}
        style={{ padding: 'var(--s-5) var(--s-6)' }}
      >
        {/* 抽出項目サマリー */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--s-4)',
            marginBottom: 'var(--s-5)',
            paddingBottom: 'var(--s-5)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <Field label="取引先" value={job.sender} />
          <Field label="伝票種別" value={docTypeLabel(job.docType)} />
          <Field label="伝票番号" value={job.docNumber} />
          <Field label="発行日" value={formatDate(job.docDate)} />
          <Field
            label="納品先"
            value={job.deliveryTo}
            flag={
              job.reviewFlags.some((f) => f.includes('納品')) ? '要確認' : null
            }
          />
          <Field label="納品日" value={formatDate(job.deliveryDate)} />
        </div>

        {/* 明細テーブル */}
        <div style={{ marginBottom: 'var(--s-4)' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono-stack)',
              fontSize: '0.7rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-4)',
              marginBottom: 'var(--s-3)',
            }}
          >
            明細（{job.lines.length}行）
          </div>
          <LinesTable job={job} />
        </div>

        {/* 合計 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 'var(--s-4)',
            padding: 'var(--s-4)',
            background: 'var(--paper)',
            border: '1px solid var(--ink-2)',
            marginBottom: 'var(--s-5)',
          }}
        >
          <AmountBox label="税抜金額" value={job.totalExcludingTax} />
          <AmountBox label="消費税" value={job.tax} />
          <AmountBox
            label="税込合計"
            value={job.totalIncludingTax}
            accent
          />
        </div>

        {/* Export actions */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--s-3)',
            justifyContent: 'flex-end',
            paddingTop: 'var(--s-3)',
            borderTop: '1px solid var(--border)',
          }}
        >
          <ExportBtn icon={<FileSpreadsheet size={14} strokeWidth={1.75} />}>
            Google Sheets に追記
          </ExportBtn>
          <ExportBtn icon={<FileCode size={14} strokeWidth={1.75} />}>
            JSON コピー
          </ExportBtn>
          <ExportBtn
            primary
            icon={<Download size={14} strokeWidth={1.75} />}
          >
            CSV ダウンロード
          </ExportBtn>
        </div>

        {/* 要確認 */}
        {job.reviewFlags.length > 0 && (
          <div
            style={{
              marginTop: 'var(--s-4)',
              padding: 'var(--s-3) var(--s-4)',
              background: 'rgba(181, 137, 28, 0.08)',
              borderLeft: '3px solid var(--warn)',
              fontSize: '0.875rem',
              color: 'var(--ink-2)',
              lineHeight: 1.8,
            }}
          >
            <strong style={{ color: 'var(--warn)' }}>要確認:</strong>{' '}
            {job.reviewFlags.join(' / ')}
          </div>
        )}
      </div>
    </article>
  );
}

function Field({
  label,
  value,
  flag,
}: {
  label: string;
  value: string;
  flag?: string | null;
}) {
  return (
    <div>
      <div
        style={{
          fontFamily: 'var(--font-mono-stack)',
          fontSize: '0.68rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--ink-4)',
          marginBottom: 4,
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <span>{label}</span>
        {flag && (
          <span
            style={{
              background: 'rgba(181, 137, 28, 0.14)',
              color: 'var(--warn)',
              padding: '1px 6px',
              fontSize: '0.62rem',
              borderRadius: 2,
            }}
          >
            {flag}
          </span>
        )}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono-stack)',
          fontSize: '0.9rem',
          fontWeight: 500,
          color: 'var(--ink)',
          wordBreak: 'break-all',
        }}
      >
        {value || '—'}
      </div>
    </div>
  );
}

function LinesTable({ job }: { job: ExtractionJob }) {
  return (
    <div
      style={{
        border: '1px solid var(--border)',
        overflow: 'auto',
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.82rem',
          fontFamily: 'var(--font-mono-stack)',
        }}
      >
        <thead>
          <tr style={{ background: 'var(--paper)' }}>
            <th style={thStyle}>#</th>
            <th style={thStyle}>品番</th>
            <th style={thStyle}>品名</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>数量</th>
            <th style={thStyle}>単位</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>単価</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>金額</th>
          </tr>
        </thead>
        <tbody>
          {job.lines.map((l) => (
            <tr key={l.no}>
              <td style={tdStyle}>{l.no}</td>
              <td style={tdStyle}>{l.productCode}</td>
              <td style={{ ...tdStyle, fontFamily: 'var(--font-sans-stack)' }}>
                {l.productName}
              </td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>
                {l.quantity.toLocaleString()}
              </td>
              <td style={tdStyle}>{l.unit}</td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>
                ¥{l.unitPrice.toLocaleString()}
              </td>
              <td
                style={{
                  ...tdStyle,
                  textAlign: 'right',
                  fontWeight: 500,
                  color: 'var(--ink)',
                }}
              >
                ¥{l.amount.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '10px 12px',
  fontSize: '0.68rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ink-4)',
  textAlign: 'left',
  borderBottom: '1px solid var(--border)',
  fontWeight: 500,
  whiteSpace: 'nowrap',
};

const tdStyle: React.CSSProperties = {
  padding: '10px 12px',
  borderBottom: '1px solid var(--paper-line)',
  color: 'var(--ink-2)',
  fontVariantNumeric: 'tabular-nums',
};

function AmountBox({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div style={{ textAlign: 'right' }}>
      <div
        style={{
          fontFamily: 'var(--font-mono-stack)',
          fontSize: '0.7rem',
          color: accent ? 'var(--teal-2)' : 'var(--ink-4)',
          letterSpacing: '0.08em',
          fontWeight: accent ? 600 : 400,
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono-stack)',
          fontSize: accent ? '1.4rem' : '1.125rem',
          color: accent ? 'var(--teal-2)' : 'var(--ink)',
          fontVariantNumeric: 'tabular-nums',
          fontWeight: accent ? 600 : 500,
        }}
      >
        {formatCurrency(value)}
      </div>
    </div>
  );
}

function ExportBtn({
  children,
  icon,
  primary,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '9px 14px',
        background: primary ? 'var(--ink)' : 'var(--bg-elev)',
        color: primary ? 'var(--paper)' : 'var(--ink-2)',
        border: `1px solid ${primary ? 'var(--ink)' : 'var(--border)'}`,
        fontSize: '0.8125rem',
        fontFamily: 'var(--font-sans-stack)',
        borderRadius: 'var(--r-2)',
        fontWeight: 500,
        cursor: 'pointer',
      }}
    >
      {icon}
      {children}
    </button>
  );
}
