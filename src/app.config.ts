export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/trade/index',
    'pages/settle/index',
    'pages/market/index',
    'pages/register/index',
    'pages/queue/index',
    'pages/receipt/index',
    'pages/subsidy/index',
    'pages/inspection/index',
    'pages/flow/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0F6CBD',
    navigationBarTitleText: '渔港码头',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909c',
    selectedColor: '#0F6CBD',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页'
      },
      {
        pagePath: 'pages/trade/index',
        text: '过磅交易'
      },
      {
        pagePath: 'pages/settle/index',
        text: '结算管理'
      },
      {
        pagePath: 'pages/market/index',
        text: '行情中心'
      }
    ]
  }
})
