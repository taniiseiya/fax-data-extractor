import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  Download,
  FileSpreadsheet,
  FileCode,
  Hash,
  Inbox,
  MapPin,
  StickyNote,
  User,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import {
  MOCK_JOBS,
  findMockJob,
  docTypeLabel,
  sourceLabel,
  statusLabel,
  formatCurrency,
  formatDate,
  formatConfidence,
} from '@/lib/mock-data';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return MOCK_JOBS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const j = findMockJob(id);
  return {
    title: j
      ? `${docTypeLabel(j.docType)} ${j.docNumber} | fax-data-extractor`
      : '処理詳細',
  };
}

export default async function JobDetailPage({ params }: PageProps) {
  const { id } = await params;
  const job = findMockJob(id);
  if (!job) notFound();

  const src = sourceLabel(job.source);
  const st = statusLabel(job.status);

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <Link href="/jobs" className={styles.back}>
            <ArrowLeft size={14} strokeWidth={1.75} />
            処理履歴に戻る
          </Link>

          <header className={styles.head}>
            <div>
              <h1 className={styles.title}>
                {docTypeLabel(job.docType)}{' '}
                <span
                  style={{
                    fontFamily: 'var(--font-mono-stack)',
                    fontSize: '0.6em',
                    color: 'var(--ink-4)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {job.docNumber}
                </span>
              </h1>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <User size={13} strokeWidth={1.75} />
                  {job.sender}
                </span>
                <span className={styles.metaItem}>
                  <CalendarDays size={13} strokeWidth={1.75} />
                  発行 {formatDate(job.docDate)}
                </span>
                <span className={styles.metaItem}>
                  <Inbox size={13} strokeWidth={1.75} />
                  {src.label} · {job.receivedAt}
                </span>
                <span className={styles.metaItem}>
                  <Hash size={13} strokeWidth={1.75} />
                  抽出精度 {formatConfidence(job.confidenceAvg)}
                </span>
              </div>
            </div>
            <div className={styles.headActions}>
              <button className={styles.btn}>
                <FileCode size={13} strokeWidth={1.75} />
                JSON
              </button>
              <button className={styles.btn}>
                <FileSpreadsheet size={13} strokeWidth={1.75} />
                Sheets
              </button>
              <button className={styles.btnPrimary}>
                <Download size={13} strokeWidth={1.75} />
                CSV
              </button>
            </div>
          </header>

          <div className={styles.layout}>
            <div className={styles.main}>
              {/* 伝票項目 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>01</span>
                  <h2 className={styles.sectionTitle}>伝票項目</h2>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: 'var(--s-4)',
                  }}
                >
                  <InfoField label="取引先" value={job.sender} />
                  <InfoField label="取引先FAX" value={job.senderFax} />
                  <InfoField label="伝票番号" value={job.docNumber} />
                  <InfoField
                    label="伝票種別"
                    value={docTypeLabel(job.docType)}
                  />
                  <InfoField
                    label="発行日"
                    value={formatDate(job.docDate)}
                  />
                  <InfoField
                    label="納品日"
                    value={formatDate(job.deliveryDate)}
                  />
                </div>
                <div style={{ marginTop: 'var(--s-4)' }}>
                  <InfoField
                    label="納品先"
                    value={job.deliveryTo}
                    flag={
                      job.reviewFlags.some((f) => f.includes('納品'))
                        ? '要確認'
                        : null
                    }
                    full
                  />
                </div>
                {job.notes && (
                  <div style={{ marginTop: 'var(--s-4)' }}>
                    <InfoField label="備考" value={job.notes} full />
                  </div>
                )}
              </section>

              {/* 明細 */}
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionNum}>02</span>
                  <h2 className={styles.sectionTitle}>明細</h2>
                  <span className={styles.sectionCount}>
                    {job.lines.length} 行
                  </span>
                </div>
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
                          <td
                            style={{
                              ...tdStyle,
                              fontFamily: 'var(--font-sans-stack)',
                            }}
                          >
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
                <div
                  style={{
                    marginTop: 'var(--s-4)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gap: 'var(--s-4)',
                    padding: 'var(--s-4)',
                    background: 'var(--paper)',
                    border: '1px solid var(--ink-2)',
                  }}
                >
                  <AmountCol label="税抜金額" value={job.totalExcludingTax} />
                  <AmountCol label="消費税" value={job.tax} />
                  <AmountCol
                    label="税込合計"
                    value={job.totalIncludingTax}
                    accent
                  />
                </div>
              </section>

              {/* 要確認 */}
              {job.reviewFlags.length > 0 && (
                <section
                  className={styles.section}
                  style={{
                    borderLeft: '3px solid var(--warn)',
                  }}
                >
                  <div className={styles.sectionHead}>
                    <span className={styles.sectionNum}>03</span>
                    <h2
                      className={styles.sectionTitle}
                      style={{ color: 'var(--warn)' }}
                    >
                      要確認項目
                    </h2>
                    <span className={styles.sectionCount}>
                      {job.reviewFlags.length} 件
                    </span>
                  </div>
                  <ul
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--s-3)',
                      color: 'var(--ink-2)',
                      fontSize: '0.9375rem',
                      lineHeight: 1.8,
                    }}
                  >
                    {job.reviewFlags.map((f, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: 10,
                          alignItems: 'flex-start',
                        }}
                      >
                        <StickyNote
                          size={16}
                          strokeWidth={1.75}
                          style={{
                            color: 'var(--warn)',
                            flexShrink: 0,
                            marginTop: 3,
                          }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className={styles.side} aria-label="ジョブ情報">
              <div className={styles.sideCard}>
                <div className={styles.sideTitle}>状態</div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    background:
                      st.tone === 'ok'
                        ? 'var(--teal-bg)'
                        : st.tone === 'warn'
                          ? 'rgba(181, 137, 28, 0.14)'
                          : 'rgba(198, 40, 40, 0.1)',
                    color:
                      st.tone === 'ok'
                        ? 'var(--teal-2)'
                        : st.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--vermilion-2)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    borderRadius: 'var(--r-2)',
                  }}
                >
                  {st.label}
                </div>
              </div>

              <div className={styles.sideCard}>
                <div className={styles.sideTitle}>集計</div>
                <div className={styles.sideStats}>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>{job.lines.length}</div>
                    <div className={styles.sideStatLabel}>明細行</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>{job.pageCount}</div>
                    <div className={styles.sideStatLabel}>ページ</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {formatConfidence(job.confidenceAvg)}
                    </div>
                    <div className={styles.sideStatLabel}>精度</div>
                  </div>
                  <div className={styles.sideStat}>
                    <div className={styles.sideStatNum}>
                      {job.reviewFlags.length}
                    </div>
                    <div className={styles.sideStatLabel}>要確認</div>
                  </div>
                </div>
              </div>

              <div className={styles.sideCard}>
                <div className={styles.sideTitle}>取込元</div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontSize: '0.8125rem',
                    color: 'var(--ink-2)',
                    fontFamily: 'var(--font-mono-stack)',
                  }}
                >
                  <div>
                    <MapPin
                      size={11}
                      strokeWidth={1.75}
                      style={{
                        verticalAlign: '-1px',
                        marginRight: 4,
                        color: 'var(--ink-4)',
                      }}
                    />
                    {src.label}
                  </div>
                  <div style={{ color: 'var(--ink-4)' }}>{job.senderFax}</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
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

function InfoField({
  label,
  value,
  flag,
  full,
}: {
  label: string;
  value: string;
  flag?: string | null;
  full?: boolean;
}) {
  return (
    <div style={{ gridColumn: full ? '1 / -1' : undefined }}>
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

function AmountCol({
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
