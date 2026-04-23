export type JobStatus = 'completed' | 'processing' | 'review' | 'failed';

export type DocType = 'purchase_order' | 'invoice' | 'delivery_slip' | 'estimate';

export interface ExtractedField {
  label: string;
  value: string;
  confidence: number; // 0..1
}

export interface OrderLine {
  no: number;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  amount: number;
}

export interface ExtractionJob {
  id: string;
  receivedAt: string; // YYYY-MM-DD HH:mm
  source: 'fax' | 'email-pdf' | 'scan' | 'upload';
  sender: string; // 差出人（取引先）
  senderFax: string;
  docType: DocType;
  docNumber: string;
  docDate: string; // YYYY-MM-DD
  status: JobStatus;
  confidenceAvg: number; // 0..1
  pageCount: number;
  lines: OrderLine[];
  totalExcludingTax: number;
  tax: number;
  totalIncludingTax: number;
  deliveryDate: string | null;
  deliveryTo: string;
  notes: string;
  /** OCR識別できなかった・要確認フィールド */
  reviewFlags: string[];
}
