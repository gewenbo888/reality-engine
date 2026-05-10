const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const html = document.documentElement;
const langBtn = $('#lang-btn'), themeBtn = $('#theme-btn');
const sLang = localStorage.getItem('re-lang') || 'en';
const sTheme = localStorage.getItem('re-theme') || 'dark';
html.setAttribute('data-lang', sLang); html.setAttribute('data-theme', sTheme);
langBtn.textContent = sLang === 'en' ? 'EN' : '中';
langBtn.addEventListener('click', () => { const n = html.getAttribute('data-lang') === 'en' ? 'zh' : 'en'; html.setAttribute('data-lang', n); localStorage.setItem('re-lang', n); langBtn.textContent = n === 'en' ? 'EN' : '中'; renderStack(); });
themeBtn.addEventListener('click', () => { const n = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; html.setAttribute('data-theme', n); localStorage.setItem('re-theme', n); });

// hero — globe + signal grid
$('#hero-viz').innerHTML = `<svg viewBox="0 0 540 540" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="rb"><feGaussianBlur stdDeviation="2"/></filter></defs>
  <circle cx="270" cy="270" r="200" fill="none" stroke="var(--signal)" stroke-width="1" opacity="0.25"/>
  ${[160, 120, 80, 40].map(r => `<circle cx="270" cy="270" r="${r}" fill="none" stroke="var(--signal)" stroke-opacity="0.18"/>`).join('')}
  ${[20, 50, 80, 110, 140, 170, 200].map(r => `<ellipse cx="270" cy="270" rx="${r}" ry="200" fill="none" stroke="var(--signal)" stroke-opacity="0.12"/>`).join('')}
  ${[20, 50, 80, 110, 140, 170, 200].map(r => `<ellipse cx="270" cy="270" rx="200" ry="${r}" fill="none" stroke="var(--signal)" stroke-opacity="0.12"/>`).join('')}
  ${(() => { const cols = ['#ffb04d','#5fbf99','#a87aff','#ff7bbf','#5fe3a1','#ffd06a']; let out = ''; for (let i = 0; i < 14; i++) { const a = Math.random() * 2 * Math.PI; const r = 60 + Math.random() * 140; const x = 270 + r * Math.cos(a); const y = 270 + r * Math.sin(a); const c = cols[i % cols.length]; out += `<circle cx="${x}" cy="${y}" r="3" fill="${c}" opacity="0.95"/><circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity="0.25" filter="url(#rb)"/>`; } return out; })()}
  <circle cx="270" cy="270" r="200" fill="none" stroke="var(--signal)" stroke-width="2"/>
  <text x="270" y="500" text-anchor="middle" font-family="Geist Mono" font-size="11" fill="var(--muted)" letter-spacing="3">REALITY ENGINE · 6 LANES</text>
</svg>`;

// lanes
const lanes = [
  { id: 'geo', en_n: 'Geopolitics', zh_n: '地缘政治', en_c: 'days–years', zh_c: '日—年', en_d: 'state-on-state coordination, alliance reshuffles, treaty failures, sanction regimes.', zh_d: '国家对国家的协调、联盟重组、条约失败、制裁体系。' },
  { id: 'econ', en_n: 'Economics', zh_n: '经济', en_c: 'months–years', zh_c: '月—年', en_d: 'capital flows, productivity regimes, trade balances, currency standards.', zh_d: '资本流动、生产率制度、贸易平衡、货币标准。' },
  { id: 'tech', en_n: 'Technology', zh_n: '技术', en_c: 'months–decade', zh_c: '月—十年', en_d: 'capability frontiers, deployment gradients, infrastructure rollouts, regulatory adaptation.', zh_d: '能力前沿、部署梯度、基础设施推出、监管适应。' },
  { id: 'soc', en_n: 'Society', zh_n: '社会', en_c: 'years–decades', zh_c: '年—十年', en_d: 'demographic shifts, family-formation rates, migration, public-trust regimes.', zh_d: '人口结构变化、家庭组建率、移民、公众信任制度。' },
  { id: 'climate', en_n: 'Climate', zh_n: '气候', en_c: 'decades', zh_c: '十年', en_d: 'temperature, water, food-yield, habitability gradients. The slowest lane and the binding constraint.', zh_d: '气温、水、粮食产量、可居住性梯度。最慢车道，是约束性约束。' },
  { id: 'info', en_n: 'Information', zh_n: '信息', en_c: 'minutes–months', zh_c: '分钟—月', en_d: 'narrative formation, attention regimes, platform-mediated belief, AI-mediated discourse.', zh_d: '叙事形成、注意力制度、平台中介的信念、AI 中介的话语。' },
];

