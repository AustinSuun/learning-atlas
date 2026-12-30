import { useState, type ComponentType, type KeyboardEvent } from 'react'
import './languages.css'

type Card = [text: string, clue: string]
type Scene = {
  label: string
  prompt: string
  steps: Card[]
  extra: Card
  explanation: string
  question?: boolean
}
type Deck = {
  lang: 'en' | 'ja' | 'ru' | 'de' | 'fr' | 'es'
  rule: string
  scenes: Scene[]
}

const english: Deck = {
  lang: 'en',
  rule: '先说谁，再说动作，最后放动作指向的人或物。',
  scenes: [
    {
      label: '操场',
      prompt: '小安在追本。小安叫 Ann，本叫 Ben。',
      steps: [
        ['Ann', '先找跑在后面、主动追人的小安。'],
        ['chases', '现在要说她做什么。找表示“追赶”的动作词。'],
        ['Ben', '最后说被追的人，他叫本。'],
      ],
      extra: ['helps', 'helps 表示帮助。操场上两人在追跑，找表示追赶的词。'],
      explanation: 'Ann 是追人的小安，Ben 是她追的人。把两个人名交换，追人的就成了本。',
    },
    {
      label: '画室',
      prompt: '米娅给一只猫画像。画画的人叫 Mia。',
      steps: [
        ['Mia', '先说拿画笔的人，她叫米娅。'],
        ['draws', '拿着画笔做什么？找表示“画”的词。'],
        ['a cat', '最后放画上的动物，猫是 cat。'],
      ],
      extra: ['a dog', 'a dog 是一只小狗。这张画上是一只猫。'],
      explanation: 'Mia 拿着画笔，draws 说她在画，a cat 说她画的是什么。',
    },
    {
      label: '午餐',
      prompt: '午餐时，我吃一个苹果。',
      steps: [
        ['I', '这是在说自己。用表示“我”的词开头。'],
        ['eat', '人已经有了，接下来要说“吃”这个动作。'],
        ['an apple', '最后放吃的东西。apple 是苹果。'],
      ],
      extra: ['drink', 'drink 是喝。这里要说吃一个苹果，用表示“吃”的动词。'],
      explanation: 'I 说谁在吃，eat 说动作，an apple 是吃的东西。an 和 apple 一起放在动作后。',
    },
    {
      label: '球场',
      prompt: '本把球传给小安。请先说传球的人，再说动作、球和接球的人。',
      steps: [
        ['Ben', '传球的人是本，先放他的名字。'],
        ['passes', '主语后要说动作。passes 表示传递。'],
        ['the ball', '传的是什么？先把球放在动作后。'],
        ['to Ann', '最后用 to 加名字告诉大家球传给谁。'],
      ],
      extra: ['to Mia', 'to Mia 表示传给米娅。接球的是小安，找带 Ann 的词卡。'],
      explanation: 'Ben 是传球的人。passes 后先放 the ball，再用 to Ann 交代接球的人。',
    },
  ],
}

