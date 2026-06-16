import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const InspectionPage = () => {
  return (
    <View className={styles.inspectionPage}>
      <Text className={styles.placeholderIcon}>✅</Text>
      <Text className={styles.placeholderTitle}>质量抽检</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default InspectionPage;
