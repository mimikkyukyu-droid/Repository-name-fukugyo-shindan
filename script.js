'use strict';

/* =============================================
   質問データ  scores: [コツコツ, SNS, スキル, 物販, AI]
   ============================================= */
const QUESTIONS = [
  {
    emoji: '⏰',
    text: '1日の中で、自分だけの自由に使える時間はどのくらいありますか？',
    choices: [
      { text: 'スキマ時間程度（30分くらい）',  s: [2, 0, 0, 1, 0] },
      { text: '1時間くらいは確保できる',        s: [1, 1, 1, 0, 0] },
      { text: '2時間以上ゆっくり使える',         s: [0, 1, 2, 0, 1] },
      { text: '日によってバラバラ',              s: [1, 0, 0, 2, 1] },
    ],
  },
  {
    emoji: '📱',
    text: 'スマホやパソコンの操作は得意ですか？',
    choices: [
      { text: 'あまり得意じゃない…',     s: [2, 0, 0, 1, 0] },
      { text: '普通に使える',             s: [1, 1, 1, 1, 0] },
      { text: '結構得意！',               s: [0, 1, 2, 0, 2] },
      { text: 'SNSをよく使っている',      s: [0, 3, 1, 0, 0] },
    ],
  },
  {
    emoji: '💰',
    text: '副業を始めるとしたら、何を一番大切にしたいですか？',
    choices: [
      { text: 'とにかく確実に稼ぎたい',              s: [2, 0, 1, 1, 0] },
      { text: '好きなこと・得意なことを活かしたい',  s: [0, 2, 2, 0, 0] },
      { text: '将来性のあることに挑戦したい',        s: [0, 0, 1, 0, 3] },
      { text: 'フリマやお買い物の延長でやりたい',    s: [0, 0, 0, 3, 0] },
    ],
  },
  {
    emoji: '💬',
    text: '自分の経験や気持ちを人に伝えたり、発信したりするのは好きですか？',
    choices: [
      { text: '苦手…あまりやりたくない',  s: [2, 0, 0, 1, 1] },
      { text: '仲のいい人になら話せる',   s: [1, 1, 1, 0, 0] },
      { text: 'SNSで発信してみたい！',    s: [0, 3, 0, 0, 1] },
      { text: '誰かに教えることが大好き', s: [0, 1, 3, 0, 0] },
    ],
  },
  {
    emoji: '⭐',
    text: '今、自分の得意なことやスキルはありますか？',
    choices: [
      { text: '特にない（これから探したい）',       s: [2, 0, 0, 1, 1] },
      { text: '料理・育児・家事が得意',             s: [0, 2, 1, 1, 0] },
      { text: '以前の仕事で使ったスキルがある',     s: [0, 0, 3, 0, 1] },
      { text: 'ネット通販・物の目利きが得意',       s: [0, 0, 0, 3, 0] },
    ],
  },
  {
    emoji: '🎯',
    text: 'コツコツ続ける作業と短期集中の作業、どちらが向いていますか？',
    choices: [
      { text: 'コツコツ派！地道な作業が好き', s: [3, 0, 1, 0, 0] },
      { text: '短期集中型',                   s: [0, 1, 1, 2, 0] },
      { text: 'クリエイティブなことが好き',   s: [0, 2, 2, 0, 0] },
      { text: 'どちらも苦手…',               s: [0, 0, 0, 1, 2] },
    ],
  },
  {
    emoji: '🤖',
    text: 'AIや新しいツールへの興味はありますか？',
    choices: [
      { text: 'あまり興味がない',      s: [1, 1, 0, 1, 0] },
      { text: '少し気になる程度',      s: [1, 1, 1, 0, 1] },
      { text: 'ぜひ使ってみたい！',    s: [0, 0, 1, 0, 3] },
      { text: 'すでに使っている',      s: [0, 0, 1, 0, 4] },
    ],
  },
];

/* =============================================
   結果タイプ定義
   ============================================= */
