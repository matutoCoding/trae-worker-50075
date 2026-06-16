import { Settlement, Arrear, TransactionFlow } from '@/types/index';

export const mockSettlements: Settlement[] = [
  {
    id: 'S001',
    tradeId: 'T004',
    vesselName: '闽霞渔01128',
    buyerName: '鲜之源',
    species: '鲳鱼',
    weight: 480,
    totalAmount: 27840,
    vesselShare: 25056,
    portShare: 2784,
    status: 'settled',
    settleTime: '2026-06-16 08:30'
  },
  {
    id: 'S002',
    tradeId: 'T007',
    vesselName: '闽霞渔04288',
    buyerName: '鲜之源',
    species: '花蛤',
    weight: 4500,
    totalAmount: 45000,
    vesselShare: 40500,
    portShare: 4500,
    status: 'settled',
    settleTime: '2026-06-16 06:30'
  },
  {
    id: 'S003',
    tradeId: 'T002',
    vesselName: '闽霞渔02356',
    buyerName: '金海岸水产',
    species: '黄花鱼',
    weight: 860,
    totalAmount: 70520,
    vesselShare: 63468,
    portShare: 7052,
    status: 'pending',
    settleTime: ''
  },
  {
    id: 'S004',
    tradeId: 'T005',
    vesselName: '闽霞渔02356',
    buyerName: '鑫海水产',
    species: '鱿鱼',
    weight: 2100,
    totalAmount: 46200,
    vesselShare: 41580,
    portShare: 4620,
    status: 'pending',
    settleTime: ''
  },
  {
    id: 'S005',
    tradeId: 'T009',
    vesselName: '闽罗渔01876',
    buyerName: '鑫海水产',
    species: '马鲛鱼',
    weight: 580,
    totalAmount: 30160,
    vesselShare: 27144,
    portShare: 3016,
    status: 'pending',
    settleTime: ''
  }
];

export const mockArrears: Arrear[] = [
  {
    id: 'A001',
    buyerName: '海旺贸易',
    totalAmount: 156000,
    paidAmount: 100000,
    remainAmount: 56000,
    overdueDays: 15,
    status: 'overdue'
  },
  {
    id: 'A002',
    buyerName: '金海岸水产',
    totalAmount: 89000,
    paidAmount: 60000,
    remainAmount: 29000,
    overdueDays: 3,
    status: 'overdue'
  },
  {
    id: 'A003',
    buyerName: '鲜之源',
    totalAmount: 42000,
    paidAmount: 30000,
    remainAmount: 12000,
    overdueDays: 0,
    status: 'normal'
  },
  {
    id: 'A004',
    buyerName: '鑫海水产',
    totalAmount: 28000,
    paidAmount: 20000,
    remainAmount: 8000,
    overdueDays: 0,
    status: 'normal'
  }
];

export const mockTransactionFlows: TransactionFlow[] = [
  {
    id: 'TF001',
    tradeId: 'T004',
    vesselName: '闽霞渔01128',
    buyerName: '鲜之源',
    species: '鲳鱼',
    weight: 480,
    amount: 27840,
    type: 'income',
    time: '2026-06-16 08:30'
  },
  {
    id: 'TF002',
    tradeId: 'T007',
    vesselName: '闽霞渔04288',
    buyerName: '鲜之源',
    species: '花蛤',
    weight: 4500,
    amount: 45000,
    type: 'income',
    time: '2026-06-16 06:30'
  },
  {
    id: 'TF003',
    tradeId: 'T002',
    vesselName: '闽霞渔02356',
    buyerName: '金海岸水产',
    species: '黄花鱼',
    weight: 860,
    amount: 70520,
    type: 'income',
    time: '2026-06-16 07:30'
  },
  {
    id: 'TF004',
    tradeId: 'T005',
    vesselName: '闽霞渔02356',
    buyerName: '鑫海水产',
    species: '鱿鱼',
    weight: 2100,
    amount: 46200,
    type: 'income',
    time: '2026-06-16 07:45'
  },
  {
    id: 'TF005',
    tradeId: 'T009',
    vesselName: '闽罗渔01876',
    buyerName: '鑫海水产',
    species: '马鲛鱼',
    weight: 580,
    amount: 30160,
    type: 'income',
    time: '2026-06-16 06:30'
  },
  {
    id: 'TF006',
    tradeId: 'T001',
    vesselName: '闽霞渔01128',
    buyerName: '冰鲜物流',
    species: '带鱼',
    weight: 1250,
    amount: 1250,
    type: 'expense',
    time: '2026-06-16 07:00'
  },
  {
    id: 'TF007',
    tradeId: 'T003',
    vesselName: '闽罗渔01876',
    buyerName: '冰鲜物流',
    species: '带鱼',
    weight: 3200,
    amount: 3200,
    type: 'expense',
    time: '2026-06-15 22:00'
  },
  {
    id: 'TF008',
    tradeId: 'T006',
    vesselName: '闽连渔05634',
    buyerName: '冰鲜物流',
    species: '虾蛄',
    weight: 320,
    amount: 640,
    type: 'expense',
    time: '2026-06-16 08:00'
  }
];
