'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import styles from './Nav.module.css';

const LINKS = [
  { href: '/', label: '概要' },
  { href: '/demo', label: 'デモ体験' },
  { href: '/jobs', label: '処理履歴' },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="fax-data-extractor">
          <span className={styles.logoMark} aria-hidden="true" />
          <span>fax-data-extractor</span>
          <span className={styles.logoSuffix}>v0.1 · demo</span>
        </Link>
        <nav className={styles.links} aria-label="メインナビゲーション">
          {LINKS.map((l) => {
            const active =
              l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.link} ${active ? styles.linkActive : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className={styles.right}>
          <a
            className={styles.cta}
            href="https://github.com/taniiseiya/fax-data-extractor"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </header>
  );
}
