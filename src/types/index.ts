export interface Vessel {
  id: string;
  name: string;
  captain: string;
  phone: string;
  length: number;
  tonnage: number;
  port: string;
  status: 'at_sea' | 'arriving' | 'docked' | 'departing';
  berthNo: string;
  arrivalTime: string;
  registrationDate: string;
  licenseNo: string;
}

export interface Berth {
  id: string;
  berthNo: string;
  status: 'empty' | 'occupied' | 'reserved';
  vesselName: string;
  vesselId: string;
  dockedTime: string;
}

export interface CatchRecord {
  id: string;
  vesselId: string;
  vesselName: string;
  species: string;
  weight: number;
  unit: string;
  quality: 'premium' | 'good' | 'normal' | 'substandard';
  inspector: string;
  inspectTime: string;
  remark: string;
  receiptNo: string;
}

export interface Trade {
  id: string;
  catchId: string;
  vesselName: string;
  species: string;
  weight: number;
  basePrice: number;
  currentBid: number;
  bidCount: number;
  buyerName: string;
  status: 'bidding' | 'matched' | 'completed' | 'cancelled';
  createTime: string;
  matchTime: string;
}

export interface ColdChainVehicle {
  id: string;
  plateNo: string;
  driver: string;
  phone: string;
  capacity: number;
  temperature: number;
  status: 'available' | 'loading' | 'transit' | 'delivered';
  tradeId: string;
  arrivalTime: string;
}

export interface Settlement {
  id: string;
  tradeId: string;
  vesselName: string;
  buyerName: string;
  species: string;
  weight: number;
  totalAmount: number;
  vesselShare: number;
  portShare: number;
  status: 'pending' | 'settled' | 'overdue';
  settleTime: string;
}

export interface Receipt {
  id: string;
  receiptNo: string;
  vesselName: string;
  species: string;
  weight: number;
  unitPrice: number;
  totalAmount: number;
  createTime: string;
}

export interface PriceEntry {
  id: string;
  species: string;
  category: string;
  avgPrice: number;
  highPrice: number;
  lowPrice: number;
  trend: 'up' | 'down' | 'stable';
  changeRate: number;
  updateTime: string;
}

export interface Subsidy {
  id: string;
  vesselId: string;
  vesselName: string;
  amount: number;
  period: string;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  applyDate: string;
}

export interface Inspection {
  id: string;
  vesselId: string;
  vesselName: string;
  species: string;
  result: 'qualified' | 'unqualified';
  inspector: string;
  inspectTime: string;
  remark: string;
}

export interface Arrear {
  id: string;
  buyerName: string;
  totalAmount: number;
  paidAmount: number;
  remainAmount: number;
  overdueDays: number;
  status: 'normal' | 'overdue';
}

export interface TransactionFlow {
  id: string;
  tradeId: string;
  vesselName: string;
  buyerName: string;
  species: string;
  weight: number;
  amount: number;
  type: 'income' | 'expense';
  time: string;
}

export interface HomeStat {
  label: string;
  value: string | number;
  unit: string;
  trend?: 'up' | 'down' | 'stable';
  color: string;
}

export interface QuickAction {
  label: string;
  path: string;
  color: string;
}
