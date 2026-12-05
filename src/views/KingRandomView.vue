<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const lanes = ['对抗路', '打野', '中路', '发育路', '游走'];
const rareHeroes = ['武则天', '嬴政', '韩信', '艾琳'];
const heroes = [
  '廉颇', '小乔', '赵云', '墨子', '妲己',
  '嬴政', '孙尚香', '鲁班七号', '庄周', '刘禅',
  '高渐离', '阿轲', '钟无艳', '孙膑', '扁鹊',
  '孙悟空', '心魔六耳', '白起', '芈月', '吕布',
  '周瑜', '夏侯惇', '甄姬', '曹操', '典韦',
  '宫本武藏', '李白', '马可波罗', '狄仁杰', '达摩',
  '项羽', '武则天', '老夫子', '关羽', '貂蝉',
  '安琪拉', '程咬金', '露娜', '姜子牙', '刘邦',
  '韩信', '王昭君', '兰陵王', '花木兰', '张良',
  '不知火舞', '娜可露露', '橘右京', '亚瑟', '牛魔',
  '后羿', '刘备', '张飞', '李元芳', '虞姬',
  '钟馗', '杨戬', '雅典娜', '蔡文姬', '太乙真人',
  '哪吒', '诸葛亮', '黄忠', '大乔', '东皇太一',
  '干将莫邪', '鬼谷子', '铠', '百里守约', '百里玄策',
  '苏烈', '梦奇', '女娲', '明世隐', '公孙离',
  '杨玉环', '裴擒虎', '弈星', '狂铁', '米莱狄',
  '元歌', '孙策', '司马懿', '盾山', '伽罗',
  '沈梦溪', '李信', '上官婉儿', '嫦娥', '猪八戒',
  '盘古', '瑶', '云中君', '曜', '马超',
  '西施', '鲁班大师', '蒙犽', '镜', '蒙恬',
  '阿古朵', '夏洛特', '澜', '司空震', '艾琳',
  '云缨', '金蝉', '暃', '桑启', '戈娅',
  '海月', '赵怀真', '莱西奥', '姬小满', '亚连',
  '朵莉亚', '海诺', '敖隐', '大司命', '元流之子（法师）',
  '元流之子（坦克）', '少司缘', '影', '苍', '空空儿',
  '元流之子（射手）', '孙权', '蚩奼', '元流之子（辅助）', '大禹',
  '元流之子（刺客）', '卢雅那', '王维', '刀锋宝贝'
];

const shuffle = (items) => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
};

const createLineup = (excludeRare = false) => {
  const heroPool = [...new Set(heroes)].filter((hero) => !excludeRare || !rareHeroes.includes(hero));
  const shuffledHeroes = shuffle(heroPool).slice(0, 10);
  const redLanes = shuffle(lanes);
  const blueLanes = shuffle(lanes);

  return Array.from({ length: 5 }, (_, index) => ({
    floor: 5 - index,
    red: { hero: shuffledHeroes[index], lane: redLanes[index] },
    blue: { hero: shuffledHeroes[index + 5], lane: blueLanes[index] }
  }));
};

const excludeRare = ref(false);
const lineup = ref(createLineup(excludeRare.value));
const rollCount = ref(1);

const reroll = () => {
  lineup.value = createLineup(excludeRare.value);
  rollCount.value += 1;
};

const toggleRareFilter = () => {
  reroll();
};
</script>

