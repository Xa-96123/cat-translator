const audio = require('../../utils/audio')

Page({
  data: {
    statusBarHeight: 20,
    activeMood: 'Happy',
    moods: ['Happy', 'Hungry', 'Sleepy', 'Playful'],
    sounds: [
      { id: 1, title: '饿了', en: 'Hungry', icon: '🍽️', tone: 'primary', mood: 'Hungry', sound: 'hungry' },
      { id: 2, title: '开心', en: 'Happy', icon: '❤️', tone: 'tertiary', mood: 'Happy', sound: 'happy' },
      { id: 3, title: '生气', en: 'Angry', icon: '⚠️', tone: 'error', mood: 'Playful', sound: 'angry' },
      { id: 4, title: '撒娇', en: 'Coquettish', icon: '⭐', tone: 'primary', mood: 'Happy', sound: 'coquettish' },
      { id: 5, title: '打招呼', en: 'Greeting', icon: '👋', tone: 'secondary', mood: 'Playful', sound: 'greet' },
      { id: 6, title: '想睡觉', en: 'Sleepy', icon: '🌙', tone: 'tertiary', mood: 'Sleepy', sound: 'sleepy' }
    ],
    filtered: [],
    playingId: 0
  },

  onLoad() {
    const sys = wx.getSystemInfoSync()
    this.setData({
      statusBarHeight: sys.statusBarHeight || 20,
      filtered: this.data.sounds
    })
  },

  onUnload() {
    audio.stop()
  },

  onHide() {
    audio.stop()
    this.setData({ playingId: 0 })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  onMoodTap(e) {
    const mood = e.currentTarget.dataset.mood
    this.setData({ activeMood: mood })
  },

  onPlay(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.sounds.find((s) => s.id === id)
    if (!item) return

    if (this.data.playingId === id) {
      audio.stop()
      this.setData({ playingId: 0 })
      return
    }

    wx.vibrateShort({ type: 'light' })
    this.setData({ playingId: id })
    audio.play(audio.soundPath(item.sound), {
      onEnded: () => {
        if (this.data.playingId === id) this.setData({ playingId: 0 })
      },
      onError: () => {
        this.setData({ playingId: 0 })
        wx.showToast({ title: '播放失败', icon: 'none' })
      }
    })
  },

  onStartLearn() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
