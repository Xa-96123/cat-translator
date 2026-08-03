const audio = require('../../utils/audio')

Page({
  data: {
    result: {
      zh: '我很饿，快给我罐罐！',
      en: "I'm hungry, give me canned food now!",
      meow: 'Meow-ow-ow...',
      tags: ['Hungry', 'Demanding'],
      sound: 'hungry',
      recordPath: ''
    },
    playing: false,
    playingSource: '',
    bars: [32, 48, 64, 24, 56, 40, 64, 32, 48]
  },

  onLoad(query) {
    if (query.data) {
      try {
        const result = JSON.parse(decodeURIComponent(query.data))
        this.setData({ result })
      } catch (e) {}
    }
    // Auto-play translation meow when result opens
    setTimeout(() => this.onPlay(), 350)
  },

  onUnload() {
    audio.stop()
  },

  onHide() {
    this.stopPlay()
  },

  stopPlay() {
    audio.stop()
    this.setData({ playing: false, playingSource: '' })
  },

  playSrc(src, source) {
    if (this.data.playing && this.data.playingSource === source) {
      this.stopPlay()
      return
    }
    this.setData({ playing: true, playingSource: source })
    audio.play(src, {
      onEnded: () => {
        this.setData({ playing: false, playingSource: '' })
      },
      onError: () => {
        this.setData({ playing: false, playingSource: '' })
        wx.showToast({ title: '播放失败', icon: 'none' })
      }
    })
  },

  onPlay() {
    const key = this.data.result.sound || (this.data.result.tags && this.data.result.tags[0]) || 'default'
    this.playSrc(audio.soundPath(key), 'meow')
  },

  onPlayRecord() {
    const path = this.data.result.recordPath
    if (!path) {
      wx.showToast({ title: '没有原声录音', icon: 'none' })
      return
    }
    this.playSrc(path, 'record')
  },

  onShare() {
    wx.showToast({ title: '点击右上角分享', icon: 'none' })
  },

  onSave() {
    const saved = wx.getStorageSync('savedSounds') || []
    saved.unshift({
      id: Date.now(),
      ...this.data.result
    })
    wx.setStorageSync('savedSounds', saved.slice(0, 30))
    wx.showToast({ title: '已收藏到词库', icon: 'success' })
  },

  onShareAppMessage() {
    return {
      title: `猫语翻译：${this.data.result.zh}`,
      path: '/pages/index/index'
    }
  }
})
