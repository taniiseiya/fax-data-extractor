import type { ExtractionJob } from './types';

/**
 * 北陸の製造・商社・建設・卸を想定した架空の受発注書モック。
 * 社名・番号・金額はすべてダミー。
 */
export const MOCK_JOBS: ExtractionJob[] = [
  {
    id: 'job-0412',
    receivedAt: '2026-04-18 09:14',
    source: 'fax',
    sender: '北陸建設株式会社',
    senderFax: '076-123-4567',
    docType: 'purchase_order',
    docNumber: 'PO-2604-0412',
    docDate: '2026-04-18',
    status: 'completed',
    confidenceAvg: 0.96,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'SS400-50x100',
        productName: 'SS400 鋼材 50×100×6000',
        quantity: 24,
        unit: '本',
        unitPrice: 12800,
        amount: 307200,
      },
      {
        no: 2,
        productCode: 'M12-HEX-70',
        productName: '六角ボルト M12×70 ユニクロ',
        quantity: 500,
        unit: '本',
        unitPrice: 48,
        amount: 24000,
      },
      {
        no: 3,
        productCode: 'NUT-M12',
        productName: '六角ナット M12 ユニクロ',
        quantity: 500,
        unit: '個',
        unitPrice: 22,
        amount: 11000,
      },
    ],
    totalExcludingTax: 342200,
    tax: 34220,
    totalIncludingTax: 376420,
    deliveryDate: '2026-04-25',
    deliveryTo: '石川県金沢市入江 3-12-4 本社現場倉庫',
    notes: '午前中着希望。担当: 山岸',
    reviewFlags: [],
  },
  {
    id: 'job-0411',
    receivedAt: '2026-04-17 17:38',
    source: 'email-pdf',
    sender: '富山機械製造',
    senderFax: '076-432-9981',
    docType: 'purchase_order',
    docNumber: 'TYK-2604-302',
    docDate: '2026-04-17',
    status: 'completed',
    confidenceAvg: 0.92,
    pageCount: 2,
    lines: [
      {
        no: 1,
        productCode: 'BRG-6205ZZ',
        productName: '深溝玉軸受 6205ZZ',
        quantity: 48,
        unit: '個',
        unitPrice: 2200,
        amount: 105600,
      },
      {
        no: 2,
        productCode: 'OIL-#68',
        productName: '油圧作動油 #68 20L',
        quantity: 6,
        unit: '缶',
        unitPrice: 8800,
        amount: 52800,
      },
      {
        no: 3,
        productCode: 'GSK-32A',
        productName: '配管用ガスケット 32A',
        quantity: 30,
        unit: '枚',
        unitPrice: 540,
        amount: 16200,
      },
      {
        no: 4,
        productCode: 'V-BELT-A55',
        productName: 'Vベルト A-55',
        quantity: 12,
        unit: '本',
        unitPrice: 2400,
        amount: 28800,
      },
    ],
    totalExcludingTax: 203400,
    tax: 20340,
    totalIncludingTax: 223740,
    deliveryDate: '2026-04-23',
    deliveryTo: '富山県高岡市本町 1-8',
    notes: '',
    reviewFlags: [],
  },
  {
    id: 'job-0410',
    receivedAt: '2026-04-17 15:02',
    source: 'fax',
    sender: '金沢建材工業',
    senderFax: '076-248-5511',
    docType: 'purchase_order',
    docNumber: '26-0417A',
    docDate: '2026-04-17',
    status: 'review',
    confidenceAvg: 0.81,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'PB-12.5',
        productName: '石膏ボード 12.5 910×1820',
        quantity: 80,
        unit: '枚',
        unitPrice: 880,
        amount: 70400,
      },
      {
        no: 2,
        productCode: 'KCW-45',
        productName: '軽鉄下地 45型',
        quantity: 40,
        unit: '本',
        unitPrice: 1240,
        amount: 49600,
      },
      {
        no: 3,
        productCode: 'GW-50',
        productName: 'グラスウール 50',
        quantity: 20,
        unit: '袋',
        unitPrice: 3100,
        amount: 62000,
      },
    ],
    totalExcludingTax: 182000,
    tax: 18200,
    totalIncludingTax: 200200,
    deliveryDate: '2026-04-22',
    deliveryTo: '石川郡野々市 S様邸現場',
    notes: '現場着、時間指定なし',
    reviewFlags: ['納品先住所の番地が手書きで判読困難、要確認'],
  },
  {
    id: 'job-0409',
    receivedAt: '2026-04-16 10:21',
    source: 'fax',
    sender: '加賀商事株式会社',
    senderFax: '076-288-9102',
    docType: 'purchase_order',
    docNumber: 'KG26-0416',
    docDate: '2026-04-16',
    status: 'completed',
    confidenceAvg: 0.94,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'A4-PAPER-500',
        productName: 'A4コピー用紙 500枚',
        quantity: 40,
        unit: '包',
        unitPrice: 420,
        amount: 16800,
      },
      {
        no: 2,
        productCode: 'TONER-LBP-BK',
        productName: 'トナーカートリッジ LBP 黒',
        quantity: 6,
        unit: '本',
        unitPrice: 12800,
        amount: 76800,
      },
      {
        no: 3,
        productCode: 'FILE-A4-BLK',
        productName: 'A4 フラットファイル 黒',
        quantity: 50,
        unit: '冊',
        unitPrice: 98,
        amount: 4900,
      },
    ],
    totalExcludingTax: 98500,
    tax: 9850,
    totalIncludingTax: 108350,
    deliveryDate: '2026-04-21',
    deliveryTo: '石川県金沢市入江 3-12-4',
    notes: '',
    reviewFlags: [],
  },
  {
    id: 'job-0408',
    receivedAt: '2026-04-16 08:47',
    source: 'scan',
    sender: '能登物産',
    senderFax: '0768-22-4401',
    docType: 'invoice',
    docNumber: 'NT-26-014',
    docDate: '2026-04-15',
    status: 'failed',
    confidenceAvg: 0.58,
    pageCount: 2,
    lines: [
      {
        no: 1,
        productCode: 'OYSTER-S-6',
        productName: '能登牡蠣 Sサイズ 6個入',
        quantity: 120,
        unit: 'パック',
        unitPrice: 980,
        amount: 117600,
      },
      {
        no: 2,
        productCode: 'OYSTER-L-4',
        productName: '能登牡蠣 Lサイズ 4個入',
        quantity: 60,
        unit: 'パック',
        unitPrice: 1280,
        amount: 76800,
      },
    ],
    totalExcludingTax: 194400,
    tax: 15552,
    totalIncludingTax: 209952,
    deliveryDate: null,
    deliveryTo: '（読み取り失敗）',
    notes: '',
    reviewFlags: [
      '納品先住所のOCR信頼度が低い',
      '軽減税率対象の判定を要確認',
    ],
  },
  {
    id: 'job-0407',
    receivedAt: '2026-04-15 14:12',
    source: 'email-pdf',
    sender: '鯖江光学株式会社',
    senderFax: '0778-52-3300',
    docType: 'estimate',
    docNumber: 'SBK-2026-078',
    docDate: '2026-04-15',
    status: 'completed',
    confidenceAvg: 0.91,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'TI-FRM-BL',
        productName: 'チタンフレーム ブルー 軽量モデル',
        quantity: 100,
        unit: '本',
        unitPrice: 1980,
        amount: 198000,
      },
    ],
    totalExcludingTax: 198000,
    tax: 19800,
    totalIncludingTax: 217800,
    deliveryDate: '2026-05-20',
    deliveryTo: '福井県鯖江市有定町 2-5',
    notes: 'OEM第1期分。箱詰め仕様は別途指示',
    reviewFlags: [],
  },
  {
    id: 'job-0406',
    receivedAt: '2026-04-15 11:38',
    source: 'fax',
    sender: '輪島漆器工房',
    senderFax: '0768-22-1188',
    docType: 'delivery_slip',
    docNumber: 'WJS-26-021',
    docDate: '2026-04-15',
    status: 'completed',
    confidenceAvg: 0.89,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'LACQ-BOX-S',
        productName: '漆塗り名刺入れ（梨地）',
        quantity: 30,
        unit: '個',
        unitPrice: 8500,
        amount: 255000,
      },
      {
        no: 2,
        productCode: 'LACQ-BOX-L',
        productName: '漆塗り茶筒（大）',
        quantity: 10,
        unit: '個',
        unitPrice: 9500,
        amount: 95000,
      },
    ],
    totalExcludingTax: 350000,
    tax: 35000,
    totalIncludingTax: 385000,
    deliveryDate: '2026-04-20',
    deliveryTo: '株式会社ブルートラック 本社',
    notes: '記念品用 ギフト包装あり',
    reviewFlags: [],
  },
  {
    id: 'job-0405',
    receivedAt: '2026-04-14 09:03',
    source: 'upload',
    sender: '富山製薬株式会社',
    senderFax: '076-442-7700',
    docType: 'purchase_order',
    docNumber: 'TYM-2604-188',
    docDate: '2026-04-14',
    status: 'completed',
    confidenceAvg: 0.97,
    pageCount: 1,
    lines: [
      {
        no: 1,
        productCode: 'MTP-96W',
        productName: '96穴マイクロプレート 滅菌済',
        quantity: 200,
        unit: '枚',
        unitPrice: 480,
        amount: 96000,
      },
      {
        no: 2,
        productCode: 'PIPE-1000',
        productName: 'ピペットチップ 1000µL',
        quantity: 50,
        unit: 'ラック',
        unitPrice: 3600,
        amount: 180000,
      },
      {
        no: 3,
        productCode: 'CENT-TUBE-50',
        productName: '遠心管 50mL',
        quantity: 30,
        unit: '袋',
        unitPrice: 2400,
        amount: 72000,
      },
      {
        no: 4,
        productCode: 'GLVE-NTRL-L',
        productName: 'ニトリル手袋 L サイズ',
        quantity: 40,
        unit: '箱',
        unitPrice: 2100,
        amount: 84000,
      },
    ],
    totalExcludingTax: 432000,
    tax: 43200,
    totalIncludingTax: 475200,
    deliveryDate: '2026-04-22',
    deliveryTo: '富山県富山市粟島 12 第2倉庫',
    notes: '',
    reviewFlags: [],
  },
];

