const { translateByMood, translateByText, translateVoice } = require('../../utils/translator')
const { addHistory } = require('../../utils/history')
Page({
  data: {
    statusBarHeight: 20,
    recording: false,
    inputText: '',
    hint: '主子现在是什么心情？录下它的声音试试看吧！',
    moods: ['想吃饭 🍖', '想玩耍 🎾', '不爽 💢', '打招呼 👋']
  },

  onLoad() {
    const sys = wx.getSystemInfoSync()
    this.setData({ statusBarHeight: sys.statusBarHeight || 20 })
    this._recorder = wx.getRecorderManager()
    this._recordPath = ''
    this._pendingEnd = false

    this._recorder.onStart(() => {
      this.setData({ recording: true, hint: '正在倾听主子的喵喵语…' })
    })

    this._recorder.onStop((res) => {
      this._recordPath = res.tempFilePath || ''
      this.setData({ recording: false, hint: '翻译完成！听听主子说了什么～' })
      const result = translateVoice()
      result.recordPath = this._recordPath
      this.goResult(result)
    })

    this._recorder.onError((err) => {
      console.error('recorder error', err)
      this.setData({ recording: false, hint: '录音失败，已用模拟喵声翻译' })
      wx.showToast({ title: '请允许麦克风权限', icon: 'none' })
      const result = translateVoice()
      this.goResult(result)
    })
  },

  onHide() {
    if (this.data.recording) {
      try {
        this._recorder.stop()
      } catch (e) {}
    }
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onSettings() {
    wx.showToast({ title: '设置稍后接入', icon: 'none' })
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  goResult(result) {
    addHistory({
      meow: result.meow,
      zh: result.zh,
      en: result.en,
      tags: result.tags,
      sound: result.sound
    })
    const q = encodeURIComponent(JSON.stringify(result))
    wx.navigateTo({ url: `/pages/result/result?data=${q}` })
  },

  ensureRecordAuth() {
    return new Promise((resolve) => {
      wx.getSetting({
        success: (res) => {
          if (res.authSetting['scope.record']) {
            resolve(true)
            return
          }
          wx.authorize({
            scope: 'scope.record',
            success: () => resolve(true),
            fail: () => {
              wx.showModal({
                title: '需要麦克风权限',
                content: '翻译猫语需要录音，请在设置中开启麦克风权限',
                confirmText: '去设置',
                success: (m) => {
                  if (m.confirm) wx.openSetting()
                }
              })
              resolve(false)
            }
          })
        },
        fail: () => resolve(false)
      })
    })
  },

  async onRecordStart() {
    wx.vibrateShort({ type: 'light' })
    const ok = await this.ensureRecordAuth()
    if (!ok) return
    this.setData({ recording: true, hint: '正在倾听主子的喵喵语…' })
    this._recorder.start({
      duration: 10000,
      sampleRate: 16000,
      numberOfChannels: 1,
      encodeBitRate: 48000,
      format: 'mp3'
    })
  },

  onRecordEnd() {
    if (!this.data.recording) return
    try {
      this._recorder.stop()
    } catch (e) {
      this.setData({ recording: false })
      this.goResult(translateVoice())
    }
  },

  onSend() {
    const text = (this.data.inputText || '').trim()
    if (!text) {
      wx.showToast({ title: '先说点什么吧', icon: 'none' })
      return
    }
    const result = translateByText(text)
    this.setData({ inputText: '' })
    this.goResult(result)
  },

  onMoodTap(e) {
    const mood = e.currentTarget.dataset.mood
    const key = mood.replace(/\s.*/, '')
    this.goResult(translateByMood(key))
  }
})
