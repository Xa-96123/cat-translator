const { getHistory, getCount, formatRelativeTime } = require('../../utils/history')

Page({
  data: {
    statusBarHeight: 20,
    userName: 'Mochi 的铲屎官',
    userId: '882910',
    history: [],
    count: 0,
    streak: 14
  },

  onLoad() {
    const sys = wx.getSystemInfoSync()
    this.setData({ statusBarHeight: sys.statusBarHeight || 20 })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    const raw = getHistory()
    const history = raw.slice(0, 5).map((item) => ({
      ...item,
      timeText: formatRelativeTime(item.time),
      tag: (item.tags && item.tags[0]) || 'Curious'
    }))
    if (!history.length) {
      this.setData({
        history: [
          {
            id: 1,
            timeText: '10 分钟前',
            tag: 'Hungry',
            meow: 'Meow-ow-ow...',
            zh: '我要吃饭，现在就要！'
          },
          {
            id: 2,
            timeText: '2 小时前',
            tag: 'Happy',
            meow: 'Prrr-rrrt?',
            zh: '见到你真开心，来摸摸我。'
          }
        ],
        count: getCount() || 128
      })
      return
    }
    this.setData({ history, count: getCount() })
  },

  onMore() {
    wx.showToast({ title: '更多历史稍后接入', icon: 'none' })
  },

  onMenu(e) {
    const name = e.currentTarget.dataset.name
    wx.showToast({ title: name, icon: 'none' })
  }
})