export function findMockJob(id: string): ExtractionJob | undefined {
  return MOCK_JOBS.find((j) => j.id === id);
}

export function docTypeLabel(t: ExtractionJob['docType']): string {
  switch (t) {
    case 'purchase_order':
      return '発注書';
    case 'invoice':
      return '請求書';
    case 'delivery_slip':
      return '納品書';
    case 'estimate':
      return '見積書';
  }
}

export function sourceLabel(s: ExtractionJob['source']): {
  label: string;
  short: string;
} {
  switch (s) {
    case 'fax':
      return { label: 'FAX 受信', short: 'FAX' };
    case 'email-pdf':
      return { label: 'メール添付PDF', short: 'PDF' };
    case 'scan':
      return { label: 'スキャン紙伝票', short: 'SCN' };
    case 'upload':
      return { label: '手動アップロード', short: '↑' };
  }
}

export function statusLabel(s: ExtractionJob['status']): {
  label: string;
  tone: 'ok' | 'warn' | 'err' | 'active';
} {
  switch (s) {
    case 'completed':
      return { label: '完了', tone: 'ok' };
    case 'review':
      return { label: '要確認', tone: 'warn' };
    case 'failed':
      return { label: 'エラー', tone: 'err' };
    case 'processing':
      return { label: '処理中', tone: 'active' };
  }
}

export function formatCurrency(n: number | null): string {
  if (n === null || !Number.isFinite(n)) return '—';
  return `¥${n.toLocaleString()}`;
}

export function formatDate(s: string | null): string {
  if (!s) return '—';
  return s.replace(/-/g, '.');
}

export function formatConfidence(n: number): string {
  return `${Math.round(n * 100)}%`;
}
