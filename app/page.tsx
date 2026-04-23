import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock4,
  FileSpreadsheet,
  Files,
  Printer,
  Scan,
  ShieldCheck,
  Sparkles,
  Table as TableIcon,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className={`${styles.hero} paper-bg`}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.heroEyebrow}>
                  <span className={styles.eyebrowDot} />
                  <span>bluetruck ai / product no.03</span>
                  <span className={styles.eyebrowDivider} />
                  <span>受発注データ化</span>
                </div>
                <h1 className={styles.heroTitle}>
                  FAXを、
                  <br />
                  <em>CSVに</em>。
                </h1>
                <p className={styles.heroLead}>
                  届いたFAX・紙伝票・PDFを、AIが受注項目まで読み取ってGoogle Sheets
                  や基幹システムに流し込む。
                  北陸の製造・商社・建設でいまだに残る「FAX受注→Excel手入力」を、月60〜140時間削減。
                </p>
                <div className={styles.heroActions}>
                  <Link className={styles.btnPrimary} href="/demo">
                    デモを体験する
                    <ArrowRight size={16} strokeWidth={1.75} />
                  </Link>
                  <Link className={styles.btnGhost} href="/jobs">
                    処理履歴を見る
                    <ChevronRight size={16} strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <div className={styles.heroVisual}>
                <article className={styles.minutesCard} aria-hidden="true">
                  <header className={styles.minutesHead}>
                    <div>
                      <div className={styles.minutesTitle}>
                        注文書
                        <br />
                        PO-2604-0412
                      </div>
                    </div>
                    <div className={styles.minutesMeta}>
                      2026.04.18
                      <br />
                      FAX 受信
                    </div>
                  </header>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>取引先</div>
                    <p className={styles.minutesText}>北陸建設株式会社</p>
                  </div>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>抽出項目</div>
                    <ul className={styles.minutesList}>
                      <li className={styles.minutesListItem}>
                        SS400 鋼材 50×100×6000 ／ 24本
                      </li>
                      <li className={styles.minutesListItem}>
                        六角ボルト M12×70 ／ 500本
                      </li>
                      <li className={styles.minutesListItem}>
                        六角ナット M12 ／ 500個
                      </li>
                    </ul>
                  </div>

                  <div className={styles.minutesSection}>
                    <div className={styles.minutesSectionLabel}>合計（税込）</div>
                    <p
                      className={styles.minutesText}
                      style={{
                        fontFamily: 'var(--font-mono-stack)',
                        fontWeight: 600,
                      }}
                    >
                      ¥376,420
                    </p>
                  </div>

                  <div className={styles.stamp}>CSV 化済</div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* KPI */}
        <section className={styles.kpiStrip}>
          <div className="container">
            <div className={styles.kpiGrid}>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  20<em>秒</em>
                </div>
                <div className={styles.kpiLabel}>1枚あたりの処理時間</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  140<em>時間</em>
                </div>
                <div className={styles.kpiLabel}>月500通で削減される工数</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  95<em>%</em>
                </div>
                <div className={styles.kpiLabel}>平均抽出精度</div>
              </div>
              <div className={styles.kpi}>
                <div className={styles.kpiNumber}>
                  4<em>通り</em>
                </div>
                <div className={styles.kpiLabel}>発注・請求・納品・見積対応</div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem / Solution */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>01 / problem</div>
              <h2 className={styles.secTitle}>
                FAX・紙の受注は、なぜか
                <em>「目で見て、Excelに打つ」</em>のまま。
              </h2>
            </div>

            <div className={styles.compare}>
              <div className={`${styles.compareCol} ${styles.compareBefore}`}>
                <div className={styles.compareLabel}>before</div>
                <h3 className={styles.compareTitle}>
                  従来の受発注処理
                  <br />
                  1枚あたり 5〜15分の転記作業。
                </h3>
                <ul className={styles.compareList}>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    FAX / 紙 / PDF を印刷、机に積み重ねる
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    品番・数量・納期を目視で確認してExcelに手入力
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    基幹システム（販売管理）に再入力
                  </li>
                  <li className={styles.compareItem}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    転記ミス・入力漏れが月に数件発生
                  </li>
                </ul>
              </div>

              <div className={styles.compareArrow} aria-hidden="true">
                <ArrowRight size={28} strokeWidth={1.5} />
              </div>

              <div className={`${styles.compareCol} ${styles.compareAfter}`}>
                <div className={styles.compareLabel}>after</div>
                <h3 className={styles.compareTitle}>
                  fax-data-extractor 導入後
                  <br />
                  届いた瞬間にCSVに。
                </h3>
                <ul className={styles.compareList}>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    複合機・メール・アップロードから自動取込
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    AIが品番・数量・単価・納期を構造化抽出
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    CSV・Google Sheets・基幹システムに自動連携
                  </li>
                  <li className={styles.compareItem}>
                    <Check size={16} strokeWidth={2} />
                    低信頼度項目は「要確認」としてハイライト
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>02 / features</div>
              <h2 className={styles.secTitle}>
                FAX文化に根差した北陸の
                <em>受発注現場を、そのまま自動化</em>。
              </h2>
            </div>

            <div className={styles.features}>
              <Feat
                num="01"
                icon={<Printer size={22} strokeWidth={1.5} />}
                title="複合機・FAX・メール・スキャン対応"
                body="既存のFAX・複合機のまま運用可能。メール添付PDF、手動アップロードにも対応します。"
              />
              <Feat
                num="02"
                icon={<Sparkles size={22} strokeWidth={1.5} />}
                title="手書き混在・罫線ズレに強いAI-OCR"
                body="活字＋手書きの混在帳票や、折り目・歪みで罫線がズレた紙でも項目を構造化して抽出します。"
              />
              <Feat
                num="03"
                icon={<TableIcon size={22} strokeWidth={1.5} />}
                title="明細行まで1行単位で抽出"
                body="品番・品名・数量・単位・単価・金額を1行ずつ配列化。合計との突合も自動実施。"
              />
              <Feat
                num="04"
                icon={<Files size={22} strokeWidth={1.5} />}
                title="発注・請求・納品・見積の4種類対応"
                body="単一モデルで4種類の帳票を判別・抽出。取引先ごとのフォーマット違いにも強い。"
              />
              <Feat
                num="05"
                icon={<FileSpreadsheet size={22} strokeWidth={1.5} />}
                title="CSV・Sheets・API・基幹系連携"
                body="CSVダウンロード、Google Sheets 自動追記、販売管理システムへのAPI投入に対応。"
              />
              <Feat
                num="06"
                icon={<ShieldCheck size={22} strokeWidth={1.5} />}
                title="信頼度スコアで要確認を自動判定"
                body="各項目にAIの信頼度を付与。しきい値未満は「要確認」タグでハイライトし、誤登録を防ぎます。"
              />
            </div>
          </div>
        </section>

        {/* Flow */}
        <section className={styles.sec}>
          <div className="container">
            <div className={styles.secHead}>
              <div className={styles.secNum}>03 / how it works</div>
              <h2 className={styles.secTitle}>
                届いた伝票は、
                <em>20秒で行データ</em>に。
              </h2>
            </div>
            <div className={styles.flow}>
              <FlowStep
                n={1}
                title="受信・取込"
                body="FAX受信、メール添付PDF、スキャン伝票、手動アップロードから自動取込。画像・PDFいずれも対応。"
                meta="auto ingest · instant"
              />
              <FlowStep
                n={2}
                title="AIで項目抽出"
                body="取引先・伝票番号・明細行・合計・納期・納品先をAIが構造化して抽出。信頼度スコアも付与。"
                meta="ai processing · 15–30 sec"
              />
              <FlowStep
                n={3}
                title="CSV・基幹系へ連携"
                body="CSVダウンロード、Google Sheets追記、販売管理システムにAPI投入。要確認は即通知。"
                meta="system action · 5 sec"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaInner}>
              <div>
                <h2 className={styles.ctaTitle}>
                  FAXの束を、
                  <br />
                  <em>CSVの1行</em>に。
                </h2>
                <p className={styles.ctaBody}>
                  本サイトはデモ版です。実際の複合機連携・基幹系API接続・取引先別フォーマット学習の導入相談は
                  BLUETRUCK AI まで。
                </p>
              </div>
              <div className={styles.ctaActions}>
                <Link href="/demo" className={styles.ctaBtn}>
                  <span>デモを試してみる</span>
                  <ArrowRight size={18} strokeWidth={1.75} />
                </Link>
                <a
                  href="https://github.com/taniiseiya/fax-data-extractor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles.ctaBtnGhost}`}
                >
                  <span>GitHubでコードを見る</span>
                  <ArrowUpRight size={18} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
          <div className={styles.ctaDeco} aria-hidden="true">
            FAX → CSV
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

interface FeatProps {
  num: string;
  icon: React.ReactNode;
  title: string;
  body: string;
}

function Feat({ num, icon, title, body }: FeatProps) {
  return (
    <article className={styles.feat}>
      <span className={styles.featNum}>{num}</span>
      <div className={styles.featIcon}>{icon}</div>
      <h3 className={styles.featTitle}>{title}</h3>
      <p className={styles.featBody}>{body}</p>
    </article>
  );
}

interface FlowStepProps {
  n: number;
  title: string;
  body: string;
  meta: string;
}

function FlowStep({ n, title, body, meta }: FlowStepProps) {
  return (
    <article className={styles.flowStep}>
      <div className={styles.flowNum}>{String(n).padStart(2, '0')}</div>
      <h3 className={styles.flowTitle}>{title}</h3>
      <p className={styles.flowBody}>{body}</p>
      <div className={styles.flowMeta}>
        <Clock4
          size={11}
          strokeWidth={1.75}
          style={{
            display: 'inline-block',
            verticalAlign: 'middle',
            marginRight: 6,
          }}
        />
        {meta}
      </div>
    </article>
  );
}
