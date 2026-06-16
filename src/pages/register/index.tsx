import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const RegisterPage = () => {
  return (
    <View className={styles.registerPage}>
      <Text className={styles.placeholderIcon}>🚢</Text>
      <Text className={styles.placeholderTitle}>渔船登记</Text>
      <Text className={styles.placeholderDesc}>功能正在开发中...</Text>
    </View>
  );
};

export default RegisterPage;
