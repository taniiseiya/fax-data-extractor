import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Plus,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import {
  MOCK_JOBS,
  docTypeLabel,
  sourceLabel,
  statusLabel,
  formatCurrency,
  formatDate,
  formatConfidence,
} from '@/lib/mock-data';
import styles from './page.module.css';

export const metadata = {
  title: '処理履歴 | fax-data-extractor',
};

export default function JobsPage() {
  const total = MOCK_JOBS.length;
  const totalAmount = MOCK_JOBS.reduce(
    (acc, j) => acc + j.totalIncludingTax,
    0,
  );
  const needsReview = MOCK_JOBS.filter(
    (j) => j.status === 'review' || j.status === 'failed',
  ).length;
  const avgConfidence =
    MOCK_JOBS.reduce((acc, j) => acc + j.confidenceAvg, 0) / total;

  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className="container">
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <div className={styles.num}>03 / jobs</div>
              <div>
                <h1 className={styles.title}>
                  処理<em>履歴</em>
                </h1>
                <div className={styles.sub}>
                  demo data · 2026.04.14 – 2026.04.18 · {total} 件
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <button className={styles.btn}>
                <Filter size={14} strokeWidth={1.75} />
                絞り込み
              </button>
              <button className={styles.btn}>
                <Download size={14} strokeWidth={1.75} />
                全件CSV
              </button>
              <button className={styles.btnPrimary}>
                <Plus size={14} strokeWidth={1.75} />
                アップロード
              </button>
            </div>
          </div>

          {/* Summary cards */}
          <section className={styles.summary}>
            <article className={styles.card}>
              <div className={styles.cardLabel}>処理件数</div>
              <div className={styles.cardValue}>
                {total}
                <span className={styles.cardValueSmall}> 件</span>
              </div>
              <div className={styles.cardSub}>
                <span>今月</span>
                <span>全て取込済</span>
              </div>
            </article>
            <article className={`${styles.card} ${styles.cardAccent}`}>
              <div className={styles.cardLabel}>抽出合計金額（税込）</div>
              <div className={styles.cardValue}>
                {formatCurrency(totalAmount)}
              </div>
              <div className={styles.cardSub}>
                <span>平均抽出精度</span>
                <span>{formatConfidence(avgConfidence)}</span>
              </div>
            </article>
            <article className={styles.card}>
              <div className={styles.cardLabel}>要確認 / エラー</div>
              <div className={styles.cardValue}>
                {needsReview}
                <span className={styles.cardValueSmall}> 件</span>
              </div>
              <div className={styles.cardSub}>
                <span>要アクション</span>
                <span
                  style={{
                    color: needsReview > 0 ? 'var(--warn)' : 'var(--ink-4)',
                  }}
                >
                  {needsReview > 0 ? '確認してください' : 'クリア'}
                </span>
              </div>
            </article>
            <article className={styles.card}>
              <div className={styles.cardLabel}>自動連携済</div>
              <div className={styles.cardValue}>
                {total - needsReview}
                <span className={styles.cardValueSmall}> / {total}</span>
              </div>
              <div className={styles.cardSub}>
                <span>Sheets / 基幹系</span>
                <span>即時反映</span>
              </div>
            </article>
          </section>

          {/* Table */}
          <section className={styles.tableWrap}>
            <header className={styles.tableHeader}>
              <div className={styles.tableHeaderLeft}>
                <FileText size={15} strokeWidth={1.75} />
                <span className={styles.tableTitle}>extraction jobs</span>
                <span className={styles.tableCount}>{total} rows</span>
              </div>
              <div className={styles.tableFilter}>
                <SlidersHorizontal size={12} strokeWidth={1.75} />
                全件表示
              </div>
            </header>

            <table className={styles.table}>
              <thead>
                <tr>
                  <th>受信日時</th>
                  <th>取引先</th>
                  <th>種別 / 番号</th>
                  <th>明細</th>
                  <th>経路</th>
                  <th>精度</th>
                  <th>税込金額</th>
                  <th>状態</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {MOCK_JOBS.map((j) => {
                  const st = statusLabel(j.status);
                  const src = sourceLabel(j.source);
                  const statusClass =
                    st.tone === 'ok'
                      ? styles.statusOk
                      : st.tone === 'warn'
                        ? styles.statusPartial
                        : st.tone === 'err'
                          ? styles.statusError
                          : styles.statusOk;
                  return (
                    <tr key={j.id}>
                      <td className={styles.cellTs}>{j.receivedAt}</td>
                      <td>
                        <div className={styles.cellVendor}>{j.sender}</div>
                      </td>
                      <td className={styles.cellInvoiceNo}>
                        {docTypeLabel(j.docType)} ／ {j.docNumber}
                      </td>
                      <td className={styles.cellRegistered}>
                        {j.lines.length}行
                      </td>
                      <td className={styles.cellDate}>{src.short}</td>
                      <td
                        className={styles.cellDate}
                        style={{
                          color:
                            j.confidenceAvg < 0.7
                              ? 'var(--vermilion)'
                              : j.confidenceAvg < 0.88
                                ? 'var(--warn)'
                                : 'var(--teal-2)',
                          fontWeight: 500,
                        }}
                      >
                        {formatConfidence(j.confidenceAvg)}
                      </td>
                      <td className={styles.cellAmount}>
                        {formatCurrency(j.totalIncludingTax)}
                      </td>
                      <td>
                        <span
                          className={`${styles.cellStatus} ${statusClass}`}
                        >
                          {st.tone === 'ok' && (
                            <CheckCircle2 size={10} strokeWidth={2.5} />
                          )}
                          {st.tone === 'warn' && (
                            <AlertTriangle size={10} strokeWidth={2.5} />
                          )}
                          {st.tone === 'err' && (
                            <XCircle size={10} strokeWidth={2.5} />
                          )}
                          {st.label}
                        </span>
                      </td>
                      <td>
                        <div className={styles.cellLinks}>
                          <Link
                            href={`/jobs/${j.id}`}
                            className={styles.cellLink}
                            aria-label="詳細"
                          >
                            <ExternalLink size={13} strokeWidth={1.75} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={`${styles.cellStatus} ${styles.statusOk}`}>
                完了
              </span>
              全項目が抽出できた
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.cellStatus} ${styles.statusPartial}`}>
                要確認
              </span>
              低信頼度項目があるため手動確認を推奨
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.cellStatus} ${styles.statusError}`}>
                エラー
              </span>
              致命的な抽出失敗、手動で登録してください
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