function renderLanes() {
  $('#lanes-grid').innerHTML = lanes.map(l => `
    <div class="card" data-l="${l.id}">
      <div class="card-tag">${l.id} · <span lang="en">${l.en_c}</span><span lang="zh">${l.zh_c}</span></div>
      <h3><span lang="en">${l.en_n}</span><span lang="zh">${l.zh_n}</span></h3>
      <p><span lang="en">${l.en_d}</span><span lang="zh">${l.zh_d}</span></p>
    </div>`).join('');
}
renderLanes();

// stack viz
function renderStack() {
  const lang = html.getAttribute('data-lang');
  // bottom = slow (climate), top = fast (info)
  const order = ['climate','soc','econ','geo','tech','info'];
  const cols = { climate: '#5fe3a1', soc: '#ff7bbf', econ: '#5fbf99', geo: '#ffb04d', tech: '#a87aff', info: '#ffd06a' };
  const W = 880, H = 360, lh = 50, gap = 6;
  const startY = H - 30 - order.length * (lh + gap);
  let out = '';
  order.forEach((id, i) => {
    const l = lanes.find(x => x.id === id);
    const y = startY + i * (lh + gap);
    out += `<rect x="40" y="${y}" width="${W - 80}" height="${lh}" rx="6" fill="${cols[id]}" opacity="${0.2 + i*0.05}" stroke="${cols[id]}" stroke-opacity="0.7"/>
      <text x="60" y="${y + lh/2 + 4}" font-family="Geist" font-size="15" font-weight="600" fill="${cols[id]}">${lang === 'en' ? l.en_n : l.zh_n}</text>
      <text x="${W - 60}" y="${y + lh/2 + 4}" text-anchor="end" font-family="Geist Mono" font-size="11" fill="var(--muted)" letter-spacing="1">${lang === 'en' ? l.en_c : l.zh_c}</text>
      <text x="200" y="${y + lh/2 + 4}" font-family="Sora" font-size="13" fill="var(--text)">${lang === 'en' ? l.en_d : l.zh_d}</text>`;
  });
  // arrows showing coupling
  for (let i = 0; i < order.length - 1; i++) {
    const y1 = startY + i * (lh + gap);
    const y2 = startY + (i+1) * (lh + gap) + lh;
    out += `<line x1="${W - 32}" y1="${y1 + lh/2}" x2="${W - 32}" y2="${y2 - lh/2}" stroke="var(--signal)" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.6"/>`;
  }
  out += `<text x="${W - 28}" y="${startY - 6}" font-family="Geist Mono" font-size="10" fill="var(--signal)" letter-spacing="1">↑ FAST CLOCK</text>
    <text x="${W - 28}" y="${H - 8}" font-family="Geist Mono" font-size="10" fill="var(--signal)" letter-spacing="1">↓ BINDING CONSTRAINT</text>`;
  $('#stack-svg').innerHTML = out;
}
renderStack();

// scenario gen
const drivers = {
  ai: { en_t: 'AI capability acceleration', zh_t: 'AI 能力加速', en_c: 'capability frontiers expand faster than deployment can absorb; productivity gains uneven; labour-market dislocation concentrated in cognitive work.', zh_c: '能力前沿扩张快于部署能吸收的速度；生产率增益不均；劳动力市场错位集中于认知工作。' },
  energy: { en_t: 'Energy regime change', zh_t: '能源制度变更', en_c: 'a step-change in dominant energy source (e.g. solar+storage tipping, fusion, geothermal scale); industrial geography reorganises within 10–15 years.', zh_c: '主导能源的阶跃变化（如光伏+储能临界、聚变、地热规模化）；工业地理在 10–15 年内重组。' },
  demographic: { en_t: 'Demographic inversion', zh_t: '人口结构倒置', en_c: 'fertility below replacement compounds for a third decade; the burden of past assumptions about growth becomes binding in pension, real estate, and labour.', zh_c: '低于更替水平的生育率连续第三个十年复利；关于增长的旧假设之负担在养老金、房地产与劳动力上变得约束性。' },
  conflict: { en_t: 'State-on-state conflict', zh_t: '国家间冲突', en_c: 'a major-power confrontation enters a kinetic or quasi-kinetic phase; supply chains reroute; nuclear thresholds are tested in rhetoric.', zh_c: '一场大国对抗进入动能或准动能阶段；供应链改道；核门槛在修辞中被试探。' },
  capital: { en_t: 'Capital-flow rebalancing', zh_t: '资本流动再平衡', en_c: 'a major reserve currency loses share faster than expected; private-credit and gold absorb part of the gap; sovereign debt sustainability questioned.', zh_c: '某主要储备货币的份额下降快于预期；私募信贷与黄金吸收部分缺口；主权债务可持续性受质疑。' },
  climate: { en_t: 'Climate threshold cross', zh_t: '气候阈值跨越', en_c: 'a regional habitability threshold (heat, water, agriculture) is crossed before adaptation infrastructure is in place; involuntary migration measured in tens of millions.', zh_c: '某区域可居住性阈值（热、水、农业）在适应基础设施就位前被跨越；非自愿迁徙以千万计。' },
};