const japanese: Deck = {
  lang: 'ja',
  rule: '从地点开始拼。先判断句尾说的是“有”还是“做”。',
  scenes: [
    {
      label: '找人',
      prompt: '教室里有老师。教室读 きょうしつ。',
      steps: [
        ['教室', '先放地点“教室”。'],
        ['に', '只说明某人在这里，地点后用表示所在的助词。'],
        ['先生が', '教室里有谁？先生（せんせい）指老师。'],
        ['います', '老师是人，句尾用表示人或动物存在的词。'],
      ],
      extra: ['で', 'で 在这里适合说明活动场所。这句只说老师在教室里，地点后用 に。'],
      explanation: 'います 说明人在某处。教室に 是地点，先生が 指出在场的人。',
    },
    {
      label: '画画',
      prompt: '在教室里画画。絵（え）指图画。',
      steps: [
        ['教室', '先说在哪里画画，找到“教室”。'],
        ['で', '画画是一项活动。用助词标出做这件事的场所。'],
        ['絵を', '画的内容放在动作前，找带 を 的图画词卡。'],
        ['描きます', '最后放表示画画的动作，读 かきます。'],
      ],
      extra: ['に', '这次要说画画的活动在哪里进行。表示活动场所要用 で。'],
      explanation: '同样在教室里，句尾换成描きます，就在说画画这项活动，地点后用 で。',
    },
    {
      label: '钥匙',
      prompt: '桌子上有一把钥匙。机の上（つくえのうえ）是桌子上。',
      steps: [
        ['机の上', '先把整个地点“桌子上”放进句子。'],
        ['に', '只说明东西在哪里，找与 あります 配合的地点助词。'],
        ['かぎが', '桌上有什么？かぎ 是钥匙。'],
        ['あります', '钥匙是物品，句尾要表示物品存在。'],
      ],
      extra: ['で', '钥匙放在桌上，这里只说明它的位置。用 に 给 あります 标出地点。'],
      explanation: 'かぎがあります 说有钥匙，机の上に 补上了具体位置。物品存在时也能用 に。',
    },
    {
      label: '游泳',
      prompt: '在游泳池游泳。プール 是游泳池。',
      steps: [
        ['プール', '用游泳池开头。中间的长音符 ー 也要读出来。'],
        ['で', '想一想，游泳池是这项运动发生的场所，应选哪个助词？'],
        ['泳ぎます', '让表示游泳的动作收尾，读 およぎます。'],
      ],
      extra: ['に', '只说人在泳池里可以用 に います。这句交代在哪里游泳，地点后用 で。'],
      explanation: '泳ぎます 是游泳。プールで 把泳池标作活动场所，日语里可以省去语境中已知的主语。',
    },
  ],
}

const russian: Deck = {
  lang: 'ru',
  rule: '用人称开头，地点放在最后。分清已经在那儿，还是正往那儿去。',
  scenes: [
    {
      label: '出门',
      prompt: '我正步行去学校。шко́ла 是学校。',
      steps: [
        ['Я', '先用 Я 表示说话的“我”。'],
        ['иду́', '现在还在路上。иду́ 表示我正步行前往。'],
        ['в', '要引出目的地，先放介词 в。'],
        ['шко́лу', '回答 Куда́（往哪里去），地点是终点，词尾要用 -у。'],
      ],
      extra: ['шко́ле', 'в шко́ле 表示在学校里。你正往学校去，目的地要用第四格 -у。'],
      explanation: 'иду́ 说明正在走，в шко́лу 说明目的地。这句话没有说已经到校。',
    },
    {
      label: '到校',
      prompt: '给家人报平安，说“我在学校里”。',
      steps: [
        ['Я', '用“我”开头，告诉家人谁到了。'],
        ['в', '现在说人在某处，在地点名词前放介词。'],
        ['шко́ле', '这次回答 Где（在哪里）。学校要换成第六格，词尾是 -е。'],
      ],
      extra: ['шко́лу', 'в шко́лу 表示往学校去。现在已经在校内，改用第六格 -е。'],
      explanation: 'Я в шко́ле. 表示我人在学校里。俄语中这样说明当前位置，可以直接接地点短语。',
    },
    {
      label: '借书',
      prompt: '我们正步行去图书馆。библиоте́ка 是图书馆。',
      steps: [
        ['Мы', '同行的人不止一个，用 Мы 表示我们。'],
        ['идём', '先交代行走的动作，идём 表示我们正在走。'],
        ['в', '在要去的场馆前放介词 в。'],
        ['библиоте́ку', '图书馆是终点。把 библиоте́ка 最后的 -а 换成 -у。'],
      ],
      extra: ['библиоте́ке', 'в библиоте́ке 说的是在馆内。这次我们还在路上，终点用 -у。'],
      explanation: 'Мы идём 说明我们正在走，в библиоте́ку 回答去往哪里。换了地点，仍要看它是不是终点。',
    },
    {
      label: '馆内',
      prompt: '我们在图书馆里阅读。чита́ем 表示我们在读。',
      steps: [
        ['Мы', '按题意从“我们”开始。'],
        ['чита́ем', '接着说我们在做什么，找表示阅读的动词。'],
        ['в', '引出阅读的场所，先选地点介词。'],
        ['библиоте́ке', '读书已经在馆内进行，找词尾为 -е 的地点形式。'],
      ],
      extra: ['библиоте́ку', '句里虽然有动作，图书馆却是读书的场所。回答 Где 时要用 -е。'],
      explanation: 'чита́ем 是正在做的事。в библиоте́ке 是活动地点，用第六格。判断格要看地点的作用。',
    },
  ],
}

