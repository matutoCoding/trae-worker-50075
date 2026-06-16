import React from 'react';
import { View, Text } from '@tarojs/components';
import { HomeStat } from '@/types/index';
import styles from './index.module.scss';

interface StatCardProps {
  stat: HomeStat;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  return (
    <View className={styles.statCard}>
      <Text className={styles.statValue} style={{ color: stat.color }}>
        {stat.value}
      </Text>
      <Text className={styles.statUnit}>{stat.unit}</Text>
      <Text className={styles.statLabel}>{stat.label}</Text>
    </View>
  );
};

export default StatCard;