const regions = {
  us:    { en_n: 'United States', zh_n: '美国', en_e: 'high institutional capacity, slow legislative response, capital-rich, demographically supported through migration.', zh_e: '高制度能力、立法响应慢、资本充裕、通过移民得到人口结构支持。' },
  cn:    { en_n: 'China',         zh_n: '中国', en_e: 'high state capacity, fast administrative response, capital-controlled, demographic inversion already arriving.', zh_e: '高国家能力、行政响应快、资本管制、人口结构倒置已抵达。' },
  eu:    { en_n: 'European Union',zh_n: '欧盟', en_e: 'fragmented institutional capacity, regulatory-first response, energy-import dependent, ageing fast.', zh_e: '制度能力碎片化、监管优先响应、能源进口依赖、快速老龄化。' },
  india: { en_n: 'India',         zh_n: '印度', en_e: 'rising capacity, federation friction, demographic dividend present for ~20 more years, climate-vulnerable.', zh_e: '能力上升、联邦内部摩擦、人口红利还有约 20 年、气候脆弱。' },
  rog:   { en_n: 'Rest-of-globe', zh_n: '其余全球', en_e: 'highly variable; sub-regions diverge faster than they cohere; climate-vulnerable bands underweighted in most forecasts.', zh_e: '差异很大；次区域分化快于凝聚；多数预测低估气候脆弱地带。' },
};

const horizons = {
  t3:  { en_n: '3 years',  zh_n: '3 年',  en_v: 'narrow variance band; existing institutions still binding; scenarios converge.', zh_v: '方差带窄；既有制度仍约束；情境收敛。' },
  t10: { en_n: '10 years', zh_n: '10 年', en_v: 'medium variance band; institutional regimes can change; scenarios diverge in second half.', zh_v: '方差带中等；制度可改变；情境在后半段分化。' },
  t30: { en_n: '30 years', zh_n: '30 年', en_v: 'wide variance band; scenarios are stories, not forecasts; useful for stress-testing assumptions only.', zh_v: '方差带宽；情境是故事，不是预测；仅用于压力测试假设。' },
};

