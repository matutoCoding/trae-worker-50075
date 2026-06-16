import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import TabFilter from '@/components/TabFilter';
import { mockSettlements, mockArrears, mockTransactionFlows } from '@/data/settlements';
import styles from './index.module.scss';

const SETTLE_TABS = ['今日结算', '欠款管理', '交易流水'];

const SettlePage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const settledAmount = mockSettlements
    .filter(s => s.status === 'settled')
    .reduce((sum, s) => sum + s.totalAmount, 0);
  const pendingAmount = mockSettlements
    .filter(s => s.status === 'pending')
    .reduce((sum, s) => sum + s.totalAmount, 0);
  const overdueAmount = mockArrears
    .filter(a => a.status === 'overdue')
    .reduce((sum, a) => sum + a.remainAmount, 0);

  const statusText: Record<string, string> = {
    settled: '已结算',
    pending: '待结算',
    overdue: '逾期'
  };

  const statusClass: Record<string, string> = {
    settled: styles.tagSettled,
    pending: styles.tagPending,
    overdue: styles.tagOverdue
  };

  return (
    <View className={styles.settlePage}>
      <View className={styles.tabArea}>
        <TabFilter tabs={SETTLE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      </View>

      <View className={styles.summaryCards}>
        {activeTab === 0 && (
          <>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>已结算</Text>
              <Text className={classnames(styles.summaryCardValue, styles.summaryCardValueOrange)}>
                ¥{(settledAmount / 10000).toFixed(1)}万
              </Text>
            </View>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>待结算</Text>
              <Text className={styles.summaryCardValue}>
                ¥{(pendingAmount / 10000).toFixed(1)}万
              </Text>
            </View>
          </>
        )}
        {activeTab === 1 && (
          <>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>欠款总额</Text>
              <Text className={classnames(styles.summaryCardValue, styles.summaryCardValueRed)}>
                ¥{((mockArrears.reduce((s, a) => s + a.remainAmount, 0)) / 10000).toFixed(1)}万
              </Text>
            </View>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>逾期笔数</Text>
              <Text className={classnames(styles.summaryCardValue, styles.summaryCardValueRed)}>
                {mockArrears.filter(a => a.status === 'overdue').length}笔
              </Text>
            </View>
          </>
        )}
        {activeTab === 2 && (
          <>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>今日收入</Text>
              <Text className={classnames(styles.summaryCardValue, styles.summaryCardValueOrange)}>
                ¥{(mockTransactionFlows.filter(f => f.type === 'income').reduce((s, f) => s + f.amount, 0) / 10000).toFixed(1)}万
              </Text>
            </View>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryCardLabel}>今日支出</Text>
              <Text className={styles.summaryCardValue}>
                ¥{(mockTransactionFlows.filter(f => f.type === 'expense').reduce((s, f) => s + f.amount, 0) / 10000).toFixed(1)}万
              </Text>
            </View>
          </>
        )}
      </View>

      <ScrollView scrollY style={{ height: 'calc(100vh - 360rpx)' }}>
        <View className={styles.contentList}>
          {activeTab === 0 && mockSettlements.map(settlement => (
            <View key={settlement.id} className={styles.settleCard}>
              <View className={styles.settleCardHeader}>
                <Text className={styles.settleTitle}>{settlement.vesselName} · {settlement.species}</Text>
                <Text className={classnames(styles.settleStatusTag, statusClass[settlement.status])}>
                  {statusText[settlement.status]}
                </Text>
              </View>
              <View className={styles.settleAmountRow}>
                <Text className={styles.settleAmountLabel}>成交金额</Text>
                <Text className={styles.settleAmountValue}>¥{settlement.totalAmount.toLocaleString()}</Text>
              </View>
              <View className={styles.settleShareRow}>
                <View className={styles.settleShareItem}>
                  <Text className={styles.settleShareLabel}>渔船分成</Text>
                  <Text className={styles.settleShareValue}>¥{settlement.vesselShare.toLocaleString()}</Text>
                </View>
                <View className={styles.settleShareItem}>
                  <Text className={styles.settleShareLabel}>港口服务费</Text>
                  <Text className={styles.settleShareValue}>¥{settlement.portShare.toLocaleString()}</Text>
                </View>
              </View>
              <View className={styles.settleInfoRow}>
                <Text className={styles.settleInfoLabel}>买家</Text>
                <Text className={styles.settleInfoValue}>{settlement.buyerName}</Text>
              </View>
              <View className={styles.settleInfoRow}>
                <Text className={styles.settleInfoLabel}>数量</Text>
                <Text className={styles.settleInfoValue}>{settlement.weight}kg</Text>
              </View>
            </View>
          ))}

          {activeTab === 1 && mockArrears.map(arrear => (
            <View
              key={arrear.id}
              className={classnames(styles.arrearCard, arrear.status === 'overdue' && styles.arrearCardOverdue)}
            >
              <View className={styles.arrearHeader}>
                <Text className={styles.arrearBuyer}>{arrear.buyerName}</Text>
                {arrear.status === 'overdue' ? (
                  <Text className={styles.arrearOverdueTag}>逾期{arrear.overdueDays}天</Text>
                ) : (
                  <Text className={styles.arrearNormalTag}>正常</Text>
                )}
              </View>
              <View className={styles.arrearProgress}>
                <View
                  className={styles.arrearProgressBar}
                  style={{ width: `${(arrear.paidAmount / arrear.totalAmount) * 100}%` }}
                />
              </View>
              <View className={styles.arrearInfoRow}>
                <Text className={styles.arrearInfoLabel}>欠款金额</Text>
                <Text className={classnames(styles.arrearInfoValue, arrear.status === 'overdue' && styles.summaryCardValueRed)}>
                  ¥{arrear.remainAmount.toLocaleString()}
                </Text>
              </View>
              <View className={styles.arrearInfoRow}>
                <Text className={styles.arrearInfoLabel}>已付/总额</Text>
                <Text className={styles.arrearInfoValue}>
                  ¥{arrear.paidAmount.toLocaleString()} / ¥{arrear.totalAmount.toLocaleString()}
                </Text>
              </View>
            </View>
          ))}

          {activeTab === 2 && mockTransactionFlows.map(flow => (
            <View key={flow.id} className={styles.flowCard}>
              <View className={styles.flowLeft}>
                <Text className={classnames(styles.flowType, flow.type === 'income' ? styles.flowTypeIncome : styles.flowTypeExpense)}>
                  {flow.type === 'income' ? '收入' : '支出'}
                </Text>
                <View className={styles.flowTitle}>
                  {flow.vesselName} · {flow.species} {flow.weight}kg
                </View>
                <Text className={styles.flowMeta}>{flow.buyerName}</Text>
              </View>
              <View className={styles.flowRight}>
                <Text className={classnames(styles.flowAmount, flow.type === 'income' ? styles.flowAmountIncome : styles.flowAmountExpense)}>
                  {flow.type === 'income' ? '+' : '-'}¥{flow.amount.toLocaleString()}
                </Text>
                <Text className={styles.flowTime}>{flow.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default SettlePage;
