# fax-data-extractor

届いたFAX・紙伝票・PDFを、AIが受注項目まで読み取ってGoogle Sheetsや基幹システムに流し込む受発注自動化ツール。BLUETRUCK AI の北陸中小企業向けAIプロダクト第3弾。

> **本リポジトリは営業提案用のデモ版です。** 実際のAPI連携（複合機・OCRモデル・基幹系連携）はオフになっており、すべてモックデータで動作します。

## デモサイト

- `/` — ランディング（Hero / KPI / Problem-Solution / Features / Flow / CTA）
- `/demo` — 模擬伝票アップロード → AI-OCR 6ステップ → 抽出項目表示（8サンプル切替）
- `/jobs` — 処理履歴（サマリー4カード + 一覧テーブル・信頼度スコア・状態バッジ）
- `/jobs/[id]` — 処理詳細（伝票項目・明細テーブル・合計・要確認フラグ・サイドサマリー）

## 抽出される項目

| カテゴリ | 内容 |
|---|---|
| 取引先 | 会社名・FAX番号・送信元 |
| 伝票 | 伝票種別（発注/請求/納品/見積）・番号・発行日 |
| 明細 | 行ごとに 品番・品名・数量・単位・単価・金額 |
| 合計 | 税抜・消費税・税込 |
| 納品情報 | 納品先住所・納品日 |
| その他 | 備考・信頼度スコア・要確認フラグ |

## 開発

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # プロダクションビルド
```

## 技術スタック

- Next.js 16 (App Router) / TypeScript / Node.js 24
- Lucide React（アイコン）
- Noto Serif JP / Noto Sans JP / IBM Plex Mono
- CSS Modules（Tailwind不使用）

## 本番運用

本番版は以下の連携が必要です：

- 複合機 / FAXゲートウェイ（自動取込）
- AI-OCRモデル（Claude Vision / Google Document AI / AWS Textract 等）
- Google Sheets API / 販売管理システムAPI
- 取引先別フォーマット学習・管理UI

## ライセンス

MIT