const TYPES = [
  {
    emoji: '📝',
    shortName: 'コツコツ在宅',
    name: 'コツコツ在宅ワーク型',
    catch: '地道でも確実に稼ぐ、堅実派ママ！',
    desc: '確実性を大切にする、まじめで堅実なタイプです。データ入力・文字起こし・アンケートモニターなど、決められた作業をコツコツこなす副業がぴったり。難しいスキルは不要で、スキマ時間から無理なく始められます。',
    steps: [
      'クラウドワークス・シュフティに登録してみる',
      'まずアンケート回答や簡単なタスクから挑戦する',
      '慣れてきたら文字起こし・データ入力に挑戦',
      '月1〜3万円を目標にコツコツ継続する',
    ],
    tools: ['クラウドワークス', 'シュフティ', 'ランサーズ', 'マクロミル'],
  },
  {
    emoji: '📸',
    shortName: 'SNS・ブログ',
    name: 'SNS発信・アフィリエイト型',
    catch: '日常の発信がそのまま収入になる！',
    desc: '発信力があり、自分の生活や経験を人に伝えるのが得意なタイプです。育児・料理・節約など、毎日の暮らしをSNSやブログで発信してアフィリエイト収入を得られます。好きなことを続けながら稼げるのが最大の魅力です。',
    steps: [
      'Instagram・アメブロ・noteのどれかを始める',
      '得意テーマ（料理・育児・節約など）を1つ決める',
      'ASPサービスに登録してアフィリエイトを試す',
      '継続的な発信でフォロワーを少しずつ増やす',
    ],
    tools: ['Instagram', 'アメブロ', 'note', 'もしもアフィリエイト'],
  },
  {
    emoji: '💎',
    shortName: 'スキル販売',
    name: 'スキル販売型',
    catch: 'あなたのスキルや経験が商品になる！',
    desc: '今持っているスキルや知識・経験を活かして稼ぐのに向いています。元の仕事のスキル・料理・英語・育児相談など、「普通のこと」と思っていることが他の人には価値あるサービスになります。',
    steps: [
      'ココナラ・ストアカにプロフィールを登録する',
      '自分の得意・経験をサービスとして出品する',
      '最初は低価格に設定してレビューを集める',
      '口コミが増えたら値上げして本格的に展開する',
    ],
    tools: ['ココナラ', 'ストアカ', 'ランサーズ', 'Zoom'],
  },
  {
    emoji: '🛍️',
    shortName: '物販・せどり',
    name: '物販・せどり型',
    catch: '買い物好きが最強の武器になる！',
    desc: '物の価値を見極める目があり、ネット通販やフリマが得意なタイプです。メルカリでの不用品販売から始め、慣れたら仕入れて転売（せどり）にも挑戦できます。日常のお買い物の延長線上で稼げるのが魅力です。',
    steps: [
      'まず自宅の不用品をメルカリに出品してみる',
      '売れやすい商品・ジャンルをリサーチする',
      'リサイクルショップで小さな仕入れを試す',
      'Amazon出品も視野に入れてスケールアップする',
    ],
    tools: ['メルカリ', 'ラクマ', 'Amazon', 'ヤフオク'],
  },
  {
    emoji: '🤖',
    shortName: 'AI活用',
    name: 'AI活用副業型',
    catch: '最新ツールを使いこなして未来を先取り！',
    desc: '新しいものへの好奇心があり、最新のAIツールを使いこなせるタイプです。ChatGPTなどを活用したライティング・画像生成・業務効率化など、今最も注目されている副業分野で活躍できます。将来性も抜群です！',
    steps: [
      'ChatGPTを無料プランから使いこなす練習をする',
      'AIを使ったブログ記事・SNS投稿の作成を試す',
      'noteやランサーズでAI活用の仕事を受ける',
      'AI画像生成・ツール紹介発信にも挑戦してみる',
    ],
    tools: ['ChatGPT', 'Claude', 'Canva AI', 'note'],
  },
];

