import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const FlowPage = () => {
  return (
    <View className={styles.flowPage}>
      <Text className={styles.placeholderIcon}>📊</Text>
      <Text className={styles.placeholderTitle}>交易流水</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default FlowPage;