const german: Deck = {
  lang: 'de',
  rule: '把整段时间放到句首，按“时间、变位动词、主语、其余内容”改写。',
  scenes: [
    {
      label: '练琴',
      prompt: '我今天弹钢琴。把 Heute（今天）放到 Ich spiele Klavier. 前面并调整语序。',
      steps: [
        ['Heute', '题目要突出今天，先选 Heute。'],
        ['spiele', '时间已经占了第一位，紧接着放与 ich 配合的变位动词。'],
        ['ich', '谁弹琴？现在补上第一人称单数。'],
        ['Klavier', '末尾放乐器，Klavier 是钢琴。'],
      ],
      extra: ['spielen', 'spielen 是原形。动作由 ich 完成，主句的动词要变成 spiele。'],
      explanation: 'Heute 是第一个成分，spiele 是第二个。ich 移到动词后，主语仍然是“我”。',
    },
    {
      label: '社团',
      prompt: '我们星期五学习德语。把 Am Freitag 加到 Wir lernen Deutsch. 的句首。',
      steps: [
        ['Am Freitag', '把表示星期五的两个词作为一整块放在开头。'],
        ['lernen', '整个时间短语只占一个位置。下一块是与 wir 配合的动词。'],
        ['wir', '变位动词后放表示“我们”的主语。'],
        ['Deutsch', '最后说学习的语言。'],
      ],
      extra: ['lernt', 'lernt 可以跟 er 搭配。本句主语是 wir，要用 lernen。'],
      explanation: 'Am Freitag 有两个单词，却合起来只占一个成分。lernen 排在第二个成分的位置。',
    },
    {
      label: '早餐',
      prompt: '你早晨喝茶。用 Am Morgen 开头改写 Du trinkst Tee.',
      steps: [
        ['Am Morgen', '先把“早晨”这一整段移到句首。'],
        ['trinkst', '主语 du 不变，动词仍须保留 -st，紧接时间短语。'],
        ['du', '动作词之后放这位熟悉的听者。'],
        ['Tee', '最后放喝的东西。Tee 表示茶。'],
      ],
      extra: ['trinke', 'trinke 和 ich 配合。这里要对一位熟悉的人说“你喝”，应保留 -st。'],
      explanation: '时间提到句首，trinkst 与 du 的配合不变。句末的 Tee 仍是喝的东西。',
    },
    {
      label: '晚饭',
      prompt: '她今晚做汤。请用 Heute Abend 开头改写 Sie kocht Suppe.',
      steps: [
        ['Heute Abend', '把表示今晚的两个词一起放到开头。'],
        ['kocht', '时间后紧跟谓语。“她”是第三人称单数，选 -t 结尾的形式。'],
        ['sie', '现在补上“她”。这个代词到了句中，用小写开头。'],
        ['Suppe', '最后放食物。Suppe 是汤。'],
      ],
      extra: ['kochen', '本句的 sie 指一位女性。kochen 配复数“她们”时才合适，这里选 kocht。'],
      explanation: 'Heute Abend 占第一位，kocht 占第二位。sie 在句中小写，kocht 也提示主语是单数。',
    },
  ],
}

