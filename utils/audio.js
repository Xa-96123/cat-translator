const SOUND_MAP = require('./sounds')

let current = null

function destroyCurrent() {
  if (!current) return
  try {
    current.stop()
  } catch (e) {}
  try {
    current.destroy()
  } catch (e) {}
  current = null
}

/**
 * Play a local or temp audio file.
 * @param {string} src
 * @param {{ onPlay?: Function, onEnded?: Function, onError?: Function }} handlers
 */
function play(src, handlers = {}) {
  destroyCurrent()
  const audio = wx.createInnerAudioContext()
  current = audio
  audio.src = src
  audio.obeyMuteSwitch = false
  audio.volume = 1

  audio.onPlay(() => {
    if (handlers.onPlay) handlers.onPlay()
  })
  audio.onEnded(() => {
    if (handlers.onEnded) handlers.onEnded()
    if (current === audio) {
      audio.destroy()
      current = null
    }
  })
  audio.onStop(() => {
    if (handlers.onEnded) handlers.onEnded()
  })
  audio.onError((err) => {
    console.error('audio play error', err)
    if (handlers.onError) handlers.onError(err)
    if (handlers.onEnded) handlers.onEnded()
    if (current === audio) {
      try {
        audio.destroy()
      } catch (e) {}
      current = null
    }
  })

  audio.play()
  return audio
}

function stop() {
  destroyCurrent()
}

function normalizeKey(key) {
  const k = (key || '').toLowerCase()
  const alias = {
    playful: 'play',
    greeting: 'greet',
    curious: 'default',
    cool: 'default',
    demanding: 'hungry',
    isolation: 'angry',
    brushing: 'happy',
    food: 'hungry'
  }
  return alias[k] || k
}

/**
 * Resolve a real CatMeows clip path for a mood key.
 * Randomly picks among available variants.
 */
function soundPath(key) {
  const k = normalizeKey(key)
  const list = SOUND_MAP[k] || SOUND_MAP.default || []
  if (!list.length) return '/assets/audio/default.wav'
  const idx = Math.floor(Math.random() * list.length)
  return list[idx]
}

/**
 * All clip paths for a mood (for library preview cycling).
 */
function soundList(key) {
  const k = normalizeKey(key)
  return SOUND_MAP[k] || SOUND_MAP.default || []
}

module.exports = {
  play,
  stop,
  soundPath,
  soundList,
  SOUND_MAP
}
