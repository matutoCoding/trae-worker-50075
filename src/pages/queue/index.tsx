import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const QueuePage = () => {
  return (
    <View className={styles.queuePage}>
      <Text className={styles.placeholderIcon}>⚓</Text>
      <Text className={styles.placeholderTitle}>靠港排队</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default QueuePage;