<template>
  <main class="random-page">
    <header class="page-header">
      <button class="back-button" type="button" @click="router.push('/apps')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6M9 12h12" /></svg>
        应用中心
      </button>
      <div class="title-block">
        <span class="eyebrow">王者荣耀 · 娱乐玩法</span>
        <h1>峡谷五层楼</h1>
        <p>楼层、分路、英雄，全交给随机数。</p>
      </div>
      <div class="roll-count"><span class="live-dot"></span> 已随机 {{ rollCount }} 次</div>
    </header>

    <div class="option-bar">
      <label class="rare-option">
        <input v-model="excludeRare" type="checkbox" @change="toggleRareFilter" />
        <span class="option-copy"><strong>排除少见英雄</strong><small>武则天、嬴政、韩信、艾琳</small></span>
      </label>
    </div>

    <section class="match-board" aria-label="红蓝双方随机阵容">
      <div class="team-headings">
        <div class="team-heading red-heading"><span class="team-mark">红</span><div><strong>红方</strong><small>赤焰战队</small></div></div>
        <div class="board-caption"><span>楼层配置</span><strong>5F — 1F</strong></div>
        <div class="team-heading blue-heading"><span class="team-mark">蓝</span><div><strong>蓝方</strong><small>苍穹战队</small></div></div>
      </div>

      <div class="floor-list">
        <article v-for="(floor, index) in lineup" :key="`${rollCount}-${floor.floor}`" class="floor-row" :style="{ '--row-index': index }">
          <div class="player red-player">
            <span class="hero-seal">{{ floor.red.hero.slice(0, 1) }}</span>
            <div class="player-info"><strong>{{ floor.red.hero }}</strong><span>随机英雄</span></div>
            <span class="lane-tag">{{ floor.red.lane }}</span>
          </div>
          <div class="floor-label"><strong>{{ floor.floor }}</strong><span>楼</span></div>
          <div class="player blue-player">
            <span class="hero-seal">{{ floor.blue.hero.slice(0, 1) }}</span>
            <div class="player-info"><strong>{{ floor.blue.hero }}</strong><span>随机英雄</span></div>
            <span class="lane-tag">{{ floor.blue.lane }}</span>
          </div>
        </article>
      </div>

      <footer class="board-footer">
        <span>双方分路各不重复 · 双方英雄不重复</span>
        <button class="reroll-button" type="button" @click="reroll">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></svg>
          再随机一次
        </button>
      </footer>
    </section>

    <div class="floor-key" aria-label="楼层说明">
      <span><b>05</b> 顶楼</span><i></i><span>每层一名队员</span><i></i><span><b>01</b> 一楼</span>
    </div>
  </main>
</template>

<style scoped>
.random-page {
  --ink: #202a30;
  --muted: #78838a;
  --red: #d84c43;
  --blue: #3478b7;
  max-width: 1000px;
  margin: 0 auto;
  padding: 28px 24px 64px;
  color: var(--ink);
}

