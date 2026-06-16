import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import TabFilter from '@/components/TabFilter';
import { mockCatchRecords } from '@/data/trades';
import { mockTrades, mockColdChainVehicles } from '@/data/trades';
import styles from './index.module.scss';

const TRADE_TABS = ['过磅登记', '交易撮合', '冷链对接'];

const TradePage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const qualityText: Record<string, string> = {
    premium: '优',
    good: '良',
    normal: '中',
    substandard: '差'
  };

  const qualityClass: Record<string, string> = {
    premium: styles.badgePremium,
    good: styles.badgeGood,
    normal: styles.badgeNormal,
    substandard: styles.badgeSubstandard
  };

  const tradeStatusText: Record<string, string> = {
    bidding: '竞价中',
    matched: '已撮合',
    completed: '已完成',
    cancelled: '已取消'
  };

  const tradeStatusClass: Record<string, string> = {
    bidding: styles.tagBidding,
    matched: styles.tagMatched,
    completed: styles.tagCompleted
  };

  const vehicleStatusText: Record<string, string> = {
    available: '待命',
    loading: '装货中',
    transit: '运输中',
    delivered: '已送达'
  };

  const vehicleStatusClass: Record<string, string> = {
    available: styles.vehicleAvailable,
    loading: styles.vehicleLoading,
    transit: styles.vehicleTransit,
    delivered: styles.vehicleDelivered
  };

  const totalWeight = mockCatchRecords.reduce((sum, r) => sum + r.weight, 0);
  const activeBids = mockTrades.filter(t => t.status === 'bidding').length;
  const activeVehicles = mockColdChainVehicles.filter(v => v.status === 'loading' || v.status === 'transit').length;

  return (
    <View className={styles.tradePage}>
      <View className={styles.tabArea}>
        <TabFilter tabs={TRADE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      </View>

      <View className={styles.summaryBar}>
        {activeTab === 0 && (
          <>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>今日过磅</Text>
              <Text className={styles.summaryValue}>{(totalWeight / 1000).toFixed(1)}吨</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>过磅批次</Text>
              <Text className={styles.summaryValue}>{mockCatchRecords.length}批</Text>
            </View>
          </>
        )}
        {activeTab === 1 && (
          <>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>竞价中</Text>
              <Text className={classnames(styles.summaryValue, styles.summaryValueHighlight)}>{activeBids}笔</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>已撮合</Text>
              <Text className={styles.summaryValue}>{mockTrades.filter(t => t.status === 'matched').length}笔</Text>
            </View>
          </>
        )}
        {activeTab === 2 && (
          <>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>调度车辆</Text>
              <Text className={styles.summaryValue}>{activeVehicles}辆</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>待命车辆</Text>
              <Text className={styles.summaryValue}>{mockColdChainVehicles.filter(v => v.status === 'available').length}辆</Text>
            </View>
          </>
        )}
      </View>

      <ScrollView scrollY style={{ height: 'calc(100vh - 360rpx)' }}>
        {activeTab === 0 && (
          <View className={styles.catchList}>
            {mockCatchRecords.map(record => (
              <View key={record.id} className={styles.catchCard}>
                <View className={styles.catchCardHeader}>
                  <Text className={styles.catchVessel}>{record.vesselName}</Text>
                  <Text className={classnames(styles.catchBadge, qualityClass[record.quality])}>
                    {qualityText[record.quality]}
                  </Text>
                </View>
                <View className={styles.catchBody}>
                  <Text className={styles.catchSpecies}>{record.species}</Text>
                  <Text className={styles.catchWeight}>
                    {record.weight}<Text className={styles.catchWeightUnit}> {record.unit}</Text>
                  </Text>
                </View>
                <View className={styles.catchFooter}>
                  <Text className={styles.catchMeta}>{record.inspector} · {record.inspectTime}</Text>
                  <Text className={styles.catchReceipt}>{record.receiptNo}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {activeTab === 1 && (
          <View className={styles.catchList}>
            {mockTrades.map(trade => (
              <View key={trade.id} className={styles.tradeCard}>
                <View className={styles.tradeCardHeader}>
                  <Text className={styles.tradeTitle}>{trade.vesselName} · {trade.species}</Text>
                  <Text className={classnames(styles.tradeStatusTag, tradeStatusClass[trade.status])}>
                    {tradeStatusText[trade.status]}
                  </Text>
                </View>
                <View className={styles.tradePriceRow}>
                  <View>
                    <Text className={styles.tradePriceLabel}>当前最高出价</Text>
                    <Text className={styles.tradePriceValue}>¥{trade.currentBid}/kg</Text>
                  </View>
                  <View style={{ textAlign: 'right' }}>
                    <Text className={styles.tradePriceLabel}>底价</Text>
                    <Text className={styles.tradeBidInfo}>¥{trade.basePrice}/kg</Text>
                  </View>
                </View>
                <View className={styles.tradeInfoRow}>
                  <Text className={styles.tradeInfoLabel}>数量</Text>
                  <Text className={styles.tradeInfoValue}>{trade.weight}kg</Text>
                </View>
                <View className={styles.tradeInfoRow}>
                  <Text className={styles.tradeInfoLabel}>出价次数</Text>
                  <Text className={styles.tradeInfoValue}>{trade.bidCount}次</Text>
                </View>
                <View className={styles.tradeInfoRow}>
                  <Text className={styles.tradeInfoLabel}>{trade.status === 'bidding' ? '最新买家' : '成交买家'}</Text>
                  <Text className={styles.tradeInfoValue}>{trade.buyerName}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {activeTab === 2 && (
          <View className={styles.catchList}>
            {mockColdChainVehicles.map(vehicle => (
              <View key={vehicle.id} className={styles.vehicleCard}>
                <View className={styles.vehicleHeader}>
                  <Text className={styles.vehiclePlate}>{vehicle.plateNo}</Text>
                  <Text className={classnames(styles.vehicleStatus, vehicleStatusClass[vehicle.status])}>
                    {vehicleStatusText[vehicle.status]}
                  </Text>
                </View>
                <View className={styles.vehicleInfo}>
                  <Text className={styles.vehicleInfoLabel}>司机</Text>
                  <Text className={styles.vehicleInfoValue}>{vehicle.driver} {vehicle.phone}</Text>
                </View>
                <View className={styles.vehicleInfo}>
                  <Text className={styles.vehicleInfoLabel}>容量</Text>
                  <Text className={styles.vehicleInfoValue}>{vehicle.capacity}kg</Text>
                </View>
                <View className={styles.vehicleInfo}>
                  <Text className={styles.vehicleInfoLabel}>温控</Text>
                  <Text className={classnames(styles.vehicleInfoValue, styles.vehicleTemp)}>{vehicle.temperature}°C</Text>
                </View>
                {vehicle.tradeId && (
                  <View className={styles.vehicleInfo}>
                    <Text className={styles.vehicleInfoLabel}>关联交易</Text>
                    <Text className={styles.vehicleInfoValue}>{vehicle.tradeId}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View className={styles.fab} onClick={() => {
        if (activeTab === 0) {
          console.info('[Trade] 新增过磅登记');
          Taro.showToast({ title: '新增过磅登记', icon: 'none' });
        } else if (activeTab === 1) {
          console.info('[Trade] 发布竞价');
          Taro.showToast({ title: '发布竞价', icon: 'none' });
        } else {
          console.info('[Trade] 调度冷链车');
          Taro.showToast({ title: '调度冷链车', icon: 'none' });
        }
      }}>
        <Text className={styles.fabText}>+</Text>
      </View>
    </View>
  );
};

export default TradePage;