const trajectories = {
  // central = en/zh ; up = upside; down = downside; fail = failure mode
  ai: {
    us: {
      t3:  { c_en: 'AI labour-market effects concentrate in junior knowledge work; productivity gains accrue to capital first; institutional response lags by 24+ months.', c_zh: 'AI 劳动力市场效应集中在初级知识工作；生产率增益先归资本；制度响应滞后 24+ 个月。', up_en: 'productivity gains broaden by month 30 as agentic deployment matures.', up_zh: '随着代理式部署成熟，第 30 月生产率增益扩散。', dn_en: 'concentrated displacement triggers political backlash; AI regulation tightens unevenly across states.', dn_zh: '集中性置换触发政治反弹；AI 监管在各州不均收紧。', f_en: 'a high-visibility model failure (security incident, plant accident) catalyses a hard moratorium.', f_zh: '一次高可见度的模型失败（安全事件、工厂事故）催化硬暂停。' },
      t10: { c_en: 'AI-mediated work is normal across white-collar fields; the "manage the AI" skill bifurcates middle classes; new institutional categories emerge slowly.', c_zh: 'AI 中介工作在白领领域常态化；"管理 AI"技能让中产阶级分化；新制度类别缓慢涌现。', up_en: 'real wages rise modestly as automation lowers cost-of-living inputs; new occupational categories form.', up_zh: '随着自动化降低生活成本输入，实际工资温和上升；新职业类别形成。', dn_en: 'large-scale concentration of AI capability into 3–5 firms reshapes antitrust politics for a decade.', dn_zh: 'AI 能力大规模集中至 3–5 家公司，重塑反垄断政治十年。', f_en: 'a sustained capability plateau (no GPT-N+2) deflates the regulatory and capital regime built around expectations.', f_zh: '持续的能力平台期（无 GPT-N+2）让围绕期望建立的监管与资本体系泄气。' },
      t30: { c_en: 'AI-mediated everything is the substrate; "AI" stops being a separate noun; political and economic categories from 2020s look quaint.', c_zh: 'AI 中介化一切是底层；"AI"不再是独立名词；2020 年代的政治与经济范畴看起来过时。', up_en: 'productivity per capita doubles relative to 2020s baseline; constraints shift from labour to materials and energy.', up_zh: '人均生产率相对 2020 年代基线翻倍；约束从劳动力转向材料与能源。', dn_en: 'social cohesion thins as the work-meaning link weakens; meaning-as-policy becomes a real political category.', dn_zh: '随着"工作—意义"链接弱化，社会凝聚力变薄；"意义即政策"成为真正的政治范畴。', f_en: 'sustained AI-mediated control failures produce a partial rollback to human-mediated administration.', f_zh: '持续的 AI 中介控制失败导致部分回滚到人类中介行政。' },
    },
    // For other regions/horizons we use a slim default + region echo
    cn:    { t3: {}, t10: {}, t30: {} },
    eu:    { t3: {}, t10: {}, t30: {} },
    india: { t3: {}, t10: {}, t30: {} },
    rog:   { t3: {}, t10: {}, t30: {} },
  },
};

function getTraj(driver, region, horizon) {
  // try specific
  const t = (trajectories[driver]?.[region]?.[horizon]);
  if (t && t.c_en) return t;
  // fall back to driver+horizon-aware generic synthesis
  const drv = drivers[driver]; const reg = regions[region]; const hor = horizons[horizon];
  return {
    c_en: `Central trajectory for ${reg.en_n} on a ${hor.en_n} horizon under ${drv.en_t.toLowerCase()}: ${drv.en_c} The regional translation: ${reg.en_e}`,
    c_zh: `${reg.zh_n}在${hor.zh_n}视野下、在${drv.zh_t}驱动下的中心轨迹：${drv.zh_c} 区域翻译：${reg.zh_e}`,
    up_en: `Upside surprise: ${reg.en_n}'s institutional capacity absorbs the disruption faster than the median forecast assumes, broadening benefits.`,
    up_zh: `向上意外：${reg.zh_n}的制度能力比中位数预测快地吸收破坏，扩大收益。`,
    dn_en: `Downside risk: the binding constraint binds; ${reg.en_n}'s structural weakness in the lane this driver enters first reveals itself by the midpoint of the horizon.`,
    dn_zh: `向下风险：约束性约束生效；${reg.zh_n}在此驱动力首先进入的车道上的结构弱点，在视野的中点显现。`,
    f_en: `Failure mode: a tail event in an adjacent lane (${horizon === 't3' ? 'information' : horizon === 't10' ? 'climate' : 'climate'}) couples back through the driver and inverts the central case.`,
    f_zh: `失败模式：相邻车道（${horizon === 't3' ? '信息' : horizon === 't10' ? '气候' : '气候'}）的尾部事件经驱动力反向耦合，反转中心情况。`,
  };
}

function runScenario() {
  const d = $('#g-driver').value, r = $('#g-region').value, h = $('#g-horizon').value;
  const drv = drivers[d], reg = regions[r], hor = horizons[h];
  const t = getTraj(d, r, h);
  const lang = html.getAttribute('data-lang');
  const lik = h === 't3' ? 'high' : h === 't10' ? 'med' : 'low';
  const likLabel = { high: lang === 'en' ? 'narrow variance' : '方差窄', med: lang === 'en' ? 'medium variance' : '方差中', low: lang === 'en' ? 'wide variance · STORY' : '方差宽 · 故事' };

  if (lang === 'en') {
    $('#gen-out').innerHTML = `
      <h4>${drv.en_t} × ${reg.en_n} × ${hor.en_n}</h4>
      <span class="lik ${lik}">${likLabel[lik]}</span>
      <div class="lab">Central trajectory</div><p>${t.c_en}</p>
      <div class="lab">Upside surprise</div><p>${t.up_en}</p>
      <div class="lab">Downside risk</div><p>${t.dn_en}</p>
      <div class="lab">Failure mode</div><p style="color: var(--threat);">${t.f_en}</p>
      <p style="margin-top: 18px; font-size: 12px; color: var(--dim); font-family: var(--mono);">SCENARIO · NOT A PREDICTION · TEMPLATED</p>`;
  } else {
    $('#gen-out').innerHTML = `
      <h4>${drv.zh_t} × ${reg.zh_n} × ${hor.zh_n}</h4>
      <span class="lik ${lik}">${likLabel[lik]}</span>
      <div class="lab">中心轨迹</div><p>${t.c_zh}</p>
      <div class="lab">向上意外</div><p>${t.up_zh}</p>
      <div class="lab">向下风险</div><p>${t.dn_zh}</p>
      <div class="lab">失败模式</div><p style="color: var(--threat);">${t.f_zh}</p>
      <p style="margin-top: 18px; font-size: 12px; color: var(--dim); font-family: var(--mono);">情境 · 非预测 · 模板化</p>`;
  }
}
$('#gen-go').addEventListener('click', runScenario);

