App({
  onLaunch() {
    const history = wx.getStorageSync('translationHistory')
    if (!history) {
      wx.setStorageSync('translationHistory', [])
    }
  },
  globalData: {
    appName: '猫语翻译器',
    userName: 'Mochi 的铲屎官',
    userId: '882910'
  }
})
