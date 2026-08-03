const KEY = 'translationHistory'
const COUNT_KEY = 'translationCount'

function getHistory() {
  return wx.getStorageSync(KEY) || []
}

function addHistory(item) {
  const list = getHistory()
  const entry = Object.assign(
    {
      id: Date.now(),
      time: Date.now()
    },
    item
  )
  list.unshift(entry)
  wx.setStorageSync(KEY, list.slice(0, 50))
  const count = (wx.getStorageSync(COUNT_KEY) || 0) + 1
  wx.setStorageSync(COUNT_KEY, count)
  return entry
}

function getCount() {
  return wx.getStorageSync(COUNT_KEY) || 0
}

function formatRelativeTime(ts) {
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return '刚刚'
  if (mins < 60) return `${mins} 分钟前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} 小时前`
  const days = Math.floor(hours / 24)
  return `${days} 天前`
}

module.exports = {
  getHistory,
  addHistory,
  getCount,
  formatRelativeTime
}