// reader probes
const probes = [
  { id: 'reading-forecasts', en_t: 'Reading Forecasts', zh_t: '读预测',
    en_h: 'How should I read forecasts that all say the same thing?', zh_h: '我该如何读那些众口一词的预测？',
    en_a: `With suspicion proportional to the consensus.

Three honest reads of consensus forecasting. (1) When forecasts converge, the convergence is rarely about the world. It is usually about the institutions producing the forecasts: the same training data, the same incentive structures, the same fear of being out-of-consensus and wrong. The mean of a herd does not de-bias the herd. (2) Consensus is most reliable on slow lanes (climate, demographics, energy infrastructure) and least reliable on fast lanes (information, geopolitics). The reason: the slow lanes have decadelong inertia that is hard to model wrongly; the fast lanes have feedback loops that the modellers themselves participate in. (3) The forecasts most worth attending to are the ones that quantify their own variance. A forecast that says "X by 2030, 60% confidence, here are the cases where it doesn't happen" is more useful than a forecast that asserts X.

The diagnostic move: when reading any forecast, look for three things — the variance band, the named failure modes, and whether the forecaster has skin in the game. Forecasters whose careers depend on being correct have different output than those whose careers depend on being heard. The Reality Engine refuses to publish without all three.

What this engine refuses to pretend: that forecasting is a science. It is a practice with calibrated discipline at its best and theatre at its worst, and most public forecasting sits in the middle. Treat it as such.`,
    zh_a: `用与共识成比例的怀疑去读。

对共识预测的三种诚实读法。(1) 当预测收敛时，收敛很少关乎世界。它通常关乎产出预测的制度：相同的训练数据、相同的激励结构、相同的"被孤立且犯错"的恐惧。羊群的均值不会让羊群去偏。(2) 共识在慢车道（气候、人口结构、能源基础设施）上最可靠，在快车道（信息、地缘政治）上最不可靠。原因：慢车道有难以错误建模的十年级惯性；快车道有建模者自己参与其中的反馈回路。(3) 最值得注意的预测是那些量化自身方差的预测。说"X 在 2030 年发生，60% 置信，以下是不发生的情况"的预测，比断言 X 的预测更有用。

诊断动作：读任何预测时找三样东西——方差带、命名的失败模式、以及预测者是否身有切肤利益。生计依赖于"对"的预测者与生计依赖于"被听见"的预测者，输出不同。现实引擎拒绝在三者俱全前发布。

本引擎拒绝假装的事：预测是一门科学。它最好时是一种带校准纪律的实践，最糟时是戏剧，多数公共预测处于中间。如此对待之。` },
  { id: 'binding-constraint', en_t: 'The Binding Constraint', zh_t: '约束性约束',
    en_h: 'Of the six lanes, which is actually binding for most countries today?', zh_h: '六条车道中，今天对多数国家实际约束的是哪一条？',
    en_a: `Climate, then demographics, then energy.

The binding-constraint test: which lane, if it moves adversely, ends the regime regardless of how the other lanes are run? For most large polities today, the answer is climate — habitability, water, food yields — followed by demographics (especially the inversions already underway) and then energy as the substrate that mediates both. The fast lanes — information, geopolitics, capital flow — are louder but rarely binding; they are amplifiers, not constraints.

Three implications. (1) Most public discourse is dominated by the loud non-binding lanes. The reason: they update fast and produce content; binding constraints update slowly and produce only consequences. (2) Most institutional energy goes to the loud lanes; most actual existential leverage sits in the quiet ones. The mismatch is structural and persistent. (3) The polities that handle the next 30 years best will be the ones that match their institutional attention to the binding constraint, not to the loudest signal. This is harder than it sounds because the loud signals are politically rewarded and the binding ones are politically inert until they bind, at which point it is mostly too late.

The harder honesty: "binding constraint" is not the same as "most important." The fast lanes determine who is around to face the slow ones. Both matter. The architectural mistake is treating fast-lane noise as if it were slow-lane signal, which most public-square reasoning does.

What this engine refuses to pretend: that any of this is news. The constraint structure has been visible for 20 years. What is news is the rate at which institutions are acknowledging the structure they have been ignoring; that rate is itself a forecastable lane.`,
    zh_a: `气候，然后人口结构，然后能源。

约束性约束测试：哪条车道——若不利地移动——会终结此政权而不论其他车道如何运行？对今天多数大型政体而言，答案是气候——可居住性、水、粮食产量——其次是人口结构（特别是已在进行的倒置），再是作为两者中介的能源底层。快车道——信息、地缘政治、资本流动——更响，但很少约束；它们是放大器，不是约束。

三点意涵。(1) 多数公共话语被响亮的非约束车道主导。原因：它们更新快、产出内容；约束性约束更新慢、只产出结果。(2) 多数制度能量去了响亮车道；多数实际存在性杠杆坐在安静车道。错配是结构性的、持续的。(3) 在未来 30 年里处理得最好的政体，会是那些把制度注意力与约束性约束（而非最响信号）匹配的政体。这比听起来更难，因为响亮信号在政治上被奖励，约束性信号在政治上惰性——直到它们生效，那时多半已晚。

更难的诚实："约束性约束"不等于"最重要"。快车道决定谁还在场面对慢车道。两者都重要。架构错误是把快车道噪声当慢车道信号——多数公共广场推理正是这么做。

本引擎拒绝假装的事：以上任何一项是新闻。约束结构已可见 20 年。新闻是制度承认它们一直忽视的结构的速率；那速率本身就是一条可预测的车道。` },
  { id: 'wide-variance', en_t: 'Wide-Variance Horizon', zh_t: '宽方差视野',
    en_h: 'Why does the engine refuse to give a confident answer beyond 10 years?',
    zh_h: '为何引擎拒绝在 10 年之外给出有信心的答案？',
    en_a: `Because confidence past 10 years is fraud, and the engine prefers honesty.

The variance-band rule. The Reality Engine treats forecasts as having three regimes. (1) 0–3 years: institutional regimes are mostly binding; variance is narrow; forecasts can be useful as scenarios. (2) 3–10 years: institutional regimes can change; variance is medium; scenarios are stories with explicit failure modes; specific numbers are rarely defensible. (3) 10–30 years: variance is wide; scenarios are stress-tests of assumptions, not forecasts; specific numbers are decoration. Beyond 30 years: the scenario is fiction wearing a number's clothes.

Three reasons the genre forgets this. (1) Long-horizon confidence is rewarded. Few forecasters are still around to be checked at 30-year horizons; the asymmetry favours boldness. (2) Long-horizon confidence sells better. Books, talks, and consulting engagements about 2050 outsell honest "wide variance, scenarios only" framings. The genre selects for false confidence. (3) Long-horizon confidence is psychologically easier than honest ignorance. The future is unsettling; certainty about it, even false certainty, is comforting. Most public futurism trades comfort for accuracy.

The engine\'s position: scenarios past 10 years are useful only as stress-tests. The output for those horizons names central trajectory, upside, downside, and failure mode equally — because at that distance, all four are "stories," and the most honest move is to refuse to privilege one. People who use 30-year scenarios as forecasts are using them wrong. The engine outputs them anyway because the stress-testing function is real and useful.

What this engine refuses to pretend: that 30-year forecasts are forecasts. They are scenarios. Treating scenarios as forecasts is the most expensive error in long-horizon planning.`,
    zh_a: `因为 10 年之外的信心是欺诈，引擎偏爱诚实。

方差带规则。现实引擎把预测视为有三个制度。(1) 0–3 年：制度体制大体约束；方差窄；预测作为情境是有用的。(2) 3–10 年：制度体制可改变；方差中等；情境是带显式失败模式的故事；具体数字很少站得住脚。(3) 10–30 年：方差宽；情境是假设的压力测试，不是预测；具体数字是装饰。30 年之外：情境是穿着数字外衣的虚构。

类型忘记这一点的三个原因。(1) 长时间视野的信心被奖励。少有预测者能活到被核验的 30 年视野；不对称偏向大胆。(2) 长时间视野的信心更好卖。关于 2050 的书、演讲、咨询，比诚实的"方差宽，只做情境"框架卖得更好。类型选择虚假信心。(3) 长时间视野的信心比诚实的无知在心理上更容易。未来令人不安；对它的确定——哪怕是虚假确定——令人安慰。多数公共未来主义以安慰交换准确。

引擎的立场：10 年之外的情境只在做压力测试时有用。这些视野的输出平等命名中心轨迹、向上、向下、失败模式——因为在那个距离上，四者都是"故事"，最诚实的动作是拒绝特权化任何一者。把 30 年情境用作预测的人在错用它们。引擎仍输出它们，因为压力测试功能是真实且有用的。

本引擎拒绝假装的事：30 年预测是预测。它们是情境。把情境当预测对待，是长时间视野规划中最贵的错误。` },
  { id: 'coupling-surprise', en_t: 'Where Surprise Lives', zh_t: '意外栖居何处',
    en_h: 'If the lanes are well-modelled, why are forecasts still wrong so often?',
    zh_h: '若车道建模良好，为何预测仍频频出错？',
    en_a: `Because the lanes are modelled separately and the world is coupled.

The single biggest source of forecast error in long-horizon work is not lane error — it is coupling error. Geopolitics models do well on geopolitics; economics models do well on economics; what is rarely modelled well is the moment one updates the other in a way neither expected. The 2008 financial crisis was a coupling failure (real-estate finance into banking into geopolitics). COVID was a coupling failure (zoonotic biology into supply chains into political legitimacy into AI training data). The next major surprise will almost certainly be a coupling failure too.

Three patterns the engine watches for. (1) Slow-lane to fast-lane couplings. Climate change is mostly forecast lane-internally; what is poorly forecast is the way climate disruption updates migration, then politics, then capital allocation, in compressed time. (2) Information-lane to every-other-lane couplings. The information lane runs on a faster clock than the others; AI-mediated information is now updating every other lane in ways that the lane-internal models did not expect. (3) Reflexive couplings. Forecasts themselves are part of the system. A widely-believed forecast can prevent itself, accelerate itself, or rotate itself into something else. The engine treats consensus forecasts as updates to the world, not as descriptions of it.

The honest takeaway: forecast quality has improved within lanes over the last 30 years and has not improved much across lanes. The frontier is the coupling map, not the individual models. The engine prioritises coupling readability over lane-internal accuracy, because the latter is no longer where the bottleneck is.

What this engine refuses to pretend: that better lane-internal models will fix forecasting. They will not. The next 30 years of forecasting improvement, if any, will come from coupling models — and coupling models are exactly the kind of work that does not produce confident numbers.`,
    zh_a: `因为车道是分别建模的，而世界是耦合的。

长时间视野工作中预测错误的最大单一来源不是车道错误——是耦合错误。地缘政治模型在地缘政治上做得不错；经济模型在经济上做得不错；很少被良好建模的，是一者以双方都未预期的方式更新另一者的时刻。2008 金融危机是耦合失败（房地产金融进入银行进入地缘政治）。新冠是耦合失败（人畜共患生物学进入供应链进入政治合法性进入 AI 训练数据）。下一次大意外几乎肯定也是耦合失败。

引擎重点监控的三种模式。(1) 慢车道到快车道的耦合。气候变化多半在车道内部被预测；被预测得很差的是气候破坏在压缩时间里更新迁徙、再到政治、再到资本配置的方式。(2) 信息车道到其他每条车道的耦合。信息车道跑得比其他车道更快；AI 中介的信息现在以"车道内部模型未预期"的方式更新其他每条车道。(3) 反身耦合。预测本身是系统的一部分。被广泛相信的预测可以阻止自身、加速自身或把自身旋转成别的东西。引擎把共识预测视为对世界的更新，不是对它的描述。

诚实的要点：过去 30 年车道内预测质量提高了，跨车道预测质量没怎么提高。前沿是耦合图，不是单个模型。引擎优先考虑耦合可读性而非车道内准确度，因为后者已不再是瓶颈所在。

本引擎拒绝假装的事：更好的车道内模型会修复预测。它们不会。未来 30 年预测改进——若有——将来自耦合模型——而耦合模型恰是不产出有信心数字的那种工作。` },
  { id: 'use-of-engine', en_t: 'Using This Engine', zh_t: '如何使用本引擎',
    en_h: 'What is this engine actually useful for?', zh_h: '本引擎实际用于什么？',
    en_a: `Three uses, in declining order of confidence.

(1) Stress-testing assumptions. The single best use is to take a plan or a strategy you already have and run it against scenarios that include explicit failure modes. The plan that survives all four cases (central, upside, downside, failure) is the plan worth backing; the plan that only survives the central case is a plan that has not been pressure-tested. Most institutional planning fails this test; the engine is not a fix, but it is a cheap diagnostic.

(2) Mapping coupling exposure. The Reality Stack visualisation is more useful than the scenarios for institutional readers. Identifying which lanes you are exposed to, and which couplings you have not modelled, is a high-leverage exercise. A bank that thinks of itself as exposed only to the economics lane is usually wrong; the question of which adjacent lanes can update its core lane is the question.

(3) Reading the news with a calibrated frame. The engine offers a vocabulary — lane, coupling, variance band, binding constraint — that makes most public forecasting more legible. After a few weeks of using the frame, most readers find that they can spot the failure modes in headline forecasts within seconds. This is the most modest of the three uses and possibly the most useful.

What this engine is not useful for. Investment timing, election prediction, technology release windows, "when will X happen" questions. The engine is descriptive of structure; people who use it as a timing instrument will be disappointed and possibly poorer.

What this engine refuses to pretend: that the engine itself is special. The frame is general. Many institutions have it internally and call it scenario planning. The Reality Engine is a public, pedagogical version of an exercise the more thoughtful private institutions have run for decades.`,
    zh_a: `三种用途，按置信度递减。

(1) 压力测试假设。最好的单一用途是拿你已有的计划或战略，跑过包含显式失败模式的情境。在四种情况（中心、向上、向下、失败）下都幸存的计划，是值得支持的计划；只在中心情况幸存的计划，是未经压力测试的计划。多数制度规划通不过此测试；引擎不是修复，是便宜的诊断。

(2) 映射耦合暴露。对制度读者而言，"现实堆栈"可视化比情境更有用。识别你暴露于哪些车道，以及哪些耦合你未建模，是杠杆率高的练习。一家把自己视为只暴露于经济车道的银行通常错了；"哪些相邻车道能更新其核心车道"才是问题。

(3) 用一个校准过的框架读新闻。引擎提供一种词汇——车道、耦合、方差带、约束性约束——让多数公共预测更可读。使用框架几周后，多数读者发现自己能在数秒内看出头条预测的失败模式。这是三种用途里最谦逊的，可能也最有用。

引擎不擅长的事。投资择时、选举预测、技术发布窗口、"X 何时发生"问题。引擎描述结构；把它当择时工具的人会失望并可能更穷。

本引擎拒绝假装的事：引擎本身特殊。框架是通用的。许多制度内部拥有它并称之为情境规划。现实引擎是更深思熟虑的私人制度数十年来运行过的练习的公开教学版本。` },
];

