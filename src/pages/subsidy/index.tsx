import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const SubsidyPage = () => {
  return (
    <View className={styles.subsidyPage}>
      <Text className={styles.placeholderIcon}>⛽</Text>
      <Text className={styles.placeholderTitle}>油补登记</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default SubsidyPage;
