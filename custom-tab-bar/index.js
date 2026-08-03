Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '首页', icon: '🏠', selectedIcon: '🏠' },
      { pagePath: '/pages/library/library', text: '词库', icon: '📚', selectedIcon: '📚' },
      { pagePath: '/pages/profile/profile', text: '我的', icon: '😺', selectedIcon: '😺' }
    ]
  },
  methods: {
    onSwitch(e) {
      const { path, index } = e.currentTarget.dataset
      wx.switchTab({ url: path })
      this.setData({ selected: index })
    }
  }
})