function renderProbes() {
  $('#prompt-grid').innerHTML = probes.map(p => `<button class="prompt-btn" data-id="${p.id}"><span class="pt-tag">probe</span><strong><span lang="en">${p.en_t}</span><span lang="zh">${p.zh_t}</span></strong><div style="margin-top:6px; color: var(--muted); font-size: 12px;"><span lang="en">${p.en_h}</span><span lang="zh">${p.zh_h}</span></div></button>`).join('');
  $$('.prompt-btn').forEach(b => b.addEventListener('click', () => { const p = probes.find(x => x.id === b.dataset.id); const lang = html.getAttribute('data-lang'); $('#mirror-out').textContent = lang === 'en' ? p.en_a : p.zh_a; }));
}
renderProbes();

function heuristic(text) {
  const lang = html.getAttribute('data-lang');
  const t = text.toLowerCase();
  const found = [];
  for (const l of lanes) { const re = new RegExp(l.id + '|' + l.zh_n, 'i'); if (re.test(t)) found.push(l.en_n); }
  if (lang === 'en') return `Heuristic read · lanes named: ${found.length ? found.join(' · ') : 'none flagged'}.\n\nThe canned probes above are cleaner than this fallback.`;
  return `启发式读取 · 命名的车道：${found.length ? found.join(' · ') : '无标记'}。\n\n上方的预设探针比这个回退更干净。`;
}

$('#mirror-go').addEventListener('click', () => { const text = $('#mirror-input').value.trim(); if (!text) return; $('#mirror-out').textContent = heuristic(text); });
