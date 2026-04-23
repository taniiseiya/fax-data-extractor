import Link from 'next/link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <div className={styles.brandName}>
              <span className={styles.brandMark} aria-hidden="true" />
              <span>fax-data-extractor</span>
            </div>
            <p className={styles.brandDesc}>
              届いたFAX・紙伝票・PDFをAIがデータ化して、CSVやGoogle
              Sheetsに自動で流し込む受発注自動化ツール。BLUETRUCK
              AI が提供する北陸中小企業向けAIプロダクトの第3弾。
            </p>
          </div>

          <div>
            <div className={styles.colTitle}>プロダクト</div>
            <ul className={styles.list}>
              <li>
                <Link href="/">概要</Link>
              </li>
              <li>
                <Link href="/demo">デモ体験</Link>
              </li>
              <li>
                <Link href="/jobs">処理履歴</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>リンク</div>
            <ul className={styles.list}>
              <li>
                <a
                  href="https://github.com/taniiseiya/fax-data-extractor"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <span>お問い合わせ: BLUETRUCK AI</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>© 2026 BLUETRUCK AI / fax-data-extractor</div>
          <div className={styles.bottomMeta}>
            <span>demo build</span>
            <span>·</span>
            <span>v0.1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