const french: Deck = {
  lang: 'fr',
  rule: '把肯定句改成完整的书面否定句。找到动词，再看它的开头。',
  scenes: [
    {
      label: '问路',
      prompt: 'Je parle anglais. 我说英语。改成“我不说英语”。',
      steps: [
        ['Je', '先保留原来的主语“我”。'],
        ['ne', 'parle 从辅音 p 开始，放在它前面的否定词要写完整。'],
        ['parle', '把变位动词“说”放在两个否定词之间。'],
        ['pas', '先把动词夹好，再放语言名称。'],
        ['anglais', '最后补上所说的语言，anglais 是英语。'],
      ],
      extra: ['n’', 'n’ 用在元音或哑音 h 前。parle 的 p 是辅音，这里保留 ne。'],
      explanation: 'ne 和 pas 分别紧靠 parle 的前后。anglais 是语言名称，留在 pas 后。',
    },
    {
      label: '饮食',
      prompt: 'J’aime le thé. 我喜欢茶。改成“我不喜欢茶”。',
      steps: [
        ['Je', '加了否定词后，主语后面紧接的是 n，先把 J’ 还原成 Je。'],
        ['n’', 'aime 从元音开始，前面的 ne 要省去 e，保留撇号。'],
        ['aime', '让表示喜欢的动词紧接撇号。'],
        ['pas', '先放否定的后半部分，再说饮品。'],
        ['le thé', '把饮品名称和冠词一起接到最后。'],
      ],
      extra: ['ne', 'aime 以元音开头，完整的 ne 在这里要缩成 n’，和动词连写。'],
      explanation: 'J’aime 改为 Je n’aime pas。主语恢复 Je，撇号移到 n 后，n’ 和 aime 之间不留空格。',
    },
    {
      label: '出行',
      prompt: 'Nous prenons le train. 我们坐火车。改成“我们不坐火车”。',
      steps: [
        ['Nous', '先找表示“我们”的主语。'],
        ['ne', 'prenons 以辅音 p 开头，不触发省音。'],
        ['prenons', '把变位动词放在否定词中间。'],
        ['pas', '用 pas 紧接 prenons，完成否定。'],
        ['le train', '把交通工具 le train 放在否定结构后。'],
      ],
      extra: ['n’', '检查的是动词开头的 p。这个辅音前应写 ne。'],
      explanation: 'ne 和 pas 包围 prenons。le train 整体放在后面，表示不乘火车。',
    },
    {
      label: '住处',
      prompt: 'Elle habite ici. 她住在这里。改成“她不住在这里”。habiter 的 h 是哑音。',
      steps: [
        ['Elle', '主语仍是“她”。'],
        ['n’', 'habite 的 h 是哑音，和动词开头是元音时一样要省音。'],
        ['habite', '把表示居住的动词接在撇号后。'],
        ['pas', '否定的后半部分要紧跟动词。'],
        ['ici', '最后补上地点“这里”。'],
      ],
      extra: ['ne', 'habite 开头的 h 是哑音。ne 要省去 e，再用撇号连接动词。'],
      explanation: '这里写 n’habite，中间没有空格。pas 紧跟变位动词，地点 ici 留在最后。',
    },
  ],
}

