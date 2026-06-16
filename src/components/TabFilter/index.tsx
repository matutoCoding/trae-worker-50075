import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface TabFilterProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
}

const TabFilter: React.FC<TabFilterProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <View className={styles.tabFilter}>
      {tabs.map((tab, index) => (
        <Text
          key={tab}
          className={classnames(styles.tabItem, activeTab === index && styles.tabItemActive)}
          onClick={() => onTabChange(index)}
        >
          {tab}
        </Text>
      ))}
    </View>
  );
};

export default TabFilter;
