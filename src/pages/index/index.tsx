import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import StatCard from '@/components/StatCard';
import SectionHeader from '@/components/SectionHeader';
import { mockVessels, mockBerths } from '@/data/vessels';
import { mockTrades } from '@/data/trades';
import { HomeStat, QuickAction } from '@/types/index';
import styles from './index.module.scss';

const HomePage = () => {
  const [currentHour] = useState(new Date().getHours());

  const greeting = currentHour < 12 ? '早上好' : currentHour < 18 ? '下午好' : '晚上好';

  const dockedCount = mockVessels.filter(v => v.status === 'docked').length;
  const todayWeight = mockTrades.reduce((sum, t) => sum + t.weight, 0);
  const todayAmount = mockTrades
    .filter(t => t.status === 'completed' || t.status === 'matched')
    .reduce((sum, t) => sum + t.weight * t.currentBid, 0);
  const arrivingCount = mockVessels.filter(v => v.status === 'arriving').length;

  const stats: HomeStat[] = [
    { label: '今日靠港', value: dockedCount, unit: '艘', color: '#0F6CBD' },
    { label: '今日过磅', value: (todayWeight / 1000).toFixed(1), unit: '吨', color: '#00B42A' },
    { label: '今日成交', value: (todayAmount / 10000).toFixed(1), unit: '万元', color: '#D46B08' },
    { label: '在途渔船', value: arrivingCount, unit: '艘', color: '#FF7D00' }
  ];

  const quickActions: QuickAction[] = [
    { label: '渔船登记', path: '/pages/register/index', color: '#0F6CBD' },
    { label: '靠港排队', path: '/pages/queue/index', color: '#2B8AD4' },
    { label: '过磅登记', path: '/pages/trade/index', color: '#00B42A' },
    { label: '交易撮合', path: '/pages/trade/index', color: '#D46B08' },
    { label: '冷链对接', path: '/pages/trade/index', color: '#7B61FF' },
    { label: '质量抽检', path: '/pages/inspection/index', color: '#FF7D00' }
  ];

  const quickIcons: Record<string, string> = {
    '渔船登记': '🚢',
    '靠港排队': '⚓',
    '过磅登记': '⚖️',
    '交易撮合': '🤝',
    '冷链对接': '❄️',
    '质量抽检': '✅'
  };

  const getStatusText = (status: string) => {
    const map: Record<string, string> = {
      empty: '空闲',
      occupied: '占用',
      reserved: '预约'
    };
    return map[status] || status;
  };

  const getTradeStatusText = (status: string) => {
    const map: Record<string, string> = {
      bidding: '竞价中',
      matched: '已撮合',
      completed: '已完成',
      cancelled: '已取消'
    };
    return map[status] || status;
  };

  const getTradeStatusClass = (status: string) => {
    const map: Record<string, string> = {
      bidding: styles.statusBidding,
      matched: styles.statusMatched,
      completed: styles.statusCompleted
    };
    return map[status] || '';
  };

  const handleQuickAction = (action: QuickAction) => {
    Taro.navigateTo({ url: action.path });
  };

  return (
    <ScrollView scrollY className={styles.homePage}>
      <View className={styles.banner}>
        <Text className={styles.bannerGreeting}>{greeting}，渔港管理员</Text>
        <Text className={styles.bannerSubtitle}>三沙渔港 · 今日实时数据</Text>
      </View>

      <View className={styles.statsGrid}>
        {stats.map(stat => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </View>

      <View className={styles.quickActions}>
        <SectionHeader title="快捷操作" />
        <View className={styles.quickGrid}>
          {quickActions.map(action => (
            <View
              key={action.label}
              className={styles.quickItem}
              onClick={() => handleQuickAction(action)}
            >
              <View className={styles.quickIcon} style={{ background: action.color + '15' }}>
                <Text style={{ color: action.color }}>{quickIcons[action.label]}</Text>
              </View>
              <Text className={styles.quickLabel}>{action.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.berthSection}>
        <SectionHeader title="泊位状态" actionText="查看全部" onAction={() => Taro.navigateTo({ url: '/pages/queue/index' })} />
        <View className={styles.berthGrid}>
          {mockBerths.slice(0, 9).map(berth => (
            <View
              key={berth.id}
              className={classnames(
                styles.berthItem,
                berth.status === 'empty' && styles.berthItemEmpty,
                berth.status === 'occupied' && styles.berthItemOccupied,
                berth.status === 'reserved' && styles.berthItemReserved
              )}
            >
              <Text className={styles.berthNo}>{berth.berthNo}</Text>
              <Text
                className={classnames(
                  styles.berthStatus,
                  berth.status === 'empty' && styles.berthStatusEmpty,
                  berth.status === 'occupied' && styles.berthStatusOccupied,
                  berth.status === 'reserved' && styles.berthStatusReserved
                )}
              >
                {getStatusText(berth.status)}
              </Text>
              {berth.vesselName && (
                <Text className={styles.berthVessel}>{berth.vesselName}</Text>
              )}
            </View>
          ))}
        </View>
      </View>

      <View className={styles.recentSection}>
        <SectionHeader title="最新交易" actionText="更多" onAction={() => Taro.switchTab({ url: '/pages/trade/index' })} />
        <View className={styles.recentList}>
          {mockTrades.slice(0, 4).map(trade => (
            <View key={trade.id} className={styles.recentCard}>
              <View className={styles.recentHeader}>
                <Text className={styles.recentVessel}>{trade.vesselName}</Text>
                <Text className={classnames(styles.recentStatus, getTradeStatusClass(trade.status))}>
                  {getTradeStatusText(trade.status)}
                </Text>
              </View>
              <View className={styles.recentHeader}>
                <Text className={styles.recentInfoItem}>{trade.species} · {trade.weight}kg</Text>
                <Text className={styles.recentPrice}>¥{trade.currentBid}/kg</Text>
              </View>
              <View className={styles.recentInfo}>
                <Text className={styles.recentInfoItem}>{trade.buyerName}</Text>
                <Text className={styles.recentInfoItem}>{trade.createTime}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default HomePage;
