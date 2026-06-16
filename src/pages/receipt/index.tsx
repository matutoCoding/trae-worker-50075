import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const ReceiptPage = () => {
  return (
    <View className={styles.receiptPage}>
      <Text className={styles.placeholderIcon}>📋</Text>
      <Text className={styles.placeholderTitle}>过秤单据</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default ReceiptPage;