const LABELS = ['A', 'B', 'C', 'D'];

/* =============================================
   状態管理
   ============================================= */
let state = { q: 0, scores: [0, 0, 0, 0, 0] };

const $ = id => document.getElementById(id);

/* =============================================
   画面切替
   ============================================= */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =============================================
   進捗更新
   ============================================= */
function updateProgress() {
  const pct = Math.round((state.q / QUESTIONS.length) * 100);
  $('progress-fill').style.width = pct + '%';
  $('q-num').textContent = state.q + 1;
  $('q-pct').textContent = pct + '%';
}

/* =============================================
   質問レンダリング
   ============================================= */
function renderQuestion() {
  const q = QUESTIONS[state.q];
  updateProgress();

  const card = $('q-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';

  $('q-emoji').textContent = q.emoji;
  $('q-text').textContent = q.text;

  const choicesEl = $('q-choices');
  choicesEl.innerHTML = '';
  q.choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.setAttribute('type', 'button');
    btn.innerHTML = `<span class="choice-label">${LABELS[i]}</span>${c.text}`;
    btn.addEventListener('click', () => onChoose(i, btn));
    choicesEl.appendChild(btn);
  });
}

/* =============================================
   選択肢クリック
   ============================================= */
function onChoose(idx, btn) {
  // スコア加算
  QUESTIONS[state.q].choices[idx].s.forEach((v, i) => { state.scores[i] += v; });

  // ビジュアルフィードバック
  btn.classList.add('picked');
  $('q-choices').querySelectorAll('.choice').forEach(b => { b.disabled = true; });

  setTimeout(() => {
    state.q++;
    if (state.q < QUESTIONS.length) {
      renderQuestion();
    } else {
      $('progress-fill').style.width = '100%';
      $('q-num').textContent = QUESTIONS.length;
      $('q-pct').textContent = '100%';
      setTimeout(showResult, 420);
    }
  }, 380);
}

/* =============================================
   結果表示
   ============================================= */
function showResult() {
  const sc = state.scores;
  const maxScore = Math.max(...sc);
  const winIdx = sc.indexOf(maxScore);
  const t = TYPES[winIdx];

  $('result-emoji').textContent = t.emoji;
  $('result-name').textContent  = t.name;
  $('result-catch').textContent = t.catch;
  $('result-desc').textContent  = t.desc;

  // ステップリスト
  const stepsEl = $('result-steps');
  stepsEl.innerHTML = '';
  t.steps.forEach((step, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="step-num">${i + 1}</span>${step}`;
    stepsEl.appendChild(li);
  });

  // ツールタグ
  const toolsEl = $('result-tools');
  toolsEl.innerHTML = '';
  t.tools.forEach(tool => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tool;
    toolsEl.appendChild(span);
  });

  // スコアチャート（幅0→アニメーション）
  const chartEl = $('score-chart');
  chartEl.innerHTML = '';
  TYPES.forEach((type, i) => {
    const pct = maxScore > 0 ? Math.round((sc[i] / maxScore) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'chart-row';
    row.innerHTML = `
      <span class="chart-label">${type.shortName}</span>
      <div class="chart-track">
        <div class="chart-bar ${i === winIdx ? 'is-top' : 'is-other'}"
             data-pct="${pct}" style="width:0%"></div>
      </div>
      <span class="chart-pct">${pct}%</span>
    `;
    chartEl.appendChild(row);
  });

  showScreen('result-screen');

  // バーアニメーション開始
  setTimeout(() => {
    document.querySelectorAll('.chart-bar').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 350);
}

/* =============================================
   リセット
   ============================================= */
function startQuiz() {
  state = { q: 0, scores: [0, 0, 0, 0, 0] };
  showScreen('question-screen');
  renderQuestion();
}

/* =============================================
   イベント登録
   ============================================= */
$('start-btn').addEventListener('click', startQuiz);
$('retry-btn').addEventListener('click', startQuiz);