.page-header { position: relative; margin-bottom: 30px; text-align: center; }
.back-button {
  position: absolute;
  top: 4px;
  left: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  border: 1px solid #dce2df;
  border-radius: 6px;
  color: #536168;
  background: #fff;
  font: inherit;
  cursor: pointer;
}
.back-button svg, .reroll-button svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.title-block { padding-top: 8px; }
.eyebrow { color: #53836f; font-size: 12px; font-weight: 800; letter-spacing: 1.4px; }
h1 { margin: 6px 0 4px; font-size: 34px; line-height: 1.2; }
.title-block p { margin: 0; color: var(--muted); font-size: 14px; }
.roll-count { position: absolute; top: 12px; right: 0; display: flex; align-items: center; gap: 8px; color: #68757b; font-size: 12px; }
.live-dot { width: 8px; height: 8px; border-radius: 50%; background: #79b99a; box-shadow: 0 0 0 3px #e2f1e8; }

.option-bar { display: flex; justify-content: flex-end; margin: -12px 0 12px; }
.rare-option { display: inline-flex; align-items: center; gap: 9px; cursor: pointer; }
.rare-option input { width: 16px; height: 16px; margin: 0; accent-color: #286d52; }
.option-copy strong, .option-copy small { display: block; }
.option-copy strong { color: #43564d; font-size: 12px; }
.option-copy small { margin-top: 2px; color: #89938e; font-size: 10px; }

.match-board { overflow: hidden; border: 1px solid #dce3df; border-radius: 10px; background: #fff; box-shadow: 0 12px 36px rgba(37, 59, 49, .08); }
.team-headings { display: grid; grid-template-columns: 1fr 92px 1fr; align-items: center; min-height: 82px; padding: 0 24px; border-bottom: 1px solid #e8edeb; background: #f7faf8; }
.team-heading { display: flex; align-items: center; gap: 11px; }
.team-heading strong, .team-heading small { display: block; }
.team-heading strong { font-size: 16px; }
.team-heading small { margin-top: 3px; color: var(--muted); font-size: 11px; }
.team-mark { display: grid; width: 36px; height: 36px; place-items: center; border-radius: 8px; color: #fff; font-size: 15px; font-weight: 800; }
.red-heading .team-mark { background: var(--red); }
.blue-heading .team-mark { background: var(--blue); }
.blue-heading { justify-content: flex-end; text-align: right; }
.board-caption { text-align: center; color: #7d8988; font-size: 10px; }
.board-caption strong { display: block; margin-top: 3px; color: #4c5d58; font-size: 12px; }

.floor-list { padding: 10px 24px; }
.floor-row { display: grid; grid-template-columns: 1fr 92px 1fr; align-items: stretch; min-height: 82px; border-bottom: 1px solid #edf0ee; animation: floor-in .35s both; animation-delay: calc(var(--row-index) * 45ms); }
.floor-row:last-child { border-bottom: 0; }
.player { display: flex; min-width: 0; align-items: center; gap: 12px; padding: 12px 16px; }
.red-player { border-left: 3px solid #e88c84; }
.blue-player { border-right: 3px solid #80add3; }
.hero-seal { display: grid; flex: 0 0 38px; width: 38px; height: 38px; place-items: center; border: 1px solid #e1e6e3; border-radius: 50%; background: #f4f7f5; color: #52635c; font-size: 17px; font-weight: 800; }
.red-player .hero-seal { border-color: #f0d7d4; background: #fff5f3; color: #bd4d44; }
.blue-player .hero-seal { border-color: #d4e2ed; background: #f1f7fc; color: #3678ad; }
.player-info { min-width: 0; flex: 1; }
.player-info strong, .player-info span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.player-info strong { font-size: 15px; }
.player-info span { margin-top: 4px; color: #929b9b; font-size: 10px; }
.lane-tag { flex: 0 0 auto; padding: 5px 9px; border: 1px solid #e2e8e4; border-radius: 4px; color: #53645c; background: #f8faf9; font-size: 11px; }
.blue-player .lane-tag { order: 0; }
.floor-label { display: flex; align-items: center; justify-content: center; gap: 3px; color: #9aa5a0; }
.floor-label strong { color: #43564d; font-size: 24px; font-variant-numeric: tabular-nums; }
.floor-label span { align-self: center; margin-top: 7px; font-size: 11px; }
.blue-player { flex-direction: row; }
.board-footer { display: flex; min-height: 70px; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 24px; border-top: 1px solid #e8edeb; background: #f7faf8; }
.board-footer > span { color: #788581; font-size: 12px; }
.reroll-button { display: inline-flex; min-height: 42px; align-items: center; justify-content: center; gap: 9px; padding: 0 18px; border: 0; border-radius: 6px; color: #fff; background: #286d52; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; transition: background .18s, transform .18s; }
.reroll-button:hover { transform: translateY(-1px); background: #205a43; }
.reroll-button:active { transform: translateY(0); }
.floor-key { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 19px 0; color: #89938e; font-size: 11px; }
.floor-key b { margin-right: 4px; color: #537465; font-variant-numeric: tabular-nums; }
.floor-key i { width: 3px; height: 3px; border-radius: 50%; background: #b6c0bb; }

@keyframes floor-in { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 680px) {
  .random-page { padding: 18px 12px 40px; }
  .page-header { margin-bottom: 22px; padding-top: 48px; }
  .option-bar { margin: -7px 0 10px; }
  .back-button { top: 0; }
  .roll-count { top: 9px; }
  h1 { font-size: 29px; }
  .team-headings { grid-template-columns: 1fr 56px 1fr; min-height: 70px; padding: 0 12px; }
  .team-mark { width: 30px; height: 30px; }
  .team-heading { gap: 7px; }
  .team-heading strong { font-size: 14px; }
  .team-heading small { font-size: 10px; }
  .floor-list { padding: 6px 10px; }
  .floor-row { grid-template-columns: minmax(0, 1fr) 36px minmax(0, 1fr); min-height: 76px; }
  .player { gap: 7px; padding: 10px 7px; }
  .hero-seal { flex-basis: 30px; width: 30px; height: 30px; font-size: 14px; }
  .player-info strong { font-size: 13px; }
  .player-info span { font-size: 9px; }
  .lane-tag { padding: 4px 5px; font-size: 10px; }
  .floor-label strong { font-size: 20px; }
  .board-footer { padding: 12px; }
  .board-footer > span { max-width: 130px; line-height: 1.5; }
  .reroll-button { padding: 0 12px; }
}

@media (max-width: 390px) {
  .team-headings { grid-template-columns: 1fr 42px 1fr; padding: 0 8px; }
  .player { gap: 5px; padding-right: 4px; padding-left: 4px; }
  .hero-seal { flex-basis: 26px; width: 26px; height: 26px; }
  .player-info strong { font-size: 12px; }
  .lane-tag { padding: 4px; font-size: 9px; }
  .floor-row { grid-template-columns: minmax(0, 1fr) 30px minmax(0, 1fr); }
}
</style>