const spanish: Deck = {
  lang: 'es',
  rule: '先选谁喜欢，再看喜欢的事物是一个、多个，还是一项活动。',
  scenes: [
    {
      label: '音乐',
      prompt: '我喜欢音乐。la música 表示音乐。',
      steps: [
        ['Me', '喜欢音乐的是说话人自己，用 Me 开头。'],
        ['gusta', '看喜欢的事物。la música 在这里是单数。'],
        ['la música', '音乐是让人喜欢的事物，把它连同冠词一起放在最后。'],
      ],
      extra: ['gustan', 'gustan 配多个事物。la música 这个短语是单数，应该配 gusta。'],
      explanation: 'Me 指明谁喜欢，单数的 la música 决定用 gusta。música 上的重音符号也要保留。',
    },
    {
      label: '读书',
      prompt: '问一位熟悉的朋友“你喜欢漫画书吗？”los cómics 是漫画书。',
      steps: [
        ['Te', '在问眼前的一位朋友，句首用 Te。'],
        ['gustan', '看后面的 los cómics。冠词和名词都提示复数。'],
        ['los cómics', '最后放朋友可能喜欢的那些漫画书。'],
      ],
      extra: ['gusta', '听者只有一个，漫画书却是复数。决定动词形式的是 los cómics，选 gustan。'],
      explanation: 'Te 指听者，los cómics 要求用 gustan。直接问句首尾各有一个问号。',
      question: true,
    },
    {
      label: '跳舞',
      prompt: '问朋友“你喜欢跳舞吗？”bailar 是跳舞。',
      steps: [
        ['Te', '用表示对方的 Te 开头。'],
        ['gusta', '跳舞是一项活动。后面接一个动词原形时常用单数。'],
        ['bailar', '最后放跳舞这项活动，保留动词原形。'],
      ],
      extra: ['gustan', '即使有很多人一起跳舞，bailar 在句中也是一项活动，配 gusta。'],
      explanation: 'bailar 以原形出现，表示“跳舞”这件事，所以用 gusta。问别人喜不喜欢时，开头用 Te。',
      question: true,
    },
    {
      label: '动物',
      prompt: '我喜欢猫。请用复数 los gatos 表示猫。',
      steps: [
        ['Me', '要说的是自己的喜好，先找“我”。'],
        ['gustan', '喜欢的对象是复数的猫，选带 -n 的动词形式。'],
        ['los gatos', '最后放表示猫的复数短语。'],
      ],
      extra: ['gusta', 'Me 表示喜欢的人是我，动词仍要跟复数 los gatos 配合。'],
      explanation: 'Me 表示“我”。喜欢的对象变为 los gatos，动词也跟着变成 gustan。',
    },
  ],
}

// 只记录已拼对的词卡数。选错时保留原句，再根据下一张卡的线索给出反馈。
function sentence(deck: Deck, scene: Scene, length: number) {
  const words = scene.steps.slice(0, length).map(([word]) => word)
  const text = words.join(deck.lang === 'ja' ? '' : ' ').replaceAll('’ ', '’')
  const end = scene.question ? '?' : deck.lang === 'ja' ? '。' : '.'
  return (scene.question ? '¿' : '') + text + (length === scene.steps.length ? end : '')
}

// 同一轮里各情境的词卡位置固定，切换回来仍可用原来的数字键。
const layouts = [
  [2, 0, 4, 1, 5, 3], [1, 3, 5, 0, 4, 2], [3, 1, 0, 5, 4, 2], [4, 0, 2, 5, 3, 1],
]

