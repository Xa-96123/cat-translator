const PHRASES = {
  hungry: [
    { zh: '我很饿，快给我罐罐！', en: "I'm hungry, give me canned food now!", meow: 'Meow-ow-ow...', tags: ['Hungry', 'Demanding'], sound: 'hungry' },
    { zh: '饭碗见底了，铲屎官快行动！', en: 'Bowl empty. Human, move!', meow: 'Mrrp-meow!', tags: ['Hungry'], sound: 'hungry' }
  ],
  play: [
    { zh: '快来陪我玩毛线球！', en: 'Come play yarn ball with me!', meow: 'Mrrrow?', tags: ['Playful'], sound: 'play' },
    { zh: '追我啊，笨蛋人类～', en: 'Chase me, silly human~', meow: 'Nyaa~', tags: ['Playful', 'Happy'], sound: 'play' }
  ],
  angry: [
    { zh: '不许摸我肚子，哼！', en: "Don't touch my belly, hmph!", meow: 'Hiss!', tags: ['Angry'], sound: 'angry' },
    { zh: '你迟到了，本喵很不爽。', en: "You're late. I'm not amused.", meow: 'Meeeow!', tags: ['Angry', 'Demanding'], sound: 'angry' }
  ],
  greet: [
    { zh: '你回来啦，快摸摸我。', en: "You're home! Pet me now.", meow: 'Prrr-rrrt?', tags: ['Happy', 'Greeting'], sound: 'greet' },
    { zh: '嗨，今天也要伺候本喵哦。', en: 'Hi. Serve me well today.', meow: 'Mew!', tags: ['Greeting'], sound: 'greet' }
  ],
  happy: [
    { zh: '见到你真开心，来摸摸我。', en: 'So happy to see you. Pet me.', meow: 'Prrr~', tags: ['Happy'], sound: 'happy' },
    { zh: '晒太阳好舒服，你也来吧。', en: 'Sunbathing feels great. Join me.', meow: 'Mrrp...', tags: ['Happy', 'Sleepy'], sound: 'happy' }
  ],
  sleepy: [
    { zh: '困了……别吵我睡觉。', en: "Sleepy... don't wake me.", meow: 'Mrr...', tags: ['Sleepy'], sound: 'sleepy' },
    { zh: '找个你腿上的位置，我要打盹。', en: 'Lending me your lap for a nap.', meow: 'Prrrt', tags: ['Sleepy', 'Happy'], sound: 'sleepy' }
  ],
  default: [
    { zh: '本喵正在思考宇宙的奥秘。', en: 'Contemplating the universe.', meow: 'Mew?', tags: ['Curious'], sound: 'default' },
    { zh: '你说的我听懂了，但不想理你。', en: 'I heard you. Ignoring on purpose.', meow: 'Meh.', tags: ['Cool'], sound: 'default' }
  ]
}

const MOOD_MAP = {
  '想吃饭': 'hungry',
  '想玩耍': 'play',
  '不爽': 'angry',
  '打招呼': 'greet',
  Hungry: 'hungry',
  Happy: 'happy',
  Sleepy: 'sleepy',
  Playful: 'play'
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function translateByMood(mood) {
  const key = MOOD_MAP[mood] || mood || 'default'
  const bucket = PHRASES[key] || PHRASES.default
  return Object.assign({ mood: key }, pick(bucket))
}

function translateByText(text) {
  const t = (text || '').toLowerCase()
  if (/饿|饭|罐|吃|hungry|food/.test(t)) return translateByMood('hungry')
  if (/玩|球|play/.test(t)) return translateByMood('play')
  if (/气|烦|不爽|angry/.test(t)) return translateByMood('angry')
  if (/嗨|你好|招呼|hello|hi/.test(t)) return translateByMood('greet')
  if (/睡|困|sleepy/.test(t)) return translateByMood('sleepy')
  if (/开心|爱|happy/.test(t)) return translateByMood('happy')
  return translateByMood('default')
}

function translateVoice() {
  const keys = ['hungry', 'play', 'angry', 'greet', 'happy', 'sleepy']
  return translateByMood(pick(keys))
}

module.exports = {
  translateByMood,
  translateByText,
  translateVoice,
  PHRASES,
  MOOD_MAP
}
