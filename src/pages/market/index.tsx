import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { mockPrices } from '@/data/prices';
import styles from './index.module.scss';

const CATEGORIES = ['全部', '鱼类', '头足类', '甲壳类', '贝类'];

const MarketPage = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const filteredPrices = useMemo(() => {
    if (activeCategory === 0) return mockPrices;
    const category = CATEGORIES[activeCategory];
    return mockPrices.filter(p => p.category === category);
  }, [activeCategory]);

  const avgAllPrice = mockPrices.reduce((sum, p) => sum + p.avgPrice, 0) / mockPrices.length;
  const upCount = mockPrices.filter(p => p.trend === 'up').length;
  const downCount = mockPrices.filter(p => p.trend === 'down').length;

  const trendText: Record<string, string> = {
    up: '上涨',
    down: '下跌',
    stable: '持平'
  };

  const trendClass: Record<string, string> = {
    up: styles.trendUp,
    down: styles.trendDown,
    stable: styles.trendStable
  };

  return (
    <View className={styles.marketPage}>
      <View className={styles.marketHeader}>
        <Text className={styles.marketHeaderTitle}>三沙渔港 今日行情</Text>
        <View className={styles.marketHeaderStats}>
          <View className={styles.marketHeaderStat}>
            <Text className={styles.marketHeaderStatValue}>{avgAllPrice.toFixed(0)}</Text>
            <Text className={styles.marketHeaderStatLabel}>均价(元/kg)</Text>
          </View>
          <View className={styles.marketHeaderStat}>
            <Text className={styles.marketHeaderStatValue} style={{ color: '#90E8B0' }}>{upCount}</Text>
            <Text className={styles.marketHeaderStatLabel}>上涨品种</Text>
          </View>
          <View className={styles.marketHeaderStat}>
            <Text className={styles.marketHeaderStatValue} style={{ color: '#FFB0A8' }}>{downCount}</Text>
            <Text className={styles.marketHeaderStatLabel}>下跌品种</Text>
          </View>
        </View>
      </View>

      <View className={styles.categorySection}>
        <ScrollView scrollX className={styles.categoryScroll}>
          {CATEGORIES.map((cat, index) => (
            <Text
              key={cat}
              className={classnames(styles.categoryTab, activeCategory === index && styles.categoryTabActive)}
              onClick={() => setActiveCategory(index)}
            >
              {cat}
            </Text>
          ))}
        </ScrollView>
      </View>

      <ScrollView scrollY style={{ height: 'calc(100vh - 520rpx)' }}>
        <View className={styles.priceList}>
          {filteredPrices.map(price => (
            <View key={price.id} className={styles.priceCard}>
              <View className={styles.priceCardHeader}>
                <Text className={styles.priceSpecies}>{price.species}</Text>
                <Text className={classnames(styles.priceTrend, trendClass[price.trend])}>
                  {trendText[price.trend]}
                </Text>
              </View>
              <View className={styles.priceMainRow}>
                <Text className={styles.priceAvg}>
                  ¥{price.avgPrice}<Text className={styles.priceAvgUnit}>/kg</Text>
                </Text>
                <Text className={classnames(
                  styles.priceChange,
                  price.trend === 'up' && styles.priceChangeUp,
                  price.trend === 'down' && styles.priceChangeDown
                )}>
                  {price.changeRate > 0 ? '+' : ''}{price.changeRate}%
                </Text>
              </View>
              <View className={styles.priceRange}>
                <View className={styles.priceRangeItem}>
                  <Text className={styles.priceRangeLabel}>最高价</Text>
                  <Text className={styles.priceRangeValue}>¥{price.highPrice}/kg</Text>
                </View>
                <View className={styles.priceRangeItem}>
                  <Text className={styles.priceRangeLabel}>最低价</Text>
                  <Text className={styles.priceRangeValue}>¥{price.lowPrice}/kg</Text>
                </View>
              </View>
              <Text className={styles.priceUpdateTime}>更新于 {price.updateTime}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className={styles.publishBtn} onClick={() => {
        console.info('[Market] 发布行情价格');
        Taro.showToast({ title: '发布行情价格', icon: 'none' });
      }}>
        <Text className={styles.publishBtnText}>发布行情</Text>
      </View>
    </View>
  );
};

export default MarketPage;