function PhrasePractice({ deck }: { deck: Deck }) {
  const [active, setActive] = useState(0)
  const [counts, setCounts] = useState(() => deck.scenes.map(() => 0))
  const [round, setRound] = useState(0)
  const [mistake, setMistake] = useState<string>()
  const [hint, setHint] = useState(false)
  const scene = deck.scenes[active]
  const count = counts[active]
  const done = count === scene.steps.length
  const finished = deck.scenes.filter((s, i) => counts[i] === s.steps.length).length
  const complete = finished === deck.scenes.length
  const cards = [...scene.steps, scene.extra]
  const bank = layouts[(active + round) % layouts.length].filter(i => i < cards.length).map(i => cards[i])
  const phrase = sentence(deck, scene, count)
  const clue = scene.steps[count]?.[1]
  const feedback = done ? scene.explanation
    : mistake ? (mistake === scene.extra[0] ? scene.extra[1] : '这张词卡稍后再用。' + clue)
    : hint ? clue
    : '按顺序点词卡。再点已选词可回退。'

  function clearMessage() {
    setMistake(undefined)
    setHint(false)
  }

  function moveTo(index: number) {
    setActive(index)
    clearMessage()
  }

  function update(length: number) {
    setCounts(previous => previous.map((value, i) => i === active ? length : value))
    clearMessage()
  }

  function pick(word: string) {
    const position = scene.steps.findIndex(([text]) => word === text)
    if (position >= 0 && position < count) {
      update(position)
    } else if (!done && position === count) {
      update(count + 1)
    } else if (!done) {
      setMistake(word)
      setHint(false)
    }
  }

  function next() {
    if (complete) {
      setCounts(deck.scenes.map(() => 0))
      setRound(r => r + 1)
      moveTo(0)
      return
    }
    // 跳过已经完成的情境，允许学生自己选择练习顺序。
    for (let i = 1; i <= deck.scenes.length; i++) {
      const index = (active + i) % deck.scenes.length
      if (counts[index] < deck.scenes[index].steps.length) {
        moveTo(index)
        return
      }
    }
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || event.nativeEvent.isComposing) return
    if (event.key === 'Backspace' && count > 0) {
      event.preventDefault()
      update(count - 1)
    } else if (/^[1-6]$/.test(event.key)) {
      const card = bank[Number(event.key) - 1]
      if (card) {
        event.preventDefault()
        pick(card[0])
      }
    }
  }

  return <div className="phrase-lab" role="group" aria-label="选词拼句" onKeyDown={keyboard}>
    <div className="ph-heading">
      <strong>选词拼句</strong>
      <span>已完成 {finished} / {deck.scenes.length} 句</span>
    </div>
    <div className="ph-scenes" role="group" aria-label="切换情境">
      {deck.scenes.map((s, i) => {
        const solved = counts[i] === s.steps.length
        return <button key={s.label} type="button" aria-pressed={active === i}
          aria-label={s.label + (solved ? '，已完成' : '')} onClick={() => moveTo(i)}>
          {s.label}{solved && <span aria-hidden="true"> ✓</span>}
        </button>
      })}
    </div>
    <div className="ph-task" aria-live="polite" aria-atomic="true">
      <strong>{scene.prompt}</strong>
      <div>{deck.rule}</div>
    </div>
    <div className={'ph-sentence' + (done ? ' is-complete' : '')}>
      <div>
        {count ? <span lang={deck.lang}>{phrase}</span> : <span className="ph-empty">选一张词卡开始</span>}
        {!done && <i aria-hidden="true"/>}
      </div>
      <small aria-label={'已拼 ' + count + ' 张，共 ' + scene.steps.length + ' 张'}>{count} / {scene.steps.length}</small>
    </div>
    <div className="ph-cards" role="group" aria-label="词卡">
      {bank.map(([word], i) => {
        const step = scene.steps.findIndex(([text]) => text === word)
        const picked = step >= 0 && step < count
        return <button type="button" key={word} aria-pressed={picked} aria-keyshortcuts={String(i + 1)}
          aria-label={word + (picked ? '，从这个词重拼' : '')}
          disabled={done && !picked} className={mistake === word ? 'is-mistake' : ''}
          onClick={() => pick(word)}>
          <kbd aria-hidden="true">{i + 1}</kbd>
          <span lang={deck.lang}>{word}</span>
        </button>
      })}
    </div>
    <div className={'ph-note' + (done ? ' is-complete' : mistake ? ' is-mistake' : '')}
      role="status" aria-atomic="true">
      {count > 0 && <span className="ph-readout" lang={deck.lang}>{phrase} </span>}
      {done ? <strong>{complete ? '全部拼对了。' : '拼对了。'}</strong>
        : mistake ? <strong>再试一张。</strong> : hint ? <strong>下一步提示。</strong> : null}
      {feedback}
    </div>
    <div className="ph-actions">
      <button type="button" onClick={() => update(count - 1)} disabled={!count}>撤回</button>
      <button type="button" onClick={() => update(0)} disabled={!count && !mistake && !hint}>重拼本句</button>
      {done
        ? <button type="button" className="ph-next" onClick={next}>{complete ? '再练一轮' : '下一句'}</button>
        : <button type="button" onClick={() => { setHint(!hint); setMistake(undefined) }}
          aria-pressed={hint}>{hint ? '收起提示' : '看提示'}</button>}
    </div>
    <div className="ph-shortcuts">键盘焦点在练习内时，按数字选卡，按退格键撤回。</div>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'english-order': () => <PhrasePractice deck={english}/>,
  'japanese-site': () => <PhrasePractice deck={japanese}/>,
  'russian-direction': () => <PhrasePractice deck={russian}/>,
  'german-v-two': () => <PhrasePractice deck={german}/>,
  'french-no': () => <PhrasePractice deck={french}/>,
  'spanish-like': () => <PhrasePractice deck={spanish}/>,
}
