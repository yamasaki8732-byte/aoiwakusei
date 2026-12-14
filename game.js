'use strict';
const $ = id => document.getElementById(id)
  , stats = ['知力', '武力', '生命力', '運', '健康', '精神']
  , R = Math.random
  , roll = p => R() * 100 < p
  , rand = (a, b) => a + Math.floor(R() * (b - a + 1))
  , pick = a => a[rand(0, a.length - 1)]
  , clamp = (x, a, b) => Math.max(a, Math.min(b, x))
  , w = a => {
    let n = R() * a.reduce( (s, r) => s + r[1], 0);
    return a.find(r => (n -= r[1]) < 0) || a[a.length - 1]
}
  , esc = x => String(x).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]))
  , money = n => Math.floor(n).toLocaleString('ja-JP') + ' ベリー';
const races = [['人間族', 88.079, 80, 100, [50, 50, 50, 50, 50, 50]], ['巨人族', .5, 300, 35, [30, 70, 80, 50, 60, 60]], ['古代巨人族', .005, 400, 25, [20, 95, 95, 50, 60, 60]], ['魚人族', 2, 100, 100, [50, 60, 50, 50, 50, 50]], ['人魚族', 1, 100, 100, [50, 50, 60, 50, 50, 50]], ['獣毛族', 1, 80, 100, [50, 60, 60, 50, 50, 50]], ['小人族', .5, 80, 100, [20, 60, 40, 50, 50, 20]], ['手長族', 1.5, 80, 100], ['足長族', 1.5, 80, 100], ['首長族', 0, 80, 100], ['三つ目族', .1, 80, 100, [50, 50, 50, 80, 50, 50]], ['炎翼族', .001, 100, 100, [50, 80, 95, 50, 95, 85]], ['重骨族', .005, 150, 100, [50, 85, 90, 20, 70, 90]], ['天雲族', 2, 80, 100], ['風雲族', .5, 80, 100], ['星雲族', .1, 80, 100], ['手足長族（混血）', .2, 80, 100], ['大海混血', .01, 150, 60, [30, 60, 50, 50, 50, 50]], ['半人魚', .5, 90, 100, [50, 55, 50, 50, 50, 50]], ['半魚人', .5, 90, 100, [50, 55, 50, 50, 50, 50]], ['その他の混血種族', 0, 80, 100]];
// Preserve all non-human birth weights; normalize human alone.
races[0][1] = Number((100 - races.slice(1).reduce( (sum, r) => sum + r[1], 0)).toFixed(6));
const raceDisplayNames = Object.freeze({
    '獣毛族': 'ミンク',
    '小人族': 'トンタッタ',
    '炎翼族': 'ルナーリア族',
    '重骨族': 'バッカニア族',
    '天雲族': '空島人',
    '風雲族': '空島人',
    '星雲族': '空島人',
    '大海混血': 'ウォータン',
    '長肢混血': '手足長族',
    '手足長族（混血）': '手足長族',
    '潮尾混血': '半人魚',
    '海獣混血': '半魚人',
    'その他混血': 'その他の混血種族'
});
function raceDisplayName(n) {
    return raceDisplayNames[n] || n
}
function raceLogDisplay(t) {
    if (!t.startsWith('誕生した：'))
        return t;
    const i = t.lastIndexOf('、');
    return i < 0 ? t : t.slice(0, i + 1) + raceDisplayName(t.slice(i + 1))
}
const displayAliases = {
    "ローズアイランド": "ゴア王国",
    "ホワイトセイル": "オハラ",
    "ミストポート": "フレバンス王国",
    "レッドリーフ": "ソルベ王国",
    "コバルトアイランド": "ウォーターセブン",
    "サンダーロック": "ドレスローザ王国",
    "クラウドシティ": "スカイピア",
    "コーラルパレス": "リュウグウ王国",
    "シルバーキャピタル": "マリージョア",
    "ライオンアイランド": "アマゾン・リリー",
    "最高位貴族": "天竜人",
    "最高貴族": "天竜人",
    "特殊血統": "Dの一族"
};
Object.assign(displayAliases, {
    '異能': '悪魔の実の能力',
    '海域の覇者': '四皇',
    '古代石碑': 'ポーネグリフ',
    '古代碑文': 'ポーネグリフ',
    '連盟の機密': '世界政府の機密',
    '中央連盟の航路協定': 'レヴェリー',
    '世界政府が航路協定を改定（独自史）': 'レヴェリー開催（ゲーム設定）'
});
function displayText(t) {
    return Object.entries(displayAliases).reduce( (v, [a,b]) => v.split(a).join(b), String(t))
}
const classes = [['奴隷', 2.5, 0, [-10, 5, 0, -10, -15, 10]], ['被差別民', 3, 10000, [-5, 5, 0, -10, -5, 5]], ['最貧困層', 10, 30000, [-10, 0, -5, -5, -10, 5]], ['貧困層', 25, 100000, [-5, 0, 0, 0, -5, 5]], ['一般市民', 45.899, 1000000, [0, 0, 0, 0, 0, 0]], ['裕福層', 10, 10000000, [5, 0, 0, 5, 5, 0]], ['大富豪', 2, 1e9, [10, 0, 0, 10, 10, 0]], ['下級貴族', 1, 3e8, [10, 5, 0, 5, 10, 0]], ['上級貴族', .5, 3e9, [15, 5, 0, 10, 10, 0]], ['王族', .1, 3e10, [15, 5, 0, 15, 10, 5]], ['最高貴族', .001, 1e12, [0, -10, 0, 20, 15, -10]]];
const families = [['両親', 75.59], ['父子家庭', 5], ['母子家庭', 7], ['祖父母', 4], ['孤児', 1], ['孤児院', 2], ['養子', 2], ['捨て子', .5], ['海賊団', .5], ['海軍', .5], ['山賊', .3], ['奴隷', 1], ['野生動物', .01], ['師匠', .5], ['研究施設', .1]];
const fb = [[0, 0, 0, 0, 0, 0], [0, 2, 0, 0, -2, 2], [0, 0, 0, 0, -2, 2], [2, 0, 0, 0, 0, 2], [-5, 5, 2, -5, -5, 10], [-2, 0, 0, 0, -2, 3], [0, 0, 0, 0, 0, 2], [-5, 3, 2, -5, -5, 5], [0, 5, 3, 0, 0, 5], [2, 5, 0, 0, 2, 5], [-3, 5, 3, 0, -2, 5], [-5, 3, 0, -5, -10, 5], [-15, 10, 5, 0, -3, 5], [5, 5, 0, 0, 2, 5], [5, 0, 0, -5, -5, 0]];
const births = [['通常出生', 95.1038], ['多胎児', 1], ['王族の隠し子', .01, 0, 0, 0, 5], ['貴族の隠し子', .05, 0, 0, 0, 3], ['最高貴族の隠し子', .0001], ['大海賊の子', .005, 0, 5, 3, 0, 0, 5], ['警備隊英雄の子', .005, 0, 5, 0, 0, 0, 5], ['革命軍幹部の子', .005, 0, 3, 0, 0, 0, 5], ['歴史的人物の子孫', .05, 3, 3, 0, 5, 0, 3], ['滅亡王家', .01, 3, 0, 0, -5, 0, 5], ['追放貴族', .05, 3, 0, 0, -3, 0, 3], ['血統を隠す一族', .1, 0, 0, 0, -3, 0, 5], ['指名手配犯の子', .5, 0, 0, 0, -5, 0, 3], ['戦争難民', 2, -3, 0, 0, -5, -3, 5], ['迫害された一族', 1, 0, 0, 0, -5, -3, 5], ['人体改造', .01, 0, 10, 5, -5, -5, 0], ['遺伝子操作', .001, 5, 10, 10, 0, 5, 0], ['複製体', .0001, 0, 5, 5], ['生来の天才', .1, 15, 10, 5, 5, 0, 5]];
const talents = ['極めて低い', '低い', '平均以下', '平均的', '平均以上', '優秀', '秀才', '天才', '超天才', '伝説級'].map( (n, i) => [n, [1, 4, 15, 60, 15, 4, .8, .18, .019, .001][i], [-25, -15, -5, 0, 5, 10, 15, 20, 25, 30][i], [50, 70, 85, 100, 115, 130, 150, 180, 220, 300][i]]);
const jobs = Object.entries({
    '無職': 0,
    '農家': 150000,
    '漁師': 180000,
    '牧畜業': 150000,
    '商人': 300000,
    '大商人': 3000000,
    '料理人': 200000,
    '医者': 600000,
    '科学者': 500000,
    '考古学者': 300000,
    '航海士': 350000,
    '造船職人': 350000,
    '鍛冶職人': 300000,
    '大工': 250000,
    '音楽家': 150000,
    '芸術家': 150000,
    '教師': 250000,
    '新聞記者': 250000,
    '一般労働者': 150000,
    '王国軍': 200000,
    '世界政府職員': 350000,
    '賞金稼ぎ': 0,
    '傭兵': 300000,
    '海賊': 0,
    '革命軍': 150000,
    '奴隷': 0,
    '海軍': 250000
});
const seas = ['イーストブルー', 'ウエストブルー', 'ノースブルー', 'サウスブルー', 'グランドライン', '新世界', '空島', '魚人島', '聖地マリージョア', '凪海']
  , islands = ['ゴア王国', 'オハラ', 'フレバンス王国', 'ソルベ王国', 'ウォーターセブン', 'ドレスローザ王国', 'スカイピア', 'リュウグウ王国', 'マリージョア', 'アマゾン・リリー']
  , powerTypes = [['超人系', 60, [100, 150, 100, 100, 100, 100]], ['動物系・通常種', 30, [100, 180, 150, 100, 120, 100]], ['動物系・古代種', 5, [100, 250, 200, 100, 150, 100]], ['動物系・幻獣種', 1, [100, 350, 250, 100, 150, 100]], ['自然系', 4, [100, 300, 100, 100, 100, 100]]]
  , powerNames = [['伸縮', '磁力', '霧壁', '振動', '結晶', '影渡り'], ['狼', '鷹', '熊', '豹'], ['巨牙獣', '角竜', '翼竜'], ['星獅子', '雷鳥', '海竜'], ['火炎', '氷霧', '砂嵐', '雷光', '風']];
const powerDisplayNames = {
    "伸縮": "ゴムゴムの実",
    "磁力": "ジキジキの実",
    "霧壁": "モクモクの実",
    "振動": "グラグラの実",
    "結晶": "イシイシの実",
    "影渡り": "カゲカゲの実",
    "狼": "イヌイヌの実 モデル狼",
    "鷹": "トリトリの実 モデル鷹",
    "熊": "ニュキニュキの実",
    "豹": "ネコネコの実 モデル豹",
    "巨牙獣": "ゾウゾウの実 モデルマンモス",
    "角竜": "リュウリュウの実 モデルトリケラトプス",
    "翼竜": "リュウリュウの実 モデルプテラノドン",
    "海竜": "ウオウオの実 モデル青龍",
    "火炎": "メラメラの実",
    "氷霧": "ヒエヒエの実",
    "砂嵐": "スナスナの実",
    "雷光": "ゴロゴロの実",
    "風": "カゼカゼの実"
};
function powerDisplayName(n) {
    return powerDisplayNames[n] || n
}
function powerEventText(t) {
    return String(t).replace(/悪魔の実「([^」]+)」/g, (_, n) => "悪魔の実「" + powerDisplayName(n) + "」").replace(/^(.+?)の悪魔の実の能力を得た/, (_, n) => powerDisplayName(n) + "の悪魔の実の能力を得た")
}
const grades = ['粗悪品', '一般武器', '業物', '良業物', '大業物', '最上大業物']
  , weights = [20, 50, 29.8, .15, .04, .01]
  , atk = [80, 100, 150, 175, 200, 250]
  , dur = [50, 100, 200, 250, 350, 500]
  , price = [.5, 1, 30, 100, 500, 2000];
let p = null
  , tab = '人生'
  , storageOK = true;
const key = 'soukai-v1';
function slots() {
    try {
        return JSON.parse(localStorage.getItem(key) || '{}')
    } catch (e) {
        storageOK = false;
        return {}
    }
}
function save(n='自動') {
    if (!p)
        return;
    professionState();
    wealthTrack();
    bountyGrowth();
    countryState();
    expansionState();
    royalState();
    serviceState();
    careerHistorySync();
    lifeRecord();
    if (p.job === '海賊')
        p.pirateHistory = true;
    try {
        let s = slots();
        s[n] = p;
        localStorage.setItem(key, JSON.stringify(s));
        storageOK = true
    } catch (e) {
        storageOK = false
    }
}
function log(t) {
    if (p.lifeRecord && /と結婚した$/.test(t))
        p.lifeRecord.marriages++;
    p.logs.unshift({
        y: p.year,
        a: p.age,
        t
    });
    if (p.logs.length > 1000)
        p.logs.pop()
}
const names = 'ローズ リリー アイリス デイジー ラベンダー ミモザ コスモス ジャスミン ピオニー カメリア ダリア アスター ポピー クローバー リラ フリージア ネリネ アネモネ ゼラニウム スミレ サクラ ツバキ リンドウ エリカ ロータス フォックス ウルフ レオ パンサー リンクス タイガー ベア ライノ ラビット オッター ホーク イーグル ファルコン レイヴン スワン クレイン ドルフィン オルカ シャーク マンタ シール ペンギン ジャッカル コヨーテ レムール フェレット バイソン カリブー インパラ キツネ タヌキ カワセミ ツバメ'.split(' ');
function name() {
    return pick(names)
}
const birthplaceOptions = [...islands.map( (n, sea) => ({
    n,
    sea
})), {
    n: 'エルバフ',
    sea: 5
}, {
    n: 'ゾウ',
    sea: 5
}];
function regionalDraw(rows, targets) {
    let fixed = Object.values(targets).reduce( (a, b) => a + b, 0)
      , rest = rows.filter(r => !(r[0] in targets)).reduce( (a, r) => a + r[1], 0);
    return w(rows.map(r => [r, r[0] in targets ? targets[r[0]] : (100 - fixed) * r[1] / rest]))[0]
}
function regionalRace(place) {
    let targets = place === 'リュウグウ王国' ? {
        '魚人族': 30,
        '人魚族': 30,
        '大海混血': 10
    } : place === 'エルバフ' ? {
        '巨人族': 90
    } : place === 'スカイピア' ? {
        '天雲族': 69.230769,
        '風雲族': 17.307692,
        '星雲族': 3.461539
    } : place === 'ゾウ' ? {
        '獣毛族': 95
    } : null;
    return targets ? regionalDraw(races, targets) : w(races)
}
function create(child=null) {
    let loc = child ? {
        sea: child.sea,
        n: child.location || islands[child.sea]
    } : pick(birthplaceOptions)
      , r = child ? child.r : regionalRace(loc.n)
      , country = child?.country ? JSON.parse(JSON.stringify(child.country)) : newCountry(loc.n)
      , c = !country.member ? classes.find(x => x[0] === '奴隷') : loc.n === 'マリージョア' ? regionalDraw(classes, {
        '最高貴族': 15
    }) : w(classes)
      , f = w(families)
      , b = w(births)
      , t = stats.map( () => w(talents))
      , rare = roll(.05)
      , base = r[4] || stats.map( () => 50)
      , pot = base.map( (v, i) => clamp(v + c[3][i] + fb[families.indexOf(f)][i] + (b[i + 2] || 0) + t[i][2] + (rare ? [0, 5, 10, 15, 0, 20][i] : 0), 1, 100));
    if (child) {
        pot = child.pot;
        if (country.member && child.inheritedClass)
            c = classes.find(x => x[0] === child.inheritedClass) || c;
        else if (loc.n === 'マリージョア')
            c = classes[0];
    } else if (loc.n === 'マリージョア' && !['最高貴族', '王族', '奴隷'].includes(c[0]))
        c = classes[0];
    let year = child ? child.year : rand(1441, 1541)
      , sea = loc.sea;
    p = {
        albumId: crypto.randomUUID?.() || String(Date.now()) + '-' + Math.random(),
        albumBirthClass: c[0],
        labels6: true,
        labels7: true,
        weaponSchema: 9,
        name: (rare ? "D・" : "") + (child ? child.name.replace(/^D・/, "") : name()),
        year: child ? year + child.age : year,
        born: year,
        age: child ? child.age : 0,
        gen: child ? child.gen : 1,
        sex: child ? child.sex : pick(['男性', '女性']),
        r,
        c: c[0],
        f: f[0],
        b: b[0],
        rare,
        t,
        pot,
        real: pot.map(v => Math.round(v * .4)),
        sea,
        location: loc.n,
        birthLocation: loc.n,
        birthNonmember: child?.birthNonmember ?? !country.member,
        countries: {
            [loc.n]: country
        },
        job: '無職',
        parents: child?.parents || [pick(jobs.slice(1))[0], pick(jobs.slice(1))[0]],
        cash: !country.member ? 0 : child ? child.cash : c[2],
        peak: !country.member ? 0 : child ? child.cash : c[2],
        ap: 12,
        health: 100,
        spirit: 100,
        fame: 0,
        bounty: 0,
        power: null,
        haki: [0, 0, 0],
        aura: roll(rare ? 5 : .01 * (r[0] === '人間族' ? 5 : 1) * (c[0] === '王族' ? 3 : c[0] === '最高貴族' ? 2 : 1) * ([5, 10, 30][Math.max(0, talents.indexOf(t[5]) - 7)] || 1)),
        weapon: null,
        skill: 0,
        forge: 0,
        mentor: 100,
        relations: [],
        children: [],
        spouse: null,
        logs: [],
        dead: false,
        trained: [],
        business: [],
        wins: 0,
        ill: null,
        last: [],
        pending: [],
        major: 0
    };
    log(child ? '家系を継承した' : '誕生した：' + loc.n + '、' + raceDisplayName(r[0]));
    if (!country.member)
        log('非加盟国で生まれ奴隷身分となった');
    save();
    tab = '人生';
    render()
}
const age = () => Math.floor(p.age * p.r[3] / 100)
  , cap = v => [100, 200, 300, 500, 1000, 2000, 4000, 8000, 15000, 30000, 50000][v === 100 ? 10 : Math.floor((v - 1) / 10)]
  , ageRate = a => a <= 3 ? 30 : a <= 6 ? 60 : a <= 12 ? 100 : a <= 17 ? 150 : a <= 25 ? 200 : a <= 35 ? 150 : a <= 45 ? 100 : a <= 55 ? 70 : a <= 65 ? 40 : a <= 75 ? 20 : 10;
function cpGrowth(i) {
    return p.job === '世界政府職員' && p.govRank >= 5 ? (i === '六式' ? (p.govRank >= 6 ? 3 : 2) : [0, 1, '武装色', '見聞色'].includes(i) ? (p.govRank >= 6 ? 2 : 1.5) : 1) : 1
}
function grow(i, m=1) {
    if (i === 3)
        return;
    m *= cpGrowth(i) * (p.r[0] === "人間族" ? 1.5 : 1);
    let v = Math.max(1, Math.round(12 * ageRate(age()) / 100 * p.r[3] / 100 * p.t[i][3] / 100 * p.mentor / 100 * m));
    p.real[i] = (p.eliteRank || p.bountyGrowthTier || p.revRank || p.navyRank || p.titles?.length) ? Math.max(p.real[i], Math.min(cap(p.pot[i]), p.real[i] + v)) : Math.min(cap(p.pot[i]), p.real[i] + v);
    if (!p.trained.includes(i))
        p.trained.push(i)
}
function effect(i) {
    let x = 0;
    if (p.power) {
        let v = p.power.master
          , m = v <= 10 ? .1 : v <= 25 ? .25 : v <= 50 ? .5 : v <= 75 ? .75 : v <= 90 ? .9 : v < 100 ? 1 : 1.2;
        x += (powerTypes[p.power.type][2][i] / 100 - 1) * (p.power.awake ? 2 : m)
    }
    if (i === 1) {
        let j = v => v === 0 ? 0 : v <= 25 ? 1 : v <= 50 ? 2 : v <= 75 ? 3 : v <= 90 ? 4 : v < 100 ? 5 : 6;
        x += [1, 1.2, 1.5, 2, 2.5, 3, 4][j(p.haki[1])] - 1;
        x += auraMartial();
        if (p.weapon && p.weapon.hp > 0)
            x += atk[p.weapon.g] / 100 * (1.05 ** p.weapon.up) - 1;
        if (p.weapon?.curse)
            x += .5
    }
    if (i === 5)
        x += auraMental();
    return Math.round(p.real[i] * (1 + x) * (i === 1 ? techMultiplier() : 1))
}
function die(t) {
    rankSync();
    disbandOrganizations();
    if (p.job === '海賊' || p.bounty > 0)
        resetWanted('死亡');
    p.dead = true;
    p.cause = t;
    log('死亡：' + t);
    p.ap = 0
}
function use(n, fn) {
    if (!p || p.dead || p.prison || p.ap < n)
        return;
    if (p.pending.length) {
        alert('先にイベントを選択してください');
        return
    }
    p.ap -= n;
    fn();
    p.peak = Math.max(p.peak, p.cash);
    save();
    render()
}
function train(i) {
    use(1, () => {
        grow(i);
        p.health = Math.max(1, p.health - 2);
        log(stats[i] + 'を鍛えた');
        if (i === 1) {
            techPractice();
            p.skill = Math.min(100, p.skill + 1);
            hakiTry('train');
            if (p.power) {
                p.power.master = Math.min(100, p.power.master + rand(1, 3));
                awaken(.1)
            }
        }
    }
    )
}
function hakiTry(mode) {
    let req = [[7, 30, 10, 40, 100], [10, 10, 30, 40, 300], [5, 1, 1, 60, 50]]
      , ch = mode === 'fight' ? [5, 5, 1] : mode === 'near' ? [20, 20, 10] : p.mentor >= 200 ? [30, 30, 5] : [1, 1, .1];
    req.forEach( (r, i) => {
        if (i === 2 && !p.aura)
            return;
        if (age() >= r[0] && p.pot[0] >= r[1] && p.pot[1] >= r[2] && p.pot[5] >= r[3] && p.real[1] >= r[4]) {
            if (p.haki[i] > 0)
                p.haki[i] = Math.min(100, p.haki[i] + cpGrowth(i === 0 ? '見聞色' : i === 1 ? '武装色' : '覇王色'));
            else if (roll(ch[i])) {
                p.haki[i] = 1;
                log(['見聞色の覇気', '武装色の覇気', '覇王色の覇気'][i] + 'を発現した')
            }
        }
    }
    )
}
function awaken(ch) {
    if (p.power && !p.power.awake && p.power.master >= 90 && p.pot[5] >= 70 && p.year - p.power.since >= 3 && roll(ch)) {
        p.power.awake = true;
        log('悪魔の実の能力が覚醒した')
    }
}
function foundPower() {
    let r = w(powerTypes)
      , i = powerTypes.indexOf(r)
      , n = pick(powerNames[i]);
    p.pending.push({
        t: '悪魔の実「' + powerDisplayName(n) + '」を見つけた',
        kind: 'power',
        i,
        n
    })
}
function powerChance() {
    let mult = ({
        '商人': 2,
        '海軍': 3,
        '海賊': 5,
        '革命軍': 5,
        '賞金稼ぎ': 4,
        '考古学者': 8
    }[p.job] || 1);
    return [.005, .01, .01, .01, .1, .3, .01, .02, .5, .05][p.sea] * mult
}
function weapon() {
    let g = w(grades.map( (n, i) => [i, weights[i]]))[0];
    return {
        g,
        hp: 100,
        up: 0,
        bond: 0,
        fame: 0,
        curse: roll(.01)
    }
}
function fight() {
    use(1, () => {
        let strength = stats.reduce( (s, _, i) => s + effect(i) * [.15, .4, .2, .05, .05, .15][i], 0)
          , enemy = strength * pick([.3, .5, .7, .9, 1, 1.1, 1.5, 2, 3])
          , ratio = strength / enemy
          , x = [.01, .05, .1, .2, .3, .5, .7, .9, 1, 1.1, 1.5, 2, 3, 5, 10, 100]
          , y = [.0001, .001, .01, .1, 1, 5, 15, 40, 50, 60, 80, 95, 99, 99.9, 99.99, 99.9999]
          , i = x.findIndex(v => v >= ratio)
          , chance = i <= 0 ? y[0] : y[i - 1] + (y[i] - y[i - 1]) * (ratio - x[i - 1]) / (x[i] - x[i - 1]);
        chance = auraIncapacitate(enemy, withCrewChance(chance));
        let win = roll(chance);
        titleBattle(win, enemy);
        p.health = Math.max(1, p.health - (win ? rand(1, 8) : rand(10, 50)));
        grow(1, enemy > strength ? 2 : enemy < strength ? .5 : 1);
        battleGrowth(win && enemy > strength ? 10 : 0);
        if (p.weapon) {
            p.weapon.hp = Math.max(0, p.weapon.hp - (enemy > strength ? 3 : 1) * (p.haki[1] > .0 ? .2 : 1) / (p.weapon.black ? 3 : 1));
            if (win) {
                p.weapon.fame = Math.min(10000, p.weapon.fame + (enemy > strength ? 10 : 1))
            }
            if (p.weapon.curse) {
                p.spirit -= 3;
                if (roll(.01))
                    die('呪い')
            }
        }
        if (win) {
            p.wins++;
            gainFame(enemy > strength ? 10 : 1);
            p.cash += rand(10000, 100000);
            if (p.job === '海賊')
                addWanted(Math.round(estimatePirateBounty(enemy) * .2), '戦闘勝利');
            if (p.job === '海軍')
                navyCredit(1, 2);
            log('戦闘に勝利（勝率 ' + chance.toFixed(1) + '%）')
        } else {
            if (p.job === '海賊') {
                loseCrew(false);
                resetWanted('戦闘敗北')
            } else if (p.job === '革命軍') {
                p.supporters = Math.floor((p.supporters || 0) * .8);
                resetWanted('戦闘敗北')
            }
            ;log('戦闘に敗北');
            if (p.health < 20 && roll(20 * (100 - p.pot[2]) / 100))
                die('戦死');
            else if (p.health < 20 && roll(5)) {
                grow(1, 5);
                if (roll(.5))
                    p.pot[1] = Math.min(100, p.pot[1] + 5);
                log('瀕死から覚醒した')
            }
        }
    }
    )
}
const events = [['新しい人物との出会い', 80, 'person'], ['友人ができる', 30, 'person'], ['家族の出来事', 30, 'family'], ['臨時収入', 15, 'cash'], ['財産の損失', 5, 'loss'], ['事故', 2, 'hurt'], ['犯罪に巻き込まれる', 2, 'hurt'], ['技能を学ぶ機会', 30, 'skill'], ['才能の発見', 5, 'skill'], ['潜在能力の覚醒', .001, 'potential'], ['未知の島', 1, 'explore'], ['宝箱', 2, 'cash'], ['財宝', .1, 'treasure'], ['遺跡', .5, 'explore'], ['沈没船', .5, 'explore'], ['良業物発見', .01, 'weapon'], ['最上大業物発見', .0001, 'legend'], ['海賊の襲撃', 4, 'hurt'], ['海軍との遭遇', 20, 'person'], ['賞金稼ぎとの遭遇', 2, 'hurt'], ['海王類との遭遇', 1, 'hurt'], ['自然災害', 1, 'hurt'], ['戦争', 1, 'hurt'], ['誘拐・拘束', .1, 'hurt'], ['著名人物との遭遇', 1, 'person'], ['世界的有名人物', .1, 'person'], ['四皇', .01, 'person'], ['世界政府の機密', .001, 'explore'], ['ポーネグリフ', .001, 'explore'], ['歴史を変える機会', .0001, 'explore']];
function resolve(yes) {
    let e = p.pending.shift();
    if (!e)
        return;
    if (!yes) {
        log(e.t + '：見送った');
        save();
        render();
        return
    }
    switch (e.kind) {
    case 'power':
        if (p.power) {
            die('悪魔の実の能力の重複取得')
        } else {
            p.power = {
                type: e.i,
                name: e.n,
                master: 0,
                since: p.year,
                awake: false
            };
            log(powerDisplayName(e.n) + 'の悪魔の実の能力を得た')
        }
        break;
    case 'person':
        p.relations.push({
            n: name(),
            aff: rand(5, 30),
            trust: 0,
            love: 0,
            age: p.age + rand(-2, 2),
            pot: stats.map( () => rand(30, 70))
        });
        break;
    case 'cash':
        {
            let v = rand(1000, 100000);
            p.cash += v;
            log(e.t + '：' + money(v) + 'を獲得した');
            break
        }
        ;
    case 'loss':
        {
            let v = Math.min(p.cash, rand(1000, 100000));
            p.cash -= v;
            log(money(v) + 'を失った');
            break
        }
        ;
    case 'treasure':
        {
            let v = rand(1000000, 10000000);
            p.cash += v;
            log('財宝を売却し' + money(v) + 'を得た');
            break
        }
        ;
    case 'hurt':
        p.health = Math.max(1, p.health - rand(5, 40));
        if (p.health < 15 && roll(10))
            die('事件に巻き込まれた');
        break;
    case 'mentor':
        p.mentor = Math.max(120, p.mentor);
        break;
    case 'elite':
        p.mentor = Math.max(200, p.mentor);
        break;
    case 'master':
        p.mentor = 300;
        break;
    case 'skill':
        grow(0);
        break;
    case 'potential':
        {
            let i = pick([0, 1, 2, 4, 5]);
            p.pot[i] = Math.min(100, p.pot[i] + 5);
            break
        }
    case 'weapon':
        p.weapon = weapon();
        p.weapon.g = 3;
        break;
    case 'legend':
        p.weapon = weapon();
        p.weapon.g = 5;
        break;
    case 'explore':
        gainFame(10);
        p.cash += 30000;
        break;
    case 'family':
        p.spirit = Math.min(100, p.spirit + 5);
        log('家族と過ごし、精神状態が回復した')
    }
    if (!['cash', 'loss', 'treasure', 'family', 'power'].includes(e.kind))
        log(e.t + '：' + ({
            hurt: '負傷した',
            mentor: '師匠に弟子入りした',
            elite: '一流の師匠に弟子入りした',
            master: '世界最高峰の師匠に弟子入りした',
            skill: '知力が成長した',
            potential: '潜在能力が上昇した',
            weapon: '良業物を装備した',
            legend: '最上大業物を装備した',
            explore: '探索に成功し、名声と報酬を得た',
            person: '知人が増えた'
        }[e.kind] || '選択を実行した'));
    save();
    render()
}
function advance() {
    if (p.dead || p.pending.length)
        return;
    careerHistorySync();
    p.age++;
    p.year++;
    p.ap = 12;
    log(p.age + '歳になった');
    p.major = 0;
    p.cash = Math.max(0, p.cash + monthlyPay() * 12 * worldFactor("income") - (age() >= 18 ? 600000 : 0) + p.business.filter(b => !b.company).reduce( (a, b) => a + b.cost * .2, 0));
    p.children.forEach(c => c.age++);
    p.relations.forEach(r => r.age++);
    p.health = Math.min(100, p.health + (p.house ? 18 : 12));
    p.spirit = Math.min(100, p.spirit + 20);
    let a = age()
      , longevityAge = p.r[0] === '重骨族' && p.r[2] === 150 ? Math.floor(a * 100 / 150) : a
      , bins = [0, 3, 6, 12, 17, 25, 35, 45, 55, 65, 75, 85, 95, 999]
      , i = bins.findIndex(n => longevityAge <= n);
    let disease = [10, 8, 5, 3, 3, 4, 5, 8, 12, 20, 30, 45, 60, 80][i]
      , death = [1, .2, .05, .01, .01, .02, .03, .1, .3, 1, 3, 10, 25, 50][i];
    if (roll(disease * (150 - p.pot[4]) / 100)) {
        p.ill = pick(['感染症', '慢性疾患', '栄養失調', '熱中症', '中毒', '難病']);
        p.health = Math.max(1, p.health - rand(5, 30));
        log(p.ill + 'を患った')
    }
    if (roll(death * (150 - p.pot[2]) / 100))
        die('自然死');
    if (p.ill && p.health < 20 && roll(10))
        die('病死');
    let aging = longevityAge <= 45 ? 0 : longevityAge <= 55 ? .5 : longevityAge <= 65 ? 1 : longevityAge <= 75 ? 2 : longevityAge <= 85 ? 3 : longevityAge <= 95 ? 5 : 8;
    [1, 2, 4].forEach(j => p.real[j] = Math.max(1, Math.round(p.real[j] * (1 - aging / 100))));
    if (longevityAge >= 76)
        [0, 5].forEach(j => p.real[j] = Math.max(1, Math.round(p.real[j] * (1 - (longevityAge <= 85 ? .5 : longevityAge <= 95 ? 1 : 2) / 100))));
    for (let j of [1, 2, 4, 5]) {
        p.last[j] = p.trained.includes(j) ? 0 : (p.last[j] || 0) + 1;
        if (p.last[j])
            p.real[j] = Math.max(1, Math.round(p.real[j] * (1 - (p.last[j] >= 10 ? .3 : p.last[j] >= 5 ? .2 : p.last[j] >= 3 ? .15 : .1))))
    }
    p.trained = [];
    if (p.weapon) {
        p.weapon.bond = Math.min(100, p.weapon.bond + 3);
        if (p.weapon.curse && roll(.1))
            die('呪い')
    }
    if (!p.dead) {
        if (roll(powerChance()))
            foundPower();
        let eligible = events.filter(e => roll(Math.min(100, e[1] * (e[2] === "hurt" ? (e[0] === "事故" ? 1 : worldFactor("fight") * (e[0] === "海賊の襲撃" ? worldFactor("sea") : 1)) : e[0] === "海軍との遭遇" ? worldFactor("sea") : 1))) && (a >= 7 || ['person', 'family', 'cash', 'loss', 'hurt'].includes(e[2])));
        eligible.forEach(e => p.pending.push({
            t: e[0],
            kind: e[2]
        }));
        if (p.year % 4 === 0 && !royalEligible())
            log('レヴェリー開催（ゲーム設定）');
        if (p.year > 1541 && roll(5))
            log('新時代の海域情勢が変化した')
    }
    p.peak = Math.max(p.peak, p.cash);
    save();
    render()
}
function btn(t, fn, disabled=false) {
    return '<button ' + (disabled ? 'disabled ' : '') + 'onclick="' + fn + '">' + esc(t) + '</button>'
}
function home() {
    p = null;
    let s = slots();
    $('app').innerHTML = '<section class="new-life"><h2>新しい人生</h2><p>海円暦1441〜1541年。どの島に、どんな家族のもとに生まれるかは運命次第。</p><button class="primary random-birth" onclick="create()">ランダム出生</button></section><section><h2>保存された人生</h2>' + Object.keys(s).map( (k, i) => '<p>' + esc(k) + ' · ' + esc(s[k].name) + ' · ' + s[k].age + '歳 ' + btn('再開', 'loadSlot(' + i + ')') + '</p>').join('') + (!Object.keys(s).length ? 'まだ記録がありません。' : '') + '</section><section><h3>ゲームについて</h3><p>数値ベースの非公式ファン制作人生シミュレーション。原作・権利者との関係はありません。セーブ・称号図鑑・ランキングはこのブラウザ内の個人記録です。別端末や別ブラウザに自動同期されず、ブラウザのデータ削除で記録が消えます。</p></section>'
}
function loadSlot(i) {
    let s = slots();
    p = s[Object.keys(s)[i]];
    p.albumId ??= albumLifeId(p);
    if (p.age === 0)
        p.albumBirthClass ??= p.c;
    if (!p.labels6) {
        migrateLabels(p);
        p.labels6 = true;
    }
    if (!p.labels7) {
        migrateLabels7(p);
        p.labels7 = true;
        save();
    }
    if (!p.weaponSchema) {
        if (p.weapon) {
            p.weapon.g = [0, 1, 2, 2, 2, 3, 4, 5, 5][p.weapon.g] ?? 1;
            delete p.weapon.n;
            delete p.weapon.material;
        }
        p.weaponSchema = 9;
        save();
    }
    tab = '人生';
    render()
}
function setTab(t) {
    tab = t;
    render()
}
function manual() {
    let n = prompt('セーブ名', '記録 ' + p.gen + '代目');
    if (n) {
        save(n.slice(0, 50));
        alert(storageOK ? '保存しました' : '保存できませんでした')
    }
}
function share() {
    let t = '青い星のあなた ' + p.name + '｜海円暦' + p.born + '年生｜' + p.age + '歳｜' + raceDisplayName(p.r[0]) + '｜' + p.job + '｜資産 ' + money(p.cash) + '｜名声 ' + p.fame + '｜勝利 ' + p.wins + (p.dead ? (p.arrested ? '｜終了理由 ' : '｜死因 ') + p.cause : '');
    if (p.dead) {
        let x = lifeSummary();
        t += '\n' + x.story + '\n海域：' + x.seasList.join(' → ') + '\n最高所持金：' + money(p.peak) + '\n功績：' + x.feats.join('／')
    }
    if (navigator.share)
        navigator.share({
            text: t
        }).catch( () => {}
        );
    else if (navigator.clipboard)
        navigator.clipboard.writeText(t).then( () => alert('コピーしました')).catch( () => prompt('結果をコピー', t));
    else
        prompt('結果をコピー', t)
}
// Public-facing result sharing: send only a short result, never the save or ranking data.
const shareGameURL = 'https://soukai-life-chronicle.profoundburr3.chatgpt.site';
function xResultText(x) {
    const cut = (v, n) => Array.from(String(v || '不明')).slice(0, n).join('');
    const rank = rarityEvaluation().match(/^希少度 ([A-Z]+)/)?.[1] || 'F';
    let t = '青い星のあなた｜' + rank + 'ランク\n' + cut(x.name, 12) + '・' + x.age + '歳｜' + cut(raceDisplayName(x.r[0]), 10) + '\n出生地：' + cut(x.birthLocation, 12) + '｜' + cut(x.job, 12) + '\n実効武力：' + effect(1).toLocaleString('ja-JP') + '\n';
    const titles = prestigeSort(lifeAcquiredTitleNames(x));
    if (titles.length)
        t += '称号：' + cut(titles[0], 16) + (titles.length > 1 ? 'ほか ' + (titles.length - 1) + '種' : '') + '\n';
    return window.gameEnglish?.() ? gameTranslate(t) + '#BluePlanetLife' : t + '#青い星のあなた'
}
function shareX() {
    if (!p || !p.dead)
        return;
    const url = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(xResultText(p)) + '&url=' + encodeURIComponent(shareGameURL);
    window.open(url, '_blank', 'noopener,noreferrer')
}
// Result image is rendered locally; no save or ranking information is uploaded.
function resultImageCanvas() {
    const c = document.createElement('canvas')
      , w = 1080
      , pad = 72
      , ctx = c.getContext('2d');
    const rank = rarityEvaluation().match(/^希少度 ([A-Z]+)/)?.[1] || 'F';
    const titles = prestigeSort(lifeAcquiredTitleNames(p));
    const font = (size, bold=false) => ctx.font = (bold ? '700 ' : '400 ') + size + 'px system-ui, sans-serif';
    const wrap = (value, width, size) => {
        value = window.gameTranslate ? gameTranslate(value) : value;
        font(size);
        let lines = []
          , line = '';
        for (const ch of Array.from(String(value ?? '—'))) {
            if (line && ctx.measureText(line + ch).width > width) {
                lines.push(line);
                line = ''
            }
            line += ch
        }
        if (line)
            lines.push(line);
        return lines.length ? lines : ['—']
    }
    ;
    const info = [['出生地', p.birthLocation || p.location], ['種族', raceDisplayName(p.r[0])], ['最終職業', p.job], ['終了理由', p.cause], ['最高資産', money(p.peak)], ['懸賞金', money(p.bounty)], ['名声', p.fame], ['戦闘勝利', p.wins]];
    const rows = [];
    for (let i = 0; i < info.length; i += 2) {
        rows.push(info.slice(i, i + 2).map( ([label,value]) => ({
            label,
            lines: wrap(value, 420, 36)
        })))
    }
    const titleLines = titles.length ? titles.flatMap(n => wrap(titleStarText(n) + '  ' + n, w - pad * 2 - 48, 32).map(line => ({
        line,
        color: titleStarColor(n)
    }))) : [{
        line: 'なし',
        color: '#e4eef4'
    }];
    const recapLines = Array.from(document.querySelectorAll('.life-recap h3,.life-recap p')).flatMap(el => wrap(el.innerText || el.textContent, w - pad * 2, 28));
    const nameLines = wrap(p.name + '　' + p.age + '歳', w - pad * 2, 48);
    const rowHeight = r => 56 + Math.max(...r.map(v => v.lines.length)) * 45;
    c.width = w;
    c.height = 510 + nameLines.length * 58 + rows.reduce( (a, r) => a + rowHeight(r), 0) + titleLines.length * 43 + recapLines.length * 38 + (recapLines.length ? 65 : 0) + 230;
    const h = c.height;
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#102f46');
    gradient.addColorStop(1, '#081725');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d9b76d';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    const txt = (v, x, y, size, color='#e4eef4', bold=false) => {
        font(size, bold);
        ctx.fillStyle = color;
        ctx.fillText(window.gameTranslate ? gameTranslate(v) : String(v), x, y)
    }
    ;
    txt('青い星のあなた', pad, 112, 48, '#f3d493', true);
    txt('LIFE CHRONICLE  /  人生結果', pad, 158, 27, '#a5c1d3');
    txt('人生の希少度', pad, 226, 32, '#b4c9d8');
    txt(rank, pad, 382, 145, '#f5d487', true);
    txt('ランク', pad + Math.max(130, ctx.measureText(rank).width) + 28, 375, 40, '#f5d487', true);
    let y = 445;
    for (const line of nameLines) {
        txt(line, pad, y, 48, '#ffffff', true);
        y += 58
    }
    txt('海円暦 ' + p.born + '年生  ｜  第' + p.gen + '世代', pad, y, 29, '#b4c9d8');
    y += 55;
    for (const row of rows) {
        ctx.fillStyle = '#17394d';
        ctx.fillRect(pad, y, w - pad * 2, rowHeight(row) - 10);
        row.forEach( (item, i) => {
            const x = pad + 24 + i * 460;
            txt(item.label, x, y + 33, 24, '#afcad8');
            item.lines.forEach( (line, j) => txt(line, x, y + 77 + j * 45, 36, '#ffffff', true))
        }
        );
        y += rowHeight(row)
    }
    txt('実効武力  ' + effect(1).toLocaleString('ja-JP'), pad, y + 40, 36, '#f3d493', true);
    y += 82;
    txt('獲得称号  ' + titles.length + '種類', pad, y + 30, 32, '#f3d493', true);
    y += 76;
    for (const item of titleLines) {
        txt(item.line, pad + 12, y, 32, item.color);
        y += 43
    }
    if (recapLines.length) {
        y += 35;
        txt('人生の終幕', pad, y, 32, '#f3d493', true);
        y += 40;
        for (const line of recapLines) {
            txt(line, pad, y, 28);
            y += 38
        }
    }
    txt('あなたはどんな人生を歩む？', pad, h - 98, 30, '#f3d493', true);
    txt('非公式ファン制作  /  #青い星のあなた', pad, h - 56, 23, '#aac2d0');
    return c;
}
const quotePostURL = 'https://x.com/ionkd1ahpazhgrh/status/2131613414149804210';
function quoteIntent(text) {
    return 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(quotePostURL)
}
function openResultImage(quote=false) {
    if (!p?.dead)
        return;
    try {
        const c = resultImageCanvas()
          , png = c.toDataURL('image/png')
          , data = atob(png.split(',')[1])
          , bytes = Uint8Array.from(data, ch => ch.charCodeAt(0));
        const file = new File([bytes],'青い星のあなた-人生結果.png',{
            type: 'image/png'
        })
          , text = xResultText(p)
          , dialog = document.createElement('dialog');
        dialog.style.cssText = 'width:min(94vw,600px);max-height:90vh;overflow:auto;background:#142b3e;color:#e4eef5;border:1px solid #d9b76d;border-radius:12px;padding:16px;box-sizing:border-box';
        dialog.innerHTML = '<h2>人生結果の画像</h2><p>画像を保存、または共有メニューからXなどへ送れます。</p><div class="result-image-preview"></div><div class="grid"><button type="button" data-action="save">画像を保存</button><button type="button" data-action="share">画像付きで共有</button><button type="button" data-action="x">Xで投稿文を開く</button><button type="button" data-action="close">閉じる</button></div><p data-status role="status">Xの投稿画面に画像が自動添付されない場合は、保存した画像を添付してください。</p>';
        c.style.cssText = 'display:block;width:100%;height:auto;margin:0 auto 16px';
        const preview = document.createElement('img');
        preview.src = png;
        preview.alt = '人生結果画像（長押しで保存できます）';
        preview.style.cssText = c.style.cssText;
        dialog.querySelector('.result-image-preview').append(preview);
        document.body.append(dialog);
        const status = dialog.querySelector('[data-status]')
          , save = () => {
            const a = document.createElement('a');
            a.href = png;
            a.download = file.name;
            document.body.append(a);
            a.click();
            a.remove();
            status.textContent = '画像の保存を開始しました。Xの投稿画面で添付できます。'
        }
        ;
        dialog.querySelector('[data-action=save]').onclick = save;
        if (quote) {
            dialog.querySelector('h2').textContent = '結果画像付きで引用ポスト';
            dialog.querySelector('p').textContent = '画像を保存して元の投稿を開きます。Xで引用を選び、画像を添付してください。';
            const action = dialog.querySelector('[data-action=x]');
            action.textContent = '画像を保存して引用投稿へ';
            action.onclick = () => {
                save();
                window.open(quotePostURL, '_blank', 'noopener,noreferrer');
                status.textContent = '元の投稿でリポスト → 引用を選び、保存した画像を添付してください。'
            }
            ;
            const direct = document.createElement('button');
            direct.type = 'button';
            direct.textContent = '引用元URL付き投稿文を開く';
            direct.onclick = () => window.open(quoteIntent(text), '_blank', 'noopener,noreferrer');
            action.after(direct);
        }
        const canShare = typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({
            files: [file]
        });
        dialog.querySelector('[data-action=share]').onclick = async () => {
            if (!canShare) {
                save();
                return
            }
            try {
                await navigator.share({
                    files: [file],
                    text: text + '\n' + (quote ? quotePostURL : shareGameURL)
                })
            } catch (e) {
                if (e.name !== 'AbortError')
                    status.textContent = '共有できませんでした。画像を保存して添付してください。'
            }
        }
        ;
        if (!canShare)
            dialog.querySelector('[data-action=share]').textContent = '共有用画像を保存';
        if (!quote)
            dialog.querySelector('[data-action=x]').onclick = () => window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(shareGameURL), '_blank', 'noopener,noreferrer');
        dialog.querySelector('[data-action=close]').onclick = () => dialog.close();
        dialog.addEventListener('close', () => dialog.remove(), {
            once: true
        });
        dialog.showModal();
        if (quote)
            dialog.querySelector('[data-action=x]').click();
    } catch (e) {
        alert('結果画像を作成できませんでした。テキスト共有をご利用ください。');
        console.error(e)
    }
}
function job() {
    let n = +$('job').value;
    use(1, () => {
        if (checkRecruitment(jobs[n][0]) || !employmentAllowed(jobs[n][0]))
            return;
        if (p.job === '海賊' && jobs[n][0] !== '海賊')
            retirePirate();
        p.job = jobs[n][0];
        if (p.job === '海賊' && !p.bounty)
            addWanted(10000, '海賊活動開始');
        log(p.job + 'に就職した')
    }
    )
}
function voyage() {
    let n = +$('sea').value;
    if (!entryAllowed(n)) {
        alert('聖地への入域資格がありません');
        return
    }
    use(3, () => {
        let cost = seaTravelCost(p.ship ? 10000 : 30000);
        if (p.cash < cost) {
            p.ap += 3;
            alert('費用不足');
            return
        }
        payTravel(cost);
        p.sea = n;
        p.location = islands[n];
        p.countries ??= {};
        p.countries[p.location] ??= newCountry(p.location);
        log(islands[n] + 'へ航海した')
    }
    )
}
function rest() {
    use(1, () => {
        p.health = Math.min(100, p.health + 25);
        p.spirit = Math.min(100, p.spirit + 25);
        log('休息した')
    }
    )
}
function treat() {
    use(1, () => {
        let cost = p.health < 40 ? 500000 : 10000;
        if (p.cash < cost) {
            p.ap++;
            alert('費用不足');
            return
        }
        p.cash -= cost;
        p.health = Math.min(100, p.health + 50);
        p.ill = null;
        log('治療を受けた')
    }
    )
}
function buy() {
    use(1, () => {
        let a = weapon()
          , cost = 50000 * price[a.g];
        if (p.cash < cost) {
            p.ap++;
            alert('価格 ' + money(cost) + '、資金不足');
            return
        }
        p.cash -= cost;
        p.weapon = a;
        log(grades[a.g] + 'を購入した')
    }
    )
}
function repair() {
    use(1, () => {
        if (!p.weapon || !p.weapon.hp)
            return;
        let cost = 5000 * price[p.weapon.g];
        if (p.cash < cost) {
            p.ap++;
            return alert('資金不足')
        }
        p.cash -= cost;
        p.weapon.hp = 100;
        log('武器修理')
    }
    )
}
function upgrade() {
    use(1, () => {
        let a = p.weapon
          , c = 10000 * price[a.g];
        if (a.up >= 10 || p.cash < c) {
            p.ap++;
            return alert('条件不足')
        }
        p.cash -= c;
        if (roll(95 - 5 * a.up)) {
            a.up++;
            log('強化成功')
        } else
            log('強化失敗')
    }
    )
}
function craft() {
    use(1, () => {
        let g = +$('grade').value
          , ms = [500, 10000, 50000, 300000, 1000000, 5000000]
          , req = [0, 10, 50, 75, 85, 95]
          , intel = [1, 10, 30, 45, 55, 65]
          , ch = [100, 90, 60, 30, 15, 10];
        if (p.forge < req[g] || p.pot[0] < intel[g] || p.cash < ms[g]) {
            p.ap++;
            return alert('鍛造熟練度・知力・資金が不足')
        }
        p.cash -= ms[g];
        p.forge = Math.min(100, p.forge + 1);
        if (roll(smithSuccess(g))) {
            p.weapon = weapon();
            p.weapon.g = g;
            log('製造成功：' + grades[g]);
            recordCraft(g)
        } else
            log('製造失敗')
    }
    )
}
function meet() {
    use(1, () => {
        p.relations.push({
            n: name(),
            aff: 10,
            trust: 0,
            love: 0,
            age: Math.max(0, p.age + rand(-3, 3)),
            pot: stats.map( () => rand(30, 70))
        });
        log('新しい知人ができた')
    }
    )
}
function social(i, type) {
    use(1, () => {
        let r = p.relations[i];
        if (type === 'talk') {
            r.aff = Math.min(100, r.aff + 1);
            r.trust = Math.min(100, r.trust + 2)
        }
        if (type === 'help') {
            r.aff = Math.min(100, r.aff + 10);
            r.trust = Math.min(100, r.trust + 5)
        }
        if (type === 'love') {
            if (age() < 15 || r.age * p.r[3] / 100 < 15)
                return;
            r.love = Math.min(100, r.love + 20);
            r.aff = Math.min(100, r.aff + 5)
        }
        if (type === 'marry') {
            if (!isAmazonLily() && age() >= 18 && r.age * p.r[3] / 100 >= 18 && r.aff >= 80 && r.trust >= 70 && r.love >= 80 && !p.spouse) {
                if (!familyPay(300000)) {
                    log('結婚費用が不足した');
                    return
                }
                p.spouse = r.n;
                log(r.n + 'と結婚した')
            } else {
                p.ap++;
                alert('結婚条件不足')
            }
        }
    }
    )
}
function child() {
    if (isAmazonLily())
        return;
    use(1, () => {
        if (!p.spouse || age() < 18 || (p.sex === '女性' ? age() : (p.relations.find(r => r.n === p.spouse)?.age || p.age) * p.r[3] / 100) > 45) {
            p.ap++;
            return
        }
        if (!roll(60)) {
            log('今年は子供を授からなかった');
            return
        }
        let r = p.relations.find(r => r.n === p.spouse);
        for (let k = 0; k < (roll(1) ? 2 : 1); k++) {
            let c = {
                name: name(),
                r: p.r,
                sex: pick(['男性', '女性']),
                pot: p.pot.map( (v, i) => clamp(Math.round(v * .25 + (r?.pot[i] || 50) * .25 + (p.r[4]?.[i] || 50) * .3 + rand(1, 100) * .2), 1, 100)),
                year: p.year,
                age: 0,
                sea: p.sea,
                location: p.location || islands[p.sea],
                country: JSON.parse(JSON.stringify(currentCountry())),
                birthNonmember: !currentCountry().member,
                parents: [p.job, r?.role && jobs.some(j => j[0] === r.role) ? r.role : '不明'],
                gen: p.gen + 1,
                cash: 0,
                inheritedClass: ['高級貴族', '上級貴族', '下級貴族', '王族', '最高貴族'].includes(p.c) ? p.c : celestial() ? '最高貴族' : null,
                eliteSeats: p.eliteSeats ? JSON.parse(JSON.stringify(p.eliteSeats)) : null
            };
            p.children.push(c);
            log(c.name + 'が誕生した')
        }
    }
    )
}
function inherit(i) {
    let c = p.children[i];
    c.worldFree = false;
    c.cash = p.cash;
    c.eliteSeats = p.eliteSeats ? JSON.parse(JSON.stringify(p.eliteSeats)) : null;
    c.nation = p.nation ? JSON.parse(JSON.stringify(p.nation)) : null;
    save('第' + p.gen + '世代 ' + p.name);
    let inheritedBlade = p.weapon?.black ? JSON.parse(JSON.stringify(p.weapon)) : null;
    create(c);
    if (inheritedBlade) {
        p.weapon = inheritedBlade;
        p.weapon.useYears = 0;
        p.weapon.battles = 0;
        p.weapon.bond = 0;
        log('黒刀を継承した');
        save();
        render()
    }
    if (c.worldFree) {
        p.worldFree = true;
        p.c = p.c === '奴隷' ? '一般市民' : p.c;
    }
    if (c.eliteSeats) {
        p.eliteSeats = c.eliteSeats;
        for (let seat of Object.keys(p.eliteSeats))
            if (p.eliteSeats[seat] === 'player')
                p.eliteSeats[seat] = p.year + 1;
    }
    if (c.nation) {
        p.nation = c.nation;
        p.nation.leader = p.name;
        log('国家を継承した');
        save();
        render()
    }
}
function business() {
    use(1, () => {
        if (p.cash < 1000000) {
            p.ap++;
            return alert('資金不足')
        }
        let n = $('business').value;
        p.cash -= 1000000;
        p.business.push({
            n,
            cost: 1000000
        });
        log(n + 'を開業した')
    }
    )
}
function render() {
    if (!p)
        return home();
    let a = age()
      , d = p.dead
      , disabled = d || p.ap === 0 || p.pending.length > 0
      , tabs = ['人生', '能力', '行動', '仕事', '武器', '人間関係', '年表', '設定'];
    let html = '<section class="profile"><small>海円暦 ' + p.year + '年　｜　第' + p.gen + '世代</small><h2>' + esc(p.name) + '　' + p.age + '歳</h2><div class="equip-badge">装備：' + (p.weapon ? (p.weapon.black ? '黒刀・' : '') + grades[p.weapon.g] : '未装備') + '</div><p>' + esc(raceDisplayName(p.r[0])) + ' · ' + esc(displayText(p.c)) + ' · ' + esc(p.location || islands[p.sea]) + ' / ' + seas[p.sea] + '</p><div class="grid profile-controls"><div class="stat">所持金 <b>' + money(p.cash) + '</b></div><div class="stat vital-health">体調<div class="bar"><i style="width:' + p.health + '%"></i></div></div><div class="stat vital-spirit">精神<div class="bar"><i style="width:' + Math.max(0, p.spirit) + '%"></i></div></div></div>' + radarStatus() + abilityStatus() + serviceStatus() + '</section>';
    if (d) {
        html = rarityHeroHTML() + html;
        html += '<section><h2>人生の終幕</h2><p>' + (p.arrested ? '逮捕時' : '享年') + ' ' + p.age + '歳　' + (p.arrested ? '終了理由：' : '死因：') + esc(p.cause) + '</p><p>最高資産 ' + money(p.peak) + ' / 勝利 ' + p.wins + ' / 名声 ' + p.fame + '</p>' + lifeSummaryHTML() + btn('結果共有', 'share()') + p.children.map( (c, i) => '<p>' + esc(c.name) + ' ' + c.age + '歳 ' + btn('継承', 'inherit(' + i + ')') + '</p>').join('') + '</section>'
    }
    if (!d && p.pending.length) {
        html += '<section class="notice"><h2>人生イベント</h2><p>' + esc(displayText(powerEventText(p.pending[0].t))) + '</p><div class="grid">' + btn('対応する', 'resolve(true)') + btn('見送る', 'resolve(false)') + '</div></section>'
    }
    html += '<section class="timeline">';
    html += '<h2>人生年表 <small>LIVE</small></h2><div id="live-log" class="live-log">' + p.logs.slice().reverse().map(l => '<div class="log"><small>海円暦' + l.y + '年 / ' + l.a + '歳</small><br>' + esc(powerEventText(displayText(raceLogDisplay(l.t)))) + '</div>').join('') + '</div>';
    html += '</section>';
    html += '<section class="equipment"><h2>装備</h2>' + (p.weapon ? '<p>' + grades[p.weapon.g] + ' / 耐久 ' + (p.weapon.hp <= 0 ? '破損' : '') + '<div class="bar"><i style="width:' + p.weapon.hp + '%"></i></div>強化 ' + p.weapon.up + ' / 愛着 ' + p.weapon.bond + ' / 名声 ' + p.weapon.fame + (p.weapon.curse ? ' / 呪い' : '') + '</p>' : '<p>未装備</p>') + '</section>';
    html += '<section class="work-panel"><h2>職業と資産</h2><p>現在：' + esc(p.job) + ' / 年収 ' + money(monthlyPay() * 12) + '</p>' + careerAssetHTML() + '</section>';
    html += '<section class="relations-panel"><h2>人間関係</h2><p>配偶者：' + esc(p.spouse || 'なし') + '</p><p>子供：' + (p.children.map(c => esc(c.name) + ' ' + c.age + '歳').join('、') || 'なし') + '</p>' + p.relations.map(r => '<div class="log"><b>' + esc(r.n) + '</b>　' + r.age + '歳<br>好感・信頼・恋愛<div class="bar"><i style="width:' + Math.max(0, r.aff) + '%"></i></div><div class="bar"><i style="width:' + r.trust + '%"></i></div><div class="bar"><i style="width:' + r.love + '%"></i></div></div>').join('') + '</section>';
    html += '<section class="birth-panel">';
    html += '<h2>出生記録</h2><p>出生：海円暦' + p.born + '年 / ' + p.sex + ' / 人間換算 ' + a + '歳</p><p>家族：' + p.f + '<br>両親の職：' + p.parents.join('・') + '<br>出生事情：' + esc(displayText(p.b)) + '<br>Dの一族：' + (p.rare ? 'あり' : 'なし') + '<br>平均寿命：' + p.r[2] + '年</p><h3>現在</h3><p>' + p.job + '　名声 ' + p.fame + '　懸賞金 ' + money(p.bounty) + '<br>病気：' + (p.ill || 'なし') + '</p>' + btn('次の年へ', 'advance()', d || p.pending.length > 0) + ' ' + btn('手動セーブ', 'manual()') + ' ' + btn('結果共有', 'share()');
    html += '</section>';
    html += '<section class="settings-panel">';
    html += '<h2>保存と仕様</h2>' + btn('手動セーブ', 'manual()') + ' ' + btn('結果共有', 'share()') + '<p>自動保存：' + (storageOK ? '利用可能' : '利用不可') + '</p><p>確定値を基礎にした独自世界版。抽選比率は合計値で正規化。公式固有データなし。</p><p>未実装・簡略化：個別の歴史人物・血統名、詳細な地域補正、全能力図鑑、船舶・銀行・破産、個別戦闘技・戦闘スタイル・黒刀化、詳細な医療・家族の死亡・組織階級、完全な原作年表。通常選択は年1回、重大な転機は年最大3件。</p>';
    html += '</section>';
    if (!d)
        html += '<button class="primary" style="width:100%" onclick="advance()" ' + (p.pending.length ? 'disabled' : '') + '>次の年へ進む</button>';
    $('app').innerHTML = html;
}

// v2: relationship choices and adjustable automatic yearly progression.
let autoTimer = null
  , autoSpeed = 1
  , autoPolicy = 'auto'
  , autoHint = '';
const actionsSocial = [['会話', 'talk', 1, 2, 0, 0], ['食事', 'meal', 2, 2, 0, 500], ['遊ぶ', 'play', 3, 2, 0, 0], ['修行', 'train', 3, 3, 0, 0], ['冒険', 'adventure', 5, 4, 0, 0], ['贈り物', 'gift', 5, 2, 0, 5000], ['助ける', 'help', 10, 5, 0, 0], ['約束を守る', 'promise', 5, 8, 0, 0], ['告白', 'confess', 20, 3, 20, 0], ['口論', 'argue', -5, -5, -5, 0], ['約束を破る', 'break', -10, -15, -5, 0], ['裏切る', 'betray', -50, -50, -30, 0]];
function interact(r, k) {
    let a = actionsSocial.find(x => x[1] === k);
    if (!a)
        return false;
    if (k === 'confess' && (age() < 15 || r.age * p.r[3] / 100 < 15))
        return false;
    if (age() < 4 && !['talk', 'play'].includes(k))
        return false;
    if (p.cash < a[5]) {
        alert('資金不足');
        return false
    }
    p.cash -= a[5];
    if (k === 'confess' && !roll(clamp(r.aff + 30, 10, 95))) {
        r.aff = clamp(r.aff - 5, -100, 100);
        log(r.n + 'への告白は実らなかった');
        return true
    }
    r.aff = clamp(r.aff + a[2], -100, 100);
    r.trust = clamp(r.trust + a[3], 0, 100);
    r.love = clamp(r.love + a[4], 0, 100);
    if (k === 'train')
        grow(1);
    if (k === 'adventure') {
        p.fame++;
        if (roll(15))
            p.cash += rand(1000, 10000)
    }
    log(r.n + '：' + a[0]);
    return true
}
function relationAction(i, k) {
    use(1, () => {
        if (!interact(p.relations[i], k))
            p.ap++
    }
    )
}
function encounter(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'person' || p.dead)
        return;
    let r = e.npc || (e.npc = {
        n: name(),
        aff: 10,
        trust: 0,
        love: 0,
        age: Math.max(0, p.age + rand(-2, 2)),
        pot: stats.map( () => rand(30, 70)),
        role: pick(['旅人', '地元住民', '商人', '修行者', '船乗り', '職人'])
    });
    if (k === 'ignore') {
        resolve(false);
        return
    }
    if (k === 'rival') {
        r.aff = -15;
        r.trust = 0;
        log(r.n + 'をライバルと認めた')
    } else if (!interact(r, k))
        return;
    p.relations.push(r);
    p.pending.shift();
    save();
    render()
}
function stopAuto(msg='') {
    if (autoTimer !== null)
        clearInterval(autoTimer);
    autoTimer = null;
    autoHint = msg
}
function autoTick() {
    if (!p || p.dead) {
        stopAuto('人生終了');
        render();
        return
    }
    if (p.pending.length) {
        if (autoPolicy === 'pause' || p.pending[0].t === '海軍との遭遇' || p.pending[0].kind === 'power' || ['hurt', 'legend', 'potential', 'career', 'weapon', 'treasure', 'explore'].includes(p.pending[0].kind)) {
            stopAuto('重要な選択のため停止しました');
            render();
            return
        }
        let e = p.pending[0];
        if (e.kind === 'person')
            encounter('talk');
        else
            resolve(!['loss', 'hurt'].includes(e.kind));
        return
    }
    advance();
    if (p.dead) {
        stopAuto('人生終了');
        render()
    } else if (p.pending.length && (autoPolicy === 'pause' || ['power', 'hurt', 'legend', 'potential', 'career', 'weapon', 'treasure', 'explore'].includes(p.pending[0].kind))) {
        stopAuto('イベントで停止しました');
        render()
    }
}
function setSpeed(v) {
    autoSpeed = Number(v);
    if (autoTimer !== null) {
        clearInterval(autoTimer);
        autoTimer = setInterval(autoTick, 3000 / autoSpeed)
    }
    render()
}
function setPolicy(v) {
    autoPolicy = v;
    render()
}
function toggleAuto() {
    if (autoTimer !== null) {
        stopAuto('一時停止中');
        render();
        return
    }
    if (!p || p.dead)
        return;
    autoHint = '';
    autoTimer = setInterval(autoTick, 3000 / autoSpeed);
    render()
}
const originalHome = home;
home = function() {
    stopAuto();
    originalHome()
}
;
const originalCreate = create;
create = function(c) {
    stopAuto();
    originalCreate(c)
}
;
const originalRender = render;
render = function() {
    originalRender();
    if (!p)
        return;
    let app = $('app');
    if (!p.dead) {
        let panel = document.createElement('section');
        panel.className = 'auto-panel';
        panel.innerHTML = '<button class="primary" style="width:100%;margin-bottom:8px" onclick="advance()" ' + (p.pending.length ? 'disabled' : '') + '>次の年へ進む</button><h3>自動進行 <small>（年単位）</small></h3><div class="grid">' + btn(autoTimer !== null ? '一時停止' : '自動進行開始', 'toggleAuto()') + '<select aria-label="進行速度" onchange="setSpeed(this.value)">' + [.5, 1, 2, 5, 10].map(v => '<option value="' + v + '" ' + (v === autoSpeed ? 'selected' : '') + '>' + v + '倍速（' + (3 / v) + '秒/処理）</option>').join('') + '</select></div><label>イベント処理 <select onchange="setPolicy(this.value)"><option value="pause" ' + (autoPolicy === 'pause' ? 'selected' : '') + '>全イベントで停止</option><option value="auto" ' + (autoPolicy === 'auto' ? 'selected' : '') + '>重要な転機のみ停止</option><option value="full" ' + (autoPolicy === 'full' ? 'selected' : '') + '>全自動（すべて選択）</option></select></label><small>' + (autoTimer !== null ? '自動進行中' : esc(autoHint || '手動進行中')) + ' · 行動は発生したイベントから選択します</small>';
        app.insertBefore(panel, app.children[1] || null)
    }
    let e = p.pending[0];
    if (e?.kind === 'person' && !p.dead) {
        let r = e.npc || (e.npc = {
            n: name(),
            aff: 10,
            trust: 0,
            love: 0,
            age: Math.max(0, p.age + rand(-2, 2)),
            pot: stats.map( () => rand(30, 70)),
            role: pick(['旅人', '地元住民', '商人', '修行者', '船乗り', '職人'])
        });
        save();
        let sec = app.querySelector('.notice');
        if (sec) {
            sec.innerHTML = '<h2>' + esc(displayText(e.t)) + '</h2><p><b>' + esc(r.n) + '</b>（' + r.age + '歳・' + r.role + '）と出会った。どうする？</p><div class="grid">' + [['話しかける', 'talk'], ['一緒に食事', 'meal'], ['一緒に遊ぶ', 'play'], ['一緒に修行', 'train'], ['助ける', 'help'], ['贈り物', 'gift'], ['ライバルになる', 'rival'], ['関わらない', 'ignore']].filter(x => age() >= 4 || ['talk', 'play', 'ignore'].includes(x[1])).map(x => btn(x[0], "encounter('" + x[1] + "')")).join('') + '</div>'
        }
    }
    {
        let sec = null;
        if (sec) {
            let blocks = sec.querySelectorAll('.log');
            blocks.forEach( (b, i) => {
                let r = p.relations[i];
                if (!r)
                    return;
                let g = document.createElement('div');
                g.className = 'grid';
                g.innerHTML = actionsSocial.filter(a => !['talk', 'help'].includes(a[1]) && (age() >= 4 || a[1] === 'play') && (a[1] !== 'confess' || age() >= 15)).map(a => btn(a[0] + (a[5] ? ' (' + money(a[5]) + ')' : ''), "relationAction(" + i + ",'" + a[1] + "')", p.dead || !p.ap || !!p.pending.length)).join('');
                b.appendChild(g)
            }
            )
        }
    }
}
;

const careerChoices = [{
    t: '別の職場から誘いを受けた',
    type: 'offer'
}, {
    t: '港で航海仲間を募集している',
    type: 'voyage'
}, {
    t: '独立して商売を始めないかと誘われた',
    type: 'business'
}, {
    t: '今の仕事を辞め、新しい道に進みたいと思った',
    type: 'change'
}, {
    t: '警備隊から勧誘を受けた',
    type: 'guard'
}, {
    t: '海賊団から仲間にならないかと誘われた',
    type: 'pirate'
}, {
    t: '職人から弟子入りを勧められた',
    type: 'mentor'
}, {
    t: '故郷に戻り、穏やかに暮らすことを考えた',
    type: 'retire'
}];
function joinMultiplier(target) {
    let rev = target === '革命軍';
    if (!rev && target !== '海賊')
        return 1;
    let m = 1;
    if (p.c === '奴隷')
        m *= rev ? 5 : 3;
    if (p.birthNonmember)
        m *= rev ? 3 : 2;
    if (p.rare)
        m *= 3;
    if (p.parents?.includes('海賊'))
        m *= rev ? 1 : 5;
    if (p.parents?.includes('革命軍'))
        m *= rev ? 5 : 1;
    if (auraStage())
        m *= 3;
    if (p.bounty > 0)
        m *= rev ? 3 : 5;
    return m
}
function joinState() {
    if (!p)
        return;
    p.parents ??= ['不明', '不明'];
    p.birthNonmember ??= (p.logs || []).some(l => l.t.includes('非加盟国で生まれ奴隷身分となった'));
}
function joinAdjusted(base, target) {
    joinState();
    return Math.min(target === "海賊" ? 25 : 50, base * .25 * (target === "海賊" ? 0.5 : 1) * joinMultiplier(target) * worldFactor(target === "海賊" ? "pirate" : "rev"))
}
function adjustedChoice(items, target, annualRate) {
    joinState();
    let base = annualRate / items.length
      , rare = items.filter(x => ['海賊', '革命軍'].includes(target(x)))
      , normal = items.filter(x => !rare.includes(x));
    let weights = rare.map(x => joinAdjusted(base, target(x)))
      , sum = weights.reduce( (a, b) => a + b, 0)
      , scale = sum > annualRate ? annualRate / sum : 1;
    let u = R() * annualRate;
    for (let i = 0; i < rare.length; i++) {
        u -= weights[i] * scale;
        if (u < 0)
            return rare[i]
    }
    return normal.length ? w(normal.map(x => [x, target(x) === "海軍" ? worldFactor("navy") : x.type === "mentor" ? .1 : 1]))[0] : pick(items)
}
function careerEvent() {
    let rate = p.job === '無職' ? 8 : 10;
    let c = adjustedChoice(careerChoices.filter(c => c.type !== 'guard' || p.job !== '海軍').filter(c => c.type !== 'pirate' || p.job !== '海賊'), c => c.type === 'pirate' ? '海賊' : '', rate);
    let offers = jobs.filter(j => j[0] !== p.job && !['奴隷', '無職'].includes(j[0]));
    return {
        kind: 'career',
        t: c.t,
        type: c.type,
        offer: adjustedChoice(offers, j => j[0], rate / careerChoices.length)[0]
    }
}
const advanceV2 = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    advanceV2();
    if (!p.dead && !royalRuling() && age() >= 15 && roll(p.job === '無職' ? 8 : 10)) {
        p.pending.unshift(careerEvent());
        save();
        render()
    }
}
;
function careerDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'career' || p.dead)
        return;
    if (royalRuling() || p.job === '海軍' && (k === 'guard' || k === 'offer' && e.offer === '海軍' || k === 'change' && $('career-job')?.value === '海軍'))
        k = 'stay';
    if (k === 'learnSmith') {
        p.pending.shift();
        p.mentor = Math.max(p.mentor, 120);
        log('本業を続けながら鍛造を学んだ');
        save();
        render();
        return
    }
    if (k === 'stay') {
        p.pending.shift();
        log('今の生活を続けることにした');
        save();
        render();
        return
    }
    if (k === 'business' && p.cash < 100000000) {
        alert('開業資金1億ベリーが必要です');
        return
    }
    if (k === 'voyage' && p.cash < seaTravelCost(30000)) {
        alert('航海費と外海金として' + money(seaTravelCost(30000)) + 'が必要です');
        return
    }
    let old = p.job;
    let target = k === 'offer' ? e.offer : k === 'guard' ? '海軍' : k === 'change' ? $('career-job')?.value : k === 'pirate' ? '海賊' : k === 'mentor' ? '鍛冶職人' : k === 'business' ? '商人' : k === 'voyage' ? '航海士' : null;
    if (target && checkRecruitment(target)) {
        save();
        render();
        return
    }
    if (target && !employmentAllowed(target)) {
        p.pending.shift();
        save();
        render();
        return
    }
    if (k === 'offer')
        p.job = e.offer;
    else if (k === 'guard')
        p.job = '海軍';
    else if (k === 'pirate')
        p.job = '海賊';
    else if (k === 'retire')
        p.job = '無職';
    else if (k === 'mentor') {
        p.job = '鍛冶職人';
        p.mentor = Math.max(p.mentor, 150)
    } else if (k === 'business') {
        p.cash -= 100000000;
        p.business.push(newCompany());
        p.job = '商人'
    } else if (k === 'voyage') {
        payTravel(seaTravelCost(30000));
        p.sea = pick(travelDestinations());
        p.location = islands[p.sea];
        p.countries ??= {};
        p.countries[p.location] ??= newCountry(p.location);
        p.job = '航海士'
    } else if (k === 'change') {
        let el = $('career-job');
        if (!el)
            return;
        p.job = el.value
    } else
        return;
    if (old === '海賊' && p.job !== '海賊')
        retirePirate();
    if (p.job === '海賊' && old !== '海賊')
        addWanted(10000, '海賊活動開始');
    p.pending.shift();
    log('人生の転機：' + old + ' → ' + p.job);
    save();
    render()
}
const renderV2 = render;
render = function() {
    renderV2();
    if (!p || p.dead || p.pending[0]?.kind !== 'career')
        return;
    let e = p.pending[0]
      , sec = $('app').querySelector('.notice');
    if (!sec)
        return;
    let choices = {
        offer: ['転職する：' + e.offer, 'offer'],
        voyage: ['航海士として旅立つ（' + money(seaTravelCost(30000)) + '）', 'voyage'],
        business: ['貿易会社を開業（1億ベリー）', 'business'],
        guard: ['警備隊に入る', 'guard'],
        pirate: ['海賊団に入る', 'pirate'],
        mentor: ['鍛冶職人に弟子入りする', 'mentor'],
        retire: ['仕事を辞める', 'retire'],
        change: ['選んだ職へ転職', 'change']
    };
    let x = choices[e.type];
    sec.innerHTML = '<h2>人生の転機</h2><p>' + esc(displayText(e.t)) + '</p><p>現在の職業：' + esc(p.job) + '</p>' + (e.type === 'change' ? '<select id="career-job">' + jobs.filter(j => j[0] !== '奴隷').map(j => '<option>' + esc(j[0]) + '</option>').join('') + '</select>' : '') + '<div class="grid">' + btn(x[0], "careerDecision(\'" + x[1] + "\')") + btn('今の生活を続ける', "careerDecision(\'stay\')") + '</div>'
}
;
const legacyLabels = {
    "古代大人族": "古代巨人族",
    "大人族": "巨人族",
    "海獣人": "魚人族",
    "潮尾族": "人魚族",
    "小体族": "小人族",
    "長腕族": "手長族",
    "長脚族": "足長族",
    "長頸族": "首長族",
    "三眼族": "三つ目族",
    "長肢混血": "手足長族（混血）",
    "潮尾混血": "半人魚",
    "海獣混血": "半魚人",
    "その他混血": "その他の混血種族",
    "海上警備隊": "海軍",
    "中央連盟": "世界政府",
    "反乱軍": "革命軍",
    "最高貴族": "最高位貴族",
    "変成系": "超人系",
    "獣化系": "動物系",
    "古獣系": "動物系・古代種",
    "神話獣系": "動物系・幻獣種",
    "元素系": "自然系",
    "感知": "見聞色",
    "武装": "武装色",
    "威圧": "覇王色",
    "良業級": "良業物相当",
    "大業級": "大業物相当",
    "最上級": "最上大業物相当",
    "海暦": "海円暦",
    "巨大海獣": "海王類",
    "枚": "ベリー"
};
function migrateLabels(v) {
    if (typeof v === 'string') {
        return v.replace(new RegExp(Object.keys(legacyLabels).sort( (a, b) => b.length - a.length).map(x => x.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&')).join('|'),'g'), x => legacyLabels[x]);
    }
    if (Array.isArray(v))
        return v.map(migrateLabels);
    if (v && typeof v === 'object') {
        for (const k of Object.keys(v))
            if (!['name', 'n', 'spouse'].includes(k))
                v[k] = migrateLabels(v[k]);
    }
    return v;
}

function migrateLabels7(v) {
    const labels = {
        "神秘の果実": "悪魔の実",
        "異能": "悪魔の実の能力",
        "最高位貴族": "最高貴族",
        "封力石": "海楼石",
        "古代樹": "古代巨木",
        "古代碑文": "古代石碑"
    };
    if (v.r && v.r[0] === '人間')
        v.r[0] = '人間族';
    if (v.c === '最高位貴族')
        v.c = '最高貴族';
    if (v.b === '最高位貴族の隠し子')
        v.b = '最高貴族の隠し子';
    for (const item of v.logs || [])
        for (const [a,b] of Object.entries(labels))
            item.t = item.t.split(a).join(b);
    for (const item of v.pending || [])
        if (item.t)
            for (const [a,b] of Object.entries(labels))
                item.t = item.t.split(a).join(b);
    for (const child of v.children || [])
        migrateLabels7(child)
}

function radarStatus() {
    const xy = (i, r) => [150 + Math.sin(i * Math.PI / 3) * r, 132 - Math.cos(i * Math.PI / 3) * r];
    const poly = vs => vs.map( (r, i) => xy(i, r).map(v => v.toFixed(1)).join(',')).join(' ');
    const actual = stats.map( (_, i) => 91 * Math.min(1, Math.log1p(Math.max(0, effect(i))) / Math.log1p(50000)));
    const potential = p.pot.map(v => 91 * v / 100);
    return '<div class="radar-wrap"><svg class="radar" viewBox="0 0 300 264" role="img" aria-label="六角形の能力グラフ">' + [23, 46, 69, 92].map(r => '<polygon points="' + poly(Array(6).fill(r)) + '" fill="none" stroke="#39566b"/>').join('') + stats.map( (n, i) => {
        let a = xy(i, 92)
          , b = xy(i, 114);
        return '<line x1="150" y1="132" x2="' + a[0] + '" y2="' + a[1] + '" stroke="#39566b"/><text x="' + b[0] + '" y="' + (b[1] + 5) + '" text-anchor="middle" fill="#e4eef5" font-size="13">' + n + '</text>'
    }
    ).join('') + '<polygon points="' + poly(potential) + '" fill="none" stroke="#91a8b6" stroke-dasharray="4 4" stroke-width="1.5"/><polygon points="' + poly(actual) + '" fill="#43b6b055" stroke="#66e2d3" stroke-width="2"/>' + actual.map( (r, i) => {
        let a = xy(i, r);
        return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3" fill="#a2f7e7"/>'
    }
    ).join('') + '</svg><small class="radar-legend">実力（対数表示） <span>—</span> 潜在能力（破線）</small></div>';
}
const renderBeforeDashboard = render;
render = function() {
    let old = $('live-log')
      , atEnd = !old || old.scrollHeight - old.scrollTop - old.clientHeight < 35
      , oldTop = old?.scrollTop || 0;
    renderBeforeDashboard();
    if (!p)
        return;
    let app = $('app')
      , eq = app.querySelector('.equipment')
      , profile = app.querySelector('.profile');
    if (eq && profile) {
        profile.insertAdjacentElement('afterend', eq)
    }
    let logEl = $('live-log');
    if (logEl)
        logEl.scrollTop = atEnd ? logEl.scrollHeight : oldTop;
}
;

const expandedPanels = new Set(['actions-panel']);
function panelToggle(key, open) {
    if (open)
        expandedPanels.add(key);
    else
        expandedPanels.delete(key)
}
function pirateEntryOpen(e) {
    return p.job === '海賊' || (e.pirateEntry ??= roll(Math.min(25, 12.5 * joinMultiplier('海賊'))))
}
function eventOptions(e) {
    if (royalEligible() && e.t === '海賊の襲撃')
        return [['防衛する', 'defend'], ['救助を求める', 'report'], ['避難する', 'flee']];
    if (royalEligible() && e.t === '海軍との遭遇')
        return [['事情を話す', 'talkNavy'], ['立ち去る', 'skip']];
    if (e.kind === 'power')
        return [['食べて能力を得る', 'accept'], ['食べずに立ち去る', 'skip']];
    if (e.t === '海賊の襲撃')
        return [['戦って船を奪う', 'pirateFight'], ['海賊団に加入する', 'pirateJoin'], ['防衛に徹する', 'defend'], ['海軍に通報する', 'report'], ['逃げる', 'flee']].filter(x => !['pirateFight', 'pirateJoin'].includes(x[1]) || pirateEntryOpen(e));
    if (e.t === '海軍との遭遇' && p.job === '海軍' && !(p.bounty > 0))
        return [['同僚の海兵と交流する', 'talkNavy'], ['立ち去る', 'skip']];
    if (e.t === '海軍との遭遇')
        return p.job === '海賊' || p.bounty > 0 ? [['戦う', 'navyFight'], ['逃げる', 'navyFlee']] : [['海軍に入隊する', 'navyJoin'], ['事情を話す', 'talkNavy'], ['立ち去る', 'skip']];
    if (e.t === '賞金稼ぎとの遭遇')
        return [['戦う', 'defend'], ['交渉する', 'negotiate'], ['逃げる', 'flee']];
    if (e.t === '海王類との遭遇')
        return [['迎撃する', 'defend'], ['回避する', 'flee']];
    if (e.t === '事故')
        return [['治療を受ける', 'aid'], ['自力で回復する', 'risk']];
    if (e.t === '犯罪に巻き込まれる' || e.t === '誘拐・拘束')
        return [['抵抗する', 'defend'], ['救助を求める', 'report'], ['逃げる', 'flee']];
    if (e.t === '戦争')
        return [['避難する', 'evacuate'], ['防衛に参加する', 'defend'], ['救護活動をする', 'aid']];
    if (e.t === '自然災害')
        return [['避難する', 'evacuate'], ['救助活動をする', 'aid']];
    if (e.kind === 'cash' || e.kind === 'treasure')
        return [['入手・回収する', 'accept'], ['家族と分ける', 'shareCash'], ['見送る', 'skip']];
    if (e.kind === 'loss')
        return [['損失を受け入れる', 'accept'], ['取り戻す努力をする', 'recover']];
    if (e.kind === 'family')
        return [['家族と過ごす', 'accept'], ['家族を援助する', 'helpFamily']];
    if (['mentor', 'elite', 'master'].includes(e.kind))
        return [['弟子入りする', 'accept'], ['独学を続ける', 'skip']];
    if (e.kind === 'skill')
        return [['学んで知力を伸ばす', 'accept'], ['武術を学ぶ', 'learnPower'], ['見送る', 'skip']];
    if (e.kind === 'potential')
        return [['覚醒を受け入れる', 'accept'], ['見送る', 'skip']];
    if (['weapon', 'legend'].includes(e.kind))
        return [['武器を装備する', 'accept'], ['売却する', 'sellWeapon'], ['見送る', 'skip']];
    if (e.kind === 'explore')
        return [['調査して発見する', 'accept'], ['報告する', 'report'], ['見送る', 'skip']];
    return [['対応する', 'accept'], ['見送る', 'skip']];
}
function chooseEvent(k) {
    let e = p?.pending[0];
    if (!e || p.dead)
        return;
    if (e.t === '海軍との遭遇' && p.job === '海軍' && k === 'navyJoin')
        k = 'talkNavy';
    if (royalEligible() && ['pirateFight', 'pirateJoin', 'navyJoin'].includes(k))
        k = 'flee';
    if (k === 'navyFight' || k === 'navyFlee') {
        serviceDecision(k);
        return;
    }
    if (k === 'accept' || k === 'skip') {
        resolve(k === 'accept');
        return
    }
    if (['pirateFight', 'pirateJoin', 'navyJoin', 'defend', 'report', 'negotiate', 'recover', 'learnPower'].includes(k) && age() < 7) {
        alert('まだ年齢が足りません');
        return
    }
    if (['pirateFight', 'pirateJoin', 'navyJoin'].includes(k) && age() < 15) {
        alert('15歳以上で選択できます');
        return
    }
    p.pending.shift();
    let t = '';
    if (e.t === '事故' && worldFactor('accident') > 1 && roll(.1)) {
        die('世界大戦時代の事故死');
        save();
        render();
        return
    }
    switch (k) {
    case 'pirateFight':
    case 'defend':
        {
            let enemy = e.enemyStrength || (e.enemyStrength = rand(100, 360) * ([1, 1, 1, 1, 2, 4, 2, 2, 3, 3][p.sea] || 1));
            let chance = eventWinChance(enemy);
            let win = roll(chance);
            titleBattle(win, enemy);
            battleGrowth(win && e.t === '海賊の襲撃' ? pirateBountyBonus(e.enemyBounty ?? estimatePirateBounty(enemy)) : 0);
            if (win) {
                p.wins++;
                gainFame(10);
                grow(1, 2);
                p.cash += rand(10000, 100000);
                p.health = Math.max(1, p.health - rand(2, 12));
                if (k === 'pirateFight') {
                    p.ship = true;
                    p.shipType = '海賊船';
                    if (employmentAllowed('海賊')) {
                        p.job = '海賊';
                        recruitCrew(rand(10, 100));
                        addWanted(100000, '船を奪取');
                        t = '海賊を倒し、海賊船を奪って船長になった！'
                    } else
                        t = '海賊を倒し船を手に入れたが、奴隷の身分で船長になれなかった'
                } else {
                    if (p.job === '海軍')
                        navyCredit(1, 3);
                    if (p.job === '海賊') {
                        recruitCrew(rand(10, 100));
                        addWanted(Math.round((e.enemyBounty || estimatePirateBounty(enemy)) * .2), '戦闘勝利')
                    }
                    ;t = '戦いに勝利し、名声と報酬を得た'
                }
            } else {
                p.health = Math.max(1, p.health - rand(15, 50));
                t = '敗北し負傷した';
                if (p.job === '海賊') {
                    loseCrew(false);
                    resetWanted('戦闘敗北')
                } else if (p.job === '革命軍') {
                    p.supporters = Math.floor((p.supporters || 0) * .8);
                    resetWanted('戦闘敗北')
                }
                ;if (e.t === '賞金稼ぎとの遭遇' && p.pirateHistory && roll(50)) {
                    arrestByNavy();
                    save();
                    render();
                    return
                }
                if (p.health < 15 && roll(20 * (150 - p.pot[2]) / 100))
                    die('戦死');
                else if (e.t === '海賊の襲撃' && roll(clamp(75 - chance * .6 - p.pot[3] * .15, 10, 80))) {
                    p.c = '奴隷';
                    p.job = '奴隷';
                    p.cash = 0;
                    p.ship = false;
                    p.shipType = null;
                    p.weapon = null;
                    t = '海賊に敗北し捕らえられ、奴隷となった'
                }
            }
            break
        }
    case 'pirateJoin':
        if (!employmentAllowed('海賊')) {
            save();
            render();
            return
        }
        p.job = '海賊';
        addWanted(10000, '海賊団に加入');
        t = '海賊団に加入し、新しい人生が始まった';
        break;
    case 'navyJoin':
        if (checkRecruitment('海軍') || !employmentAllowed('海軍')) {
            save();
            render();
            return
        }
        p.job = '海軍';
        t = '海軍に入隊した';
        break;
    case 'talkNavy':
        t = p.job === '海軍' ? '同僚の海兵と交流した' : '海軍と話し、無事に通過した';
        break;
    case 'report':
        gainFame(2);
        if (p.job === '海軍')
            navyCredit(0, 2);
        t = '当局に報告し、協力した';
        break;
    case 'flee':
        if (roll(clamp(45 + p.pot[3] * .5, 0, 95)))
            t = '無事に逃げ切った';
        else {
            p.health = Math.max(1, p.health - rand(5, 25));
            t = '逃走中に負傷した'
        }
        break;
    case 'negotiate':
        if (roll(clamp(20 + p.pot[0] * .7, 0, 95)))
            t = '交渉に成功した';
        else {
            p.cash = Math.max(0, p.cash - 10000);
            t = '交渉に失敗し、金を失った'
        }
        break;
    case 'evacuate':
        p.health = Math.max(1, p.health - 2);
        t = '安全な場所に避難した';
        break;
    case 'aid':
        if (e.t === '事故') {
            let cost = Math.min(p.cash, 10000);
            p.cash -= cost;
            p.health = Math.min(100, p.health + 10);
            t = '治療を受けた（' + money(cost) + '）'
        } else {
            gainFame(5);
            p.health = Math.max(1, p.health - 5);
            t = '救護活動で人々を助けた'
        }
        break;
    case 'risk':
        p.health = Math.max(1, p.health - rand(5, 20));
        t = '自力で回復を試みたが負傷が残った';
        break;
    case 'shareCash':
        {
            let v = rand(1000, e.kind === 'treasure' ? 10000000 : 100000);
            p.cash += Math.floor(v / 2);
            p.spirit = Math.min(100, p.spirit + 10);
            t = '収益を家族と分け、' + money(v / 2) + 'を得た';
            break
        }
    case 'recover':
        if (roll(50))
            t = '失いかけた財産を守った';
        else {
            p.cash = Math.max(0, p.cash - rand(1000, 100000));
            t = '財産の回収に失敗した'
        }
        break;
    case 'helpFamily':
        p.cash = Math.max(0, p.cash - 10000);
        p.spirit = Math.min(100, p.spirit + 10);
        t = '家族に援助し絆を深めた';
        break;
    case 'learnPower':
        grow(1);
        t = '武術を学び武力が成長した';
        break;
    case 'sellWeapon':
        {
            let v = 50000 * price[e.kind === 'legend' ? 5 : 3];
            p.cash += v;
            t = '武器を売却し' + money(v) + 'を得た';
            break
        }
    default:
        t = '出来事を見送った';
    }
    log(e.t + '：' + t);
    p.peak = Math.max(p.peak, p.cash);
    save();
    render();
}
const compactRender = render;
render = function() {
    compactRender();
    if (!p)
        return;
    let app = $('app')
      , e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (e && sec && !p.dead && e.kind !== 'career' && (e.kind !== 'person' || e.t === '海軍との遭遇')) {
        sec.innerHTML = '<h2>' + esc(displayText(e.t)) + '</h2><p>どう行動する？</p><div class="grid">' + eventOptions(e).filter(x => age() >= 7 || !['pirateFight', 'pirateJoin', 'navyJoin', 'defend', 'report', 'negotiate', 'recover', 'learnPower'].includes(x[1])).map(x => btn(x[0], "chooseEvent('" + x[1] + "')")).join('') + '</div>'
    }
    let profile = app.querySelector('.profile');
    if (profile && p.ship) {
        let x = document.createElement('span');
        x.className = 'ship-badge';
        x.textContent = '船：' + (p.shipType || '所有船');
        profile.querySelector('.equip-badge')?.appendChild(x)
    }
    for (const key of ['equipment', 'skills', 'actions-panel', 'work-panel', 'relations-panel', 'birth-panel', 'settings-panel']) {
        let node = app.querySelector('.' + key);
        if (!node)
            continue;
        let h = node.querySelector('h2,h3');
        if (!h)
            continue;
        let title = h.textContent;
        h.remove();
        let details = document.createElement('details');
        details.className = 'compact-details';
        details.open = expandedPanels.has(key);
        details.addEventListener('toggle', () => panelToggle(key, details.open));
        let summary = document.createElement('summary');
        summary.textContent = title;
        details.appendChild(summary);
        while (node.firstChild)
            details.appendChild(node.firstChild);
        node.appendChild(details)
    }
}
;

function eventGrowth(...pairs) {
    for (const [i,m] of pairs)
        grow(i, m)
}
function occupationGrowth() {
    if (age() < 15 || p.job === '無職' || p.job === '奴隷')
        return;
    let j = p.job;
    if (combatJob()) {
        eventGrowth([1, 1], [2, .5], [5, .5]);
        hakiTry('train');
        if (p.power) {
            p.power.master = Math.min(100, p.power.master + 4);
            awaken(.1)
        }
    } else if (['医者', '科学者', '考古学者', '教師', '新聞記者', '世界政府職員'].includes(j))
        eventGrowth([0, 1], [5, .5]);
    else if (['漁師', '農家', '牧畜業', '航海士', '大工', '造船職人', '鍛冶職人', '一般労働者'].includes(j))
        eventGrowth([1, .5], [2, .5], [4, .5]);
    else
        eventGrowth([0, .5], [5, .5])
}
const oldAdvanceEvent = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    royalState();
    occupationGrowth();
    oldAdvanceEvent();
    if (!p || p.dead)
        return;
    let a = age()
      , event = null;
    if (a >= 12 && roll(p.ship ? 20 : 10)) {
        let dest = pick(travelDestinations());
        event = {
            kind: 'lifeChoice',
            t: '港で' + seas[dest] + 'へ向かう船を見つけた',
            type: 'travel',
            dest
        }
    } else if (!royalRuling() && a >= 15 && ['無職', '奴隷'].includes(p.job) && roll(16)) {
        event = {
            kind: 'career',
            t: '就職の誘いが届いた',
            type: 'offer',
            offer: adjustedChoice(jobs.filter(j => !['無職', '奴隷'].includes(j[0])), j => j[0], 16)[0]
        }
    } else if (a >= 15 && p.relations.length && roll(10)) {
        event = {
            kind: 'lifeChoice',
            t: '知人から会いたいと連絡が来た',
            type: 'relationship',
            idx: rand(0, p.relations.length - 1)
        }
    } else if (a >= 18 && p.spouse && roll(7)) {
        event = {
            kind: 'lifeChoice',
            t: '家族の将来について話し合った',
            type: 'familyFuture'
        }
    } else if (a >= 7 && roll(12)) {
        event = {
            kind: 'lifeChoice',
            t: '港の武器商人が声をかけてきた',
            type: 'market'
        }
    } else {
        event = {
            kind: 'lifeChoice',
            t: a < 4 ? '家族と過ごす一日' : a < 15 ? '日々の暮らしの中で' : '今後の生活を考える機会',
            type: 'daily'
        }
    }
    p.pending.push(event);
    serviceAnnual();
    organizationAnnual();
    assetAnnual();
    familyAnnual();
    royalAnnual();
    countryAnnual();
    expansionAnnual();
    settleAnnualEvents();
    save();
    render()
}
;
function lifeOptions(e) {
    switch (e.type) {
    case 'travel':
        return [['船に乗って旅立つ（' + money(seaTravelCost(p.ship ? 10000 : 30000)) + '）', 'travel'], ['故郷に残る', 'stay']];
    case 'relationship':
        {
            let r = p.relations[e.idx];
            return [['会話する', 'talk'], ['助ける', 'help'], ['一緒に修行する', 'train'], ['贈り物', 'gift'], ...(age() >= 15 ? [['告白する', 'confess']] : []), ...(!isAmazonLily() && age() >= 18 && r?.age * p.r[3] / 100 >= 18 && !p.spouse && r?.aff >= 80 && r?.trust >= 70 && r?.love >= 80 ? [['結婚を申し込む', 'marry']] : []), ['会わない', 'stay']]
        }
    case 'familyFuture':
        return [['子供を希望する', 'child'], ['家族と過ごす', 'family'], ['今は見送る', 'stay']];
    case 'market':
        return [['武器を購入する', 'buy'], ...(p.weapon && p.weapon.hp > 0 ? [['修理する', 'repair'], ['強化する', 'upgrade']] : []), ['立ち去る', 'stay']];
    default:
        return age() < 4 ? [['家族と遊ぶ', 'play'], ['よく休む', 'rest']] : [['勉強する', 'study'], ['友達と遊ぶ', 'play'], ['仕事を手伝う', 'work'], ['武術を学ぶ', 'martial'], ['休息を取る', 'rest']];
    }
}
function lifeDecision(k) {
    let e = p?.pending[0];
    if (!e || e.kind !== 'lifeChoice' || p.dead)
        return;
    if (k === 'stay') {
        p.pending.shift();
        log('今の生活を続けた');
        save();
        render();
        return
    }
    if (k === 'travel') {
        if (!entryAllowed(e.dest, e.permit)) {
            alert('聖地への入域資格がありません');
            return
        }
        let cost = seaTravelCost(p.ship ? 10000 : 30000);
        if (p.cash < cost) {
            alert('航海費が足りません');
            return
        }
        payTravel(cost);
        p.sea = e.dest;
        p.location = islands[p.sea];
        p.countries ??= {};
        p.countries[p.location] ??= newCountry(p.location);
        eventGrowth([1, .5], [2, .5], [5, .5]);
        log(seas[p.sea] + '・' + islands[p.sea] + 'へ旅立った')
    } else if (e.type === 'relationship') {
        let r = p.relations[e.idx];
        if (!r)
            return;
        if (k === 'marry') {
            if (isAmazonLily() || age() < 18 || r.age * p.r[3] / 100 < 18 || r.aff < 80 || r.trust < 70 || r.love < 80 || p.spouse)
                return;
            if (!familyPay(300000)) {
                log('結婚費用が不足した');
                return
            }
            p.spouse = r.n;
            log(r.n + 'と結婚した')
        } else if (!interact(r, k))
            return;
        eventGrowth([5, .5])
    } else if (k === 'child') {
        if (!p.spouse || age() < 18 || (p.sex === '女性' && age() > 45)) {
            alert('出産条件を満たしていません');
            return
        }
        p.pending.shift();
        let rest = p.pending;
        p.pending = [];
        let before = p.ap;
        p.ap = Math.max(1, p.ap);
        child();
        p.ap = before;
        p.pending = rest;
        save();
        render();
        return
    } else if (['buy', 'repair', 'upgrade'].includes(k)) {
        p.pending.shift();
        let rest = p.pending;
        p.pending = [];
        let before = p.ap;
        p.ap = Math.max(1, p.ap);
        ({
            buy,
            repair,
            upgrade
        }[k])();
        p.ap = before;
        p.pending = rest;
        save();
        render();
        return
    } else {
        let outcomes = {
            study: ['勉強に励んだ', [[0, 1], [5, .25]]],
            play: ['遊びを通じて成長した', [[4, .75], [5, .5]]],
            work: ['仕事を手伝い経験を積んだ', [[0, .5], [1, .5], [5, .5]]],
            martial: ['武術を学んだ', [[1, 1], [2, .5], [5, .5]]],
            rest: ['休息を取った', [[4, .5]]],
            family: ['家族と過ごした', [[5, .75]]]
        };
        let x = outcomes[k];
        if (!x)
            return;
        eventGrowth(...x[1]);
        if (k === 'rest')
            p.health = Math.min(100, p.health + 15);
        if (k === 'martial') {
            techPractice();
            hakiTry('train');
            if (p.power) {
                p.power.master = Math.min(100, p.power.master + rand(1, 3));
                awaken(.1)
            }
        }
        log(x[0])
    }
    p.pending.shift();
    save();
    render()
}
const oldChoose = chooseEvent;
chooseEvent = function(k) {
    let e = p?.pending[0];
    if (!e || p.dead)
        return;
    if (age() >= 7 && (!['pirateFight'].includes(k) || age() >= 15) && ['pirateFight', 'defend', 'learnPower'].includes(k))
        eventGrowth([2, .5], [5, .5]);
    if (['aid', 'evacuate', 'helpFamily', 'shareCash'].includes(k))
        eventGrowth([5, .5]);
    oldChoose(k)
}
;
const oldInteract = interact;
interact = function(r, k) {
    let ok = oldInteract(r, k);
    if (ok) {
        if (['talk', 'help', 'promise', 'gift', 'confess'].includes(k))
            eventGrowth([5, .4]);
        if (['play', 'adventure'].includes(k))
            eventGrowth([4, .5], [2, .25]);
        if (k === 'train')
            eventGrowth([2, .5], [5, .5])
    }
    return ok
}
;
const oldResolve = resolve;
resolve = function(yes) {
    let e = p?.pending[0];
    if (yes && e) {
        if (['mentor', 'elite', 'master', 'skill'].includes(e.kind))
            eventGrowth([5, .5]);
        if (e.kind === 'explore')
            eventGrowth([0, .5], [2, .5]);
        if (e.kind === 'family')
            eventGrowth([5, .5])
    }
    oldResolve(yes)
}
;
// Daily outcomes are applied without interrupting the annual timeline.
function majorEvent(e) {
    if (e?.kind === 'profession')
        return true;
    if (e?.kind === 'finalRoute')
        return true;
    if (!e)
        return false;
    if (e.kind === 'socialTax' || e.kind === 'eliteMission' || e.kind === 'countryCrisis' || e.kind === 'expansion' || e.kind === 'royal' || e.kind === 'familyLife' || e.kind === 'service' || e.kind === 'asset' || e.kind === 'organization')
        return true;
    if (['career', 'power', 'legend', 'potential', 'weapon', 'treasure', 'elite', 'master'].includes(e.kind))
        return true;
    if (e.kind === 'hurt')
        return e.t !== '事故';
    if (e.kind === 'person')
        return (e.t === '海軍との遭遇' && (p.job === '海賊' || p.bounty > 0)) || ['世界的有名人物', '海域の覇者', '四皇'].includes(e.t);
    if (e.kind === 'lifeChoice') {
        if (e.type === 'travel' || e.type === 'familyFuture')
            return true;
        if (e.type === 'relationship') {
            let r = p.relations[e.idx];
            return !!r && !p.spouse && age() >= 15 && r.age * p.r[3] / 100 >= 15 && r.aff >= 60 && r.trust >= 30;
        }
    }
    return false;
}
function routineEvent() {
    let e = p.pending[0];
    if (!e || p.dead)
        return;
    if (e.kind === 'lifeChoice') {
        if (e.type === 'relationship' && p.relations[e.idx])
            lifeDecision('talk');
        else if (e.type === 'daily')
            lifeDecision(age() < 4 ? 'play' : p.health < 65 ? 'rest' : age() < 15 ? 'study' : p.job === '無職' ? 'work' : 'rest');
        else
            lifeDecision('stay');
    } else if (e.kind === 'person' && e.t === '海軍との遭遇')
        chooseEvent('talkNavy');
    else if (e.kind === 'person')
        encounter('talk');
    else if (e.kind === 'hurt' && e.t === '事故')
        chooseEvent('aid');
    else
        resolve(true);
}
function settleAnnualEvents() {
    // One ordinary choice each year plus up to three major choices.
    let queue = p.pending.splice(0).filter(e => !royalRuling() || e.kind !== 'career');
    for (const e of queue)
        if (e.t === '海賊の襲撃' && (p.job === '海軍' || p.job === '賞金稼ぎ'))
            Object.assign(e, pirateOpponent());
    for (const e of queue)
        if (e.t === '海軍との遭遇' && (p.job === '海賊' || p.bounty > 0)) {
            e.kind = 'service';
            e.type = 'navy';
            e.rank = drawNavyRank();
        }
    let major = queue.filter(majorEvent).sort( (a, b) => (b.kind === 'countryCrisis' ? 10 : b.kind === 'expansion' ? 5 : b.kind === 'royal' ? 4 : b.kind === 'power' ? 3 : ['asset', 'familyLife'].includes(b.kind) ? 2 : ['service', 'organization'].includes(b.kind) ? 1 : 0) - (a.kind === 'countryCrisis' ? 10 : a.kind === 'expansion' ? 5 : a.kind === 'royal' ? 4 : a.kind === 'power' ? 3 : ['asset', 'familyLife'].includes(a.kind) ? 2 : ['service', 'organization'].includes(a.kind) ? 1 : 0))
      , ordinary = queue.filter(e => !majorEvent(e));
    let choice = ordinary.pop() || {
        kind: 'lifeChoice',
        type: 'daily',
        t: '日々の暮らしの中で'
    };
    for (const e of ordinary) {
        if (p.dead || p.prison)
            break;
        p.pending = [e];
        routineEvent();
        p.pending = [];
    }
    p.pending = p.dead || p.prison ? [] : [...major.slice(0, 3), ...(choice ? [choice] : [])];
    for (const e of major.slice(3)) {
        if (p.dead)
            break;
        log(e.t + '：今回は見送った');
    }
}
autoTick = function() {
    if (!p || p.dead) {
        stopAuto('人生終了');
        render();
        return
    }
    if (!p.pending.length)
        advance();
    if (!p || p.dead) {
        stopAuto('人生終了');
        render();
        return
    }
    while (p.pending.length && !p.dead) {
        if (p.pending[0].kind === 'slaveLiberation' || autoPolicy === 'pause' || (autoPolicy !== 'full' && (p.pending[0].kind === 'aura' || majorEvent(p.pending[0])))) {
            stopAuto('人生の転機で停止しました');
            render();
            return
        }
        let count = p.pending.length
          , first = p.pending[0];
        if (autoPolicy === 'full')
            fullDecision();
        else
            routineEvent();
        if (p.pending.length === count && (p.pending[0] === first || (p.pending[0]?.kind === first.kind && p.pending[0]?.type === first.type))) {
            if (autoPolicy === 'full') {
                let e = p.pending.shift();
                log(e.t + '：自動で見送った');
                save();
                render();
            } else {
                stopAuto('選択を確認してください');
                render();
                return
            }
        }
    }
    if (p.dead) {
        stopAuto('人生終了');
        render()
    }
}
;
const eventRender = render;
render = function() {
    eventRender();
    if (!p || p.dead)
        return;
    let e = p.pending[0]
      , sec = $('app').querySelector('.notice');
    if (e?.kind === 'lifeChoice' && sec) {
        sec.innerHTML = '<h2>' + esc(displayText(e.t)) + '</h2><div class="grid">' + lifeOptions(e).map(x => btn(x[0], "lifeDecision('" + x[1] + "')")).join('') + '</div>'
    }
}
;
function abilityStatus() {
    const stage = ['', '第一段階', '第二段階', '第三段階', '第四段階', '第五段階', '完全習熟'];
    const rank = v => v <= 25 ? 1 : v <= 50 ? 2 : v <= 75 ? 3 : v <= 90 ? 4 : v < 100 ? 5 : 6;
    const labels = p.haki.map( (v, i) => v > 0 ? ['見聞色', '武装色', '覇王色'][i] + (i === 2 ? '' : '【' + stage[rank(v)] + '】') : null).filter(Boolean);
    if (p.power)
        labels.push(powerDisplayName(p.power.name) + '【' + (p.power.awake ? '覚醒' : stage[rank(p.power.master)]) + '】');
    return '<div class="ability-status" style="font-size:.85rem;margin:4px 0 0"><b>特殊能力</b>：' + (labels.length ? labels.map(esc).join(' ・ ') : 'なし') + '</div>';
}
function piratePast() {
    return !!(p.pirateHistory || p.job === '海賊' || p.bounty > 0 || p.logs.some(x => /海賊団に加入|船長になった|→ 海賊|海賊 →|海賊に就職/.test(x.t)))
}
function checkRecruitment(target) {
    if (!['海軍', '世界政府職員', '世界政府'].includes(target) || p.job === target)
        return false;
    if (p.criminalRecord || p.bounty > 0 || p.highestBounty > 0) {
        alert('懸賞金の経歴があるため入隊できません');
        log('入隊拒否：懸賞金の経歴');
        return true;
    }
    if (!piratePast())
        return false;
    p.pirateHistory = true;
    if (!roll(30))
        return false;
    enterPrison();
    return true;
}
// Fleet assistance adds win-probability points, never more than 30.
const crewMilestones = [10, 100, 500, 1000, 3000, 5000, 10000]
  , crewGrowth = [5, 10, 20, 30, 50, 75, 100];
function crewWinBonus() {
    return p.job === '海賊' ? Math.min(30, Math.max(0, (p.crew || 0) * 30 / 10000)) : 0
}
function withCrewChance(base, max=99.9) {
    return clamp(base + crewWinBonus() + auraWin(), 0, auraStage() ? Math.min(99, max) : max)
}
function promotionStats(bonus) {
    for (const i of [0, 1, 2, 4, 5])
        p.real[i] = Math.max(p.real[i], Math.min(cap(p.pot[i]), p.real[i] + bonus))
}
function navyPromotionGrowth(n) {
    for (let i of [0, 1, 2, 4, 5])
        p.real[i] = Math.max(p.real[i], Math.round(p.real[i] * (1 + (n >= 13 ? .25 : .12))) + 15 + n * 15);
    const req = [[7, 30, 10, 40, 100], [10, 10, 30, 40, 300], [5, 1, 1, 60, 50]]
      , names = ['見聞色', '武装色', '覇王色']
      , stages = [1, 26, 51, 76, 91, 100];
    req.forEach( (r, i) => {
        if (i === 2 && !p.aura)
            return;
        if (age() < r[0] || p.pot[0] < r[1] || p.pot[1] < r[2] || p.pot[5] < r[3] || p.real[1] < r[4])
            return;
        let v = p.haki[i];
        if (v >= 100 || !roll(v ? Math.min(80, 15 + n * 3) : 5))
            return;
        let next = stages.filter(x => x > v);
        p.haki[i] = next[Math.min(next.length - 1, roll(20) ? 1 : 0)];
        log('昇進に伴い' + names[i] + 'が成長した');
    }
    );
}
function eventWinChance(enemy) {
    let strength = (effect(1) * .65 + effect(2) * .2 + effect(5) * .1 + effect(0) * .05) * Math.max(.1, p.health / 100);
    let ratio = (strength + (p.privateArmy || 0) * .25) / Math.max(1, enemy);
    return auraIncapacitate(enemy, withCrewChance(clamp(100 * ratio * ratio / (1 + ratio * ratio) + (p.pot[3] - 50) * .1, .1, 99.9)));
}
// Original gameplay balance: rank, bounty increment, encounter weight, enemy strength, monthly pay.
const navyRanks = [['雑用', 10000, 18, 30, 50000], ['三等兵', 30000, 14, 60, 90000], ['二等兵', 50000, 12, 100, 120000], ['一等兵', 100000, 10, 150, 150000], ['伍長', 300000, 8, 240, 180000], ['軍曹', 500000, 7, 350, 210000], ['曹長', 1000000, 6, 500, 240000], ['准尉', 2000000, 5, 750, 280000], ['少尉', 3000000, 4, 1000, 320000], ['中尉', 5000000, 3, 1400, 360000], ['大尉', 10000000, 3, 2000, 420000], ['少佐', 20000000, 2.5, 3000, 500000], ['中佐', 40000000, 2, 5000, 600000], ['大佐', 80000000, 1.8, 8000, 750000], ['准将', 150000000, 1.1, 12000, 900000], ['少将', 300000000, .8, 20000, 1100000], ['中将', 800000000, .7, 40000, 1500000], ['大将', 3000000000, 1, 180000, 2500000], ['元帥', 5000000000, .1, 250000, 3500000]];
function serviceState() {
    if (!p)
        return;
    p.highestBounty = Math.max(p.highestBounty || 0, p.bounty || 0);
    organizationState();
    p.govYears ??= 0;
    p.govRank ??= 0;
    p.archYears ??= 0;
    p.archStreak ??= 0;
    p.glyphs ??= 0;
    p.roadGlyphs ??= 0;
    p.pirateTitle ??= '';
    p.navyRank ??= 0;
    p.navyYears ??= 0;
    p.navyWins ??= 0;
    p.navyOrder ??= 0;
    p.formerTitles ??= [];
    if (p.job === '海賊')
        p.pirateHistory = true;
}
function monthlyPay() {
    return p.job === '世界政府職員' ? [350000, 450000, 600000, 850000, 1200000, 2000000, 3500000][p.govRank || 0] : p.job === '海軍' ? navyRanks[p.navyRank || 0][4] : (jobs.find(j => j[0] === p.job)?.[1] || 0)
}
const bountyMilestones = [[1e6, 5], [1e7, 10], [1e8, 15], [3e8, 20], [1e9, 25], [3e9, 35], [5e9, 40], [6e9, 50]];
function bountyMultiplier(n) {
    return n >= 5000 ? 3 : n >= 3000 ? 2.5 : n >= 1000 ? 2 : n >= 500 ? 1.5 : n >= 100 ? 1.2 : 1
}
function bountyGrowth() {
    if (p.job !== '海賊')
        return;
    p.bountyGrowthTier ??= 0;
    while (p.bountyGrowthTier < bountyMilestones.length && p.bounty >= bountyMilestones[p.bountyGrowthTier][0]) {
        let[threshold,bonus] = bountyMilestones[p.bountyGrowthTier++];
        for (let i of [0, 1, 2, 4, 5])
            p.real[i] = Math.max(p.real[i] + 1, Math.round(p.real[i] * (1 + bonus / 100)));
        log('懸賞金 ' + money(threshold) + ' 突破：実力 +' + bonus + '%（運を除く）')
    }
}
function addWanted(n, reason) {
    if (p.worldFree)
        return;
    serviceState();
    let pirate = p.job === '海賊'
      , before = p.bounty;
    if (pirate) {
        if (/海賊活動開始|海賊団に加入|船を奪取/.test(reason) && before === 0)
            n = 1000000;
        n = Math.max(1, Math.round(n * bountyMultiplier(p.crew || 0)))
    }
    n = Math.round(n * auraMult());
    p.bounty += n;
    p.highestBounty = Math.max(p.highestBounty, p.bounty);
    log(reason + '：懸賞金 +' + money(n) + '（現在 ' + money(p.bounty) + '）');
    if (pirate) {
        bountyGrowth();
        let title = p.bounty >= 6e9 ? '海賊王候補' : p.bounty >= 5e9 ? '伝説の海賊' : p.bounty >= 3e9 ? '四皇' : null;
        if (title && !p.pirateKing && p.pirateTitle !== title) {
            if (before < 3e9) {
                if (!p.routeFirst) {
                    p.routeFirst = true;
                    p.roadGlyphs = Math.max(p.roadGlyphs || 0, 1);
                    log('四皇到達：ロードポーネグリフを獲得')
                }
                log('四皇と呼ばれるようになった');
                recruitCrew(rand(1000, 3000))
            }
            p.pirateTitle = title;
            log('海賊の称号：' + title)
        }
    }
}
function resetWanted(reason) {
    if (!p)
        return;
    serviceState();
    if (p.bounty > 0)
        p.lastLostBounty = p.bounty;
    if (p.territories?.length) {
        p.territories = [];
        log('縄張りを失った')
    }
    if (p.pirateTitle && !p.formerTitles.includes(p.pirateTitle))
        p.formerTitles.push(p.pirateTitle);
    p.pirateTitle = '';
    if (p.bounty) {
        p.bounty = 0;
        log(reason + '：懸賞金がゼロになった')
    }
}
function retirePirate() {
    serviceState();
    p.crew = 0;
    careerHistorySync();
    p.pirateHistory = true;
    resetWanted('自ら海賊を引退');
    log('海賊歴と最高懸賞金は経歴に残った')
}
function navyCredit(wins, order) {
    serviceState();
    p.navyWins += wins;
    p.navyOrder += order;
    promoteNavy()
}
function marshalState() {
    p.admiralYears ??= p.navyRank === 17 ? Math.max(0, p.age - ((p.logs || []).find(l => l.t === '海軍昇進：大将')?.a ?? p.age)) : 0;
    p.fleetWins ??= (p.logs || []).filter(l => l.t === '大規模海賊団討伐：勝利').length
}
const navyBalance = [[0, 0, 0, 0], [1, 20, 0, 95], [2, 30, 0, 90], [2, 50, 0, 85], [3, 100, 1, 80], [4, 150, 2, 75], [5, 250, 2, 70], [6, 400, 3, 65], [7, 500, 4, 60], [8, 750, 5, 55], [10, 1000, 6, 50], [12, 1500, 8, 45], [14, 2500, 10, 40], [16, 4000, 12, 35], [18, 6000, 15, 30], [18, 7500, 12, 35], [20, 12000, 15, 30], [25, 50000, 30, 10], [28, 80000, 40, 0.5]];
const navyUpper = {
    16: [50, 35, 20, 10, 200, 1],
    17: [65, 55, 60, 40, 1500, 2],
    18: [70, 60, 85, 70, 4000, 2]
};
function navyRankStart() {
    if (p.navyRankSince == null) {
        let n = navyRanks[p.navyRank || 0][0];
        p.navyRankSince = (p.logs || []).find(l => l.t === '海軍昇進：' + n)?.y ?? (p.navyRank === 17 ? p.year - (p.admiralYears || 0) : p.year)
    }
    return p.navyRankSince
}
function navyQualification(n) {
    let r = navyBalance[n];
    if (!r || p.job !== '海軍' || n !== p.navyRank + 1)
        return false;
    if (p.navyYears < r[0] || effect(1) < r[1] || p.navyWins < r[2])
        return false;
    let a = navyUpper[n];
    return !a || (p.pot[1] >= a[0] && p.pot[5] >= a[1] && p.haki[1] >= a[2] && p.haki[0] >= a[3] && p.fame >= a[4] && p.year - navyRankStart() >= a[5])
}
function marshalQualified() {
    return navyQualification(18)
}
function navyAdvanceRank(n) {
    if (n !== p.navyRank + 1)
        return;
    if (n === 17) {
        marshalState();
        p.admiralYears = 0;
    }
    p.navyRank = n;
    p.navyRankSince = p.year;
    p.navyPeak = Math.max(p.navyPeak || 0, n);
    log('海軍昇進：' + navyRanks[n][0]);
    if (n > (p.navyBoostPeak || 0)) {
        p.navyBoostPeak = n;
        navyPromotionGrowth(n)
    }
}
function promoteNavy() {
    if (p.job !== '海軍' || p.navyRank >= 18 || p.navyPromotionYear === p.year)
        return;
    let n = p.navyRank + 1;
    navyRankStart();
    if (!navyQualification(n))
        return;
    p.navyPromotionYear = p.year;
    if (roll(navyBalance[n][3]))
        navyAdvanceRank(n)
}
function drawNavyRank() {
    const other = navyRanks.reduce( (a, r, i) => a + (i === 17 ? 0 : r[2]), 0);
    let x = R() * 100;
    if (x < 1)
        return 17;
    x = (x - 1) / 99 * other;
    for (let i = 0; i < navyRanks.length; i++) {
        if (i === 17)
            continue;
        if ((x -= navyRanks[i][2]) < 0)
            return i
    }
    return 18
}
function serviceAnnual() {
    serviceState();
    if (p.dead)
        return;
    archaeologyAnnual();
    governmentAnnual();
    if (p.job === '海軍') {
        marshalState();
        if (p.navyRank === 17)
            p.admiralYears++;
        p.navyYears++;
        p.navyOrder += 5;
        let order = roll(clamp(50 + p.pot[0] * .4, 0, 95)) ? 2 : 0;
        if (order) {
            log('海軍勤務：治安維持に貢献');
            navyCredit(0, order)
        } else
            promoteNavy();
        if (roll(50 * worldFactor("patrol") * worldFactor("fight")))
            p.pending.unshift({
                kind: 'service',
                type: 'patrol',
                t: '海軍任務：海賊を発見した',
                ...pirateOpponent()
            });
    }
    if (p.job === '海賊' && !p.worldFree) {
        addWanted(500000, '年間海賊活動');
        if (p.bounty >= 100000000 && p.bounty < 3000000000 && !p.pirateTitle && roll(3)) {
            p.pending.unshift({
                kind: 'service',
                type: 'warlord',
                t: '七武海への勧誘が届いた'
            });
            return
        }
        if (roll(20 * worldFactor("sea") * worldFactor("fight"))) {
            let type = pick(['navy', 'navy', 'navy', 'retire']);
            p.pending.unshift({
                kind: 'service',
                type,
                t: {
                    navy: '海軍の艦船と遭遇した',
                    raid: '海賊活動の機会が訪れた',
                    retire: '海賊を引退する機会'
                }[type],
                rank: drawNavyRank()
            })
        }
    }
}
function arrestByNavy() {
    enterPrison()
}
function serviceDecision(k) {
    let e = p?.pending[0];
    if (!e || p.dead)
        return;
    serviceState();
    p.pending.shift();
    if (k === 'warlord') {
        p.pirateTitle = '七武海';
        log('七武海の勧誘を受けた');
        recruitCrew(rand(100, 500))
    } else if (k === 'retire') {
        retirePirate();
        p.job = '無職'
    } else if (k === 'raid') {
        let enemy = rand(30, 250);
        let win = roll(eventWinChance(enemy));
        titleBattle(win, enemy);
        battleGrowth(0);
        if (win) {
            p.cash += rand(10000, 100000);
            p.wins++;
            addWanted(rand(3000000, 10000000), '商船を襲撃')
        } else {
            p.health = Math.max(1, p.health - 20);
            loseCrew(false);
            resetWanted('襲撃敗北')
        }
    } else if (k === 'navyFight' || k === 'navyFlee') {
        let i = e.rank ?? drawNavyRank()
          , rank = navyRanks[i];
        if (k === 'navyFlee') {
            if (roll(clamp(40 + p.pot[3] * .5, 5, 95)))
                log(rank[0] + 'から逃走した');
            else
                arrestByNavy()
        } else {
            let chance = eventWinChance(rank[3]);
            if (i >= 17 && (auraStage() ? effect(1) : p.real[1]) < 45000)
                chance = 0;
            let win = roll(chance);
            titleBattle(win, rank[3]);
            battleGrowth(win ? navyHakiBonus(i) : 0);
            if (win) {
                p.wins++;
                gainFame(10 + i * 10);
                grow(1, 2);
                loseCrew(true);
                addWanted(rank[1], rank[0] + 'に勝利')
            } else {
                p.health = Math.max(1, p.health - rand(15, 45));
                loseCrew(false);
                resetWanted(rank[0] + 'に敗北');
                if (roll(50))
                    arrestByNavy();
                else
                    log(rank[0] + 'に敗北し逃げ延びた')
            }
        }
    } else if (k === 'patrol') {
        let win = roll(eventWinChance(e.enemyStrength));
        titleBattle(win, e.enemyStrength);
        battleGrowth(win ? pirateBountyBonus(e.enemyBounty ?? estimatePirateBounty(e.enemyStrength)) : 0);
        if (win) {
            p.wins++;
            gainFame(5);
            grow(1, 2);
            navyCredit(1, 3);
            log('海賊を討伐し治安維持に貢献した')
        } else {
            p.health = Math.max(1, p.health - 25);
            log('海賊との戦闘に敗北した')
        }
    } else if (k === 'order') {
        navyCredit(0, 3);
        log('住民を守り治安維持に従事した')
    } else
        log(e.t + '：見送った');
    save();
    render();
}
function serviceStatus() {
    serviceState();
    return '<div class="ability-status" style="font-size:.85rem;margin-top:4px">' + (p.job === '海軍' ? '海軍階級：' + navyRanks[p.navyRank][0] : p.job === '世界政府職員' ? '世界政府：' + govRanks[p.govRank] : '職業：' + esc(p.job) + (p.pirateTitle ? '【' + esc(p.pirateTitle) + '】' : '')) + '<br>懸賞金：' + money(p.bounty) + '　最高：' + money(p.highestBounty) + (p.formerTitles.length ? '<br>経歴：' + p.formerTitles.map(esc).join('・') : '') + (p.archYears ? '<br>考古学歴：' + p.archYears + '年　ポーネグリフ ' + p.glyphs + '件／ロードポーネグリフ ' + p.roadGlyphs + '件' : '') + '</div>'
}
const serviceRender = render;
render = function() {
    serviceRender();
    if (!p || p.dead)
        return;
    let e = p.pending[0]
      , sec = $('app').querySelector('.notice');
    if (!sec || e?.kind !== 'service')
        return;
    let choices = {
        navy: [['戦う', 'navyFight'], ['逃げる', 'navyFlee']],
        raid: [['商船を襲撃する', 'raid'], ['見送る', 'skip']],
        retire: [['引退する', 'retire'], ['海賊を続ける', 'skip']],
        warlord: [['七武海になる', 'warlord'], ['断る', 'skip']],
        patrol: [['海賊を討伐する', 'patrol'], ['住民の保護を優先する', 'order']]
    }[e.type];
    sec.innerHTML = '<h2>' + esc(displayText(e.t)) + (e.type === 'navy' ? '：' + navyRanks[e.rank][0] : e.type === 'patrol' && e.enemyBounty ? '（懸賞金 ' + money(e.enemyBounty) + '）' : '') + '</h2><div class="grid">' + choices.map(x => btn(x[0], "serviceDecision('" + x[1] + "')")).join('') + '</div>'
}
;
function archaeologyAnnual() {
    if (p.job !== '考古学者') {
        p.archStreak = 0;
        return
    }
    p.archYears++;
    p.archStreak++;
    if (roll(Math.min(30, p.archStreak * 5))) {
        p.glyphs++;
        addWanted(100000000, 'ポーネグリフを発見した');
        grow(0, 1);
        gainFame(10)
    }
    if (p.archStreak >= 10 && (p.archRoad || []).length < 4 && roll(30)) {
        p.archRoad ??= [];
        p.archRoad.push(p.archRoad.length + 1);
        p.roadGlyphs++;
        addWanted(100000000, 'ロードポーネグリフを発見した');
        grow(0, 2);
        gainFame(30)
    }
}
function fullDecision() {
    let e = p.pending[0];
    if (!e || p.dead)
        return;
    if (e.kind === 'aura') {
        auraDecision('accept');
        return
    }
    if (e.kind === 'profession') {
        professionDecision('accept');
        return
    }
    if (e.kind === 'finalRoute') {
        routeDecision(e.type === 'policy' ? pick(['tribute', 'admit', 'expel', 'erase', 'dispatch', 'suppress']) : 'accept');
        return
    }
    if (e.kind === 'socialTax') {
        socialTaxDecision(p.cash >= e.cost ? 'pay' : 'skip');
        return
    }
    if (e.kind === 'eliteMission') {
        eliteMissionDecision('accept');
        return
    }
    if (e.kind === 'countryCrisis') {
        countryDecision(countryCrisisAuto());
        return
    }
    if (e.kind === 'expansion') {
        expansionDecision(e.type === 'prison' && p.prison?.left === null && roll(10) ? 'escape' : expansionOptions(e)[0][1]);
        return
    }
    if (e.kind === 'royal') {
        royalDecision(royalAuto(e));
        return
    }
    if (e.kind === 'familyLife') {
        familyDecision(familyOptions(e)[0][1]);
        return
    }
    if (e.kind === 'organization') {
        organizationDecision(e.type === 'found' || e.type === 'nation' || organizationChance(e) >= 45 ? 'accept' : 'skip');
        return
    }
    if (e.kind === 'asset') {
        assetDecision(e.type === 'freedom' || p.cash >= assetCosts[e.type] ? 'buy' : 'skip');
        return
    }
    if (e.kind === 'service') {
        let k = {
            navy: (e.rank ?? 0) >= 17 && (auraStage() ? effect(1) : p.real[1]) < 45000 ? 'navyFlee' : eventWinChance(navyRanks[e.rank ?? 0][3]) >= 55 ? 'navyFight' : 'navyFlee',
            raid: roll(60) ? 'raid' : 'skip',
            retire: roll(10) ? 'retire' : 'skip',
            warlord: roll(80) ? 'warlord' : 'skip',
            patrol: eventWinChance(e.enemyStrength || 100) >= 45 ? 'patrol' : 'order'
        }[e.type];
        serviceDecision(k || 'skip');
        return;
    }
    if (e.kind === 'career') {
        let k = e.type;
        if (k === 'change' || k === 'retire' || (k === 'business' && p.cash < 100000000) || (k === 'voyage' && p.cash < seaTravelCost(30000)) || (k === 'guard' && (p.bounty || p.highestBounty || piratePast())) || (k === 'offer' && ['海軍', '世界政府職員'].includes(e.offer) && (p.bounty || p.highestBounty || piratePast())) || (!roll(p.job === '無職' ? 85 : p.job === '海軍' || p.job === '革命軍' && p.revRank >= 3 ? 5 : isMerchant() || p.job === '鍛冶職人' || p.job === '考古学者' || p.job === '医者' || p.job === '科学者' ? 2 : 30)))
            k = 'stay';
        careerDecision(k);
        return;
    }
    if (e.kind === 'lifeChoice') {
        let k = 'stay';
        if (e.type === 'daily')
            k = age() < 4 ? 'play' : p.health < 65 ? 'rest' : pick(['study', 'play', 'work', 'martial']);
        else if (e.type === 'travel' && entryAllowed(e.dest, e.permit) && p.cash >= seaTravelCost(p.ship ? 10000 : 30000) && roll(55))
            k = 'travel';
        else if (e.type === 'familyFuture')
            k = p.spouse && age() >= 18 && (p.sex !== '女性' || age() <= 45) && roll(45) ? 'child' : 'family';
        else if (e.type === 'relationship') {
            let r = p.relations[e.idx];
            if (r) {
                let options = lifeOptions(e).map(x => x[1]);
                k = options.includes('marry') ? 'marry' : age() >= 15 && r.age * p.r[3] / 100 >= 15 && r.aff >= 60 && roll(50) ? 'confess' : 'talk'
            }
        } else if (e.type === 'market' && p.cash >= 1000000 && roll(30))
            k = 'buy';
        lifeDecision(k);
        return;
    }
    if (e.kind === 'person' && e.t !== '海軍との遭遇') {
        encounter('talk');
        return
    }
    if (e.t === '海軍との遭遇') {
        chooseEvent('talkNavy');
        return
    }
    if (e.kind === 'hurt') {
        let k = e.t === '事故' ? 'aid' : e.t === '戦争' || e.t === '自然災害' ? 'evacuate' : age() >= 15 && e.t === '海賊の襲撃' && eventWinChance(250) > 65 ? (pirateEntryOpen(e) ? 'pirateFight' : 'defend') : 'flee';
        chooseEvent(k);
        return;
    }
    if (e.kind === 'power') {
        resolve(!p.power);
        return
    }
    resolve(true);
}
const govRanks = ['一般職員', '主任', '係長', '課長', '幹部', 'サイファーポール9', 'サイファーポール0'];
function combatJob() {
    return ['海賊', '海軍', '王国軍', '傭兵', '賞金稼ぎ', '反乱軍', '革命軍'].includes(p.job) || (p.job === '世界政府職員' && p.govRank >= 5)
}
function governmentAnnual() {
    if (p.job !== '世界政府職員')
        return;
    p.govYears++;
    let old = p.govRank;
    if (old === 5) {
        if (roll(Math.min(99, 5 * auraMult())))
            p.govRank = 6
    } else if (old < 5) {
        if (roll(Math.min(99, 5 * auraMult())))
            p.govRank = 5;
        else
            p.govRank = Math.max(old, p.govYears >= 16 ? 4 : p.govYears >= 10 ? 3 : p.govYears >= 5 ? 2 : p.govYears >= 2 ? 1 : 0)
    }
    if (p.govRank !== old)
        log('世界政府昇進：' + govRanks[p.govRank]);
}
function navyHakiBonus(i) {
    return [0, 0, 1, 2, 3, 4, 5, 7, 9, 11, 14, 18, 23, 30, 40, 55, 65, 80, 80][i] || 0
}
function pirateBountyBonus(b) {
    return b >= 3000000000 ? 80 : b >= 1000000000 ? 65 : b >= 500000000 ? 50 : b >= 100000000 ? 35 : b >= 50000000 ? 20 : b >= 10000000 ? 10 : b >= 1000000 ? 5 : 0
}
function estimatePirateBounty(s) {
    return Math.max(10000, Math.round(s * s * 10))
}
function pirateOpponent() {
    let bounty = w([[10000, 20], [100000, 25], [1000000, 25], [10000000, 15], [50000000, 8], [100000000, 4], [500000000, 2], [1000000000, .8], [3000000000, .2]])[0];
    return {
        enemyBounty: bounty,
        enemyStrength: Math.max(30, Math.sqrt(bounty / 10)) * rand(80, 120) / 100
    }
}
function battleGrowth(bonus=0) {
    techPractice();
    if (p.dead)
        return;
    const req = [[7, 30, 10, 40, 100], [10, 10, 30, 40, 300], [5, 1, 1, 60, 50]]
      , names = ['見聞色', '武装色', '覇王色']
      , stages = [1, 26, 51, 76, 91, 100];
    req.forEach( (r, i) => {
        if (i === 2 && !p.aura)
            return;
        if (age() < r[0] || p.pot[0] < r[1] || p.pot[1] < r[2] || p.pot[5] < r[3] || p.real[1] < r[4])
            return;
        let v = p.haki[i];
        if (!v) {
            if (roll(5)) {
                p.haki[i] = 1;
                log(names[i] + 'を戦闘で発現した')
            }
            return
        }
        if (v < 100 && roll(Math.min(100, 20 + bonus))) {
            let next = stages.find(x => x > v);
            if (next) {
                p.haki[i] = next;
                log(names[i] + 'が一段階成長した')
            }
        }
    }
    );
    if (p.power) {
        p.power.master = Math.min(100, p.power.master + Math.max(2, Math.round(2 + bonus / 20)));
        awaken(p.health < 20 ? 5 : bonus > 0 ? 1 : .1)
    }
}
const assetCosts = {
    ship: 5000000,
    freedom: 10000000,
    house: 20000000,
    company: 100000000,
    mansion: 300000000,
    largeShip: 200000000
};
const assetLabels = {
    ship: '船の購入',
    freedom: '自分自身の買い取り',
    house: '家の購入',
    company: '会社の設立',
    mansion: '豪邸への買い替え',
    largeShip: '大型船への買い替え'
};
function currentRank() {
    if (isMerchant() && p.trade)
        return merchantRank();
    if (royalRuling())
        return celestial() && p.eliteRank ? eliteRanks[p.eliteRank - 1][0] : displayText(p.c);
    return p.job === '海軍' ? navyRanks[p.navyRank || 0][0] : p.job === '世界政府職員' ? govRanks[p.govRank || 0] : p.job === '海賊' ? (p.pirateTitle || '海賊') : p.job === '革命軍' ? revolutionRanks[p.revRank || 0] : '—'
}
function careerHistorySync() {
    if (!p)
        return;
    if (!Array.isArray(p.careerHistory)) {
        p.careerHistory = [];
        // Recover only documented transitions from retained timeline. Earlier truncated records are unknown.
        let entries = p.logs.slice().reverse()
          , start = null
          , job = null
          , rank = '不明';
        for (const l of entries) {
            if (job === '海軍' && l.t.startsWith('海軍昇進：'))
                rank = l.t.split('：')[1];
            if (job === '世界政府職員' && l.t.startsWith('世界政府昇進：'))
                rank = l.t.split('：')[1];
            if (job === '海賊' && l.t.includes('四皇と呼ばれる'))
                rank = '四皇';
            if (job === '海賊' && l.t.includes('七武海の勧誘を受けた'))
                rank = '七武海';
            let m = l.t.match(/人生の転機：(.+?) → (.+)$/)
              , n = l.t.match(/^(.+?)に就職した$/);
            let next = m ? m[2] : n ? n[1] : l.t.includes('海軍に入隊した') ? '海軍' : l.t.includes('海賊団に加入') || l.t.includes('船長になった') ? '海賊' : null;
            if (!next || next === job)
                continue;
            if (job && job !== '無職')
                p.careerHistory.push({
                    job,
                    start,
                    end: l.a,
                    rank
                });
            job = next;
            start = l.a;
            rank = job === '海軍' ? '雑用' : job === '世界政府職員' ? '一般職員' : job === '海賊' ? '海賊' : '—'
        }
        if (job && job !== p.job && job !== '無職')
            p.careerHistory.push({
                job,
                start,
                end: p.age,
                rank
            });
        if (p.job !== '無職') {
            let fallback = p.job === '海軍' ? p.navyYears : p.job === '世界政府職員' ? p.govYears : p.job === '考古学者' ? p.archYears : 0;
            p.careerHistory.push({
                job: p.job,
                start: job === p.job ? start : Math.max(0, p.age - (fallback || 0)),
                end: null,
                rank: currentRank()
            })
        }
        p.careerCurrent = p.job;
    }
    if (p.careerCurrent !== p.job) {
        let last = p.careerHistory.at(-1);
        if (last && last.end === null)
            last.end = p.age;
        if (p.job !== '無職')
            p.careerHistory.push({
                job: p.job,
                start: p.age,
                end: null,
                rank: currentRank()
            });
        p.careerCurrent = p.job;
    }
    let last = p.careerHistory.at(-1);
    if (last && last.end === null && last.job === p.job)
        last.rank = currentRank();
}
function employmentAllowed(target) {
    if (royalRuling())
        return false;
    if (p.c !== '奴隷' || target === p.job || target === '奴隷' || target === '無職')
        return true;
    if (roll(20))
        return true;
    log(target === '革命軍' ? '革命軍との接触を試みたが、接触できなかった。' : '奴隷身分のため' + target + 'への就職を断られた');
    return false
}
function newCompany() {
    return {
        n: '会社',
        cost: 100000000,
        company: true,
        value: 100000000,
        years: 0,
        lastProfit: 0,
        status: '経営中'
    }
}
function assetAnnual() {
    if (p.dead)
        return;
    careerHistorySync();
    p.house ??= false;
    p.assetCooldown ??= {};
    for (const b of p.business) {
        if (!b.company || b.status === '倒産' || isMerchant())
            continue;
        b.years++;
        let skill = (p.pot[0] * .5 + p.pot[3] * .3 + p.pot[5] * .2);
        let rate = (skill - 50) / 200 + rand(-20, 20) / 100;
        let profit = Math.round(b.value * rate * (rate > 0 ? worldFactor("profit") : worldFactor("bankrupt")));
        if (profit < 0 && p.cash < -profit) {
            p.cash = 0;
            b.value = 0;
            b.status = '倒産';
            b.lastProfit = profit;
            log('会社が倒産した');
            continue
        }
        p.cash += profit;
        b.lastProfit = profit;
        log('会社の年間' + (profit >= 0 ? '利益' : '赤字') + '：' + money(Math.abs(profit)));
        if (profit > 0 && roll(clamp(skill / 3, 0, 30))) {
            b.value = Math.round(b.value * 1.1);
            log('会社の事業規模が拡大した')
        } else if (profit < 0) {
            b.value = Math.max(0, b.value + profit);
            if (b.value < 10000000) {
                b.status = '倒産';
                b.value = 0;
                log('会社が倒産した')
            }
        }
    }
    if (age() < 15)
        return;
    let types = ['freedom', 'ship', 'house', 'company', 'mansion', 'largeShip'].filter(t => p.cash >= assetCosts[t] && (p.assetCooldown[t] ?? 0) <= p.year && (t === 'freedom' ? p.c === '奴隷' : t === 'ship' ? !p.ship : t === 'house' ? !p.house : t === 'mansion' ? p.house && !p.mansion : t === 'largeShip' ? p.ship && !p.largeShip : !p.business.some(b => b.company && b.status !== '倒産')));
    if (types.length)
        p.pending.unshift({
            kind: 'asset',
            type: types[0],
            t: assetLabels[types[0]] + 'の機会'
        });
}
function assetDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'asset' || p.dead)
        return;
    let t = e.type
      , cost = assetCosts[t];
    p.pending.shift();
    p.assetCooldown ??= {};
    if (k !== 'buy' || p.cash < cost) {
        p.assetCooldown[t] = p.year + 2;
        log(e.t + '：見送った');
        save();
        render();
        return
    }
    p.cash -= cost;
    if (t === 'freedom') {
        p.c = '一般市民';
        if (p.job === '奴隷')
            p.job = '無職';
        p.freedSlave = true;
        log('1000万ベリーで自らを買い取り奴隷身分から解放された')
    }
    if (t === 'ship') {
        p.ship = true;
        p.shipType = '所有船';
        log('500万ベリーで船を購入した')
    }
    if (t === 'house') {
        p.house = true;
        log('2000万ベリーで家を購入した')
    }
    if (t === 'company') {
        p.business.push(newCompany());
        log('1億ベリーで会社を設立した')
    }
    if (t === 'mansion') {
        p.mansion = true;
        p.house = true;
        log('3億ベリーで豪邸を購入した')
    }
    if (t === 'largeShip') {
        p.largeShip = true;
        p.shipType = '大型船';
        log('2億ベリーで大型船を購入した')
    }
    save();
    render();
}
function careerAssetHTML() {
    careerHistorySync();
    let history = p.careerHistory.map(h => '<p>' + esc(h.job) + '：' + Math.max(0, (h.end ?? p.age) - h.start) + '年 / ' + esc(h.rank) + (h.end === null ? '（現職）' : '') + '</p>').join('') || '<p>職歴なし</p>';
    let assets = '<p>船：' + (p.ship ? esc(p.shipType || '所有船') : 'なし') + ' / 家：' + (p.mansion ? '豪邸' : p.house ? '所有' : 'なし') + '</p>';
    let businesses = p.business.map(b => '<p>' + esc(b.n) + (b.company ? ' / ' + esc(b.status) + ' / 評価額 ' + money(b.value) + ' / ' + (b.lastProfit >= 0 ? '利益 ' : '赤字 ') + money(Math.abs(b.lastProfit)) : '') + '</p>').join('') || '<p>事業なし</p>';
    return '<h3>職業経歴</h3>' + history + '<h3>所有資産</h3>' + assets + businesses + (p.freedSlave ? '<p>元奴隷（解放済み）</p>' : '')
}
const assetRender = render;
render = function() {
    assetRender();
    if (!p || p.dead)
        return;
    let e = p.pending[0]
      , sec = $('app').querySelector('.notice');
    if (!sec || e?.kind !== 'asset')
        return;
    sec.innerHTML = '<h2>' + esc(displayText(e.t)) + '</h2><p>必要資金：' + money(assetCosts[e.type]) + '</p><div class="grid">' + btn(e.type === 'freedom' ? '自由を買い取る' : '購入・設立する', "assetDecision('buy')") + btn('見送る', "assetDecision('skip')") + '</div>'
}
;
const revolutionRanks = ['革命軍一般兵', '革命軍幹部補佐', '革命軍幹部', '革命軍軍隊長', '革命軍参謀総長', '革命軍総司令官'];
const revolutionThresholds = [0, 100, 1000, 5000, 10000, 50000];
const revolutionBoosts = [0, 10, 20, 30, 40, 50];
function recordLiberation(n) {
    organizationState();
    p.liberated += n;
    log('奴隷 ' + n.toLocaleString() + '人を解放した（累計 ' + p.liberated.toLocaleString() + '人）');
    while (p.revRank < 5 && p.liberated >= revolutionThresholds[p.revRank + 1]) {
        p.revRank++;
        const bonus = revolutionBoosts[p.revRank];
        for (let i of [0, 1, 2, 4, 5])
            p.real[i] = Math.round(p.real[i] * (1 + bonus / 100));
        log('革命軍昇進：' + revolutionRanks[p.revRank] + '（実力上昇）');
    }
}
function organizationState() {
    p.liberated ??= 0;
    p.revRank ??= 0;
    p.crew ??= 0;
    p.crewPeak ??= p.crew;
    p.crewGrowthTier ??= crewMilestones.filter(n => p.crewPeak >= n).length;
    p.supporters ??= 0;
    p.supportPeak ??= p.supporters;
    p.nation ??= null;
    p.orgLastJob ??= '';
}
function recruitCrew(n) {
    organizationState();
    n = Math.round(n * auraMult());
    let before = p.crew;
    p.crew = Math.min(10000, p.crew + n);
    p.crewPeak = Math.max(p.crewPeak, p.crew);
    if (p.crew > before)
        log('海賊団に' + (p.crew - before) + '人加入した');
    while (p.crewGrowthTier < crewMilestones.length && p.crewPeak >= crewMilestones[p.crewGrowthTier]) {
        let i = p.crewGrowthTier++;
        promotionStats(crewGrowth[i]);
        log('海賊団が' + crewMilestones[i].toLocaleString() + '人規模に成長し実力が上昇した')
    }
}
function recruitSupport(n) {
    organizationState();
    n = Math.round(n * auraMult());
    let before = p.supporters;
    p.supporters = Math.min(1000000, p.supporters + n);
    p.supportPeak = Math.max(p.supportPeak, p.supporters);
    if (p.supporters > before)
        log('革命軍の仲間・支持者が' + (p.supporters - before) + '人増えた')
}
function loseCrew(win) {
    organizationState();
    let n = Math.floor(p.crew * (win ? rand(0, 5) : rand(20, 50)) / 100);
    p.crew -= n;
    if (n)
        log('海賊団の部下が' + n + '人減少した')
}
function disbandOrganizations() {
    organizationState();
    if (p.crew || p.supporters)
        log('組織が解散した');
    p.crew = 0;
    p.supporters = 0
}
const orgRules = {
    merchant: ['商船の襲撃', 20, 0, 0, 3000000, 10000000, 0, 0, 150],
    rival: ['海賊船との戦闘', 20, 0, 0, 1000000, 5000000, 10, 100, 350],
    village: ['村の襲撃', 15, 1000000, 0, 10000000, 10000000, 10, 50, 700],
    town: ['町の襲撃', 10, 10000000, 0, 100000000, 100000000, 50, 300, 2500],
    government: ['世界政府の施設襲撃', 8, 300000000, 0, 300000000, 300000000, 100, 500, 8000],
    country: ['国の襲撃', 5, 1000000000, 0, 1000000000, 1000000000, 300, 1000, 18000],
    liberate1: ['小規模奴隷解放', 30, 0, 0, 1000000, 1000000, 10, 100, 100],
    liberate2: ['中規模奴隷解放', 20, 0, 100, 10000000, 10000000, 100, 1000, 400],
    liberate3: ['大規模奴隷解放', 10, 0, 1000, 100000000, 100000000, 1000, 10000, 1200],
    liberate4: ['国家規模奴隷解放', 5, 0, 10000, 500000000, 500000000, 10000, 100000, 5000],
    king: ['国王打倒', 3, 0, 50000, 1000000000, 1000000000, 50000, 100000, 10000]
};
function organizationAnnual() {
    organizationState();
    if (p.dead)
        return;
    if (p.orgLastJob !== p.job) {
        if (p.orgLastJob === '海賊' && p.job !== '海賊')
            p.crew = 0;
        if (p.job === '海賊' && !p.crew)
            recruitCrew(rand(1, 10));
        p.orgLastJob = p.job
    }
    if (p.job === '海賊') {
        let b = p.bounty
          , range = b >= 3e9 ? [300, 1000] : b >= 1e9 ? [100, 500] : b >= 5e8 ? [50, 200] : b >= 1e8 ? [10, 100] : b >= 1e7 ? [5, 30] : b >= 1e6 ? [1, 10] : [0, 5];
        recruitCrew(rand(...range));
        for (const t of ['merchant', 'rival', 'village', 'town', 'government', 'country']) {
            let r = orgRules[t];
            if ((!r[2] || b >= r[2]) && (t !== 'country' || b >= 1e9) && roll(r[1] * worldFactor("sea") * worldFactor("fight")))
                p.pending.unshift({
                    kind: 'organization',
                    type: t,
                    t: r[0] + 'の機会',
                    ...(t === 'rival' ? pirateOpponent() : {})
                })
        }
    }
    if (p.job === '革命軍' && !p.worldFree) {
        for (const t of ['liberate1', 'liberate2', 'liberate3', 'liberate4', 'king']) {
            let r = orgRules[t];
            if (p.supporters >= r[3] && roll(r[1] * worldFactor("lib") * worldFactor("fight")))
                p.pending.unshift({
                    kind: 'organization',
                    type: t,
                    t: r[0] + 'の機会'
                })
        }
    }
    if ((p.job === '革命軍' || p.worldFree) && p.supporters >= 1000000 && !p.nation && !p.pending.some(e => e.kind === 'organization' && e.type === 'found'))
        p.pending.unshift({
            kind: 'organization',
            type: 'found',
            t: '建国の機会'
        });
    if (p.nation) {
        let n = p.nation;
        n.population = Math.floor(n.population * 1.02);
        let tax = n.population * 100000;
        n.treasury += Math.floor(tax * .15);
        n.years++;
        if (roll(2)) {
            n.army = Math.floor(n.army * .9);
            n.treasury = Math.floor(n.treasury * .9);
            log('国内反乱が発生し国軍と国庫が減少した')
        }
        if (roll(1)) {
            n.leader = '新指導者';
            log('政権交代が発生した')
        }
        if (roll(15))
            p.pending.unshift({
                kind: 'organization',
                type: 'nation',
                t: '国家運営：国内政策の決定'
            })
    }
}
function organizationChance(e) {
    let r = orgRules[e.type];
    if (!r)
        return 100;
    let rev = e.type.startsWith('liberate') || e.type === 'king';
    let count = rev ? Math.min(10000, p.supporters * .01) : 0;
    let force = effect(1) * .65 + effect(2) * .2 + effect(5) * .15 + count * (.3 + p.pot[0] / 100);
    let ratio = force * Math.max(.1, p.health / 100) / (e.enemyStrength || r[8]);
    return withCrewChance(clamp(100 * ratio * ratio / (1 + ratio * ratio) + (p.pot[3] - 50) * .1, 1, 95), 99.9)
}
function organizationDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'organization' || p.dead)
        return;
    organizationState();
    p.pending.shift();
    if (k === 'skip') {
        log(e.t + '：見送った');
        save();
        render();
        return
    }
    if (e.type === 'found') {
        if (p.supporters >= 1000000 && !p.nation) {
            let title = autoPolicy === 'full' ? '自由海国' : typeof prompt === 'function' ? prompt('国の名前', '自由海国') : null;
            p.nation = {
                name: (title || '自由海国').slice(0, 40),
                leader: p.name,
                population: 1000000,
                army: 10000,
                treasury: 1000000000,
                years: 0,
                allies: 0,
                member: false
            };
            let democratic = autoPolicy === "full" ? roll(50) : confirm("民主国家として建国しますか？（キャンセルで独裁国家）");
            p.nation.government = democratic ? "民主" : "独裁";
            worldDelta({
                6: democratic ? 7.5 : -7.5
            });
            log(p.nation.name + 'を建国し国家指導者となった')
        }
    } else if (e.type === 'nation') {
        let n = p.nation;
        if (n) {
            if (k === 'army' && n.treasury >= 1000000000) {
                n.treasury -= 1000000000;
                n.army += 1000;
                log('国軍を1000人増強した')
            } else if (k === 'trade') {
                n.treasury += 500000000;
                log('貿易で国庫が増加した')
            } else if (k === 'alliance') {
                n.allies++;
                log('他国と同盟を締結した')
            } else if (k === 'join') {
                n.member = true;
                log('世界政府への加盟を決定した')
            } else if (k === 'war') {
                if (roll(clamp(30 + n.army / 1000, 5, 90))) {
                    n.treasury += 1000000000;
                    log('国家間戦争に勝利した')
                } else {
                    n.army = Math.floor(n.army * .5);
                    n.treasury = Math.floor(n.treasury * .5);
                    log('国家間戦争に敗北した');
                    if (n.army < 1000) {
                        p.nation = null;
                        log('国家が滅亡した')
                    }
                }
            } else {
                n.treasury += 100000000;
                log('公共事業により経済が発展した')
            }
        }
    } else {
        let r = orgRules[e.type]
          , rev = e.type.startsWith('liberate') || e.type === 'king';
        if (!r || (rev ? p.job !== '革命軍' || p.supporters < r[3] : p.job !== '海賊' || (r[2] && p.bounty < r[2]))) {
            save();
            render();
            return
        }
        let win = roll(organizationChance(e));
        titleBattle(win, e.enemyStrength || r[8]);
        battleGrowth(win ? pirateBountyBonus(r[4]) : 0);
        if (win) {
            p.wins++;
            gainFame(rev ? 20 : 10);
            grow(1, 2);
            grow(0, 1);
            grow(5, 1);
            if (!rev)
                loseCrew(true);
            if (rev) {
                let count = rand(r[6], r[7]);
                recruitSupport(count);
                if (e.type.startsWith('liberate'))
                    recordLiberation(count);
                else if (e.type === "king") {
                    worldDelta({
                        0: -4.5,
                        3: 4.5
                    });
                    log("世界情勢：国王打倒による変化")
                }
            } else if (r[7])
                recruitCrew(rand(r[6], r[7]));
            addWanted(e.type === 'rival' ? Math.round((e.enemyBounty || estimatePirateBounty(r[8])) * .2) : rand(r[4], r[5]), r[0] + 'に成功')
        } else {
            p.health = Math.max(1, p.health - rand(10, 35));
            if (rev) {
                p.supporters = Math.floor(p.supporters * (1 - rand(20, 50) / 100));
                log('革命軍の支持者を失った')
            } else
                loseCrew(false);
            resetWanted(r[0] + 'に敗北');
            if (roll(15))
                arrestByNavy()
        }
    }
    save();
    render();
}
function organizationHTML() {
    organizationState();
    let n = p.nation;
    return '<div class="ability-status" style="font-size:.85rem">' + (p.crewPeak ? '海賊団：' + p.crew.toLocaleString() + '人（最大 ' + p.crewPeak.toLocaleString() + '人）<br>' : '') + (p.job === '革命軍' || p.liberated ? esc(revolutionRanks[p.revRank]) + '｜累計解放 ' + p.liberated.toLocaleString() + '人<br>' : '') + (p.supportPeak ? '革命軍：' + p.supporters.toLocaleString() + '人（最大 ' + p.supportPeak.toLocaleString() + '人）<br>' : '') + (n ? esc(n.name) + '｜人口 ' + n.population.toLocaleString() + '人｜軍隊 ' + n.army.toLocaleString() + '人｜国庫 ' + money(n.treasury) : '') + '</div>'
}
const orgRender = render;
render = function() {
    orgRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile');
    if (profile) {
        let d = document.createElement('div');
        d.innerHTML = organizationHTML();
        profile.appendChild(d)
    }
    let e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (p.dead || !sec || e?.kind !== 'organization')
        return;
    let opts = e.type === 'nation' ? [['公共事業', 'accept'], ['軍隊増強', 'army'], ['貿易', 'trade'], ['同盟締結', 'alliance'], ['世界政府加盟', 'join'], ['戦争', 'war'], ['見送る', 'skip']] : [[e.type === 'found' ? '建国する' : '実行する', 'accept'], ['見送る', 'skip']];
    sec.innerHTML = '<h2>' + esc(displayText(e.t)) + '</h2><div class="grid">' + opts.map(x => btn(x[0], "organizationDecision('" + x[1] + "')")).join('') + '</div>'
}
;

function familyState() {
    p.birthLocation ??= p.location || islands[p.sea];
    p.location ??= islands[p.sea];
    p.familySpent ??= 0;
    p.marriageHistory ??= [];
    p.familyNext ??= 0;
    p.children.forEach(c => {
        c.education ??= 0;
        c.independent ??= c.age * (c.r?.[3] || 100) / 100 >= 18
    }
    );
}
function familyPay(n) {
    if (p.cash < n)
        return false;
    p.cash -= n;
    p.familySpent += n;
    return true
}
function isAmazonLily() {
    return displayText(p.location || islands[p.sea]) === 'アマゾン・リリー'
}
function isMaryGeoise(n) {
    return displayText(n) === 'マリージョア'
}
function familyAnnual() {
    familyState();
    if (age() < 15 || p.dead)
        return;
    let spouse = p.relations.find(r => r.n === p.spouse);
    if (spouse && roll(spouse.age * p.r[3] / 100 >= 75 ? 8 : .3)) {
        log(p.spouse + 'が亡くなった');
        p.marriageHistory.push({
            name: p.spouse,
            end: p.year,
            reason: '死別'
        });
        p.spouse = null;
        p.spirit = Math.max(0, p.spirit - 25);
        spouse.deceased = true;
        spouse = null
    }
    const dependents = p.children.filter(c => !c.independent);
    for (const c of dependents) {
        if (c.age * (c.r?.[3] || 100) / 100 >= 18) {
            c.independent = true;
            log(c.name + 'が独立した')
        }
    }
    let cost = (p.spouse ? 300000 : 0) + p.children.filter(c => !c.independent).length * 240000;
    if (cost) {
        if (!familyPay(cost)) {
            p.familySpent += p.cash;
            p.cash = 0;
            p.spirit = Math.max(0, p.spirit - 5);
            log('家族の生活費が不足した')
        } else
            log('家族生活費・養育費：' + money(cost))
    }
    if (p.spouse && spouse) {
        spouse.aff = clamp(spouse.aff + rand(-3, 4), 0, 100);
        spouse.trust = clamp(spouse.trust + 1, 0, 100)
    }
    if (age() < 18 || p.year < p.familyNext)
        return;
    let e = null;
    if (p.spouse && spouse) {
        if (spouse.aff < 30 && roll(30))
            e = {
                type: 'divorce',
                t: '夫婦の今後を話し合う'
            };
        else if ((p.sex === '女性' ? age() : spouse.age * p.r[3] / 100) <= 45 && !isAmazonLily() && roll(25))
            e = {
                type: 'baby',
                t: '家族を増やすか話し合った'
            };
        else if (p.children.some(c => !c.independent && c.age >= 4) && p.cash >= 100000 && roll(25))
            e = {
                type: 'education',
                t: '子供の教育に投資する機会'
            };
        else if (roll(15))
            e = {
                type: 'familyTime',
                t: '家族で過ごす休日'
            }
    } else if (!p.spouse && !isAmazonLily() && roll(35)) {
        let idx = p.relations.findIndex(r => !r.deceased && r.age * p.r[3] / 100 >= 18 && Math.abs(r.age - p.age) * p.r[3] / 100 <= 15 && r.aff >= 40);
        if (idx < 0) {
            let r = {
                n: name(),
                aff: 40,
                trust: 30,
                love: 10,
                age: Math.max(Math.ceil(18 * 100 / p.r[3]), p.age + rand(-3, 3)),
                pot: stats.map( () => rand(30, 70)),
                role: '知人'
            };
            if (p.relations.some(x => x.n === r.n))
                return;
            p.relations.push(r);
            idx = p.relations.length - 1
        }
        let r = p.relations[idx];
        e = {
            type: r.aff >= 80 && r.trust >= 70 && r.love >= 80 ? 'wedding' : 'date',
            idx,
            t: r.n + 'との' + (r.aff >= 80 && r.trust >= 70 && r.love >= 80 ? '結婚の機会' : '交際の機会')
        }
    }
    if (!e && p.cash >= 1000000 && roll(10))
        e = {
            type: 'spend',
            t: '資産を活用する機会'
        };
    if (e && (!isAmazonLily() || !['date', 'wedding', 'baby'].includes(e.type)))
        p.pending.unshift({
            ...e,
            kind: 'familyLife'
        });
}
function familyOptions(e) {
    let options = {
        date: [['交際を深める（1万）', 'date'], ['友人として交流する', 'friend']],
        wedding: [['結婚する（30万）', 'marry']],
        baby: [['子供を希望する', 'baby']],
        education: [['教育費10万を支払う', 'education']],
        familyTime: [['家族旅行（10万）', 'trip'], ['家で過ごす', 'home']],
        divorce: [['関係を修復する', 'repairBond'], ['離婚する', 'divorce']],
        spend: [['会社へ100万投資', 'invest'], ['家族へ10万援助', 'aid'], ['健康管理に10万', 'wellness']]
    }[e.type] || [];
    let costs = {
        date: 10000,
        marry: 300000,
        education: 100000,
        trip: 100000,
        invest: 1000000,
        aid: 100000,
        wellness: 100000
    };
    return [...options.filter(x => (costs[x[1]] || 0) <= p.cash && (x[1] !== 'invest' || p.business.some(b => b.company && b.status !== '倒産'))), ['見送る', 'skip']]
}
function familyDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'familyLife' || p.dead)
        return;
    familyState();
    if (!familyOptions(e).some(x => x[1] === k))
        return;
    p.pending.shift();
    p.familyNext = p.year + 1;
    let r = p.relations[e.idx];
    if (k === 'date' || k === 'friend') {
        if (k === 'date')
            familyPay(10000);
        r.aff = clamp(r.aff + (k === 'date' ? 15 : 8), 0, 100);
        r.trust = clamp(r.trust + 15, 0, 100);
        if (k === 'date')
            r.love = clamp(r.love + 25, 0, 100);
        log(r.n + 'との関係が深まった')
    }
    if (k === 'marry' && r && !p.spouse && r.aff >= 80 && r.trust >= 70 && r.love >= 80) {
        if (!familyPay(300000)) {
            log('結婚費用が不足した');
            return
        }
        p.spouse = r.n;
        log(r.n + 'と結婚した')
    }
    if (k === 'baby') {
        let rest = p.pending
          , ap = p.ap;
        p.pending = [];
        p.ap = Math.max(ap, 1);
        child();
        p.pending = rest;
        p.ap = ap
    }
    if (k === 'education') {
        familyPay(100000);
        for (const c of p.children.filter(c => !c.independent)) {
            c.education++;
            c.pot[0] = Math.min(100, c.pot[0] + 2)
        }
        log('子供の教育に投資した')
    }
    if (k === 'trip' || k === 'home') {
        if (k === 'trip')
            familyPay(100000);
        p.spirit = Math.min(100, p.spirit + 15);
        let sp = p.relations.find(x => x.n === p.spouse);
        if (sp)
            sp.aff = Math.min(100, sp.aff + 10);
        log('家族との絆を深めた')
    }
    if (k === 'repairBond') {
        let sp = p.relations.find(x => x.n === p.spouse);
        if (sp)
            sp.aff = Math.min(100, sp.aff + 20);
        log('夫婦関係を修復した')
    }
    if (k === 'divorce') {
        p.marriageHistory.push({
            name: p.spouse,
            end: p.year,
            reason: '離婚'
        });
        log(p.spouse + 'と離婚した');
        p.spouse = null
    }
    if (k === 'invest') {
        let b = p.business.find(b => b.company && b.status !== '倒産');
        p.cash -= 1000000;
        b.value += 1000000;
        log('会社へ100万ベリーを追加投資した')
    }
    if (k === 'aid') {
        familyPay(100000);
        p.spirit = Math.min(100, p.spirit + 5);
        log('家族へ援助した')
    }
    if (k === 'wellness') {
        p.cash -= 100000;
        p.health = Math.min(100, p.health + 25);
        log('健康管理に費用を使った')
    }
    if (k === 'skip')
        log(e.t + '：見送った');
    save();
    render();
}
const familyRender = render;
render = function() {
    familyRender();
    if (!p)
        return;
    familyState();
    let app = $('app')
      , panel = app.querySelector('.relations-panel details');
    if (panel) {
        let d = document.createElement('div');
        d.innerHTML = '<p>出生地：' + esc(p.birthLocation) + '｜家族への支出累計：' + money(p.familySpent) + '</p>' + p.children.map(c => '<p>' + esc(c.name) + '：' + (c.independent ? '独立' : '扶養中') + '／教育 ' + c.education + '回</p>').join('') + p.marriageHistory.map(x => '<p>' + esc(x.name) + '：' + esc(x.reason) + '</p>').join('');
        panel.appendChild(d)
    }
    let e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (e?.kind === 'familyLife' && sec && !p.dead)
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + familyOptions(e).map(x => btn(x[0], "familyDecision('" + x[1] + "')")).join('') + '</div>'
}
;

function royalEligible() {
    return !!p && !p.prison && ['王族', '最高貴族', '最高位貴族', '天竜人'].includes(p.c) && !p.royalDeposed
}
function royalRuling() {
    return royalEligible() && p.job === '国家運営'
}
function royalState() {
    if (!royalEligible())
        return;
    if (!p.royal) {
        let noble = p.c !== '王族';
        p.royal = {
            name: p.birthLocation || p.location || islands[p.sea],
            population: noble ? 1000000 : 100000,
            treasury: noble ? 30000000000 : 1000000000,
            army: noble ? 10000 : 1000,
            happiness: 60,
            authority: 50,
            tax: 10,
            reveries: 0,
            lastReverie: null,
            attacks: 0,
            years: 0
        };
    }

}
function royalRisk() {
    let q = p.royal
      , discontent = clamp(Math.max(100 - q.happiness, q.authority) / 100, 0, 1);
    return clamp(1 + auraStage() + p.fame / 50 + (100 - q.happiness) * .12 + q.authority * .03, 1, 70) * discontent
}
const royalPolicies = {
    tax: {
        label: '増税する',
        fame: 20,
        happy: -10,
        auth: 5,
        tax: 3,
        cash: 0,
        army: 0
    },
    relief: {
        label: '減税する',
        fame: 5,
        happy: 10,
        auth: -5,
        tax: -3,
        cash: 0,
        army: 0
    },
    army: {
        label: '軍備を強化する',
        fame: 30,
        happy: -5,
        auth: 5,
        tax: 0,
        cash: -100000000,
        army: 1000
    },
    welfare: {
        label: '社会福祉を充実させる',
        fame: 5,
        happy: 15,
        auth: -5,
        tax: 0,
        cash: -50000000,
        army: 0
    },
    autocracy: {
        label: '独裁政治を進める',
        fame: 30,
        happy: -15,
        auth: 15,
        tax: 2,
        cash: 0,
        army: 0
    },
    democracy: {
        label: '民主政治を進める',
        fame: 5,
        happy: 20,
        auth: -15,
        tax: 0,
        cash: 0,
        army: 0
    },
    slave: {
        label: '奴隷を購入する',
        fame: 10,
        happy: -5,
        auth: 2,
        tax: 0,
        cash: -10000000,
        army: 0
    },
    trade: {
        label: '貿易を促進する',
        fame: 10,
        happy: 5,
        auth: 0,
        tax: 0,
        cash: 50000000,
        army: 0
    }
};
function royalAnnual() {
    if (p.worldFree)
        return;
    if (!royalEligible() && !p.dead && !p.prison && age() >= 18 && !p.spouse && !isAmazonLily() && roll(.1))
        p.pending.push({
            kind: 'royal',
            type: 'marriage',
            t: '王族との縁談が持ち上がった'
        });
    if (!royalEligible() || p.dead)
        return;
    royalState();
    let q = p.royal;
    if (p.year % 4 === 0 && (countryState()[q.name] || currentCountry()).member && q.lastReverie !== p.year) {
        q.lastReverie = p.year;
        q.reveries++;
        gainFame(p.c === '王族' ? 30 : 50);
        log('レヴェリー：王家の名声が上昇した')
    }
    if (age() < 18)
        return;
    if (!royalRuling()) {
        if (!p.pending.some(e => e.kind === 'royal' && e.type === 'appointment') && (celestial() || roll(8)))
            p.pending.unshift({
                kind: 'royal',
                type: 'appointment',
                t: '王位・領地の統治を任される機会'
            });
        return;
    }
    q.years++;
    let tax = Math.floor(q.population * 10000 * q.tax / 100)
      , maintenance = q.army * 10000
      , net = tax - maintenance;
    q.treasury = Math.max(0, q.treasury + net);
    payTribute(countryState()[q.name] || currentCountry(), q, tax);
    log('国家財政：税収 ' + money(tax) + '／維持費 ' + money(maintenance));
    if (net < 0 && q.treasury === 0) {
        q.army = Math.floor(q.army * .9);
        q.happiness = Math.max(0, q.happiness - 5)
    }
    p.pending.unshift({
        kind: 'royal',
        type: 'policy',
        t: '国家運営：今年の政策を決める'
    });
    if (roll(royalRisk()))
        p.pending.unshift({
            kind: 'royal',
            type: 'attack',
            t: '革命軍が統治者を狙って襲撃した'
        });
}
function royalOptions(e) {
    if (e.type === 'marriage')
        return [['縁談を受ける', 'marryRoyal'], ['見送る', 'skip']];
    if (e.type === 'appointment')
        return [['統治を引き受ける', 'appoint'], ['今の生活を続ける', 'skip']];
    if (e.type === 'attack')
        return [['国軍で迎撃する', 'defend'], ['国民と交渉する', 'negotiate'], ['退位して逃れる', 'abdicate']];
    return [...Object.entries(royalPolicies).filter( ([k,v]) => p.royal.treasury >= -v.cash && (k !== 'slave' || celestial() && !p.worldFree)).map( ([k,v]) => [v.label, k]), ['現状を維持する', 'skip']]
}
function royalAuto(e) {
    if (e.type === 'marriage')
        return 'marryRoyal';
    if (e.type === 'appointment')
        return 'appoint';
    if (e.type === 'attack')
        return celestial() ? 'defend' : p.royal.happiness >= 65 ? 'negotiate' : p.royal.army >= 500 ? 'defend' : 'abdicate';
    let opts = royalOptions(e).map(x => x[1]);
    return p.royal.happiness < 35 ? 'democracy' : pick(opts)
}
function royalDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'royal' || p.dead || (!royalEligible() && e.type !== 'marriage') || !royalOptions(e).some(x => x[1] === k))
        return;
    let q = p.royal;
    p.pending.shift();
    if (e.type === 'marriage') {
        if (k === 'marryRoyal' && !p.spouse) {
            let n = name();
            p.relations.push({
                n,
                aff: 90,
                trust: 80,
                love: 90,
                age: p.age,
                pot: stats.map( () => 50),
                role: '配偶者'
            });
            p.spouse = n;
            p.c = '王族';
            p.royalDeposed = false;
            p.royal = null;
            royalState();
            log(n + 'と結婚した');
            log('王族との婚姻により王族になった')
        }
        save();
        render();
        return
    }
    if (e.type === 'appointment') {
        if (k === 'appoint') {
            p.job = '国家運営';
            log('国・領地の統治を開始した')
        } else
            log('統治の申し出を辞退した');
        save();
        render();
        return
    }
    if (e.type === 'policy') {
        let v = royalPolicies[k];
        if (v) {
            gainFame(v.fame);
            q.happiness = clamp(q.happiness + v.happy, 0, 100);
            q.authority = clamp(q.authority + v.auth, 0, 100);
            q.tax = clamp(q.tax + v.tax, 1, 40);
            q.treasury += v.cash;
            q.army += v.army;
            log('国家政策：' + v.label)
        } else
            log('政策を維持した')
    } else {
        q.attacks++;
        let win = k === 'negotiate' ? roll(clamp(q.happiness * .85, 5, 90)) : k === 'defend' ? roll(clamp(25 + q.army / 200 + effect(1) / 500 + (celestial() ? 65 : 0), 5, 95)) : false;
        if (win) {
            if (k === 'defend') {
                q.army = Math.floor(q.army * .95);
                gainFame(100);
                log('反乱を鎮圧し革命軍を撃退した')
            } else {
                q.happiness = clamp(q.happiness + 10, 0, 100);
                log('交渉で革命軍の襲撃を回避した')
            }
        } else {
            q.army = Math.floor(q.army * .5);
            q.treasury = Math.floor(q.treasury * .5);
            p.royalDeposed = true;
            p.c = '一般市民';
            p.job = '無職';
            p.pending = p.pending.filter(x => x.kind !== 'royal');
            log('王位・領地を失い退位した');
            if (k !== 'abdicate' && roll(20))
                die('革命軍との戦闘で死亡')
        }
    }
    save();
    render();
}
const royalRender = render;
render = function() {
    if (p)
        royalState();
    royalRender();
    if (!p || (!p.royal && p.pending[0]?.type !== 'marriage'))
        return;
    let q = p.royal
      , app = $('app')
      , panel = app.querySelector('.work-panel details') || app.querySelector('.work-panel');
    if (panel && q) {
        let d = document.createElement('div');
        d.innerHTML = '<h3>国家運営' + (p.royalDeposed ? '（退位）' : '') + '</h3><p>領地：' + esc(q.name) + '｜国庫：' + money(q.treasury) + '</p><p>国軍：' + q.army.toLocaleString() + '人｜人口：' + q.population.toLocaleString() + '人</p><p>税率：' + q.tax + '%｜幸福度：' + q.happiness + '／100｜独裁度：' + q.authority + '／100</p><p>革命軍襲撃率：' + royalRisk().toFixed(1) + '%／年｜レヴェリー ' + q.reveries + '回</p>';
        panel.appendChild(d)
    }
    let e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (e?.kind === 'royal' && sec && !p.dead)
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + royalOptions(e).map(x => btn(x[0], "royalDecision('" + x[1] + "')")).join('') + '</div>'
}
;

function lifeRecord() {
    if (!p)
        return;
    if (!p.lifeRecord) {
        let old = p.logs.slice().reverse()
          , birth = old.find(l => l.t.startsWith('誕生した：'))
          , birthName = birth ? displayText(birth.t.slice(5).split('、')[0]) : null
          , start = birthplaceOptions.find(x => x.n === birthName) || birthplaceOptions.find(x => x.n === p.birthLocation);
        p.lifeRecord = {
            seas: [],
            places: [],
            homeEver: false,
            mansionEver: false,
            shipEver: false,
            marriages: 0,
            partial: !birth && p.age > 0
        };
        let r = p.lifeRecord;
        if (start) {
            r.seas.push(start.sea);
            r.places.push(start.n)
        }
        for (let l of old) {
            let t = displayText(l.t);
            if (/へ航海した|へ旅立った/.test(t)) {
                for (let x of birthplaceOptions)
                    if (t.includes(x.n)) {
                        if (!r.seas.includes(x.sea))
                            r.seas.push(x.sea);
                        if (!r.places.includes(x.n))
                            r.places.push(x.n)
                    }
            }
            if (t.includes('家を購入'))
                r.homeEver = true;
            if (t.includes('豪邸を購入'))
                r.mansionEver = true;
            if (/船を購入|船を奪|船長になった/.test(t))
                r.shipEver = true;
            if (/と結婚した$/.test(t))
                r.marriages++
        }
        r.marriages = Math.max(r.marriages, (p.marriageHistory || []).length + (p.spouse ? 1 : 0))
    }
    let r = p.lifeRecord
      , place = p.location || islands[p.sea];
    if (!r.seas.includes(p.sea))
        r.seas.push(p.sea);
    if (!r.places.includes(place))
        r.places.push(place);
    r.homeEver = !!(r.homeEver || p.house);
    r.mansionEver = !!(r.mansionEver || p.mansion);
    r.shipEver = !!(r.shipEver || p.ship);
    r.marriages = Math.max(r.marriages, (p.marriageHistory || []).length + (p.spouse ? 1 : 0));
    return r
}
function lifeHighlights() {
    const out = []
      , titles = new Set([p.pirateTitle, ...(p.formerTitles || []), ...(p.titles || [])])
      , past = (p.careerHistory || []).map(h => h.rank)
      , has = t => titles.has(t) || past.includes(t);
    if (p.pirateKing || has('海賊王'))
        out.push('海賊王として大秘宝にたどり着き、航海の歴史に名を刻んだ。');
    else if (has('四皇') || p.routeFirst)
        out.push('四皇にまで上り詰め、世界の海に名を轟かせた。' + (p.highestBounty ? '最高懸賞金は' + money(p.highestBounty) + 'に達した。' : '') + (p.crewPeak ? '最盛期には' + p.crewPeak.toLocaleString() + '人を率いた。' : ''));
    else if (has('七武海'))
        out.push('七武海に選ばれ、世界政府にも認められる海賊となった。');
    if (p.navyPeak >= 18)
        out.push('海軍元帥に就任し、海軍の頂点に立った。');
    else if (p.navyPeak >= 17)
        out.push('海軍大将に昇進し、海軍最高峰の戦力となった。');
    if (p.elitePeak >= 4)
        out.push('世界の王にまで昇り詰め、世界政治の頂点に立った。');
    else if (p.elitePeak >= 3)
        out.push('五老星に就任し、世界政府の中枢を担った。');
    if (p.worldFree)
        out.push('世界政府を打倒し、世界を解放した。');
    else if (p.revRank >= 5)
        out.push('革命軍総司令官として歴史的な革命を率いた。');
    if (p.nation)
        out.push('独自の国家を建国し、新たな国の歴史を開いた。');
    const stories = {
        '不敗の将': '百戦連続勝利を達成し、不敗の将と称えられた。',
        '世界最強の生物': '世界最高峰の武力を誇り、75戦以上に勝利した。',
        '一流の医者': '長年にわたり医療に従事し、一流の医者と認められた。',
        '黒刀の所有者': '希少な黒刀を手にした。',
        '黒刀を生み出した者': '長年使い続けた愛刀を黒刀へと変えた。',
        '不死身': '幾度もの瀕死の危機を乗り越えた。',
        '奇跡の血統': '極めて希少な血統を受け継いで生まれた。',
        '世界一の剣豪': '世界最強の剣士との決戦を制し、世界一の剣豪となった。',
        '世界一の商人': '商業の頂点に立ち、世界一の商人となった。',
        '大富豪': '巨万の富を築き、大富豪となった。',
        '伝説の鍛冶職人': '最高等級の武器を生み出し、伝説の鍛冶職人となった。',
        '歴史の解明者': '歴史の謎に迫り、歴史の解明者となった。',
        '伝説の医者': '多くの命を救い、伝説の医者となった。',
        '世界最高の科学者': '研究と発明で世界に名を残した。'
    };
    for (const [t,line] of Object.entries(stories))
        if (has(t))
            out.push(line);
    if (p.power?.awake)
        out.push('悪魔の実の能力を覚醒させた。');
    if (p.auraPeak >= 5)
        out.push('覇王色を極め、王者の資質を発揮した。');
    return out;
}
function lifeSummary() {
    let r = lifeRecord();
    careerHistorySync();
    let jobs = (p.careerHistory || []).filter(h => h.job !== '無職').map(h => {
        let years = Math.max(0, (h.end ?? p.age) - h.start);
        return h.job + (h.rank && h.rank !== '—' && h.rank !== h.job ? '（' + h.rank + '）' : '') + ' ' + years + '年'
    }
    );
    let born = r.places[0] || p.birthLocation || '不明'
      , seasList = r.seas.map(i => seas[i]).filter(Boolean)
      , children = p.children || []
      , family = (r.marriages ? '結婚' + r.marriages + '回' : '結婚記録なし') + '、子供' + children.length + '人'
      , assets = [r.homeEver ? (r.mansionEver ? '豪邸を購入' : '住宅を購入') : '住宅購入記録なし', r.shipEver ? '船を所有' : '船の所有記録なし'];
    let feats = expansionFeats();
    if (p.titleRecords?.bestStreak)
        feats.push('最高連勝 ' + p.titleRecords.bestStreak + '回');
    if (p.titleRecords?.near)
        feats.push('瀕死から生還 ' + p.titleRecords.near + '回');
    if (p.titles?.length)
        feats.push(...p.titles);
    if (p.aura)
        feats.push('覇王色：' + (p.auraPeak ? '最高第' + p.auraPeak + '段階' : '潜在適性のみ') + '／' + (p.auraTitles || []).join('・'));
    if (p.peakAssets)
        feats.push('最高総資産 ' + money(p.peakAssets));
    if (p.crafted)
        feats.push('武器製造 ' + p.crafted + '本');
    if (p.pirateKing)
        feats.push('海賊王：大秘宝獲得');
    if (p.worldFree)
        feats.push('世界を解放した者');
    if (p.navyPeak >= 18)
        feats.push('海軍元帥');
    if (p.revRank >= 5)
        feats.push('革命軍総司令官');
    if (p.socialPeak || p.elitePeak)
        feats.push('最高身分：' + highestSocialTitle());
    if (p.socialPaid)
        feats.push('昇格納税累計 ' + money(p.socialPaid));
    if (p.highestBounty)
        feats.push('最高懸賞金 ' + money(p.highestBounty));
    if (p.crewPeak)
        feats.push('海賊団最大 ' + p.crewPeak.toLocaleString() + '人');
    if (p.liberated)
        feats.push('奴隷解放 ' + p.liberated.toLocaleString() + '人');
    if (p.glyphs || p.roadGlyphs)
        feats.push('ポーネグリフ ' + (p.glyphs || 0) + '件・ロード ' + (p.roadGlyphs || 0) + '件');
    if (p.nation)
        feats.push('建国：' + p.nation.name);
    if (p.royal)
        feats.push('統治 ' + p.royal.years + '年');
    if (p.power)
        feats.push(powerDisplayName(p.power.name) + (p.power.awake ? '（覚醒）' : ''));
    if (p.haki.some(v => v > 0))
        feats.push(p.haki.map( (v, i) => v ? ['見聞色', '武装色', '覇王色'][i] : null).filter(Boolean).join('・'));
    let story = born + 'で生まれ、' + (jobs.length ? jobs.join('、') + 'を経験。' : '職歴の記録はない。') + family + '。' + assets.join('、') + '。' + (seasList.length > 1 ? seasList.length + '海域を経験した。' : '記録上、他の海域への移動はない。') + (p.arrested ? p.age + '歳で逮捕され人生を終えた。' : p.age + '歳で生涯を終えた。');
    const highlights = lifeHighlights();
    if (highlights.length)
        story += ' ' + highlights.join('');
    return {
        story,
        family,
        assets,
        jobs,
        feats,
        seasList,
        places: r.places,
        partial: r.partial
    }
}
function lifeSummaryHTML() {
    let x = lifeSummary();
    return '<div class="life-recap"><h3>' + esc(p.name) + 'の生涯</h3><p>' + esc(x.story) + '</p><p><b>家族：</b>' + esc(x.family) + (p.children.length ? '（' + p.children.map(c => esc(c.name)).join('、') + '）' : '') + '</p><p><b>資産：</b>' + esc(x.assets.join('／')) + '<br>最高所持金 ' + money(p.peak) + '／最終所持金 ' + money(p.cash) + '</p><p><b>海域：</b>' + esc(x.seasList.join(' → ')) + '<br><b>訪れた土地：</b>' + esc(x.places.join(' → ')) + '</p><p><b>職歴：</b>' + esc(x.jobs.join(' → ') || 'なし') + '</p><p><b>功績：</b>名声 ' + p.fame + '／戦闘勝利 ' + p.wins + (x.feats.length ? '<br>' + esc(x.feats.join('／')) : '') + '</p>' + (x.partial ? '<small>旧セーブのため、残っている記録のみを集計しています。</small>' : '') + '</div>'
}

const techniqueNames = ['剣士', '六式', '魚人空手', 'エレクトロ', 'スーロン', '狙撃']
  , techRates = [1, 1.1, 1.25, 1.5, 2, 3]
  , techStages = ['未習得', '初級', '中級', '上級', '達人', '極致'];
const masterTypes = [['一般', 60, 1.5], ['熟練者', 30, 2], ['達人', 9, 3], ['世界最高峰', .9, 5], ['伝説級', .1, 10]];
const territoryTypes = [['村', 5000000, 10, 700], ['町', 30000000, 30, 2500], ['小規模な島', 100000000, 50, 5000], ['大規模な島', 500000000, 100, 12000], ['国家', 2000000000, 300, 18000]];
function expansionState() {
    if (!p)
        return;
    p.techniques ??= {};
    p.masters ??= [];
    p.territories ??= [];
    p.territoryPeak ??= p.territories.length;
    p.prisonYears ??= 0;
    p.prisonCount ??= 0;
    p.criminalRecord ??= !!p.arrested;
    p.masterBase ??= p.mentor || 100
}
function techniqueEligible(n) {
    let race = raceDisplayName(p.r[0])
      , m = race === 'ミンク';
    return n === '剣士' || n === '狙撃' || n === '六式' && ['海軍', '世界政府職員', '世界政府'].includes(p.job) || n === '魚人空手' && (p.job === '革命軍' || ['魚人族', '人魚族'].includes(race)) || n === 'エレクトロ' && m || n === 'スーロン' && m && p.techniques['エレクトロ'] > 0
}
function techRank(v) {
    return !v ? 0 : v < 25 ? 1 : v < 50 ? 2 : v < 75 ? 3 : v < 100 ? 4 : 5
}
function techMultiplier() {
    return Math.max(1, ...Object.values(p.techniques || {}).map(v => techRates[techRank(v)]))
}
function techPractice() {
    if (!p || p.dead)
        return;
    expansionState();
    if (age() < 7)
        return;
    let valid = techniqueNames.filter(n => techniqueEligible(n));
    let learned = valid.filter(n => p.techniques[n] > 0 && p.techniques[n] < 100)
      , newSkills = valid.filter(n => !p.techniques[n]);
    if (newSkills.length && roll(p.activeMaster ? 40 : 5)) {
        let n = pick(newSkills);
        p.techniques[n] = 1;
        log('戦闘技術：' + n + 'を習得した')
    } else if (learned.length) {
        let n = pick(learned)
          , old = techRank(p.techniques[n]);
        p.techniques[n] = Math.min(100, p.techniques[n] + (p.activeMaster ? rand(5, 15) : rand(1, 5)) * cpGrowth(n));
        if (techRank(p.techniques[n]) > old)
            log(n + 'が' + techStages[techRank(p.techniques[n])] + 'に成長した')
    }
}
function territoryEligible() {
    return p.job === '海賊' && (p.bounty >= 1e9 || ['七武海', '四皇', '伝説の海賊', '海賊王候補', '海賊王'].includes(p.pirateTitle)) && !p.prison
}
function expansionAnnual() {
    expansionState();
    if (p.dead || p.prison)
        return;
    if (p.activeMaster) {
        let m = p.activeMaster;
        p.mentor = Math.round(m.rate * 100);
        for (let i of [0, 1, 2, 4, 5])
            grow(i, 3);
        techPractice();
        battleGrowth(20);
        m.left--;
        log('師匠との修行で大幅に成長した');
        if (m.left <= 0) {
            p.mentor = p.masterBase;
            p.activeMaster = null;
            log('師匠との修行を終えた')
        }
    } else if (age() >= 5 && roll(1)) {
        let m = w(masterTypes);
        p.pending.unshift({
            kind: 'expansion',
            type: 'master',
            t: m[0] + 'の師匠と出会った',
            tier: masterTypes.indexOf(m),
            years: rand(1, 3)
        })
    }
    if (age() >= 7 && roll(20)) {
        let eligible = techniqueNames.filter(n => techniqueEligible(n) && !p.techniques[n]);
        if (eligible.length)
            p.pending.unshift({
                kind: 'expansion',
                type: 'tech',
                t: '戦闘技術を学ぶ機会',
                tech: pick(eligible)
            })
    }
    if (!territoryEligible()) {
        if (p.territories.length) {
            p.territories = [];
            log('称号を失い縄張りを手放した')
        }
        return
    }
    let income = p.territories.reduce( (a, t) => a + territoryTypes[t.tier][1], 0);
    if (income) {
        p.cash += income;
        p.peak = Math.max(p.peak, p.cash);
        recruitCrew(Math.min(500, p.territories.length * 20));
        log('縄張りの年間収入 ' + money(income))
    }
    if (p.territories.length < 20 && roll(20)) {
        let tier = rand(0, p.bounty >= 1e9 ? 4 : 2);
        p.pending.unshift({
            kind: 'expansion',
            type: 'territory',
            t: '縄張りの獲得機会：' + territoryTypes[tier][0],
            tier
        })
    }
    if (p.territories.length && roll(15)) {
        let idx = rand(0, p.territories.length - 1);
        p.pending.unshift({
            kind: 'expansion',
            type: 'invasion',
            idx,
            t: pick(['他の海賊団', '海軍', '住民反乱']) + 'による縄張り争い'
        })
    }
}
function expansionOptions(e) {
    if (e.type === 'master')
        return [['弟子入りする（' + e.years + '年）', 'accept'], ['見送る', 'skip']];
    if (e.type === 'tech')
        return [['' + e.tech + 'を学ぶ', 'accept'], ['見送る', 'skip']];
    if (e.type === 'territory')
        return [['縄張りを獲得する', 'accept'], ['見送る', 'skip']];
    if (e.type === 'invasion')
        return [['縄張りを守る', 'accept'], ['手放す', 'skip']];
    return [['獄中で修行する', 'train'], ['静かに服役する', 'rest'], ['脱獄を試みる', 'escape']]
}
function expansionDecision(k) {
    let e = p.pending[0];
    if (!e || e.kind !== 'expansion' || p.dead)
        return;
    expansionState();
    p.pending.shift();
    if (e.type === 'master' && k === 'accept' && !p.activeMaster) {
        let m = masterTypes[e.tier];
        p.masterBase = p.mentor || 100;
        p.activeMaster = {
            tier: e.tier,
            rate: m[2],
            left: e.years
        };
        p.mentor = Math.round(m[2] * 100);
        p.masters.push({
            name: m[0],
            years: e.years
        });
        log(m[0] + 'の師匠に弟子入りした')
    }
    if (e.type === 'tech' && k === 'accept' && techniqueEligible(e.tech)) {
        p.techniques[e.tech] = Math.max(p.techniques[e.tech] || 0, 1);
        log('戦闘技術：' + e.tech + 'を習得した')
    }
    if (e.type === 'territory' && k === 'accept' && territoryEligible()) {
        let t = territoryTypes[e.tier];
        let won = roll(eventWinChance(t[3]));
        titleBattle(won, t[3]);
        if (won) {
            p.territories.push({
                tier: e.tier,
                sea: p.sea
            });
            p.territoryPeak = Math.max(p.territoryPeak, p.territories.length);
            gainFame(t[2]);
            recruitCrew(rand(10, 100));
            log(t[0] + 'を縄張りにした')
        } else
            log('縄張りの獲得に失敗した')
    }
    if (e.type === 'invasion' && territoryEligible() && p.territories[e.idx]) {
        let t = territoryTypes[p.territories[e.idx].tier];
        let won = k === 'accept' && roll(eventWinChance(t[3]));
        if (k === 'accept')
            titleBattle(won, t[3]);
        if (won) {
            log('縄張りを防衛した');
            battleGrowth(10)
        } else {
            p.territories.splice(e.idx, 1);
            log('縄張りを失った')
        }
    }
    if (e.type === 'prison' && p.prison) {
        if (k === 'train') {
            grow(1, 2);
            grow(5, 1);
            techPractice();
            log('獄中で修行した')
        } else if (k === 'escape') {
            if (roll(clamp(5 + p.real[1] / 1000, 5, 35))) {
                releasePrison('脱獄');
                p.bounty = Math.max(1000000, p.lastLostBounty || 0);
                p.highestBounty = Math.max(p.highestBounty, p.bounty)
            } else {
                if (p.prison.left !== null)
                    p.prison.left += 2;
                log('脱獄に失敗し刑期が延長された')
            }
        } else
            log('獄中で静かに過ごした')
    }
    save();
    render()
}
function sentence(b) {
    return b < 1e6 ? rand(1, 3) : b < 1e7 ? rand(3, 5) : b < 1e8 ? rand(5, 10) : b < 5e8 ? rand(10, 20) : b < 1e9 ? rand(20, 40) : null
}
function enterPrison() {
    if (p.prison || p.dead)
        return;
    expansionState();
    let b = p.bounty || p.lastLostBounty || 0;
    disbandOrganizations();
    resetWanted('逮捕');
    p.territories = [];
    p.criminalRecord = true;
    p.prisonCount++;
    p.prison = {
        left: sentence(b),
        bounty: b
    };
    if (['王族', '最高貴族', '最高位貴族', '天竜人'].includes(p.c)) {
        p.royalDeposed = true;
        p.c = '一般市民'
    }
    p.job = '服役中';
    p.arrested = false;
    p.dead = false;
    p.ap = 0;
    p.pending = [];
    if (p.activeMaster) {
        p.activeMaster = null;
        p.mentor = p.masterBase
    }
    log('逮捕・服役：' + (p.prison.left === null ? '終身刑' : p.prison.left + '年'));
}
function releasePrison(reason) {
    p.prison = null;
    p.job = '無職';
    p.ap = 12;
    p.criminalRecord = true;
    log(reason + '：社会復帰の機会を得た')
}
function prisonAnnual() {
    p.age++;
    p.year++;
    p.prisonYears++;
    p.children.forEach(c => c.age++);
    p.relations.forEach(r => r.age++);
    let a = age();
    log('服役 ' + p.prisonYears + '年目');
    p.health = Math.max(1, p.health - rand(0, 5));
    if (a > 45)
        for (let i of [1, 2, 4])
            p.real[i] = Math.max(1, Math.round(p.real[i] * (1 - (a > 85 ? .05 : .01))));
    if (roll((a > 95 ? 50 : a > 85 ? 25 : a > 75 ? 10 : a > 65 ? 3 : a > 55 ? 1 : .1) * (150 - p.pot[2]) / 100) || p.health < 15 && roll(10)) {
        die('獄中で死亡');
        save();
        render();
        return
    }
    if (p.prison.left !== null) {
        p.prison.left--;
        if (p.prison.left <= 0) {
            releasePrison('刑期満了');
            save();
            render();
            return
        }
    }
    if (roll(1)) {
        releasePrison('恩赦');
        save();
        render();
        return
    }
    if (roll(15)) {
        p.relations.push({
            n: name(),
            aff: 10,
            trust: 5,
            love: 0,
            age: p.age,
            pot: stats.map( () => 50),
            role: '囚人'
        });
        log('獄中で知人ができた')
    }
    p.pending = [{
        kind: 'expansion',
        type: 'prison',
        t: '獄中での一年'
    }];
    save();
    render()
}
const expansionAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    if (p.prison) {
        prisonAnnual();
        return
    }
    expansionAdvance();
    if (p.prison) {
        p.pending = [];
        save();
        render()
    }
}
;
function lifeRarityScore(x) {
    const birthClass = x.albumBirthClass || x.c;
    const birth = Math.min(8, Math.max(0, Math.log10(100 / (x.r?.[1] || 100))) + (x.rare ? 1 : 0) + (x.aura ? 1.5 : 0) + (['王族', '最高貴族', '天竜人'].includes(birthClass) ? 1 : 0) + (x.t || []).filter(t => ['超天才', '伝説級'].includes(t[0])).length);
    const special = new Set(['海賊王', '海軍元帥', '世界の王', '革命軍総司令官', '世界の解放者', '世界一の剣豪', '世界最強の生物', '世界一の商人', '世界最高の科学者', '伝説の医者', '伝説の鍛冶職人', '歴史の解明者', '農業王', '伝説の漁師', '伝説の牧畜家', '世界一の料理人', '世界一の航海士', '伝説の船大工', '伝説の建築家', '世界一の音楽家', '世界的芸術家', '伝説の教育者', '新聞王', '最強の諜報員', '世界一の賞金稼ぎ', '傭兵王', '王国軍総司令官']);
    const world = new Set((x.titles || []).filter(t => special.has(t) || t === '元帥').map(t => t === '元帥' ? '海軍元帥' : t));
    if (x.pirateKing)
        world.add('海賊王');
    if (x.worldFree)
        world.add('世界の解放者');
    if (Math.max(x.navyRank || 0, x.navyPeak || 0) >= 18)
        world.add('海軍元帥');
    if (x.elitePeak >= 4)
        world.add('世界の王');
    if (x.revRank >= 5)
        world.add('革命軍総司令官');
    const skills = Math.max(0, ...Object.values(x.jobRecords || {}).map(r => r.skill || 0), x.forge || 0);
    const exceptional = (x.titles || []).filter(t => ['不敗の将', '黒刀を生み出した者', '不死身', '奇跡の血統'].includes(t)).length;
    const top = [...world].some(t => ['海賊王', '世界の解放者', '世界の王', '海軍元帥', '世界最強の生物'].includes(t));
    const achievement = skills * .045 + Math.log10(1 + (x.fame || 0) / 100) * 1.4 + Math.log10(1 + (x.peakAssets || x.peak || 0) / 1e6) * .65 + Math.log10(1 + (x.wins || 0)) * 1.3 + Math.log10(1 + (x.highestBounty || 0) / 1e7) * .8 + Math.max(x.socialPeak || 0, x.elitePeak || 0) * .75 + (x.power?.awake ? 1.5 : x.power?.master >= 50 ? .6 : 0) + (x.nation ? 1.5 : 0) + Math.min(2, (x.auraPeak || 0) * .4) + Math.min(2, exceptional) + world.size * 4 + (top ? 2 : 0);
    return {
        birth,
        achievement,
        score: birth + achievement,
        world: world.size,
        top
    };
}
function rarityEvaluation() {
    const v = lifeRarityScore(p);
    const thresholds = [0, 5.434, 7.556, 9.701, 12.221, 14.896, 17.46, 23.1, 31.5];
    let i = thresholds.findLastIndex(t => v.score >= t);
    if (v.score >= 35 && v.world >= 3 && v.top)
        i = 9;
    const rank = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS', 'EX'][Math.max(0, i)];
    return '希少度 ' + rank + '（推定評価・実測確率ではない）｜出生 ' + v.birth.toFixed(1) + '／功績 ' + v.achievement.toFixed(1);
}
const rarityDescriptions = {
    F: ['一般的な人生', '身近な人々と日々を重ねた人生です。'],
    E: ['上位70%相当', '日々の積み重ねが実を結んだ人生です。'],
    D: ['上位50%相当', '自分の道を切り開いた人生です。'],
    C: ['上位30%相当', '個性と経験に彩られた人生です。'],
    B: ['上位10%相当', '周囲に名を残した特別な人生です。'],
    A: ['上位3%相当', '多くの人に知られる傑出した人物です。'],
    S: ['上位1%相当', '世界に名を残す英雄級の人生です。'],
    SS: ['上位0.1%相当', '時代を代表する英雄級の人物です。'],
    SSS: ['上位0.01%相当', '世界の歴史に名を刻む伝説級の人物です。'],
    EX: ['上位0.001%相当', '時代を変えるほどの伝説的な人生です。']
};
function rarityHeroHTML() {
    let value = rarityEvaluation()
      , rank = value.match(/^希少度 ([A-Z]+)/)?.[1] || 'F';
    return '<section class="rarity-hero" aria-label="人生の希少度 ' + rank + 'ランク"><div class="rarity-label">人生の希少度</div><div class="rarity-rank" data-rank="' + rank + '">' + rank + '<span>ランク</span></div><p class="rarity-description">' + rarityDescriptions[rank][0] + '：' + rarityDescriptions[rank][1] + '</p><small>割合は自動進行1万人を参考にした目安です。EXは複数の世界級功績も必要です。</small>' + '<div class="result-share-actions">' + btn('結果画像を保存・共有', 'openResultImage()') + btn('結果画像付きで引用ポスト', 'openResultImage(true)') + btn('Xで結果を投稿', 'shareX()') + '</div>' + lifeTitleBadgeHTML() + '</section>'
}
function expansionFeats() {
    expansionState();
    return [rarityEvaluation(), ...Object.entries(p.techniques).map( ([n,v]) => n + ' ' + techStages[techRank(v)]), ...(p.masters.length ? ['師匠 ' + p.masters.map(m => m.name).join('・')] : []), ...(p.territoryPeak ? ['最大縄張り ' + p.territoryPeak + 'か所'] : []), ...(p.prisonCount ? ['逮捕 ' + p.prisonCount + '回／服役 ' + p.prisonYears + '年'] : [])]
}
const expansionRender = render;
render = function() {
    if (p)
        expansionState();
    expansionRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile');
    if (profile) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.innerHTML = '<b>戦闘技術：</b>' + esc(Object.entries(p.techniques).map( ([n,v]) => n + '【' + techStages[techRank(v)] + '】').join('・') || 'なし') + (p.activeMaster ? '<br>師匠：' + esc(masterTypes[p.activeMaster.tier][0]) + '／残り' + p.activeMaster.left + '年' : '') + (p.territories.length ? '<br>縄張り：' + p.territories.length + 'か所（' + esc(p.territories.map(t => territoryTypes[t.tier][0]).join('・')) + '）' : '') + (p.prison ? '<br>服役中：' + (p.prison.left === null ? '終身刑' : '残り' + p.prison.left + '年') : '');
        profile.appendChild(d)
    }
    let e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (e?.kind === 'expansion' && sec && !p.dead)
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + expansionOptions(e).map(x => btn(x[0], "expansionDecision('" + x[1] + "')")).join('') + '</div>';
}
;

const OUTER_SEA_FEE = 10000000;
function newCountry(n) {
    if (p?.worldFree && !p.dead)
        return {
            member: true,
            treasury: 200000000,
            arrears: 0,
            lastYear: null,
            paid: 0
        };
    let poor = n !== 'マリージョア' && roll(2);
    return {
        member: !poor,
        treasury: poor ? 0 : rand(100, 300) * 1000000,
        arrears: poor ? 3 : 0,
        lastYear: null,
        paid: 0
    }
}
function clearLiberatedCountryCrisis() {
    if (!p?.worldFree || !p.pending)
        return false;
    let obsolete = e => ['countryCrisis', 'eliteMission', 'socialTax', 'royal'].includes(e.kind) || (e.kind === 'finalRoute' && ['policy', 'uprising', 'facility', 'knights', 'elders', 'capital', 'lastKing'].includes(e.type));
    let before = p.pending.length;
    p.pending = p.pending.filter(e => !obsolete(e));
    return p.pending.length !== before
}
function countryState() {
    clearLiberatedCountryCrisis();
    p.countries ??= {};
    let n = p.location || islands[p.sea];
    p.countries[n] ??= {
        member: true,
        treasury: 200000000,
        arrears: 0,
        lastYear: null,
        paid: 0
    };
    return p.countries
}
function currentCountry() {
    let countries = countryState();
    return countries[p.location || islands[p.sea]]
}
function seaFee() {
    if (p.worldFree)
        return 0;
    return ['海賊', '革命軍', '海軍', '世界政府職員', '世界政府'].includes(p.job) || royalEligible() ? 0 : OUTER_SEA_FEE
}
function seaTravelCost(base) {
    return base + seaFee()
}
function payTravel(total) {
    let fee = seaFee();
    p.cash -= total;
    if (fee) {
        p.outerSeaPaid = (p.outerSeaPaid || 0) + fee;
        log('世界政府へ外海金 ' + money(fee) + 'を納付した')
    }
}
function countryFallChance(treasury, due, arrears) {
    if (arrears < 3 || due <= 0)
        return 0;
    let ratio = treasury / due;
    return ratio >= 20 ? 0 : ratio >= 10 ? .001 : ratio >= 5 ? .01 : ratio >= 2 ? .1 : ratio >= 1 ? .5 : 2
}
function countryCrisisAuto() {
    joinState();
    let choices = [['slave', 30], ['pirate', 5.25 * joinMultiplier('海賊')], ['revolution', 3 * joinMultiplier('革命軍')]];
    if (p.cash >= OUTER_SEA_FEE && travelDestinations().some(i => p.countries[islands[i]]?.member !== false))
        choices.unshift(['flee', 60]);
    let pirate = choices.find(x => x[0] === 'pirate');
    pirate[1] = Math.min(pirate[1], choices.filter(x => x !== pirate).reduce( (a, x) => a + x[1], 0) / 3);
    let total = choices.reduce( (a, x) => a + x[1], 0)
      , u = R() * total;
    for (let[k,v] of choices) {
        u -= v;
        if (u < 0)
            return k
    }
    return 'slave'
}
function payTribute(c, finance, tax) {
    if (p.worldFree)
        return;
    if (c.lastYear === p.year)
        return;
    c.lastYear = p.year;
    let due = Math.floor(tax * (p.worldTribute ?? .2) * worldFactor("tax"));
    if (celestial()) {
        c.member = true;
        if (finance === p.royal && finance.treasury >= due && due > 0) {
            finance.treasury -= due;
            c.paid += due;
            gainFame(20);
            log('天上金 ' + money(due) + 'を納付した')
        }
        return
    }
    if (c.member) {
        if (finance.treasury >= due) {
            finance.treasury -= due;
            c.arrears = 0;
            c.paid += due;
            if (p.c === '王族' && finance === p.royal) {
                p.tributeStreak = (p.lastRoyalTribute === p.year - 1 ? (p.tributeStreak || 0) : 0) + 1;
                p.lastRoyalTribute = p.year;
                gainFame(20);
            }
            log('天上金 ' + money(due) + 'を納付した')
        } else {
            c.arrears++;
            log('天上金を滞納した（' + c.arrears + '年）');
            if (c.arrears >= 3 && roll(countryFallChance(finance.treasury, due, c.arrears))) {
                c.member = false;
                log('天上金の滞納により世界政府非加盟国となった');
                p.pending.unshift({
                    kind: 'countryCrisis',
                    t: '国家が非加盟国に転落した'
                })
            }
        }
    } else if (due > 0 && !c.destroyed) {
        let support = Object.values(p.countries || {}).find(x => x !== c && x.member && !x.destroyed && x.treasury >= due * 20);
        let chance = finance.treasury >= due * 3 ? 30 : finance.treasury >= due ? 10 : 0;
        if (support && finance.treasury < due * 3 && roll(50)) {
            support.treasury -= due * 3;
            finance.treasury += due * 3;
            chance = 100;
            log('裕福な加盟国から経済支援を受けた')
        }
        if (chance && roll(chance)) {
            let payment = Math.min(finance.treasury, due * 3);
            finance.treasury -= payment;
            c.member = true;
            c.arrears = 0;
            c.paid += payment;
            log('財政改善により世界政府へ再加盟した')
        }
    }
}
function countryAnnual() {
    let c = currentCountry();
    if (c.lastYear === p.year)
        return;
    let tax = rand(40, 100) * 1000000
      , spend = rand(45, 95) * 1000000;
    c.treasury = Math.max(0, c.treasury + tax - spend);
    payTribute(c, c, tax)
}
function countryDecision(k) {
    if (p.dead)
        return;
    if (p.worldFree) {
        if (clearLiberatedCountryCrisis()) {
            save();
            render()
        }
        return
    }
    if (p.pending[0]?.kind !== 'countryCrisis')
        return;
    if (k === 'flee' && p.cash < OUTER_SEA_FEE)
        return;
    if (!['flee', 'slave', 'pirate', 'revolution'].includes(k))
        return;
    p.pending.shift();
    if (royalEligible()) {
        p.royalDeposed = true;
        p.c = '一般市民';
        p.job = '無職';
        p.pending = p.pending.filter(e => e.kind !== 'royal')
    }
    if (k === 'flee') {
        let options = Object.keys(islands).map(Number).filter(i => i !== p.sea && entryAllowed(i) && p.countries[islands[i]]?.member !== false);
        if (!options.length) {
            p.pending.unshift({
                kind: 'countryCrisis',
                t: '国家が非加盟国に転落した'
            });
            return
        }
        p.cash -= OUTER_SEA_FEE;
        p.outerSeaPaid = (p.outerSeaPaid || 0) + OUTER_SEA_FEE;
        p.sea = pick(options);
        p.location = islands[p.sea];
        p.countries[p.location] ??= {
            member: true,
            treasury: 200000000,
            arrears: 0,
            lastYear: null,
            paid: 0
        };
        log('1000万ベリーを払い国外へ逃亡した：' + p.location)
    } else if (k === 'slave') {
        disbandOrganizations();
        p.c = '奴隷';
        p.job = '奴隷';
        log('非加盟国転落により奴隷となった')
    } else {
        if (p.job === '海賊' && k === 'revolution')
            retirePirate();
        p.c = '一般市民';
        p.job = k === 'pirate' ? '海賊' : '革命軍';
        if (k === 'pirate' && !p.bounty)
            addWanted(10000, '海賊活動開始');
        log('非加盟国転落を機に' + p.job + 'になった')
    }
    careerHistorySync();
    save();
    render()
}
const countryRender = render;
render = function() {
    if (p)
        countryState();
    countryRender();
    if (!p)
        return;
    let c = currentCountry()
      , profile = $('app').querySelector('.profile');
    if (profile) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = '世界政府' + (c.member ? '加盟国' : '非加盟国') + '｜外海金 ' + (seaFee() ? money(seaFee()) : '免除');
        profile.appendChild(d)
    }
    let sec = $('app').querySelector('.notice');
    if (p.pending[0]?.kind === 'countryCrisis' && sec && !p.dead)
        sec.innerHTML = '<h2>国家が非加盟国に転落した</h2><p>天上金を払えず、今後の人生を選ぶ必要がある。</p><div class="grid">' + (p.cash >= OUTER_SEA_FEE ? btn('1000万ベリーで国外逃亡', "countryDecision('flee')") : '<p>国外逃亡：資金不足</p>') + btn('奴隷になる', "countryDecision('slave')") + btn('海賊になる', "countryDecision('pirate')") + btn('革命軍になる', "countryDecision('revolution')") + '</div>'
}
;
// Four-year world event: one independent draw per life and Reverie year.
function reverieExtinction() {
    if (!p || p.worldFree || p.dead || isMaryGeoise(p.location || islands[p.sea]) || p.year % 4 !== 0 || p.lastReverieExtinctionYear === p.year)
        return false;
    p.lastReverieExtinctionYear = p.year;
    if (!roll(.1))
        return false;
    let n = p.location || islands[p.sea];
    let c = currentCountry();
    c.destroyed = true;
    c.member = false;
    c.treasury = 0;
    log('レヴェリー：世界政府が「消すべき灯火」として' + n + 'を指定し、国ごと破壊した');
    p.pending = [];
    die('世界政府による「消すべき灯火」・国家消滅');
    stopAuto('人生終了');
    return true;
}
const reverieAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let year = p.year;
    reverieAdvance();
    if (p.year !== year && !p.dead) {
        reverieExtinction();
        save();
        render()
    }
}
;

const eliteRanks = [['神の騎士団', 1000, 10, .1], ['神の騎士団団長', 3000, 5, .2], ['五老星', 10000, 2, .3], ['世界の王', 10000, 5, .5]];
function celestial() {
    return ['天竜人', '最高貴族', '最高位貴族'].includes(p.c) && !p.royalDeposed
}
function socialTier() {
    return celestial() ? 3 : p.c === '王族' && !p.royalDeposed ? 2 : ['貴族', '下級貴族', '上級貴族'].includes(p.c) ? 1 : 0
}
function entryAllowed(i, permit=false) {
    if (p.countries?.[islands[Number(i)]]?.destroyed)
        return false;
    return p.worldFree || Number(i) !== 8 || celestial() || p.c === '王族' || p.c === '奴隷' || permit === true
}
function travelDestinations() {
    return islands.map( (_, i) => i).filter(i => i !== p.sea && entryAllowed(i))
}
function socialState() {
    p.socialPeak = Math.max(p.socialPeak || 0, socialTier());
    p.eliteRank ??= 0;
    p.elitePeak = Math.max(p.elitePeak || 0, p.eliteRank);
    p.socialStreak ??= 0;
    p.socialPaid ??= 0;
    p.eliteSeats ??= {
        elder: p.year + rand(1, 10),
        king: p.year + rand(5, 20)
    };
}
function highestSocialTitle() {
    return p.elitePeak ? eliteRanks[p.elitePeak - 1][0] : ['一般身分', '貴族', '王族', '天竜人'][p.socialPeak || 0]
}
function taxCost() {
    if (age() < 18 || p.dead || p.prison || p.c === '奴隷' || ['海賊', '海軍', '革命軍', '無職', '服役中'].includes(p.job))
        return 0;
    return Math.round((socialTier() === 0 ? 10000000 : socialTier() === 1 ? 50000000 : 0) * worldFactor("tax"))
}
function socialTaxDecision(k) {
    let e = p.pending[0];
    if (e?.kind !== 'socialTax' || p.dead)
        return;
    p.pending.shift();
    socialState();
    if (k === 'pay' && taxCost() === e.cost && p.cash >= e.cost) {
        p.cash -= e.cost;
        p.socialPaid += e.cost;
        p.socialStreak = (p.socialLast === p.year - 1 && p.socialTierLast === socialTier() ? p.socialStreak : 0) + 1;
        p.socialLast = p.year;
        p.socialTierLast = socialTier();
        log('昇格納税 ' + money(e.cost) + '（連続' + p.socialStreak + '年）');
        if (p.socialStreak >= 10) {
            let tier = socialTier()
              , next = tier === 0 ? '下級貴族' : p.c === '上級貴族' ? '王族' : '上級貴族';
            if (tier === 0 || (totalAssets() >= 1e9 && p.fame >= 1000 && roll(10))) {
                p.c = next;
                p.socialStreak = 0;
                p.royalDeposed = false;
                if (next === '王族') {
                    p.royal = null;
                    royalState()
                }
                socialState();
                log('社会階級昇格：' + displayText(next));
            } else if (totalAssets() < 1e9 || p.fame < 1000) {
                log('社会階級昇格：条件不足（納税後総資産10億ベリー・名声1000が必要）')
            } else
                log('社会階級昇格：今回の抽選は見送り、翌年再判定可能')
        }
    } else {
        p.socialStreak = 0;
        log('昇格納税を見送り、連続納税年数がリセットされた')
    }
    save();
    render()
}
function eliteMissionDecision(k) {
    let e = p.pending[0];
    if (e?.kind !== 'eliteMission' || p.dead)
        return;
    p.pending.shift();
    if (k === 'accept') {
        if (e.type === 'visit' && ['海軍', '世界政府職員', '海賊', '革命軍'].includes(p.job) && entryAllowed(8, true)) {
            p.sea = 8;
            p.location = islands[8];
            countryState();
            log('特別任務・潜入で聖地に入域した')
        } else if (celestial()) {
            let bonus = {
                service: 1000,
                officer: 500,
                leader: 3000
            }[e.type] || 0;
            if (e.type === 'service' || roll(eventWinChance(e.type === 'leader' ? 45000 : 15000))) {
                gainFame(bonus);
                log(e.t + '：成功、名声 +' + bonus)
            } else {
                p.health = Math.max(1, p.health - 30);
                log(e.t + '：失敗')
            }
        }
    }
    save();
    render()
}
function socialAnnual() {
    socialState();
    if (p.dead || p.prison || p.worldFree)
        return;
    if (p.socialLast !== p.year - 1)
        p.socialStreak = 0;
    let cost = taxCost();
    if (cost && p.cash >= cost)
        p.pending.unshift({
            kind: 'socialTax',
            t: '身分昇格のための納税',
            cost
        });
    else if (socialTier() < 2) {
        if (p.socialStreak)
            log('昇格納税の連続年数がリセットされた');
        p.socialStreak = 0;
    }
    if (p.c === '王族' && p.lastRoyalTribute !== p.year)
        p.tributeStreak = 0;
    if (p.c === '王族' && p.royal && p.lastRoyalTribute === p.year && p.tributeStreak >= 10 && p.royal.authority >= 80 && p.fame >= 1000) {
        p.c = '最高貴族';
        p.royalDeposed = false;
        log('天竜人に昇格した');
        socialState()
    }
    if (!celestial()) {
        if (p.eliteRank) {
            for (let k of ['elder', 'king'])
                if (p.eliteSeats[k] === 'player')
                    p.eliteSeats[k] = 0;
            p.eliteRank = 0;
            p.eliteRankSince = p.year
        }
        if (age() >= 18 && ['海軍', '世界政府職員', '海賊', '革命軍'].includes(p.job) && p.sea !== 8 && roll(1))
            p.pending.push({
                kind: 'eliteMission',
                type: 'visit',
                t: 'マリージョアへの特別任務・潜入の機会'
            });
        return
    }
    if (age() < 18)
        return;
    let r = eliteRanks[p.eliteRank];
    p.eliteRankSince ??= (p.logs || []).find(l => l.t === '最高階級昇進：' + eliteRanks[p.eliteRank - 1]?.[0])?.y ?? p.year;
    if (r && p.fame >= r[1] && p.year - p.eliteRankSince >= [0, 5, 10, 5][p.eliteRank] && p.elitePromotionYear !== p.year) {
        let seat = p.eliteRank === 2 ? 'elder' : p.eliteRank === 3 ? 'king' : null;
        if (seat && p.eliteSeats[seat] !== 'player' && roll(seat === 'elder' ? 30 : 10)) {
            p.eliteSeats[seat] = p.year + rand(5, 20);
            p.eliteVacancies ??= {};
            p.eliteVacancies[seat] = p.year;
        }
        let vacant = !seat || p.eliteVacancies?.[seat] === p.year;
        if (vacant && (p.elitePromotionYear = p.year,
        roll(Math.min(95, r[2] * (p.auraEliteUntil > p.year ? 3 : 1))))) {
            if (seat)
                p.eliteSeats[seat] = 'player';
            if (seat === 'king')
                p.eliteSeats.elder = p.year + 1;
            p.eliteRank++;
            p.eliteRankSince = p.year;
            if (p.eliteRank > (p.elitePeak || 0))
                p.real = p.real.map( (v, i) => i === 3 ? v : Math.round(v * (1 + r[3])));
            socialState();
            log('最高階級昇進：' + r[0]);
        }
    }
    if (roll(p.eliteRank >= 1 ? 65 : 30))
        p.pending.push({
            kind: 'eliteMission',
            type: 'service',
            t: '世界政府への大きな貢献'
        });
    if (roll(5))
        p.pending.push({
            kind: 'eliteMission',
            type: 'officer',
            t: '革命軍幹部との戦闘'
        });
    if (roll(1))
        p.pending.push({
            kind: 'eliteMission',
            type: 'leader',
            t: '革命軍総司令との戦闘'
        });
}
const socialAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    socialAdvance();
    if (p.year !== y && !p.dead) {
        socialAnnual();
        save();
        render()
    }
}
;
const bountyRender = render;
render = function() {
    if (p)
        bountyGrowth();
    bountyRender()
}
;
const socialRender = render;
render = function() {
    if (p)
        socialState();
    socialRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile');
    if (profile) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = '身分：' + (celestial() && p.eliteRank ? eliteRanks[p.eliteRank - 1][0] : displayText(p.c)) + '｜' + (socialTier() === 2 ? '天上金連続 ' + (p.lastRoyalTribute === p.year ? p.tributeStreak || 0 : 0) + '/10年' : socialTier() === 3 ? '名声 ' + p.fame : '昇格納税 ' + p.socialStreak + '/10年');
        profile.appendChild(d)
    }
    let e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (!sec || p.dead)
        return;
    if (e?.kind === 'socialTax')
        sec.innerHTML = '<h2>身分昇格のための納税</h2><p>' + money(e.cost) + '｜連続 ' + p.socialStreak + '/10年</p><div class="grid">' + (p.cash >= e.cost ? btn('納税する', "socialTaxDecision('pay')") : '<p>資金不足</p>') + btn('見送る（連続年数リセット）', "socialTaxDecision('skip')") + '</div>';
    if (e?.kind === 'eliteMission')
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + btn('引き受ける', "eliteMissionDecision('accept')") + btn('見送る', "eliteMissionDecision('skip')") + '</div>';
    if (e?.kind === 'lifeChoice' && e.type === 'travel' && !entryAllowed(e.dest, e.permit))
        sec.innerHTML = '<h2>入域制限</h2><p>聖地への入域資格がありません。</p>' + btn('見送る', "lifeDecision('stay')")
}
;
const routeBosses = ['黒嵐のヴォルク', '紅蓮のマグノリア', '銀狼のゼファー'];
const routeEvents = {
    emperor: ['四皇級海賊との決戦', 30000],
    marshal: ['海軍元帥決定戦', 18000],
    fleet: ['大規模海賊団討伐', 3000],
    buster: ['バスターコール', 6000],
    warlord: ['七武海との戦闘', 10000],
    navyEmperor: ['四皇との戦闘', 20000],
    uprising: ['加盟国の革命', 3000],
    facility: ['世界政府施設の襲撃', 5000],
    knights: ['神の騎士団との戦闘', 8000],
    elders: ['五老星との戦闘', 12000],
    capital: ['マリージョアへの総攻撃', 15000],
    lastKing: ['世界の王との最終決戦', 20000],
    policy: ['世界の王の権限行使', 0]
};
function routeState() {
    marshalState();
    p.routeWins ??= [];
    p.navyPeak = Math.max(p.navyPeak || 0, p.navyRank || 0);
    p.navyBoostPeak ??= p.navyRank || 0;
    p.revSchema ??= 0;
    if (!p.revSchema) {
        p.revRank = Math.max(p.revRank === 4 ? 5 : p.revRank === 3 ? 4 : p.revRank || 0, revolutionThresholds.filter(v => v <= (p.liberated || 0)).length - 1);
        p.revSchema = 1
    }
    p.worldTribute ??= .2;
    p.worldFree ??= false;
    p.worldPower ??= 0;
    p.worldMembers ??= 170
}
function routeBuff(rate) {
    for (let i of [0, 1, 2, 4, 5])
        p.real[i] = Math.round(p.real[i] * (1 + rate))
}
function queueRoute(type, rate) {
    if (roll(Math.min(100, rate * (type === "policy" ? 1 : worldFactor("fight")))))
        p.pending.unshift({
            kind: 'finalRoute',
            type,
            t: routeEvents[type][0]
        })
}
function routeAnnual() {
    routeState();
    if (p.dead || p.prison)
        return;
    if (p.worldFree) {
        p.bounty = 0;
        if (p.c === '奴隷') {
            p.c = '一般市民';
            if (p.job === '奴隷')
                p.job = '無職'
        }
        p.pending = p.pending.filter(e => e.kind !== 'countryCrisis' && e.kind !== 'eliteMission' && e.kind !== 'socialTax');
        return
    }
    if (p.job === '海賊' && p.bounty >= 3e9 && !p.pirateKing) {
        if (!p.routeFirst) {
            p.routeFirst = true;
            p.roadGlyphs = Math.max(p.roadGlyphs || 0, 1);
            log('四皇到達：ロードポーネグリフを獲得')
        }
        if (p.routeWins.length < 3 && roll(30 * worldFactor("sea") * worldFactor("fight"))) {
            let boss = routeBosses.find(n => !p.routeWins.includes(n));
            p.pending.unshift({
                kind: 'finalRoute',
                type: 'emperor',
                boss,
                t: '四皇戦：' + boss
            })
        }
    }
    if (p.job === '海軍') {
        if (p.navyRank >= 13)
            queueRoute('fleet', 30);
        if (p.navyRank >= 16) {
            queueRoute('buster', 10);
            queueRoute('warlord', 15)
        }
        if (p.navyRank === 17) {
            queueRoute('navyEmperor', 20);
        }
    }
    if (p.job === '革命軍' && p.revRank >= 5) {
        for (let[t,r] of [['uprising', 30], ['facility', 20], ['knights', 15], ['elders', 10], ['capital', 5]])
            queueRoute(t, r)
    }
    if (celestial() && p.eliteRank >= 4)
        queueRoute('policy', 100);
}
function routeDecision(k) {
    let e = p.pending[0];
    if (e?.kind !== 'finalRoute' || p.dead)
        return;
    p.pending.shift();
    routeState();
    if (k === 'skip') {
        log(e.t + '：見送った');
        save();
        render();
        return
    }
    if (e.type === 'policy') {
        if (!celestial() || p.eliteRank < 4 || p.worldFree) {
            save();
            render();
            return
        }
        if (k === 'tribute') {
            p.worldTribute = p.worldTribute >= .4 ? .1 : p.worldTribute + .05;
            log('天上金率を' + Math.round(p.worldTribute * 100) + '%へ変更')
        } else if (k === 'admit') {
            let n = Object.keys(p.countries).find(n => !p.countries[n].member && !p.countries[n].destroyed);
            if (n)
                p.countries[n].member = true;
            p.worldMembers++;
            log('加盟国を承認した' + (n ? '：' + n : ''))
        } else if (k === 'expel') {
            let n = Object.keys(p.countries).find(n => p.countries[n].member && n !== p.location);
            if (n)
                p.countries[n].member = false;
            p.worldMembers = Math.max(0, p.worldMembers - 1);
            log('加盟国を除名した' + (n ? '：' + n : ''))
        } else if (k === 'erase') {
            let name = pick(islands.filter(n => n !== p.location && n !== 'マリージョア'));
            p.countries[name] = {
                member: false,
                destroyed: true,
                treasury: 0,
                arrears: 0,
                paid: 0
            };
            p.worldMembers = Math.max(0, p.worldMembers - 1);
            log('消すべき灯火を指定：' + name + 'が消滅した')
        } else if (k === 'dispatch' || k === 'suppress') {
            p.worldPower += k === 'dispatch' ? 10 : 20;
            log('世界政府の支配力が上昇した')
        }
        save();
        render();
        return
    }
    let pirate = e.type === 'emperor'
      , navy = ['fleet', 'buster', 'warlord', 'navyEmperor', 'marshal'].includes(e.type);
    if (pirate ? p.job !== '海賊' || p.bounty < 3e9 || p.pirateKing : navy ? p.job !== '海軍' : p.job !== '革命軍' || p.revRank < 5 || p.worldFree) {
        save();
        render();
        return
    }
    if (e.type === 'marshal' && !marshalQualified()) {
        log('元帥昇進条件を満たしていない');
        save();
        render();
        return
    }
    let strength = routeEvents[e.type][1]
      , chance = eventWinChance(strength);
    if (pirate)
        chance = Math.min(50, chance * .60);
    if (navy && e.type !== 'marshal')
        chance = Math.max(chance, Math.min(90, 25 + p.navyRank * 3));
    if (e.type === 'marshal')
        chance = Math.min(99, chance * .15 + auraWin());
    if (!pirate && !navy)
        chance = Math.max(chance, Math.min(95, 65 + p.supporters / 30000));
    let win = roll(chance);
    titleBattle(win, strength);
    battleGrowth(win ? 30 : 0);
    if (win) {
        p.wins++;
        gainFame(100);
        log(e.t + '：勝利');
        if (pirate) {
            if (!p.routeWins.includes(e.boss)) {
                p.routeWins.push(e.boss);
                p.roadGlyphs = Math.max(p.roadGlyphs || 0, 1 + p.routeWins.length);
                log('ロードポーネグリフ ' + (1 + p.routeWins.length) + '/4');
            }
            if (p.routeWins.length >= 3) {
                p.pirateKing = true;
                p.pirateTitle = '海賊王';
                p.bounty = Math.max(p.bounty, 1e10);
                p.highestBounty = Math.max(p.highestBounty, p.bounty);
                gainFame(30000);
                routeBuff(.5);
                recruitCrew(10000);
                log('ラフテルに到達し大秘宝を獲得。海賊王となった！')
            }
        } else if (navy) {
            if (e.type === 'fleet') {
                marshalState();
                p.fleetWins++
            }
            navyCredit(1, 12);
            if (e.type === 'marshal')
                promoteNavy()
        } else if (e.type === 'capital') {
            p.pending.unshift({
                kind: 'finalRoute',
                type: 'lastKing',
                t: routeEvents.lastKing[0]
            })
        } else if (e.type === 'lastKing') {
            p.worldFree = true;
            gainFame(30000);
            routeBuff(.5);
            recruitSupport(1000000);
            resetWanted('世界政府打倒');
            p.eliteRank = 0;
            p.eliteSeats = {
                elder: 0,
                king: 0
            };
            for (let c of Object.values(p.countries || {})) {
                c.member = true;
                c.arrears = 0
            }
            log('世界を解放した者：奴隷制度・天上金・外海金を廃止した')
        } else {
            let count = rand(1000, 10000);
            recordLiberation(count);
            recruitSupport(count);
            addWanted(100000000, e.t)
        }
    } else {
        p.health = Math.max(1, p.health - rand(15, 35));
        log(e.t + '：敗北');
        if (pirate) {
            loseCrew(false);
            resetWanted('四皇戦敗北')
        } else if (!navy) {
            p.supporters = Math.floor(p.supporters * .8);
            resetWanted('革命軍戦闘敗北')
        }
        if (p.health <= 15 && roll(10))
            die('決戦で戦死')
    }
    save();
    render()
}
const routeAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    routeState();
    routeAdvance();
    if (!p.dead && p.year !== y) {
        routeAnnual();
        save();
        render()
    }
}
;
const routeRender = render;
render = function() {
    if (p)
        routeState();
    routeRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile')
      , e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (profile && (p.routeFirst || p.worldFree || p.eliteRank >= 4)) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = p.worldFree ? '世界を解放した者' : p.pirateKing ? '海賊王' : p.eliteRank >= 4 ? '世界の王｜加盟国 ' + p.worldMembers + '｜支配力 ' + p.worldPower : '海賊王への道：ロードポーネグリフ ' + (1 + p.routeWins.length) + '/4';
        profile.appendChild(d)
    }
    if (profile && p.job === '海軍' && p.navyRank === 17) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = '元帥候補：勤続 ' + p.navyYears + '/28年｜大将 ' + (p.year - navyRankStart()) + '/2年｜戦闘勝利 ' + p.navyWins + '/40回｜名声 ' + p.fame + '/4000｜実効武力 ' + (effect(1) >= 80000 ? '達成' : '未達') + '｜武装色 ' + (p.haki[1] >= 85 ? '達成' : '未達') + '｜見聞色 ' + (p.haki[0] >= 70 ? '達成' : '未達');
        profile.appendChild(d)
    }
    if (e?.kind === 'finalRoute' && sec && !p.dead) {
        let opts = e.type === 'policy' ? [['天上金変更', 'tribute'], ['加盟承認', 'admit'], ['加盟除名', 'expel'], ['灯火指定', 'erase'], ['騎士団派遣', 'dispatch'], ['革命軍討伐', 'suppress']] : [['挑戦する', 'accept']];
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + opts.concat([['見送る', 'skip']]).map(x => btn(x[0], "routeDecision('" + x[1] + "')")).join('') + '</div>'
    }
}
;

const merchantLevels = [['行商人', 0, 1e6], ['小規模商人', 1e7, 3e6], ['店舗経営者', 5e7, 1e7], ['大商人', 1e8, 3e7], ['商会会長', 1e9, 1e8], ['大富豪', 1e10, 1e9], ['世界的商会会長', 5e10, 5e9], ['世界一の商人', 1e11, 1e10]];
const tradeEvents = {
    sale: ['商品の大量販売', 30, .05],
    store: ['新規店舗出店', 20, 0],
    trade: ['貿易航路開拓', 15, 0],
    acquire: ['他社買収', 10, .15],
    monopoly: ['王国との独占取引', 5, .3],
    contract: ['世界政府との大型契約', 3, .5],
    hit: ['世界的ヒット商品', 1, 1],
    slump: ['経営不振', 10, -.1],
    raid: ['商船襲撃', 5, -.2],
    crisis: ['世界経済危機', 2, -.4],
    bankrupt: ['会社倒産', .5, -1]
};
const wealthEvents = {
    island: ['無人島購入', 1e9],
    army: ['私設軍隊設立', 2e9],
    shipping: ['海運会社設立', 3e9],
    bank: ['銀行設立', 5e9],
    loan: ['国家への融資', 5e9],
    country: ['国家買収', 1e10]
};
const swordThreshold = 200000;
// provisional top 0.1% proxy
function swordEligible() {
    return p.pot[1] >= 70 && effect(1) >= swordThreshold && p.techniques?.['剣士'] >= 100 && p.haki[1] >= 90 && p.wins >= 50
}
function isMerchant() {
    return ['商人', '大商人'].includes(p?.job)
}
function professionState() {
    p.titles ??= [];
    p.trade ??= {
        years: 0,
        workers: 1,
        stores: 0,
        seas: [],
        profit: 0,
        bonus: 0
    };
    p.wealthHoldings ??= {};
    if (!p.archRoad) {
        let found = (p.logs || []).filter(l => l.t.includes('ロードポーネグリフを発見した')).length;
        p.archRoad = Array.from({
            length: Math.min(4, found)
        }, (_, i) => i + 1)
    }
    p.crafted ??= 0;
    p.peakAssets ??= 0
}
function companyValue() {
    return (p.business || []).filter(b => b.status !== '倒産').reduce( (v, b) => v + Math.max(0, b.company ? (b.value || 0) : (b.cost || 0)), 0)
}
function totalAssets() {
    return Math.max(0, p.cash) + companyValue() + (p.mansion ? 3e8 : p.house ? 2e7 : 0) + (p.largeShip ? 2e8 : p.ship ? 5e6 : 0) + (p.weapon?.hp > 0 ? 50000 * price[p.weapon.g] : 0) + Object.values(p.wealthHoldings || {}).reduce( (a, b) => a + b, 0)
}
function merchantRank() {
    let i = merchantLevels.findLastIndex(r => totalAssets() >= r[1]);
    if (i === 7 && !p.titles.includes('世界一の商人'))
        i = 6;
    return merchantLevels[i][0]
}
function awardTitle(t, idx=[], bonus=0, fame=0) {
    professionState();
    if (p.titles.includes(t))
        return false;
    p.titles.push(t);
    gainFame(fame);
    for (let i of idx)
        p.real[i] = Math.round(p.real[i] * (1 + bonus));
    log('称号獲得：' + t);
    return true
}
function wealthTrack() {
    let v = totalAssets();
    p.peakAssets = Math.max(p.peakAssets || 0, v);
    if (v >= 1e10)
        awardTitle('大富豪')
}
function recordCraft(g) {
    professionState();
    p.crafted++;
    if (g >= 3)
        p.masterCraft = true;
    if (p.job === '鍛冶職人')
        jobCount(jobRecord('鍛冶職人'), 'made' + g)
}
function tradeCompany() {
    return p.business.find(b => b.company && b.status !== '倒産')
}
function tradeGain(rate) {
    for (let b of p.business.filter(b => b.company && b.status !== '倒産')) {
        b.value = Math.max(0, Math.round(b.value * (1 + rate)));
        if (!b.value)
            b.status = '倒産'
    }
}
function queueProfession(type, t, rate=100) {
    if (roll(rate))
        p.pending.push({
            kind: 'profession',
            type,
            t
        })
}
function professionAnnual() {
    professionState();
    if (p.dead || p.prison)
        return;
    wealthTrack();
    let tr = p.trade;
    if (isMerchant() && age() >= 15) {
        tr.years++;
        let b = tradeCompany();
        if (!b && p.cash >= 1e7) {
            p.cash -= 1e7;
            p.business.push({
                ...newCompany(),
                cost: 1e7,
                value: 1e7
            });
            b = tradeCompany();
            tr.stores = Math.max(1, tr.stores);
            log('商会を設立した')
        }
        let level = merchantLevels.findLastIndex(r => totalAssets() >= r[1]);
        if (level === 7 && !p.titles.includes('世界一の商人'))
            level = 6;
        let profit = Math.round(merchantLevels[level][2] * (.45 + (p.pot[0] + p.pot[3]) / 200) * (1 + Math.min(3, tr.bonus)) * rand(70, 115) / 100 * worldFactor("profit"));
        tr.profit = profit;
        p.cash += profit;
        if (!tr.seas.includes(p.sea))
            tr.seas.push(p.sea);
        if (b) {
            let invest = Math.round(profit * .65);
            p.cash -= invest;
            b.value += invest;
            tr.workers = Math.max(tr.workers, Math.min(100000, Math.round(b.value / 1e6)));
            b.lastProfit = profit;
            b.years++;
            for (let[k,v] of Object.entries(tradeEvents))
                if (v[2] < 0 || k === 'store')
                    queueProfession(k, v[0], v[1]);
        }
        if (b && totalAssets() >= 1e11 && tr.years >= 20 && tr.seas.length >= 5 && jobRecord('商人').skill >= 100 && !p.titles.includes('世界一の商人'))
            queueProfession('tradeWar', '世界商業戦争', 30)
    }
    for (let k of ['shipping', 'bank', 'loan'])
        if (p.wealthHoldings[k])
            p.cash += Math.round(p.wealthHoldings[k] * .04);
    if (totalAssets() >= 1e10 && age() >= 18 && roll(20)) {
        let opts = Object.keys(wealthEvents).filter(k => !p.wealthHoldings[k] && p.cash >= wealthEvents[k][1] && (k !== 'country' || !royalEligible()));
        if (opts.length) {
            let k = pick(opts);
            queueProfession('wealth:' + k, wealthEvents[k][0])
        }
    }
    if (swordEligible() && !p.titles.includes('世界一の剣豪'))
        queueProfession('sword', '世界最強の剣士との決戦', 10);
    if (p.job === '鍛冶職人')
        p.forge = Math.min(100, p.forge + rand(4, 8));
    if (p.job === '考古学者' && p.archRoad.length >= 4 && !p.titles.includes('歴史の解明者'))
        queueProfession('history', '4つのロードポーネグリフを解読しラフテルへ', 100);
    wealthTrack()
}
function professionDecision(k) {
    let e = p.pending[0];
    if (e?.kind !== 'profession' || p.dead)
        return;
    p.pending.shift();
    professionState();
    let t = e.type
      , tr = p.trade;
    if (k === 'skip') {
        log(e.t + '：見送った');
        save();
        render();
        return
    }
    if (tradeEvents[t] && isMerchant()) {
        let r = tradeEvents[t];
        if (r[2] < 0 || roll(clamp(35 + p.pot[0] * .45 + p.pot[3] * .15 + auraWin(), 5, 95))) {
            if (t === 'store') {
                tr.stores++;
                tr.workers += rand(5, 30);
                tr.bonus += .1
            } else if (t === 'trade') {
                let next = seas.map( (_, i) => i).filter(i => !tr.seas.includes(i) && entryAllowed(i));
                if (next.length)
                    tr.seas.push(pick(next));
                tr.bonus += .2
            } else
                tradeGain(r[2]);
            log(e.t + '：' + (r[2] < 0 ? '資産減少' : '成功'))
        } else
            log(e.t + '：失敗')
    } else if (t === 'tradeWar' && isMerchant() && totalAssets() >= 1e11 && tr.years >= 20 && tr.seas.length >= 5 && jobRecord('商人').skill >= 100) {
        if (roll(clamp(10 + p.pot[0] * .3 + p.pot[3] * .2 + Math.min(15, tr.workers / 1000) + Math.min(15, totalAssets() / 1e11 * 5), 5, 90)))
            awardTitle('世界一の商人', [0], .5, 30000);
        else {
            tradeGain(-.3);
            log('世界商業戦争に敗北')
        }
    } else if (t.startsWith('wealth:')) {
        let id = t.slice(7)
          , r = wealthEvents[id];
        if (r && !p.wealthHoldings[id] && p.cash >= r[1]) {
            p.cash -= r[1];
            if (id === 'country') {
                p.c = '王族';
                p.royalDeposed = false;
                p.royal = null;
                royalState();
                p.job = '国家運営';
                log('国・領地の統治を開始した')
            } else {
                p.wealthHoldings[id] = r[1];
                if (id === 'loan')
                    gainFame(1000);
                if (id === 'army')
                    p.privateArmy = 1000;
                if (id === 'shipping')
                    tr.bonus += .2
            }
            log(e.t + '：完了')
        }
    } else if (t === 'sword' && swordEligible()) {
        let won = roll(Math.min(50, eventWinChance(swordThreshold * 2)));
        titleBattle(won, swordThreshold * 2);
        if (won)
            awardTitle('世界一の剣豪', [1], .5, 10000);
        else {
            p.health = Math.max(1, p.health - 25);
            log('世界最強の剣士との決戦に敗北')
        }
    } else if (p.job === '鍛冶職人' && ['forge', 'ore', 'masterSmith', 'commission', 'forgeTop'].includes(t)) {
        if (t === 'ore') {
            p.oreBonus = 5;
            log('希少鉱石を獲得')
        } else if (t === 'masterSmith') {
            p.forge = Math.min(100, p.forge + 15);
            log('名工の指導を受けた')
        } else if (t === 'commission') {
            p.cash += 5000000;
            gainFame(50);
            p.forge = Math.min(100, p.forge + 3);
            log('王国の依頼を完了')
        } else {
            let g = t === 'forgeTop' ? 5 : [0, 10, 50, 75, 85, 95].findLastIndex( (v, i) => p.forge >= v && p.pot[0] >= [1, 10, 30, 45, 55, 65][i]);
            if (g === 5 && t === 'forge')
                g = 4;
            let cost = [500, 10000, 50000, 300000, 1000000, 5000000][g];
            if (g >= 0 && p.cash >= cost) {
                p.cash -= cost;
                p.forge = Math.min(100, p.forge + 1);
                if (roll(smithSuccess(g))) {
                    recordCraft(g);
                    p.cash += 50000 * price[g];
                    log(grades[g] + 'を製造・販売した')
                } else
                    log('製造失敗');
                p.oreBonus = 0
            }
        }
    } else if (t === 'history' && p.job === '考古学者' && p.archRoad.length >= 4) {
        let cost = seaTravelCost(30000);
        if (p.cash >= cost) {
            payTravel(cost);
            if (awardTitle('歴史の解明者', [0], .5, 30000)) {
                if (!p.worldFree)
                    addWanted(1e9, '歴史の解明');
                log('ラフテルへ到達し歴史を解明した')
            }
        } else
            log('航海費不足')
    }
    wealthTrack();
    save();
    render()
}
const professionAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    professionAdvance();
    if (p.year !== y) {
        professionAnnual();
        save();
        render()
    }
}
;
const professionRender = render;
render = function() {
    if (p) {
        professionState();
        wealthTrack()
    }
    professionRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile')
      , sec = app.querySelector('.notice')
      , e = p.pending[0];
    if (profile) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = '総資産 ' + money(totalAssets()) + '｜最高 ' + money(p.peakAssets) + (p.titles.length ? '｜称号：' + p.titles.join('・') : '') + (isMerchant() ? '｜' + merchantRank() + '｜会社資産 ' + money(companyValue()) + '｜年間利益 ' + money(p.trade.profit) + '｜従業員 ' + p.trade.workers + '人｜店舗 ' + p.trade.stores + '｜貿易 ' + p.trade.seas.length + '海域' : '') + (p.job === '鍛冶職人' ? '｜鍛造 ' + p.forge + '/100' : '') + (p.job === '考古学者' ? '｜碑文 ' + p.archRoad.length + '/4' : '');
        profile.appendChild(d)
    }
    if (e?.kind === 'profession' && sec && !p.dead) {
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + btn('挑戦・実行する', "professionDecision('accept')") + btn('見送る', "professionDecision('skip')") + '</div>'
    }
}
;

// Rare leadership talent: effective multipliers are applied once, never compounded each year.
function auraStage() {
    let v = p?.aura ? p.haki?.[2] || 0 : 0;
    return v <= 0 ? 0 : v <= 25 ? 1 : v <= 50 ? 2 : v <= 75 ? 3 : v <= 90 ? 4 : 5
}
function auraMult() {
    return [1, 2.4, 3, 4, 6, 10][auraStage()]
}
function auraMartial() {
    return [0, .2, .6, 1, 2, 5][auraStage()]
}
function auraMental() {
    return [0, .2, .4, .6, 1, 2][auraStage()]
}
function auraWin() {
    return [0, 10, 20, 30, 40, 60][auraStage()]
}
function gainFame(n) {
    p.fame += Math.round(n * auraMult())
}
function auraIncapacitate(enemy, chance) {
    if (auraStage() < 3)
        return chance;
    let r = enemy / Math.max(1, effect(1))
      , q = r <= .01 ? 100 : r <= .05 ? 80 : r <= .1 ? 50 : r <= .2 ? 20 : 0;
    return q + (100 - q) * chance / 100
}
function auraState() {
    if (!p?.aura)
        return;
    p.auraTitles ??= [];
    p.auraPeak = Math.max(p.auraPeak || 0, auraStage());
    let names = ['王の素質を持つ者'];
    if (auraStage())
        names.push('選ばれし者');
    if (p.auraPeak >= 3)
        names.push('王者の器');
    if (p.auraPeak >= 5) {
        names.push('覇王');
        if (p.fame >= 30000)
            names.push('時代を変える者');
        if (p.pirateKing || p.worldFree || p.navyPeak >= 18 || p.elitePeak >= 4 || p.revRank >= 5 || p.titles?.some(t => ['世界最強の生物', '世界一の剣豪'].includes(t)))
            names.push('伝説の覇王')
    }
    for (let n of names)
        if (!p.auraTitles.includes(n)) {
            p.auraTitles.push(n);
            log('覇王色の称号：' + n)
        }
}
const auraEvents = {
    wake: ['王の資質に目覚める', 10],
    leader: ['天性の指導者', 5],
    recognition: ['強者から認められる', 3],
    mentor: ['伝説的な師匠との出会い', 5],
    surrender: ['敵勢力の降伏', 3],
    clash: ['覇王色同士の激突', 2],
    potential: ['眠れる才能の覚醒', 5],
    world: ['世界を変える者', .1],
    ultimate: ['覇王色の極致', .01],
    pirates: ['海賊団の集団降伏', 5],
    challenge: ['大海賊からの挑戦', 5],
    navy: ['異例の抜擢', 5],
    revolt: ['大規模な民衆蜂起', 5],
    bloodless: ['国家の無血革命', 1],
    royal: ['国民からの絶大な支持', 5],
    elite: ['支配者としての資質', 3],
    trade: ['世界的な商会との契約', 3],
    slave: ['覇王色による反乱', 10],
    hunter: ['伝説の賞金首との遭遇', 3]
};
function auraEligible(k) {
    auraMigration();
    if (k === 'wake' && p.auraWakeDone || k === 'mentor' && p.auraMentorDone || k === 'potential' && (p.auraPotentialCount || 0) >= 3)
        return false;
    return ({
        pirates: p.job === '海賊',
        challenge: p.job === '海賊',
        navy: p.job === '海軍',
        revolt: p.job === '革命軍',
        bloodless: p.job === '革命軍',
        royal: royalEligible() && !celestial(),
        elite: celestial(),
        trade: isMerchant() && !!tradeCompany(),
        slave: p.c === '奴隷',
        hunter: p.job === '賞金稼ぎ',
        world: !p.auraWorld,
        ultimate: auraStage() < 5,
        clash: auraStage() < 5
    })[k] ?? true
}
function auraAnnual() {
    if (!p.aura || p.dead || p.prison || age() < 5)
        return;
    auraState();
    for (let[k,[t,r]] of Object.entries(auraEvents)) {
        if (!auraEligible(k) || (!auraStage() && k !== 'wake'))
            continue;
        if (roll(r))
            p.pending.push({
                kind: 'aura',
                type: k,
                t: '覇王色：' + t
            })
    }
    if (auraStage() && p.bounty > 0 && !p.worldFree && roll(auraStage()))
        p.pending.push({
            kind: 'aura',
            type: 'pursuit',
            t: '覇王色を警戒する追手が現れた'
        })
}
function auraDecision(k) {
    let e = p.pending[0];
    if (e?.kind !== 'aura' || p.dead)
        return;
    p.pending.shift();
    if (k === 'accept' && p.aura && (e.type === 'pursuit' || auraEligible(e.type))) {
        let t = e.type
          , boost = (ids, m) => ids.forEach(i => p.real[i] = Math.round(p.real[i] * m))
          , step = () => {
            p.haki[2] = Math.max(p.haki[2], [1, 26, 51, 76, 100][Math.min(4, auraStage())])
        }
          , win = (enemy) => {
            let ok = roll(eventWinChance(enemy));
            titleBattle(ok, enemy);
            if (ok) {
                p.wins++;
                battleGrowth(20)
            } else
                p.health = Math.max(1, p.health - 20);
            log(ok ? '勝利した' : '敗北した');
            return ok
        }
          , followers = n => {
            if (p.job === '海賊')
                recruitCrew(n);
            else if (p.job === '革命軍')
                recruitSupport(n);
            else {
                p.auraSupport = (p.auraSupport || 0) + Math.round(n * auraMult());
                gainFame(50)
            }
        }
        ;
        switch (t) {
        case 'wake':
            if (!auraStage()) {
                if (p.pot[5] >= 60 && p.real[1] >= 50)
                    step();
                else {
                    log('王の資質はまだ眠っている');
                    break
                }
            }
            boost([1, 5], 2);
            p.auraWakeDone = true;
            break;
        case 'leader':
            followers(rand(100, 1000));
            break;
        case 'recognition':
            gainFame(1000);
            break;
        case 'mentor':
            p.mentor = Math.max(p.mentor, 300);
            boost([1, 5], 1.5);
            p.auraMentorDone = true;
            break;
        case 'surrender':
            followers(rand(50, 200));
            p.wins++;
            break;
        case 'clash':
            {
                let before = auraStage();
                if (win(Math.max(100, effect(1) * 1.2)) && auraStage() === before)
                    step();
            }
            break;
        case 'potential':
            p.auraPotentialCount = (p.auraPotentialCount || 0) + 1;
            for (let i of [1, 5])
                p.pot[i] = Math.min(100, p.pot[i] + 10);
            break;
        case 'world':
            p.auraWorld = true;
            boost([0, 1, 2, 3, 4, 5], 2);
            break;
        case 'ultimate':
            p.haki[2] = 100;
            break;
        case 'pirates':
            {
                let n = rand(100, 1000)
                  , ex = Math.max(0, p.crew + Math.round(n * auraMult()) - 10000);
                recruitCrew(n);
                p.fame += Math.floor(ex / 100);
                break;
            }
        case 'challenge':
            if (win(15000))
                addWanted(5e8, '大海賊に勝利');
            break;
        case 'navy':
            serviceState();
            if (p.auraNavyYear !== p.year && p.job === '海軍' && p.navyRank < 18) {
                p.auraNavyYear = p.year;
                let n = p.navyRank + 1;
                navyRankStart();
                if (navyQualification(n) && roll(navyBalance[n][3]))
                    navyAdvanceRank(n)
            }
            break;
        case 'revolt':
            {
                let n = rand(10000, 100000)
                  , ex = Math.max(0, p.supporters + Math.round(n * auraMult()) - 1000000);
                recruitSupport(n);
                p.fame += Math.floor(ex / 1000);
                break;
            }
        case 'bloodless':
            let n = rand(10000, 100000);
            recordLiberation(n);
            recruitSupport(n);
            addWanted(1e9, '無血革命');
            break;
        case 'royal':
            royalState();
            p.royal.happiness = Math.min(100, p.royal.happiness + 20);
            p.royal.army += 1000;
            gainFame(500);
            break;
        case 'elite':
            p.auraEliteUntil = p.year + 5;
            gainFame(500);
            break;
        case 'trade':
            tradeGain(1);
            break;
        case 'slave':
            p.c = '一般市民';
            if (p.job === '奴隷')
                p.job = '無職';
            break;
        case 'hunter':
            if (win(10000)) {
                p.cash += 1e8;
                gainFame(1000)
            }
            break;
        case 'pursuit':
            win(Math.max(100, effect(1)));
            break;
        }
        log(e.t + '：実行した')
    } else
        log(e.t + '：見送った');
    auraState();
    save();
    render()
}
const beforeAuraAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    beforeAuraAdvance();
    if (p.year !== y && !p.dead) {
        auraAnnual();
        save();
        render()
    }
}
;
const beforeAuraSave = save;
save = function(n) {
    joinState();
    auraState();
    return beforeAuraSave(n)
}
;
const beforeAuraRender = render;
render = function() {
    auraState();
    beforeAuraRender();
    if (!p?.aura)
        return;
    let a = $('app')
      , profile = a.querySelector('.profile')
      , e = p.pending[0]
      , sec = a.querySelector('.notice');
    if (profile) {
        let d = document.createElement('div');
        d.className = 'ability-status';
        d.textContent = '覇王色：' + (auraStage() ? '第' + auraStage() + '段階' : '潜在適性') + '｜' + p.auraTitles.join('・');
        profile.appendChild(d)
    }
    if (sec && e?.kind === 'aura' && !p.dead)
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + btn('実行する', "auraDecision('accept')") + btn('見送る', "auraDecision('skip')") + '</div>'
}
;
// Move the original controls, preserving their handlers and selected values.
const layoutRender = render;
render = function() {
    layoutRender();
    if (!p)
        return;
    let app = $('app')
      , controls = app.querySelector('.profile-controls')
      , equipment = app.querySelector('.equipment')
      , panel = app.querySelector('.auto-panel');
    if (!controls || !equipment)
        return;
    let vitals = document.createElement('div');
    vitals.className = 'grid vitals-row';
    for (let selector of ['.vital-health', '.vital-spirit']) {
        let el = controls.querySelector(selector);
        if (el)
            vitals.appendChild(el)
    }
    if (vitals.children.length)
        equipment.insertBefore(vitals, equipment.firstChild);
    if (panel) {
        panel.classList.add('inline-progress');
        controls.appendChild(panel)
    }
}
;
// Dashboard ordering and primary action presentation.
const topDashboardRender = render;
render = function() {
    const oldLive = $('live-log')
      , oldScroll = oldLive?.scrollTop || 0;
    const followLive = autoTimer !== null || !oldLive || oldLive.scrollHeight - oldLive.clientHeight - oldScroll < 35;
    topDashboardRender();
    if (!p)
        return;
    const app = $('app')
      , profile = app.querySelector('.profile')
      , timeline = app.querySelector('.timeline');
    if (timeline && !p.dead) {
        app.prepend(timeline);
        const event = app.querySelector('section.notice');
        if (event && p.pending.length && !p.dead)
            timeline.insertAdjacentElement('afterend', event);
    }
    if (profile) {
        const date = profile.querySelector(':scope > small')
          , name = profile.querySelector(':scope > h2');
        if (date && name) {
            const heading = document.createElement('div');
            heading.className = 'profile-heading';
            profile.prepend(heading);
            name.prepend('名前　');
            heading.append(name, date)
        }
        const identity = profile.querySelector(':scope > p')
          , equip = profile.querySelector(':scope > .equip-badge');
        if (identity && equip) {
            identity.classList.add('profile-identity');
            profile.appendChild(equip)
        }
        const manual = profile.querySelector('.inline-progress button[onclick="advance()"]')
          , auto = profile.querySelector('.inline-progress button[onclick="toggleAuto()"]');
        if (manual)
            manual.classList.remove('primary');
        if (auto)
            auto.classList.toggle('primary', autoTimer === null);
    }
    app.querySelector('section.equipment')?.remove();
    const live = $('live-log');
    if (live) {
        const position = followLive ? live.scrollHeight : oldScroll;
        live.scrollTop = position;
        requestAnimationFrame( () => {
            if (live.isConnected)
                live.scrollTop = position
        }
        )
    }
}
;
// Lifetime collection: independent of save slots; one unlock per title per life.
const titleCatalog = [];
function titleEntry(group, name, condition, test=null, hidden=false) {
    titleCatalog.push({
        group,
        name,
        condition,
        test,
        hidden
    })
}
function titleDefinitions() {
    const g = (group, items) => items.forEach(x => titleEntry(group, ...x));
    const jobs = x => new Set([x.job, ...(x.careerHistory || []).map(h => h.job)]);
    const has = (x, t) => [x.pirateTitle, ...(x.formerTitles || []), ...(x.titles || []), ...(x.auraTitles || []), ...(x.careerHistory || []).map(h => h.rank)].includes(t);
    const logHas = (x, r) => (x.logs || []).some(l => r.test(l.t));
    const bounty = x => Math.max(x.bounty || 0, x.highestBounty || 0)
      , assets = x => x.peakAssets || 0;
    const navy = x => Math.max(x.job === '海軍' ? x.navyRank || 0 : -1, x.navyPeak || -1, ...(x.careerHistory || []).filter(h => h.job === '海軍').map(h => navyRanks.findIndex(r => r[0] === h.rank)));
    const gov = x => Math.max(x.job === '世界政府職員' ? x.govRank || 0 : -1, ...(x.careerHistory || []).filter(h => h.job === '世界政府職員').map(h => govRanks.indexOf(h.rank)));
    const worldClassTitles = new Set(['海賊王', '海軍元帥', '元帥', '世界の王', '革命軍総司令官', '世界の解放者', '世界一の剣豪', '世界最強の生物', '世界一の商人', '世界最高の科学者', '伝説の医者', '伝説の鍛冶職人', '歴史の解明者', '農業王', '伝説の漁師', '伝説の牧畜家', '世界一の料理人', '世界一の航海士', '伝説の船大工', '伝説の建築家', '世界一の音楽家', '世界的芸術家', '伝説の教育者', '新聞王', '最強の諜報員', '世界一の賞金稼ぎ', '傭兵王']);
    const world = x => new Set([...(x.titles || []).filter(t => worldClassTitles.has(t)).map(t => t === '元帥' ? '海軍元帥' : t), ...(x.pirateKing ? ['海賊王'] : []), ...(x.worldFree ? ['世界の解放者'] : []), ...(x.navyPeak >= 18 ? ['海軍元帥'] : []), ...(x.elitePeak >= 4 ? ['世界の王'] : []), ...(x.revRank >= 5 ? ['革命軍総司令官'] : [])]).size;
    g('海賊系', [['海賊', '海賊になる', x => jobs(x).has('海賊') || x.pirateHistory], ['海賊船長', '海賊団を率いる', x => x.crewPeak > 0], ['賞金首', '最高懸賞金100万以上', x => bounty(x) >= 1e6], ['有名海賊', '海賊として懸賞金1000万以上', x => (x.job === '海賊' && x.bounty >= 1e7 || logHas(x, /懸賞金 10,000,000/))], ['大海賊', '海賊として懸賞金1億以上', x => (x.job === '海賊' && x.bounty >= 1e8 || logHas(x, /懸賞金 100,000,000/))], ['七武海', '七武海に就任', x => has(x, '七武海')], ['超新星', '30歳以下（人間換算）で海賊懸賞金1億以上', x => x.job === '海賊' && x.bounty >= 1e8 && Math.floor(x.age * x.r[3] / 100) <= 30], ['四皇', '四皇認定', x => has(x, '四皇') || x.routeFirst], ['伝説の大海賊', '海賊として懸賞金50億以上', x => (x.job === '海賊' && x.bounty >= 5e9 || logHas(x, /懸賞金 5,000,000,000/))], ['海賊王', '大秘宝獲得', x => x.pirateKing]]);
    navyRanks.forEach( (r, i) => titleEntry('海軍系', r[0], '海軍階級：' + r[0], x => navy(x) >= i && (jobs(x).has('海軍') || navy(x) > 0)));
    g('世界政府・社会階級系', [['世界政府職員', '世界政府に就職', x => jobs(x).has('世界政府職員')], ['サイファーポール9', 'CP9に所属', x => gov(x) >= 5], ['サイファーポール0', 'CP0に所属', x => gov(x) >= 6], ...['下級貴族', '上級貴族', '王族', '天竜人'].map(t => [t, '身分を獲得', x => [displayText(x.c), displayText(x.albumBirthClass || ''), ...(x.careerHistory || []).map(h => h.rank)].includes(t) || (t === '王族' && x.socialPeak >= 2) || (t === '天竜人' && x.socialPeak >= 3)]), ...eliteRanks.map( (r, i) => [r[0], '昇進・就任', x => x.elitePeak >= i + 1 || x.eliteRank >= i + 1]), ['建国者', '独自国家を設立', x => !!x.nation]]);
    g('革命軍系', [...[['革命軍一般兵', 0], ['革命軍隊長', 3], ['革命軍幹部補佐', 1], ['革命軍幹部', 2], ['革命軍参謀総長', 4], ['革命軍総司令官', 5]].map( ([t,i]) => [t, '該当階級に到達', x => (jobs(x).has('革命軍') || x.liberated > 0) && x.revRank >= i]), ['解放の英雄', '累計10万人解放', x => x.liberated >= 1e5], ['世界の解放者', '世界政府を打倒', x => x.worldFree]]);
    g('戦闘・武術系', [...[[10, '熟練の戦士'], [50, '歴戦の戦士'], [100, '伝説の戦士']].map( ([n,t]) => [t, '戦闘勝利' + n + '回', x => x.wins >= n]), ['不敗の将', '100戦連続勝利（連勝計測未実装）'], ['剣豪', '剣士が達人以上', x => x.techniques?.['剣士'] >= 75], ['世界一の剣豪', '決戦に勝利', x => has(x, '世界一の剣豪')], ...[['伝説の狙撃手', '狙撃'], ['六式の達人', '六式'], ['魚人空手の達人', '魚人空手'], ['雷撃の達人', 'エレクトロ'], ['月夜の戦士', 'スーロン']].map( ([t,k]) => [t, k + 'が極致', x => x.techniques?.[k] >= 100]), ['世界最強の生物', '世界最高水準の戦闘能力（基準未確定）', null, true]]);
    g('特殊能力系', [['悪魔の実の能力者', '悪魔の実を食べる', x => !!x.power], ['幻獣種の能力者', '幻獣種の実を食べる', x => x.power?.type === 3], ['自然系の能力者', '自然系の実を食べる', x => x.power?.type === 4], ['覚醒者', '悪魔の実を覚醒', x => x.power?.awake], ['見聞色の達人', '見聞色100', x => x.haki?.[0] >= 100], ['武装色の達人', '武装色100', x => x.haki?.[1] >= 100], ['王の資質を持つ者', '覇王色の潜在適性', x => x.aura], ['覇王', '覇王色100', x => x.haki?.[2] >= 100 || x.auraPeak >= 5], ['伝説の覇王', '既存の覇王色専用称号', x => has(x, '伝説の覇王'), true]]);
    g('経済・資産系', [['資産家', '最高総資産1億', x => assets(x) >= 1e8], ['億万長者', '最高総資産10億', x => assets(x) >= 1e9], ['大富豪', '総資産100億', x => has(x, '大富豪') || assets(x) >= 1e10], ['世界一の商人', '既存の商業最高称号', x => has(x, '世界一の商人')], ['実業家', '会社を経営', x => x.business?.some(b => b.company)], ['大企業経営者', '従業員1000人', x => x.trade?.workers >= 1000], ['経済界の支配者', '従業員1万人', x => x.trade?.workers >= 10000]]);
    g('職人・学問系', [['一流の医者', '医療技能の最高段階（未確定）'], ['伝説の医者', '歴史的治療実績（未確定）'], ['世界最高の科学者', '歴史的発明（未確定）'], ['名工', '良業物以上を製造', x => !!x.masterCraft || [3, 4, 5].some(g => (x.jobRecords?.['鍛冶職人']?.c?.['made' + g] || 0) > 0) || logHas(x, /^(?:良業物|大業物|最上大業物)(?:を製造|製造：成功)|^製造成功：(?:良業物|大業物|最上大業物)/)], ['伝説の鍛冶職人', '最上大業物を製造', x => has(x, '伝説の鍛冶職人')], ['黒刀の所有者', '黒刀入手（未実装）'], ['黒刀を生み出した者', '黒刀化（未実装）'], ['一流の考古学者', 'ポーネグリフ10個発見', x => x.glyphs >= 10], ['歴史の解明者', 'ロードポーネグリフ4個と最終地点到達', x => has(x, '歴史の解明者')], ['伝説の航海士', '航海士を経験し全海域を訪問', x => jobs(x).has('航海士') && x.lifeRecord?.seas?.length >= seas.length]]);
    g('人生・特殊経歴系', [['長寿者', '人間換算100歳', x => Math.floor(x.age * x.r[3] / 100) >= 100], ['不死身', '瀕死から10回生還（計測未実装）'], ['大家族', '子供10人', x => x.children?.length >= 10], ['一族の繁栄', '子供15人', x => x.children?.length >= 15], ['大航海者', '全海域を訪問', x => x.lifeRecord?.seas?.length >= seas.length], ['脱獄者', '脱獄成功', x => logHas(x, /^脱獄：社会復帰/)], ['自由を手にした者', '奴隷身分から解放', x => x.freedSlave || logHas(x, /奴隷身分から解放された/)], ['成り上がり', '奴隷から王族', x => x.albumBirthClass === '奴隷' && x.socialPeak >= 2, true], ['奇跡の人生', '最貧困層から大富豪', x => x.albumBirthClass === '最貧困層' && assets(x) >= 1e10, true], ['反逆者', '海軍・海賊・革命軍すべて経験', x => ['海軍', '海賊', '革命軍'].every(j => jobs(x).has(j))], ['波乱万丈', '6職種以上経験', x => [...jobs(x)].filter(j => !['無職', '服役中'].includes(j)).length >= 6], ['生まれながらの天才', '特殊出生の生来の天才', x => x.b === '生来の天才'], ['奇跡の血統', '希少種族・血統の基準未確定', null, true], ['時代を変えた者', '世界級称号2種', x => world(x) >= 2, true], ['歴史に刻まれし者', '世界級称号3種', x => world(x) >= 3, true]]);
}
titleDefinitions();
const albumKey = 'soukai-title-album-v1';
function readAlbum() {
    try {
        return JSON.parse(localStorage.getItem(albumKey) || '{}')
    } catch {
        return {}
    }
}
function albumLifeId(x) {
    return x.albumId || ['legacy', x.name, x.born, x.gen, x.sex, x.birthLocation, ...(x.pot || [])].join('|')
}
function albumSync(x, legacy=false) {
    if (!x)
        return;
    let a = readAlbum()
      , id = albumLifeId(x)
      , changed = false;
    for (const t of titleCatalog) {
        if (!t.test)
            continue;
        let yes = false;
        try {
            yes = t.test(x)
        } catch {}
        if (!yes)
            continue;
        let r = a[t.name] || (a[t.name] = {
            first: null,
            lives: {}
        });
        if (r.lives[id])
            continue;
        r.lives[id] = true;
        changed = true;
        if (!r.first)
            r.first = {
                name: x.name,
                age: legacy ? null : x.age,
                year: legacy ? null : x.year,
                race: raceDisplayName(x.r[0]),
                birthClass: displayText(x.albumBirthClass || '不明'),
                legacy
            };
    }
    if (changed)
        try {
            localStorage.setItem(albumKey, JSON.stringify(a))
        } catch {}
}
const albumSave = save;
save = function(n) {
    if (p) {
        p.albumId ??= albumLifeId(p);
        if (p.age === 0)
            p.albumBirthClass ??= p.c
    }
    albumSave(n);
    if (p)
        albumSync(p)
}
;
const albumHome = home;
home = function() {
    albumHome();
    for (const x of Object.values(slots()))
        albumSync(x, true);
    let a = readAlbum()
      , active = titleCatalog.filter(t => t.test)
      , n = active.filter(t => a[t.name]?.first).length;
    let box = document.createElement('section');
    box.className = 'album-entry';
    box.innerHTML = '<h2>称号図鑑</h2><p>取得済み ' + n + ' / ' + active.length + '　（未確定 ' + (titleCatalog.length - active.length) + '）</p><button class="primary" onclick="openTitleAlbum()">称号図鑑を開く</button>';
    const first = $('app').querySelector('.new-life');
    if (first)
        first.after(box)
}
;
function openTitleAlbum() {
    let a = readAlbum()
      , active = titleCatalog.filter(t => t.test)
      , n = active.filter(t => a[t.name]?.first).length;
    let html = '<section><h2>称号図鑑</h2><p>取得済み ' + n + ' / ' + active.length + '　' + (100 * n / active.length).toFixed(1) + '%</p><button onclick="home()">戻る</button><p class="muted">1人の人生につき各称号1回。端末内に保存。旧記録の取得年齢・年は不明の場合があります。</p></section>';
    for (const available of [true, false]) {
        if (!titleCatalog.some(t => !!t.test === available))
            continue;
        html += '<section><h2>' + (available ? '取得可能な称号' : '未確定・未実装の称号') + '</h2>';
        for (const star of [5, 4, 3, 2, 1]) {
            let list = titleCatalog.filter(t => titleStars(t.name) === star && !!t.test === available);
            if (!list.length)
                continue;
            html += '<details class="album-group"><summary>' + '<span class="title-stars star-' + star + '">' + '★'.repeat(star) + '</span>　' + (available ? list.filter(t => a[t.name]?.first).length + '/' : '') + list.length + '</summary>';
            for (const t of list) {
                let r = a[t.name]
                  , locked = !r?.first
                  , hide = t.hidden && locked;
                html += '<div class="album-title ' + (locked ? 'locked' : 'unlocked') + '"><b>' + titleStarsHTML(t.name) + ' ' + esc(hide ? '？？？' : t.name) + '</b><small>' + esc(t.group) + '</small><small>' + esc(hide ? '隠し称号' : t.condition) + '</small>';
                if (!locked) {
                    let f = r.first;
                    html += '<p>初回：' + esc(f.name) + '・' + (f.age === null ? '年齢不明' : f.age + '歳') + '・' + (f.year === null ? '年不明' : '海円暦' + f.year + '年') + '<br>' + esc(raceDisplayName(f.race)) + '・出生階級：' + esc(f.birthClass) + '<br>獲得回数：' + Object.keys(r.lives).length + '</p>'
                }
                html += '</div>'
            }
            html += '</details>'
        }
        html += '</section>'
    }
    $('app').innerHTML = html
}

// Nine additional lifetime achievements. Old saves retain catalog and existing field values.
const newTitleRules = {
    '不敗の将': [[1, 5], .2, 3000],
    '世界最強の生物': [[1, 2], .5, 30000],
    '一流の医者': [[0], .1, 1000],
    '伝説の医者': [[0], .3, 5000],
    '世界最高の科学者': [[0], .5, 10000],
    '黒刀の所有者': [[], 0, 1000],
    '黒刀を生み出した者': [[1, 5], .2, 5000],
    '不死身': [[2, 5], .3, 3000],
    '奇跡の血統': [[], 0, 0]
};
const scienceInventions = ['人工悪魔の実', '人体のサイボーグ化', '新型兵器', '新エネルギー', '革新的な医療技術', '血統因子の解明', '新型船舶'];
let strongestThreshold = 650000;
function titleCareer(x, j) {
    return (x.careerHistory || []).filter(h => h.job === j).reduce( (n, h) => n + Math.max(0, (h.end ?? x.age) - h.start), 0)
}
function titleState() {
    if (!p)
        return;
    p.titleRecords ??= {
        streak: 0,
        bestStreak: 0,
        near: 0,
        medical: 0,
        research: 0
    };
    if (p.weapon) {
        p.weapon.useYears ??= 0;
        p.weapon.battles ??= 0;
        p.weapon.black ??= false;
        p.weapon.bond ??= 0;
        p.weapon.blade ??= true;
        p.weapon.lastUseYear ??= p.year
    }
}
function newAward(n) {
    let r = newTitleRules[n];
    if (!r || p.titles?.includes(n))
        return false;
    let before = p.fame
      , ok = awardTitle(n, ...r);
    if (ok)
        p.fame = before + r[2];
    return ok
}
function newTitleCheck() {
    if (!p)
        return;
    titleState();
    let r = p.titleRecords;
    if (r.bestStreak >= 100)
        newAward('不敗の将');
    if (p.wins >= 75 && effect(1) >= strongestThreshold)
        newAward('世界最強の生物');
    if (titleCareer(p, '医者') >= 20 && p.pot[0] >= 70)
        newAward('一流の医者');
    if (p.weapon?.black)
        newAward('黒刀の所有者');
    if (r.near >= 10)
        newAward('不死身');
    if (p.rare && ['古代巨人族', 'ルナーリア族', 'バッカニア族'].includes(raceDisplayName(p.r[0])))
        newAward('奇跡の血統')
}
function titleBattle(win, enemy) {
    titleState();
    let r = p.titleRecords;
    r.streak = win ? r.streak + 1 : 0;
    r.bestStreak = Math.max(r.bestStreak, r.streak);
    p.titleBattlePending = {
        win,
        enemy: Number(enemy) || 0,
        strong: effect(1),
        health: p.health,
        weapon: p.weapon
    };
    if (p.weapon && p.weapon.hp > 0) {
        p.weapon.battles++;
        p.weapon.lastUseYear = p.year;
        if (win)
            p.weapon.bond = Math.min(100, p.weapon.bond + .5)
    }
}
function blackEligible(w) {
    return w && w.blade && w.hp > 0 && !w.black && p.haki[1] >= 100 && p.techniques?.['剣士'] >= 100 && p.pot[1] >= 65 && p.pot[5] >= 65 && w.useYears >= 10 && w.battles >= 30 && w.bond >= 90
}
function settleTitleBattle() {
    let b = p.titleBattlePending;
    if (!b)
        return;
    delete p.titleBattlePending;
    let near = p.health < 20 && p.health < b.health;
    if (near && !p.dead) {
        p.titleRecords.near++;
        if (b.weapon === p.weapon && p.weapon)
            p.weapon.bond = Math.min(100, p.weapon.bond + 5)
    }
    if (!p.dead && b.win && (!p.weapon?.black) && roll(.01)) {
        p.weapon = {
            ...weapon(),
            g: 4,
            black: true,
            blade: true,
            useYears: 0,
            battles: 0
        };
        newAward('黒刀の所有者');
        log('戦利品として黒刀を入手した')
    }
    if (!p.dead && b.weapon === p.weapon && blackEligible(p.weapon) && roll(near ? 5 : 1)) {
        let w = p.weapon;
        w.black = true;
        w.g = Math.min(grades.length - 1, w.g + 1);
        w.hp = Math.min(100, w.hp * 3);
        newAward('黒刀の所有者');
        newAward('黒刀を生み出した者');
        log('愛刀が黒刀へと変化した！')
    }
}
const oldTitleEffect = effect;
effect = function(i) {
    let v = oldTitleEffect(i);
    return i === 1 && p.weapon?.black && p.weapon.hp > 0 ? Math.round(v * 1.5) : v
}
;
function careerSuccess(years, base) {
    return clamp(base + (p.pot[0] - 70) * .5 + Math.min(20, Math.max(0, years - 20)) * .5 + (p.pot[3] - 50) * .2, 1, 85)
}
function titleAnnual() {
    titleState();
    if (p.dead || p.prison)
        return;
    if (p.weapon?.hp > 0) {
        let w = p.weapon;
        w.useYears++;
        w.bond = Math.min(100, w.bond + 3)
    }
    if (age() >= 18 && !p.weapon?.black && roll(.01)) {
        let cost = 50000000;
        if (p.cash >= cost)
            queueProfession('titleBlackBuy', '黒刀の売買：5000万ベリー')
    }
    if (p.job === '医者' && titleCareer(p, '医者') >= 25 && p.pot[0] >= 75 && !p.titles.includes('伝説の医者'))
        queueProfession('titleMedical', '世界的な難病の治療に挑む', 10);
    if (p.job === '科学者' && titleCareer(p, '科学者') >= 25 && p.pot[0] >= 70 && !p.titles.includes('世界最高の科学者'))
        queueProfession('titleScience', '歴史的な発明に挑む', 20);
    newTitleCheck();
}
const beforeNewTitleDecision = professionDecision;
professionDecision = function(k) {
    let e = p.pending[0];
    if (!e?.type?.startsWith('title'))
        return beforeNewTitleDecision(k);
    p.pending.shift();
    if (k === 'accept' && !p.dead) {
        if (e.type === 'titleMedical' && p.job === '医者' && titleCareer(p, '医者') >= 25 && p.pot[0] >= 75 && roll(careerSuccess(titleCareer(p, '医者'), 10))) {
            if (newAward('伝説の医者'))
                p.cash += 1e8;
            log('世界的な難病の治療に成功した')
        } else if (e.type === 'titleScience' && p.job === '科学者' && titleCareer(p, '科学者') >= 25 && p.pot[0] >= 70 && roll(careerSuccess(titleCareer(p, '科学者'), 10))) {
            if (newAward('世界最高の科学者'))
                p.cash += 1e9;
            log('歴史的な発明：' + pick(scienceInventions))
        } else if (e.type === 'titleBlackBuy' && p.cash >= 5e7) {
            p.cash -= 5e7;
            p.weapon = {
                ...weapon(),
                g: 4,
                black: true,
                blade: true
            };
            newAward('黒刀の所有者');
            log('黒刀を購入した')
        } else
            log(e.t + '：失敗')
    } else
        log(e.t + '：見送った');
    save();
    render()
}
;
const oldTitleSave = save;
save = function(n) {
    if (p) {
        titleState();
        settleTitleBattle();
        careerHistorySync();
        newTitleCheck()
    }
    return oldTitleSave(n)
}
;
const oldTitleAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    oldTitleAdvance();
    if (p.year !== y && !p.dead) {
        titleAnnual();
        save();
        render()
    }
}
;
for (const t of titleCatalog)
    if (newTitleRules[t.name]) {
        t.test = x => !!x.titles?.includes(t.name);
        t.hidden = ['世界最強の生物', '黒刀を生み出した者', '不死身', '奇跡の血統'].includes(t.name);
        t.condition = ({
            '不敗の将': '100戦連続勝利',
            '世界最強の生物': '実効武力65万以上・戦闘75勝',
            '一流の医者': '医者歴20年・潜在知力70',
            '伝説の医者': '医者歴25年・潜在知力75・世界的難病治療成功',
            '世界最高の科学者': '科学者歴25年・潜在知力70・歴史的発明成功',
            '黒刀の所有者': '黒刀を入手',
            '黒刀を生み出した者': '黒刀化に成功',
            '不死身': '瀕死から10回生還',
            '奇跡の血統': '希少種族かつDの一族'
        })[t.name]
    }

function sellBlackBlade() {
    if (!p || p.dead || !p.weapon?.black)
        return;
    if (!confirm('黒刀を5000万ベリーで売却しますか？'))
        return;
    p.cash += 5e7;
    p.weapon = null;
    log('黒刀を売却した');
    save();
    render()
}
const titleRender = render;
render = function() {
    titleRender();
    if (!p)
        return;
    let profile = $('app').querySelector('.profile')
      , equip = profile?.querySelector('.equip-badge');
    if (equip && p.weapon) {
        let d = document.createElement('small');
        d.style.display = 'block';
        d.textContent = '使用 ' + (p.weapon.useYears || 0) + '年・戦闘 ' + (p.weapon.battles || 0) + '回・愛着 ' + Math.floor(p.weapon.bond || 0);
        equip.appendChild(d);
        if (p.weapon.black && !p.dead) {
            let b = document.createElement('button');
            b.textContent = '黒刀を売却';
            b.onclick = sellBlackBlade;
            equip.appendChild(b)
        }
    }
}
;
function lifeAcquiredTitleNames(x) {
    if (!x)
        return [];
    const a = readAlbum()
      , id = albumLifeId(x);
    return titleCatalog.filter(t => {
        if (a[t.name]?.lives?.[id] || x.titles?.includes(t.name))
            return true;
        if (!t.test)
            return false;
        try {
            return !!t.test(x)
        } catch {
            return false
        }
    }
    ).map(t => t.name)
}
function lifeTitleBadgeHTML() {
    const names = prestigeSort(lifeAcquiredTitleNames(p));
    return '<div class="life-title-list"><h3>獲得した称号 <span>' + names.length + '種類</span></h3>' + (names.length ? '<div class="life-title-chips">' + names.map(n => '<span class="life-title-chip">' + titleStarsHTML(n) + ' ' + esc(n) + '</span>').join('') + '</div>' : '<p class="muted">獲得した称号はありません</p>') + '</div>'
}

const worldInitial = [80, 70, 30, 10, 60, 60, 40]
  , worldLabels = ['世界政府の支配力', '海軍の勢力', '海賊の勢力', '革命軍の勢力', '世界の経済力', '世界の治安', '世界の自由度'];
const worldRules = [['七武海', x => x.pirateTitle === '七武海' || x.formerTitles?.includes('七武海'), {
    2: 1.5
}], ['四皇', x => x.routeFirst || x.highestBounty >= 3e9, {
    2: 7.5,
    5: -3
}], ['海賊王', x => x.pirateKing, {
    2: 22.5,
    5: -15
}], ['海軍中将', x => x.navyPeak >= 16, {
    1: 1.5
}], ['海軍大将', x => x.navyPeak >= 17, {
    1: 4.5,
    5: 3
}], ['海軍元帥', x => x.navyPeak >= 18, {
    1: 15,
    5: 7.5
}], ['神の騎士団', x => x.elitePeak >= 1, {
    0: 1.5
}], ['五老星', x => x.elitePeak >= 3, {
    0: 7.5,
    6: -4.5
}], ['世界の王', x => x.elitePeak >= 4, {
    0: 22.5,
    6: -15
}], ['革命軍幹部', x => x.revRank >= 2, {
    3: 3
}], ['革命軍参謀総長', x => x.revRank >= 4, {
    3: 7.5
}], ['革命軍総司令官', x => x.revRank >= 5, {
    3: 15
}], ['世界政府打倒', x => x.worldFree, {
    0: -75,
    3: 45,
    6: 45
}], ['大富豪', x => x.peakAssets >= 1e10, {
    4: 3
}], ['世界一の商人', x => x.titles?.includes('世界一の商人'), {
    4: 15
}], ['世界的な難病の治療', x => x.titles?.includes('伝説の医者'), {
    4: 3
}], ['歴史的な科学発明', x => x.titles?.includes('世界最高の科学者'), {
    4: 7.5
}], ['世界の歴史を解明', x => x.titles?.includes('歴史の解明者'), {
    0: -15,
    6: 15
}]];
function worldState() {
    if (!p)
        return null;
    return p.worldSituation ??= {
        v: worldInitial.slice(),
        seen: {},
        lib: 0,
        last: p.year,
        era: '安定時代'
    }
}
function worldEra() {
    if (!p)
        return '安定時代';
    let[g,n,b,r,e,s,f] = worldState().v;
    return p.worldFree ? '新世界秩序' : s <= 20 ? '世界大戦時代' : g >= 90 && f <= 20 ? '世界政府強権時代' : r >= 70 ? '革命時代' : b >= 80 ? '大海賊時代' : n >= 90 ? '海軍黄金時代' : s >= 90 ? '世界平和時代' : e <= 20 ? '世界恐慌時代' : e >= 90 ? '経済繁栄時代' : '安定時代'
}
function worldDelta(d, m=1) {
    let q = worldState();
    for (let[i,v] of Object.entries(d))
        q.v[i] = clamp(Math.round((q.v[i] + v * m) * 10) / 10, 0, 100)
}
function worldSync() {
    let q = worldState();
    if (!q)
        return;
    for (let[name,test,d] of worldRules)
        if (!q.seen[name] && test(p)) {
            q.seen[name] = p.age + 1;
            worldDelta(d);
            log('世界情勢：' + name + 'による変化')
        }
    let n = Math.floor((p.liberated || 0) / 100000);
    if (n > q.lib) {
        worldDelta({
            3: 3,
            6: 3
        }, n - q.lib);
        q.lib = n
    }
    let era = worldEra();
    if (era !== q.era) {
        log('世界情勢：' + q.era + ' → ' + era);
        q.era = era
    }
}
function worldFactor(k) {
    let e = worldEra();
    return ({
        '世界平和時代': {
            fight: .5
        },
        '大海賊時代': {
            pirate: 2,
            sea: 2
        },
        '海軍黄金時代': {
            navy: 1.5,
            patrol: 1.5
        },
        '世界政府強権時代': {
            tax: 1.5,
            rev: 2
        },
        '革命時代': {
            rev: 2,
            lib: 2
        },
        '世界大戦時代': {
            fight: 3,
            accident: 2
        },
        '経済繁栄時代': {
            income: 1.5,
            profit: 1.5
        },
        '世界恐慌時代': {
            income: .5,
            bankrupt: 2
        }
    }[e] || {})[k] || 1
}
const rankKey = 'soukai-rankings-v1'
  , rankNames = ['最高懸賞金', '最高総資産', '最高武力', '最高知力', '最高名声', '最多戦闘勝利', '最大海賊団', '最大革命軍', '最多奴隷解放', '最長寿', '最多子供', '最多称号', '最高希少度', '最年少四皇', '最年少海賊王', '最年少海軍元帥', '最年少世界の王', '最年少革命軍総司令官']
  , rankRarity = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS', 'EX'];
rankNames.push('最大農地面積', '最大漁獲実績', '最大牧場規模', '最大商会規模', '最多患者治療数', '最多発明数', '最多石碑発見数', '最多造船数', '最多名刀製造数', '最多教育人数', '賞金稼ぎ獲得総額', '最大傭兵団規模');
function rankRead() {
    try {
        return JSON.parse(localStorage.getItem(rankKey) || '{}')
    } catch {
        return {}
    }
}
function rankSync() {
    if (!p)
        return;
    let q = p.rankRecord ??= {
        peak: [0, 0, 0, 0, 0],
        ages: {},
        start: p.age
    };
    let nums = [p.highestBounty || p.bounty || 0, Math.max(p.peakAssets || 0, totalAssets()), effect(1), effect(0), p.fame || 0];
    q.peak = nums.map( (v, i) => Math.max(v, q.peak[i] || 0));
    let milestones = ['四皇', '海賊王', '海軍元帥', '世界の王', '革命軍総司令官'];
    for (let n of milestones) {
        let a = worldState().seen[n];
        if (a && q.ages[n] === undefined)
            q.ages[n] = (q.start > 0 && a - 1 === q.start) ? null : a - 1
    }
    if (!p.dead)
        return;
    let rarity = rankRarity.indexOf(rarityEvaluation().match(/^希少度 ([A-Z]+)/)?.[1])
      , titles = lifeAcquiredTitleNames(p)
      , values = [...q.peak, p.wins || 0, p.crewPeak || 0, p.supportPeak || 0, (p.liberated || 0) + (p.slaveFreed || 0), p.age, p.children.length, titles.length, rarity, ...milestones.map(n => q.ages[n] ?? null), ...jobRankingValues()];
    let data = rankRead()
      , id = albumLifeId(p)
      , person = {
        id,
        name: p.name,
        race: raceDisplayName(p.r[0]),
        birth: p.birthLocation || '不明',
        born: p.born,
        age: p.age,
        job: p.job,
        rank: currentRank(),
        titles,
        history: (p.careerHistory || []).map(h => ({
            job: h.job,
            rank: h.rank,
            start: h.start,
            end: h.end ?? p.age
        })),
        cause: p.cause,
        values
    };
    let changed = false;
    for (let i = 0; i < rankNames.length; i++) {
        let v = values[i];
        if (v === null || v === undefined || !Number.isFinite(v) || (i !== 12 && (i < 13 || i >= 18) && v <= 0))
            continue;
        let list = data[i] || [];
        if (list.some(x => x.id === id))
            continue;
        let next = [...list, person].sort( (a, b) => i >= 13 && i < 18 ? a.values[i] - b.values[i] : b.values[i] - a.values[i]).slice(0, 10);
        if (next.some(x => x.id === id)) {
            if (!list.length || next[0].id === id)
                log('歴代記録更新：' + rankNames[i]);
            data[i] = next;
            changed = true
        }
    }
    if (changed)
        try {
            localStorage.setItem(rankKey, JSON.stringify(data))
        } catch {}
}
function openRanking(i=0) {
    let data = rankRead()
      , list = data[i] || [];
    $('app').innerHTML = '<section><h2>歴代人物ランキング</h2><button onclick="home()">戻る</button><select onchange="openRanking(Number(this.value))">' + rankNames.map( (n, j) => '<option value="' + j + '" ' + (i === j ? 'selected' : '') + '>' + esc(n) + '</option>').join('') + '</select><p class="muted">人生終了時に登録・端末内TOP10</p>' + list.map( (x, j) => '<details class="album-group"><summary>' + (j + 1) + '位　' + esc(x.name) + '　' + (i === 12 ? rankRarity[x.values[i]] : Number(x.values[i]).toLocaleString('ja-JP') + (i === 0 || i === 1 ? ' ベリー' : (i >= 13 && i < 18) || i === 9 ? '歳' : '')) + '</summary><p>' + esc(raceDisplayName(x.race)) + '・' + esc(x.birth) + '・海円暦' + x.born + '年出生／享年' + x.age + '歳</p><p>' + esc(x.job) + ' ' + esc(x.rank) + '・' + esc(x.cause || '') + '</p><p>称号：' + esc(x.titles.join('・') || 'なし') + '</p>' + x.history.map(h => '<p>' + esc(h.job) + ' ' + esc(h.rank) + ' ' + (h.end - h.start) + '年</p>').join('') + '</details>').join('') + (list.length ? '' : '<p>まだ記録がありません。</p>') + '</section>'
}
const worldHome = home;
home = function() {
    worldHome();
    let b = document.createElement('section');
    b.className = 'album-entry';
    b.innerHTML = '<h2>歴代人物ランキング</h2><button onclick="openRanking()">ランキングを開く</button>';
    let a = $('app').querySelector('.album-entry');
    if (a)
        a.after(b)
}
;
const worldSave = save;
save = function(n) {
    if (p) {
        worldSync()
    }
    worldSave(n);
    if (p) {
        worldSync();
        rankSync();
        try {
            let a = slots();
            a[n || "自動"] = p;
            localStorage.setItem(key, JSON.stringify(a))
        } catch {}
    }
}
;
const worldAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let q = worldState()
      , y = p.year;
    if (q.last === y) {
        q.v = q.v.map(v => clamp(v + rand(-2, 2), 0, 100));
        if ((y + 1) % 4 === 0 && roll(25)) {
            let j = rand(0, 6);
            worldDelta({
                [j]: rand(-5, 5)
            })
        }
        q.last = y + 1;
        worldSync()
    }
    worldAdvance()
}
;
const worldRender = render;
render = function() {
    let open = $('app').querySelector('.world-panel')?.open;
    worldRender();
    if (!p)
        return;
    let q = worldState()
      , b = document.createElement('details');
    b.className = 'world-panel';
    b.open = !!open;
    b.innerHTML = '<summary>世界情勢：' + worldEra() + '</summary>' + q.v.map( (v, i) => '<p>' + worldLabels[i] + '　' + v.toFixed(1) + '<br><progress max="100" value="' + v + '"></progress></p>').join('');
    let profile = $('app').querySelector('.profile');
    if (profile)
        profile.after(b)
}
;
// 職業実績：既存職歴・称号・資産と統合
const careerSpecs = {
    '農家': [[4, 2, 0], '農業王', [['豊作', 30, 1e6], ['大豊作', 10, 5e6], ['品種改良', 5, 1e7], ['農地拡大', 10, 0, 'land'], ['大規模農園経営', 5, 0, 'land'], ['国家への食糧供給', 1, 1e8, 'food', 500], ['世界的食糧危機の救済', .5, 1e9, 'foodWorld', 5000]]],
    '漁師': [[1, 4, 2], '伝説の漁師', [['大漁', 30, 1e6, 'fish'], ['希少魚捕獲', 10, 5e6, 'rareFishCatch'], ['巨大魚との格闘', 5, 0, 'fight'], ['漁船大型化', 5, 0, 'boat'], ['幻の魚捕獲', 1, 1e8, 'rareFish', 1000], ['伝説の海洋生物捕獲', 3, 1e9, 'legendFish', 5000]]],
    '牧畜業': [[0, 4, 5], '伝説の牧畜家', [['繁殖成功', 30, 1e6, 'herd'], ['優良品種誕生', 10, 5e6, 'herd'], ['牧場拡大', 10, 0, 'herd'], ['希少動物繁殖', 5, 1e7, 'herd'], ['未知の動物発見', 1, 1e8, 'animal', 500], ['伝説の動物繁殖', 3, 1e9, 'legendAnimal', 5000]]],
    '商人': [[0, 5], '世界一の商人', [['商取引成功', 40, 5e6], ['大規模取引', 15, 5e7], ['航路開拓', 10, 0, 'route'], ['海外進出', 5, 3e8], ['企業買収', 5, 0, 'acquire'], ['国家独占契約', 1, 1e9], ['世界的商業契約', .5, 5e9, 'worldTrade']]],
    '料理人': [[0, 4, 5], '世界一の料理人', [['新料理開発', 30, 0], ['人気料理誕生', 15, 5e6], ['希少食材発見', 10, 1e7], ['国内料理大会', 5, 1e7, 'contest', 300], ['王族への料理提供', 3, 5e7], ['世界料理大会', 5, 1e8, 'worldCook', 1000], ['幻の海の発見', .5, 0, 'allSea']]],
    '医者': [[0, 4, 5], '伝説の医者', [['一般治療', 80, 0, 'patients'], ['重傷患者救命', 30, 1e6, 'patients', 50], ['難病治療', 10, 1e7, 'disease', 200], ['新薬開発', 5, 5e7], ['王族治療', 3, 1e8, 'patients', 500], ['国家規模の疫病終息', 2, 0, 'epidemic', 1000], ['世界的難病克服', 1, 1e9, 'medicalWorld', 5000]]],
    '科学者': [[0], '世界最高の科学者', [['研究発表', 40, 0, 'research'], ['新技術開発', 15, 1e7, 'invention'], ['特許取得', 10, 5e7, 'invention'], ['医療技術開発', 5, 1e8, 'invention'], ['政府研究依頼', 3, 5e8, 'invention'], ['世界的大発明', 2, 1e9, 'bigInvent', 2000], ['歴史的発明', 1, 5e9, 'historicInvent', 5000]]],
    '考古学者': [[0, 5], '歴史の解明者', [['遺跡調査', 30, 0], ['古代文献発見', 20, 0], ['古代文字解読', 10, 0], ['政府からの追跡', 5, 0, 'pursuit']]],
    '航海士': [[0, 5], '世界一の航海士', [['安全航海', 60, 1e6], ['新航路発見', 15, 1e7, 'route'], ['危険海域突破', 10, 0, 'voyage', 300], ['未知の島発見', 5, 5e7, 'voyage'], ['世界的航路開拓', 2, 1e8, 'worldRoute'], ['世界一周', 1, 0, 'circumnavigate', 3000]]],
    '造船職人': [[0, 1], '伝説の船大工', [['船製造', 50, 3e6, 'ships'], ['高性能船製造', 15, 1e7, 'ships'], ['大型船製造', 10, 5e7, 'bigShip'], ['軍艦製造', 5, 1e8, 'bigShip'], ['大海賊の製造依頼', 3, 2e8, 'bigShip'], ['伝説の船製造', 1, 1e9, 'legendShip', 5000]]],
    '鍛冶職人': [[0, 1], '伝説の鍛冶職人', [['粗悪品製造', 50, 0, 'blade0'], ['一般武器製造', 50, 0, 'blade1'], ['業物製造', 40, 0, 'blade2'], ['良業物製造', 35, 0, 'blade3'], ['大業物製造', 30, 0, 'blade4'], ['最上大業物製造', 20, 0, 'blade5'], ['特殊鍛造技術発見', .5, 0, 'smithTech']]],
    '大工': [[1, 0, 4], '伝説の建築家', [['住宅建築', 50, 1e6, 'build'], ['豪邸建築', 20, 5e6, 'build'], ['大型施設建設', 10, 2e7, 'build'], ['王宮建設', 3, 1e8, 'build'], ['都市再建', 2, 5e8, 'build'], ['歴史的建造物完成', .5, 1e9, 'historicBuild', 5000]]],
    '音楽家': [[5, 0], '世界一の音楽家', [['演奏会', 50, 1e6], ['人気楽曲制作', 20, 5e6], ['全国巡業', 10, 2e7], ['王族への演奏', 5, 5e7], ['世界巡業', 3, 1e8, 'tour'], ['世界的名曲誕生', 1, 5e8, 'song', 5000]]],
    '芸術家': [[0, 5], '世界的芸術家', [['作品制作', 50, 0], ['美術展出展', 20, 3e6], ['高額作品売却', 10, 1e7], ['王族からの依頼', 5, 5e7], ['世界美術展受賞', 2, 1e8, 'artPrize'], ['歴史的名作完成', 3, 1e9, 'masterArt', 5000]]],
    '教師': [[0, 5], '伝説の教育者', [['生徒育成', 80, 0, 'students'], ['優秀な生徒発見', 20, 0, 'students', 50], ['学校設立', 5, 0, 'school'], ['天才育成', 3, 0, 'students', 500], ['世界的人物育成', 1, 0, 'students', 2000], ['歴史的英雄育成', .2, 0, 'hero', 10000]]],
    '新聞記者': [[0, 5], '新聞王', [['記事掲載', 60, 1e6], ['スクープ', 20, 1e7, 'scoop'], ['国家の不正発覚', 10, 0, 'scoop', 500], ['世界的報道', 5, 5e7, 'worldScoop'], ['政府機密入手', 2, 0, 'secret', 1000], ['政府機密暴露', 1, 0, 'expose', 5000]]],
    '一般労働者': [[4, 5], '立志伝の人物', [['賞与', 30, 5e5], ['昇給', 20, 0, 'raise'], ['技能習得', 20, 0], ['管理職昇進', 10, 0, 'manager'], ['独立', 5, 0, 'independent'], ['大企業経営者就任', 1, 0, 'executive']]],
    '王国軍': [[1, 2, 5], '王国軍総司令官', [['治安維持', 50, 0, 'peace'], ['海賊討伐', 20, 1e6, 'fight'], ['国境防衛', 10, 0, 'fight'], ['他国との戦争', 5, 0, 'fight', 500], ['王族救出', 2, 1e8, 'fight'], ['国家存亡の戦い', 1, 0, 'defense', 5000]]],
    '世界政府職員': [[0, 5, 1], '最強の諜報員', [['機密情報収集', 30, 0], ['潜入任務', 20, 5e6], ['犯罪組織摘発', 15, 1e7, 'fight'], ['重要人物護衛', 10, 5e7, 'fight'], ['国家機密任務', 5, 1e8, 'fight'], ['世界極秘任務', 1, 5e8, 'secretMission', 5000]]],
    '賞金稼ぎ': [[1, 2, 5], '世界一の賞金稼ぎ', []],
    '傭兵': [[1, 2, 5], '傭兵王', [['護衛任務', 40, 1e6, 'fight'], ['海賊討伐', 20, 5e6, 'fight'], ['紛争参加', 15, 1e7, 'fight'], ['王国軍事依頼', 10, 5e7, 'fight'], ['大規模戦争', 5, 1e8, 'fight'], ['傭兵団設立', 3, 0, 'merc'], ['世界的戦争勝利', 1, 1e9, 'fight']]]
};
function cj(j=p.job) {
    return j === '大商人' ? '商人' : j
}
function jobRecord(j=cj()) {
    p.jobRecords ??= {};
    return p.jobRecords[j] ??= {
        skill: 0,
        years: Math.max(0, titleCareer(p, j) + (j === '商人' ? titleCareer(p, '大商人') : 0) - 1),
        c: {},
        paid: {},
        rank: 0,
        pay: 1
    }
}
function jobTier(v) {
    return v >= 100 ? 6 : v >= 95 ? 5 : v >= 80 ? 4 : v >= 60 ? 3 : v >= 40 ? 2 : v >= 20 ? 1 : 0
}
const jobLevels = ['見習い', '一人前', '熟練', '一流', '達人', '世界最高峰', '極致']
  , jobPay = [1, 1.2, 1.5, 2, 3, 5, 10]
  , kingRanks = ['一般兵', '上級兵', '部隊長', '大隊長', '将軍', '王国軍総司令官']
  , hunterRanks = ['新人賞金稼ぎ', '熟練賞金稼ぎ', '一流賞金稼ぎ', '有名賞金稼ぎ', '世界的賞金稼ぎ', '世界一の賞金稼ぎ'];
const jobOldPay = monthlyPay;
monthlyPay = function() {
    let j = cj()
      , v = jobOldPay();
    if (!careerSpecs[j])
        return v;
    let r = jobRecord(j);
    return Math.round(v * jobPay[jobTier(j === '鍛冶職人' ? p.forge : r.skill)] * r.pay * (j === '王国軍' ? [1, 1.2, 1.5, 2, 3, 5][r.rank] : 1))
}
;
const jobOldRank = currentRank;
currentRank = function() {
    if (p.job === '王国軍')
        return kingRanks[jobRecord().rank];
    if (p.job === '賞金稼ぎ') {
        let r = jobRecord()
          , i = [0, 1e7, 1e8, 5e8, 3e9, 3e9].findLastIndex(n => (r.c.hunted || 0) >= n);
        return hunterRanks[Math.min(i, p.titles?.includes('世界一の賞金稼ぎ') ? 5 : 4)]
    }
    let v = jobOldRank();
    return v === '—' && careerSpecs[cj()] ? jobLevels[jobTier(cj() === '鍛冶職人' ? p.forge : jobRecord().skill)] : v
}
;
const jobWorld = {
    foodWorld: {
        4: 7.5,
        5: 4.5
    },
    food: {
        4: 1.5
    },
    worldTrade: {
        4: 4.5
    },
    epidemic: {
        4: 4.5,
        5: 4.5
    },
    worldRoute: {
        4: 3
    },
    historicBuild: {
        4: 3
    },
    hero: {
        6: 4.5
    },
    expose: {
        0: -4.5,
        6: 4.5
    },
    defense: {
        5: 3
    },
    secretMission: {
        5: 4.5
    }
};
function jobCount(r, k, n=1) {
    r.c[k] = (r.c[k] || 0) + n
}
function jobCombat(r, enemy) {
    let win = roll(eventWinChance(enemy));
    titleBattle(win, enemy);
    battleGrowth(win ? 20 : 0);
    if (win) {
        p.wins++;
        jobCount(r, 'wins');
        grow(1, 2);
        gainFame(10)
    } else {
        p.health = Math.max(1, p.health - rand(10, 35));
        if (p.health < 10 && roll(5))
            die('職務中の戦死')
    }
    return win
}
function jobSuccess(j, r, e) {
    let[name,rate,cash,k,fame] = e
      , sp = careerSpecs[j]
      , tier = jobTier(r.skill)
      , difficulty = rate <= 2 ? 2 : rate <= 10 ? 1 : 0
      , success = [[40, 5, 0], [50, 10, 0], [60, 20, 0], [70, 35, 0], [80, 50, 5], [90, 65, 15], [95, 80, 30]][tier][difficulty];
    if (k === 'expose' && !r.c.secret)
        return;
    if (k?.startsWith('blade')) {
        let g = +k.slice(5)
          , cost = [500, 10000, 50000, 300000, 1000000, 5000000][g];
        if (p.forge < [0, 10, 50, 75, 85, 95][g] || p.pot[0] < [1, 10, 30, 45, 55, 65][g] || p.cash < cost)
            return;
        p.cash -= cost;
        success = smithSuccess(g);
        cash = 50000 * price[g]
    }
    if (['fight', 'defense', 'secretMission'].includes(k)) {
        if (!jobCombat(r, Math.max(100, Math.round(5000 / Math.max(1, rate)))))
            return
    } else if (!roll(clamp(success + (success > 0 && !k?.startsWith('blade') ? (p.pot[sp[0][0]] - 50) * .2 : 0), 0, 100))) {
        log(name + '：失敗');
        return
    }
    if (p.dead)
        return;
    p.cash += cash || 0;
    gainFame(fame || Math.max(1, Math.round(15 / rate)));
    sp[0].forEach(i => grow(i, 1));
    r.skill = Math.min(100, r.skill + .5);
    if (k)
        jobCount(r, k);
    if (k === 'land') {
        let n = Math.min(25, Math.floor(p.cash / 3e6));
        if (n > 0) {
            p.cash -= n * 3e6;
            jobCount(r, 'hectares', n);
            r.pay += n * .02
        }
    }
    if (k === 'herd')
        jobCount(r, 'animals', rand(100, 500));
    if (k === 'fish' || k === 'rareFishCatch')
        jobCount(r, 'catch', rand(100, 500));
    if (k === 'rareFishCatch')
        jobCount(r, 'rareFish');
    if (k === 'boat' && p.cash >= 5e6) {
        p.cash -= 5e6;
        p.ship = true;
        r.pay += .2
    }
    if (k === 'patients')
        jobCount(r, 'treated', rand(100, 500));
    if (k === 'disease')
        jobCount(r, 'treated', 1);
    if (k === 'invention' || k === 'bigInvent' || k === 'historicInvent')
        jobCount(r, 'inventions');
    if (k === 'circumnavigate' || k === 'voyage' || k === 'route' || k === 'worldRoute') {
        if (j === '航海士') {
            r.c.visited ??= [];
            let next = seas.map( (_, i) => i).filter(i => entryAllowed(i) && !r.c.visited.includes(i));
            if (k !== 'circumnavigate' && next.length)
                next = [pick(next)];
            for (let i of next) {
                let cost = seaTravelCost(p.ship ? 10000 : 30000);
                if (p.cash < cost)
                    break;
                payTravel(cost);
                p.sea = i;
                p.location = islands[i];
                p.countries ??= {};
                p.countries[p.location] ??= newCountry(p.location);
                r.c.visited.push(i);
                lifeRecord();
                log(seas[i] + '・' + islands[i] + 'へ旅立った')
            }
        }
    }
    if (k === 'route' || k === 'worldRoute') {
        if (j === '商人') {
            let a = seas.map( (_, i) => i).filter(i => !p.trade.seas.includes(i) && entryAllowed(i));
            if (a.length)
                p.trade.seas.push(pick(a))
        } else
            jobCount(r, 'routes')
    }
    if (['ships', 'bigShip', 'legendShip'].includes(k))
        jobCount(r, 'shipCount', k === 'ships' ? rand(3, 8) : 1);
    if (k?.startsWith('blade')) {
        recordCraft(+k.slice(5));
        jobCount(r, 'blades')
    }
    if (k === 'smithTech')
        p.forge = Math.min(100, p.forge + 10);
    if (k === 'build')
        jobCount(r, 'buildCount', rand(3, 8));
    if (k === 'historicBuild')
        jobCount(r, 'buildCount');
    if (k === 'students')
        jobCount(r, 'educated', rand(50, 150));
    if (k === 'school')
        r.pay += .2;
    if (k === 'raise')
        r.pay = Math.min(3, r.pay * 1.1);
    if (k === 'manager')
        r.pay = Math.max(r.pay, 1.5);
    if (['independent', 'executive'].includes(k) && p.cash >= 1e8 && !tradeCompany()) {
        p.cash -= 1e8;
        p.business.push({
            ...newCompany(),
            cost: 1e8,
            value: 1e8
        })
    }
    if (j === '新聞記者' && k === 'worldScoop' && p.cash >= 1e8 && !r.c.paper) {
        p.cash -= 1e8;
        r.c.paper = 1;
        p.business.push({
            ...newCompany(),
            cost: 1e8,
            value: 1e8
        })
    }
    if (k === 'expose') {
        r.c.secret--;
        addWanted(3e8, '政府機密暴露')
    }
    if (k === 'pursuit' && roll(10))
        p.health = Math.max(1, p.health - 20);
    if (k === 'merc' || j === '傭兵' && r.c.merc)
        jobCount(r, 'crew', rand(50, 150));
    if (k === 'acquire')
        tradeGain(.15);
    if (k === 'allSea' && !p.titles.includes('幻の海の発見者'))
        awardTitle('幻の海の発見者', [0], .1, 1000);
    if (jobWorld[k] && !worldState().seen['職業:' + k]) {
        worldState().seen['職業:' + k] = p.age + 1;
        worldDelta(jobWorld[k])
    }
    log(name + '：成功' + (cash ? '（' + money(cash) + '）' : ''));
}
function jobFinal(j, r) {
    let c = r.c
      , y = r.years
      , s = r.skill
      , f = p.fame
      , a = totalAssets()
      , v = k => c[k] || 0;
    switch (j) {
    case '農家':
        return y >= 30 && s >= 100 && v('hectares') >= 100 && a >= 1e9 && v('foodWorld');
    case '漁師':
        return y >= 25 && s >= 100 && v('rareFish') >= 1 && v('legendFish');
    case '牧畜業':
        return y >= 25 && s >= 100 && v('animals') >= 1000 && v('legendAnimal');
    case '料理人':
        return y >= 20 && s >= 100 && v('worldCook') >= 1 && f >= 5000;
    case '医者':
        return y >= 25 && s >= 100 && v('treated') >= 8000 && v('disease') >= 6 && v('medicalWorld');
    case '科学者':
        return y >= 25 && s >= 100 && p.pot[0] >= 70 && v('bigInvent') >= 2 && v('historicInvent');
    case '航海士':
        return y >= 25 && s >= 100 && v('routes') >= 10 && v('circumnavigate') && seas.every( (_, i) => !entryAllowed(i) || r.c.visited?.includes(i));
    case '造船職人':
        return y >= 25 && s >= 100 && v('shipCount') >= 80 && v('bigShip') >= 6 && v('legendShip');
    case '鍛冶職人':
        return p.forge >= 100 && v('made4') >= 1 && v('made5') >= 1 && f >= 3000;
    case '大工':
        return y >= 30 && s >= 100 && v('buildCount') >= 100 && v('historicBuild');
    case '音楽家':
        return s >= 100 && v('tour') >= 2 && v('song') && f >= 5000;
    case '芸術家':
        return s >= 100 && v('artPrize') >= 1 && v('masterArt') && f >= 5000;
    case '教師':
        return y >= 30 && s >= 100 && v('educated') >= 1000 && v('hero');
    case '新聞記者':
        return s >= 100 && v('paper') && v('worldScoop') >= 3 && f >= 8000;
    case '一般労働者':
        return ['最貧困層', '貧困層', '奴隷'].includes(p.albumBirthClass) && a >= 3e8 && v('executive');
    case '王国軍':
        return r.rank >= 5;
    case '世界政府職員':
        return p.govRank >= 6 && p.techniques?.['六式'] >= 100 && effect(1) >= 25000 && p.haki[0] >= 75 && p.haki[1] >= 75 && v('secretMission') >= 1;
    case '賞金稼ぎ':
        return v('hunted') >= 3e9 && v('topHunt') && f >= 10000;
    case '傭兵':
        return y >= 20 && v('wins') >= 50 && effect(1) >= 30000 && v('crew') >= 1000 && f >= 5000;
    default:
        return false
    }
}
function jobAwardCheck(j, r) {
    let sp = careerSpecs[j];
    if (jobFinal(j, r)) {
        if (j === '医者' || j === '科学者')
            newAward(sp[1]);
        else if (j === '鍛冶職人')
            awardTitle(sp[1], [0, 5], .3, 10000);
        else
            awardTitle(sp[1], sp[0], .5, 10000)
    }
}
function smithSuccess(g) {
    let v = [100, 90, 60, 30, 15, 10][g] * Math.max(1, p.smithNextMultiplier || 1) + (p.oreBonus || 0);
    p.smithNextMultiplier = 1;
    p.oreBonus = 0;
    return clamp(v, 0, 100)
}
function smithAnnual() {
    if (roll(20)) {
        p.smithNextMultiplier = Math.max(p.smithNextMultiplier || 1, 1.5);
        log('希少鉱石を獲得：次回製造成功率1.5倍')
    }
    if (roll(10)) {
        p.forge = Math.min(100, p.forge + 10);
        log('名工の指導：鍛造+10')
    }
    if (roll(15)) {
        p.forge = Math.min(100, p.forge + 5);
        log('名刀修復：鍛造+5')
    }
    if (roll(20)) {
        gainFame(300);
        log('王国からの依頼：名声+300')
    }
    if (roll(10)) {
        p.smithNextMultiplier = Math.max(p.smithNextMultiplier || 1, 2);
        log('伝説の鉱石：次回製造成功率2倍')
    }
    if (roll(5)) {
        p.smithNextMultiplier = Math.max(p.smithNextMultiplier || 1, 2);
        gainFame(1000);
        log('世界的剣豪からの依頼：製造成功率2倍・名声+1000')
    }
}
// Rates, enemy ranges, exact success rewards and failure penalties for CP agents.
const cpMissionSpecs = [{
    id: 'infiltration',
    name: '潜入捜査',
    rate: [40, 40],
    grow: [0],
    haki: [3, 0],
    fame: 50
}, {
    id: 'pirate',
    name: '海賊討伐',
    rate: [30, 30],
    enemy: [[500, 3000], [2000, 8000]],
    grow: [1],
    haki: [0, 3],
    fame: 100,
    hurt: [5, 15]
}, {
    id: 'revolution',
    name: '革命軍との戦闘',
    rate: [10, 20],
    enemy: [[2000, 8000], [5000, 15000]],
    grow: [1],
    six: 3,
    haki: [5, 5],
    fame: 300,
    hurt: [10, 30]
}, {
    id: 'guard',
    name: '天竜人護衛',
    rate: [0, 20],
    enemy: [null, [5000, 20000]],
    haki: [5, 0],
    fame: 500,
    cash: 3e7,
    fameLoss: 500
}, {
    id: 'duel',
    name: '強敵との死闘',
    rate: [5, 10],
    enemy: [[5000, 15000], [15000, 40000]],
    grow: [1],
    haki: [10, 10],
    fame: 1000,
    hurt: [20, 50]
}, {
    id: 'secret',
    name: '極秘任務',
    rate: [0, 10],
    enemy: [null, [20000, 50000]],
    grow: [0, 1],
    fame: 2000,
    cash: 1e8,
    hurt: [10, 30],
    fameLoss: 500
}];
function cpMissionChance(e, rank) {
    if (!e.enemy)
        return clamp(20 + p.pot[0] * .5 + p.haki[0] * .3, 5, 95);
    let range = e.enemy[rank];
    return range ? eventWinChance(rand(...range)) : 0
}
function cpMission(e, rank) {
    if (p.dead || p.prison || p.job !== '世界政府職員' || p.govRank < 5 || !e.rate[rank])
        return false;
    const r = jobRecord('世界政府職員')
      , label = (rank ? 'CP0' : 'CP9') + '：' + e.name;
    let enemy = e.enemy ? rand(...e.enemy[rank]) : null
      , win = roll(enemy === null ? cpMissionChance(e, rank) : eventWinChance(enemy));
    if (enemy !== null) {
        settleTitleBattle();
        titleBattle(win, enemy);
        if (win) {
            p.wins++;
            jobCount(r, 'wins')
        }
    }
    if (win) {
        for (let i of e.grow || [])
            grow(i, 2);
        if (e.six)
            p.techniques['六式'] = Math.min(100, (p.techniques['六式'] || 0) + e.six);
        if (e.haki)
            for (let i = 0; i < 2; i++)
                p.haki[i] = Math.min(100, p.haki[i] + e.haki[i]);
        p.fame += e.fame || 0;
        p.cash += e.cash || 0;
        jobCount(r, 'cp_' + e.id);
        if (e.id === 'secret') {
            jobCount(r, 'secretMission');
            let w = worldState();
            if (!w.seen['職業:secretMission']) {
                w.seen['職業:secretMission'] = p.age + 1;
                worldDelta(jobWorld.secretMission)
            }
        }
        log(label + '：成功' + (enemy === null ? '' : '（敵実効武力 ' + enemy + '）') + (e.cash ? '／報酬 ' + money(e.cash) : ''));
    } else {
        if (e.hurt)
            p.health = Math.max(1, p.health - rand(...e.hurt));
        if (e.fameLoss)
            p.fame = Math.max(0, p.fame - e.fameLoss);
        log(label + '：失敗' + (enemy === null ? '' : '（敵実効武力 ' + enemy + '）'));
    }
    if (enemy !== null)
        settleTitleBattle();
    return win
}
function cpAnnual() {
    if (p.job !== '世界政府職員' || p.govRank < 5)
        return;
    let high = p.govRank >= 6;

    for (let[k,n,ch,v] of [['六式', '六式の基礎訓練', 60, 5], ['六式', '六式の集中訓練', high ? 40 : 30, 10], ['武装色', '武装色特別訓練', high ? 30 : 20, 5], ['見聞色', '見聞色特別訓練', high ? 30 : 20, 5]])
        if (roll(ch)) {
            if (k === '六式')
                p.techniques[k] = Math.min(100, (p.techniques[k] || 0) + v);
            else {
                let i = k === '武装色' ? 1 : 0;
                p.haki[i] = Math.min(100, p.haki[i] + v)
            }
            log(n + '：' + k + '+' + v)
        }
    for (const e of cpMissionSpecs) {
        let rank = high ? 1 : 0;
        if (e.rate[rank] && roll(e.rate[rank]))
            cpMission(e, rank)
    }
}
function jobAnnual() {
    let j = cj()
      , sp = careerSpecs[j];
    if (!sp || p.dead || p.prison)
        return;
    let r = jobRecord(j);
    r.years++;
    let pot = p.pot[sp[0][0]]
      , inc = pot <= 20 ? .5 : pot <= 40 ? 1 : pot <= 60 ? 2 : pot <= 80 ? 3 : pot <= 90 ? 4 : pot < 100 ? 5 : 7;
    r.skill = j === '鍛冶職人' ? p.forge : Math.min(100, r.skill + inc);
    if (j === '鍛冶職人') {
        smithAnnual();
        r.skill = p.forge
    }
    if (j === '世界政府職員')
        cpAnnual();
    let tier = jobTier(r.skill);
    for (let q = 2; q <= Math.min(tier, 5); q++)
        if (!r.paid[q]) {
            r.paid[q] = true;
            awardTitle(jobMidName(j, q), sp[0], [0, 0, .05, .1, .15, .25][q], [0, 0, 100, 300, 1000, 3000][q])
        }
    if (j === '航海士') {
        r.c.visited ??= [];
        if (!r.c.visited.includes(p.sea))
            r.c.visited.push(p.sea)
    }
    if (j === '賞金稼ぎ') {
        for (let i = 0; i < 2 && !p.dead; i++) {
            let bands = [[1e4, 1e6, 25], [1e6, 1e7, 35], [1e7, 1e8, 25], [1e8, 3e8, 10], [3e8, 1e9, 4], [1e9, 3e9, .9], [3e9, 5e9, .1]]
              , b = w(bands.map(x => [x, x[2]]))[0]
              , reward = rand(b[0], b[1]);
            if (jobCombat(r, Math.sqrt(reward / 10))) {
                p.cash += reward;
                jobCount(r, 'hunted', reward);
                if (reward >= 1e9)
                    jobCount(r, 'topHunt');
                gainFame(Math.max(1, Math.round(reward / 1e6)));
                log('賞金首討伐：' + money(reward))
            }
        }
    } else
        for (let e of sp[2])
            if (!p.dead && !(j === '世界政府職員' && p.govRank >= 5 && e[3] === 'secretMission') && roll(e[1])) {
                if (e[3] === 'expose' && !r.c.secret)
                    continue;
                if (e[1] <= 2 || ['expose', 'land', 'executive', 'independent', 'merc'].includes(e[3]))
                    p.pending.push({
                        kind: 'profession',
                        type: 'job:' + j,
                        t: e[0],
                        job: j,
                        event: e
                    });
                else
                    jobSuccess(j, r, e)
            }
    if (!p.dead && j === '王国軍' && r.rank < 5) {
        let n = r.rank + 1
          , t = [[0], [2, 100, 0, 80, 5], [5, 500, 3, 60, 10], [8, 2000, 5, 40, 15], [15, 8000, 10, 20, 25], [25, 20000, 20, 5, 40]][n];
        if (r.years >= t[0] && effect(1) >= t[1] && (r.c.wins || 0) >= t[2] && (n < 5 || p.fame >= 3000) && roll(t[3])) {
            r.rank = n;
            for (let i of [0, 1, 2, 4, 5])
                p.real[i] = Math.round(p.real[i] * (1 + t[4] / 100));
            log('王国軍昇進：' + kingRanks[n])
        }
    }
    if (!p.dead)
        jobAwardCheck(j, r)
}
const jobAssets = totalAssets;
totalAssets = function() {
    return jobAssets() + 3e6 * (p.jobRecords?.['農家']?.c?.hectares || 0)
}
;
function jobRankingValues() {
    let c = (j, k) => p.jobRecords?.[j]?.c?.[k] || 0;
    return [c('農家', 'hectares'), c('漁師', 'catch'), c('牧畜業', 'animals'), p.jobRecords?.['商人'] ? (p.trade?.workers || 0) : 0, c('医者', 'treated'), c('科学者', 'inventions'), (p.glyphs || 0) + (p.roadGlyphs || 0), c('造船職人', 'shipCount'), [2, 3, 4, 5].reduce( (a, n) => a + c('鍛冶職人', 'made' + n), 0), c('教師', 'educated'), c('賞金稼ぎ', 'hunted'), c('傭兵', 'crew')]
}
function jobMidName(j, q) {
    return [, , '熟練の' + j, '一流の' + j, j + 'の達人', '世界最高峰の' + j][q]
}
for (let[j,sp] of Object.entries(careerSpecs)) {
    for (let q = 2; q <= 5; q++) {
        let n = jobMidName(j, q);
        if (!titleCatalog.some(x => x.name === n))
            titleEntry('職業系', n, '職業熟練度' + [0, 0, 40, 60, 80, 95][q], x => x.titles?.includes(n))
    }
    let t = titleCatalog.find(x => x.name === sp[1]);
    if (!t)
        titleEntry('職業系', sp[1], '職業の最高実績を達成', x => x.titles?.includes(sp[1]));
    else {
        t.test = x => x.titles?.includes(sp[1]);
        t.condition = '職業の最高実績を達成'
    }
}
titleEntry('職業系', '幻の海の発見者', '幻の海を発見', x => x.titles?.includes('幻の海の発見者'));
const jobPrevDecision = professionDecision;
professionDecision = function(k) {
    let e = p.pending[0];
    if (!e?.type?.startsWith('job:'))
        return jobPrevDecision(k);
    p.pending.shift();
    if (k !== 'skip' && cj() === e.job && !p.dead) {
        let r = jobRecord(e.job);
        if (e.event[3] === 'expose' && k === 'sell' && r.c.secret) {
            p.cash += 1e8;
            r.c.secret--;
            log('機密を売却した')
        } else if (k !== 'hide') {
            jobSuccess(e.job, r, e.event);
            jobAwardCheck(e.job, r)
        }
    }
    save();
    render()
}
;
const jobPrevAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    jobPrevAdvance();
    if (p.year !== y && !p.dead) {
        jobAnnual();
        save();
        render()
    }
}
;
const jobCountLabels = {
    hectares: '農地（ha）',
    catch: '漁獲実績',
    animals: '家畜数',
    treated: '治療人数',
    disease: '難病治療',
    inventions: '発明数',
    routes: '新航路',
    shipCount: '造船数',
    made4: '大業物製造',
    made5: '最上大業物製造',
    buildCount: '建築件数',
    educated: '教育人数',
    worldScoop: '世界的スクープ',
    hunted: '獲得懸賞金',
    crew: '傭兵団規模',
    wins: '職務戦闘勝利',
    secretMission: '極秘任務成功',
    cp_infiltration: '潜入捜査成功',
    cp_pirate: '海賊討伐成功',
    cp_revolution: '革命軍戦闘勝利',
    cp_guard: '天竜人護衛成功',
    cp_duel: '強敵との死闘勝利',
    cp_secret: 'CP極秘任務成功'
};
function jobRecordText(r) {
    return Object.entries(r.c).filter( ([k,v]) => jobCountLabels[k] && typeof v === 'number' && v > 0).map( ([k,v]) => jobCountLabels[k] + ' ' + (k === 'hunted' ? money(v) : v.toLocaleString('ja-JP'))).join('／')
}
const jobOldSummary = lifeSummary;
lifeSummary = function() {
    let x = jobOldSummary();
    for (let[j,r] of Object.entries(p.jobRecords || {})) {
        let t = jobRecordText(r);
        if (t)
            x.feats.push(j + '：' + t);
        if (p.titles?.includes(careerSpecs[j]?.[1]) && !x.story.includes(careerSpecs[j][1]))
            x.story += ' ' + careerSpecs[j][1] + 'として歴史に名を残した。'
    }
    return x
}
;
const jobPrevRender = render;
render = function() {
    jobPrevRender();
    if (!p)
        return;
    let app = $('app')
      , profile = app.querySelector('.profile')
      , e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (profile && Object.keys(p.jobRecords || {}).length) {
        let d = document.createElement('details');
        d.className = 'world-panel';
        d.innerHTML = '<summary>職業実績</summary>' + Object.entries(p.jobRecords).map( ([j,r]) => '<p>' + esc(j) + '｜' + r.years + '年｜' + jobLevels[jobTier(j === '鍛冶職人' ? p.forge : r.skill)] + '｜' + esc(careerSpecs[j]?.[1] || '') + ' ' + (p.titles?.includes(careerSpecs[j]?.[1]) ? '達成' : '') + (jobRecordText(r) ? '<br>' + esc(jobRecordText(r)) : '') + '</p>').join('');
        profile.after(d)
    }
    if (sec && e?.type?.startsWith('job:') && !p.dead) {
        let opts = e.event[3] === 'expose' ? [['暴露する', 'accept'], ['売却する', 'sell'], ['隠蔽する', 'hide']] : [['挑戦する', 'accept'], ['見送る', 'skip']];
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + opts.map(x => btn(x[0], "professionDecision('" + x[1] + "')")).join('') + '</div>'
    }
}
;

const balanceRender = render;
render = function() {
    balanceRender();
    let e = p?.pending?.[0];
    if (e?.kind === 'career' && e.type === 'mentor' && !p.dead) {
        let grid = $('app').querySelector('.notice .grid');
        if (grid) {
            let d = document.createElement('div');
            d.innerHTML = btn('本業を続けながら鍛造を学ぶ', "careerDecision('learnSmith')");
            grid.appendChild(d)
        }
    }
}
;
const adjustedTitleDescriptions = {
    "世界一の剣豪": "潜在武力70・実効武力20万・剣士極致・武装色90・50勝・決戦勝利",
    "世界最強の生物": "実効武力65万・75勝",
    "黒刀を生み出した者": "武装色100・剣士極致・潜在武力と精神65・刀10年30戦・愛着90・黒刀化",
    "世界の王": "五老星5年以上・名声1万・欠員時昇進",
    "世界最高の科学者": "科学者25年・潜在知力70・歴史的発明成功（または職業最高実績）",
    "伝説の鍛冶職人": "鍛造100・大業物1本・最上大業物1本・名声3000",
    "伝説の漁師": "漁師25年・熟練100・幻の魚1回・伝説の海洋生物捕獲",
    "伝説の牧畜家": "牧畜25年・熟練100・家畜1000頭・伝説の動物繁殖",
    "世界一の料理人": "料理人20年・熟練100・世界料理大会優勝1回・名声5000",
    "世界的芸術家": "熟練100・世界美術展受賞1回・歴史的名作完成・名声5000",
    "立志伝の人物": "貧困層以下から総資産3億・大企業経営者就任",
    "最強の諜報員": "CP0・六式極致・実効武力2.5万・見聞色と武装色75・極秘任務1回",
    "世界一の賞金稼ぎ": "累計獲得懸賞金30億・10億以上の賞金首討伐・名声1万"
};
Object.assign(adjustedTitleDescriptions, {
    '伝説の医者': '医者25年・潜在知力75・世界的難病治療成功（または職業最高実績）',
    '伝説の船大工': '造船25年・熟練100・造船80隻・大型船6隻・伝説の船製造',
    '世界一の音楽家': '熟練100・世界巡業2回・世界的名曲・名声5000',
    '新聞王': '熟練100・新聞社・世界的報道3回・名声8000',
    '時代を変えた者': '異なる世界級最高位称号2種類（一般職の中間称号は除外）',
    '歴史に刻まれし者': '異なる世界級最高位称号3種類（一般職の中間称号は除外）'
});
for (const t of titleCatalog)
    if (adjustedTitleDescriptions[t.name])
        t.condition = adjustedTitleDescriptions[t.name];

// Display-only title prestige; never used by game logic or stored saves.
const titleStarGroups = Object.freeze({
    5: '海賊王、世界の王、世界の解放者、歴史に刻まれし者'.split('、'),
    4: '元帥、神の騎士団団長、五老星、革命軍総司令官、世界一の剣豪、世界最強の生物、伝説の覇王、世界一の商人、伝説の医者、世界最高の科学者、伝説の鍛冶職人、歴史の解明者、時代を変えた者、農業王、伝説の漁師、伝説の牧畜家、世界一の料理人、世界一の航海士、伝説の船大工、伝説の建築家、世界一の音楽家、世界的芸術家、伝説の教育者、新聞王、最強の諜報員、世界一の賞金稼ぎ、傭兵王'.split('、'),
    3: '七武海、四皇、伝説の大海賊、大将、サイファーポール0、天竜人、神の騎士団、建国者、革命軍隊長、革命軍参謀総長、解放の英雄、不敗の将、覇王、大富豪、経済界の支配者、黒刀を生み出した者、伝説の航海士、成り上がり、奇跡の人生、王国軍総司令官、幻の海の発見者'.split('、'),
    2: '海賊船長、有名海賊、大海賊、超新星、少佐、中佐、大佐、准将、少将、中将、サイファーポール9、上級貴族、王族、革命軍幹部補佐、革命軍幹部、歴戦の戦士、伝説の戦士、伝説の狙撃手、月夜の戦士、幻獣種の能力者、自然系の能力者、覚醒者、王の資質を持つ者、億万長者、大企業経営者、一流の医者、名工、黒刀の所有者、一流の考古学者、不死身、一族の繁栄、大航海者、反逆者、生まれながらの天才、奇跡の血統、立志伝の人物'.split('、')
});
const titleStarMap = new Map(Object.entries(titleStarGroups).flatMap( ([k,v]) => v.map(n => [n, +k])));
function titleStars(n) {
    return titleStarMap.get(n) || (n.startsWith('世界最高峰の') ? 2 : 1)
}
function titleStarText(n) {
    return '★'.repeat(titleStars(n))
}
function titleStarColor(n) {
    return ['', '#b9c4cf', '#78b6ff', '#cc9cff', '#ff9292', '#ffd479'][titleStars(n)]
}
function prestigeSort(names) {
    return names.slice().sort( (a, b) => titleStars(b) - titleStars(a))
}
function titleStarsHTML(n) {
    return '<span class="title-stars star-' + titleStars(n) + '" aria-label="' + titleStars(n) + ' / 5">' + titleStarText(n) + '</span>'
}

// Slave liberation: one annual roll and one pending stage per year, persisted per life.
titleEntry('革命軍系', '革命軍創設者', '奴隷から革命軍の設立に成功', x => x.slaveFounder === true);
titleStarMap.set('革命軍創設者', 4);
function slaveState() {
    return p.slaveLiberation ??= {
        trust: 0,
        stage: 0,
        lastYear: null
    }
}
function slaveAnnual() {
    if (!p || p.dead)
        return;
    if (p.c !== '奴隷') {
        delete p.slaveLiberation;
        return
    }
    let q = slaveState();
    if (q.lastYear === p.year)
        return;
    q.lastYear = p.year;
    p.pot[5] = Math.min(100, p.pot[5] + rand(1, 3));
    if (p.pot[5] < 90 || p.prison || p.pending.some(e => e.kind === 'slaveLiberation'))
        return;
    let type = null;
    if (q.stage === 0) {
        if (roll(12))
            type = 'desire'
    } else if (q.stage === 2) {
        if (roll(12))
            type = 'uprising'
    } else if (q.stage === 3) {
        if (roll(20))
            type = 'final'
    } else {
        if (q.trust < 100 && roll(16))
            p.pending.push({
                kind: 'slaveLiberation',
                type: 'trust',
                t: slaveEventNames.trust
            });
        if (q.trust >= 60 && roll(12))
            type = 'plan';
    }
    if (type)
        p.pending.push({
            kind: 'slaveLiberation',
            type,
            t: slaveEventNames[type]
        });
}
const slaveEventNames = {
    desire: '自由への渇望',
    trust: '仲間の奴隷からの信頼',
    plan: '反乱計画の立案',
    uprising: '奴隷たちの蜂起',
    final: '自由を懸けた決戦'
};
function slaveChance(mode) {
    return Math.min(95, ({
        small: 50,
        large: 30,
        found: 10
    })[mode] + [0, 1, 5].reduce( (n, i) => {
        let v = effect(i);
        return n + (v >= 10000 ? 20 : v >= 3000 ? 15 : v >= 1000 ? 10 : v >= 500 ? 5 : 0)
    }
    , 0))
}
function slaveDecision(k) {
    let e = p?.pending[0];
    if (!e || e.kind !== 'slaveLiberation' || p.dead)
        return;
    let q = slaveState();
    p.pending.shift();
    if (p.c !== '奴隷') {
        save();
        render();
        return
    }
    if (k === 'skip') {
        if (e.type === 'plan' || e.type === 'uprising' || e.type === 'final')
            q.stage = 1;
        save();
        render();
        return
    }
    if (e.type === 'desire' && k === 'accept') {
        q.stage = 1;
        log('自由への渇望：自由を求める決意をした')
    }
    if (e.type === 'trust' && k === 'accept' && q.trust < 100) {
        q.trust = Math.min(100, q.trust + 20);
        log('仲間の奴隷からの信頼：信頼値 ' + q.trust);
        if (roll(q.trust * .3)) {
            let r = rand(1, 100);
            if (r <= 50)
                log('反乱計画が発覚：疑いをかけられた');
            else if (r <= 80) {
                q.trust = Math.max(0, q.trust - 20);
                log('反乱計画が発覚：拘束された')
            } else if (r <= 95) {
                q.trust = Math.max(0, q.trust - 40);
                p.health = Math.max(1, p.health - 20);
                log('反乱計画が発覚：拷問を受けた')
            } else
                die('反乱計画の発覚による処刑')
        }
    }
    if (e.type === 'plan' && k === 'accept' && q.trust >= 60) {
        q.stage = 2;
        log('反乱計画を立案した')
    }
    if (e.type === 'uprising' && k === 'accept' && q.trust >= 60) {
        q.stage = 3;
        log('奴隷たちが蜂起した')
    }
    if (e.type === 'final' && ({
        small: 60,
        large: 80,
        found: 100
    })[k] && q.trust >= ({
        small: 60,
        large: 80,
        found: 100
    })[k]) {
        if (roll(slaveChance(k))) {
            let r = rand(1, 100)
              , n = k === 'small' ? rand(10, 99) : k === 'large' ? rand(100, 999) : r <= 30 ? rand(10, 99) : r <= 70 ? rand(100, 999) : r <= 95 ? rand(1000, 4999) : rand(5000, 9999);
            p.c = '一般市民';
            p.freedSlave = true;
            p.job = k === 'found' ? '革命軍' : '無職';
            if (k === 'found') {
                routeState();
                p.slaveFounder = true;
                p.titles ??= [];
                if (!p.titles.includes('革命軍創設者'))
                    p.titles.push('革命軍創設者');
                recordLiberation(n);
                recruitSupport(n);
                log('革命軍を設立した')
            } else {
                p.slaveFreed = (p.slaveFreed || 0) + n;
                log('奴隷 ' + n.toLocaleString() + '人を解放し自由を獲得した')
            }
            delete p.slaveLiberation;
        } else {
            let r = rand(1, 100)
              , a = k === 'small' ? 70 : k === 'large' ? 50 : 30
              , b = k === 'small' ? 95 : k === 'large' ? 90 : 80;
            q.stage = 1;
            if (r <= a) {
                q.trust = Math.max(0, q.trust - 20);
                log('反乱に失敗した')
            } else if (r <= b) {
                q.trust = Math.max(0, q.trust - 40);
                p.health = Math.max(1, p.health - 40);
                log('反乱に失敗し重傷を負った')
            } else
                die('奴隷反乱失敗による処刑')
        }
    }
    save();
    render();
}
const slaveSave = save;
save = function(n) {
    if (p && p.c !== '奴隷') {
        delete p.slaveLiberation;
        p.pending = p.pending.filter(e => e.kind !== 'slaveLiberation')
    }
    return slaveSave(n)
}
;
const slaveAdvance = advance;
advance = function() {
    if (!p || p.dead || p.pending.length)
        return;
    let y = p.year;
    slaveAdvance();
    if (p.year !== y && !p.dead) {
        slaveAnnual();
        save();
        render()
    }
}
;
const slaveResolve = resolve;
resolve = function(yes) {
    if (p?.pending[0]?.kind === 'slaveLiberation') {
        let e = p.pending[0];
        if (e.type === 'final') {
            stopAuto('重要な選択のため停止しました');
            render();
            return
        }
        slaveDecision(yes ? 'accept' : 'skip');
        return
    }
    return slaveResolve(yes)
}
;
const slaveFullDecision = fullDecision;
fullDecision = function() {
    let e = p?.pending[0];
    if (e?.kind === 'slaveLiberation') {
        stopAuto('重要な選択のため停止しました');
        render();
        return
    }
    return slaveFullDecision()
}
;
const slaveAuto = autoTick;
autoTick = function() {
    if (p?.pending[0]?.kind === 'slaveLiberation') {
        stopAuto('重要な選択のため停止しました');
        render();
        return
    }
    slaveAuto()
}
;
const slaveRender = render;
render = function() {
    slaveRender();
    if (!p || p.dead)
        return;
    let app = $('app')
      , e = p.pending[0]
      , sec = app.querySelector('.notice');
    if (p.c === '奴隷' && p.pot[5] >= 90) {
        let d = document.createElement('p');
        d.className = 'ability-status';
        d.textContent = '奴隷解放編：信頼値 ' + (p.slaveLiberation?.trust || 0) + ' / 100';
        app.querySelector('.profile')?.appendChild(d)
    }
    if (sec && e?.kind === 'slaveLiberation') {
        let q = slaveState()
          , opts = e.type === 'final' ? [['小規模反乱', 'small', 60], ['大規模反乱', 'large', 80], ['革命軍設立', 'found', 100]].filter(x => q.trust >= x[2]).map(x => [x[0] + '（' + slaveChance(x[1]) + '%）', x[1]]) : [['進める', 'accept']];
        opts.push(['機会を待つ', 'skip']);
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><p>信頼値 ' + q.trust + ' / 100</p><div class="grid">' + opts.map(x => btn(x[0], "slaveDecision('" + x[1] + "')")).join('') + '</div>'
    }
}
;

const dEvents = [['will', '受け継がれる意思', 10, [5], 5, 1.3, 0], ['era', '時代のうねり', 18, [0, 1, 5], 10, 1.5, 1000], ['dream', '人の夢', 15, [0, 1, 2, 3, 4, 5], 10, 1.5, 0]];
function dAnnual() {
    if (!p.rare || p.dead || p.prison)
        return;
    p.dDone ??= {};
    p.dOffered ??= {};
    for (const [k,n,a] of dEvents)
        if (p.age >= a && !p.dDone[k] && !p.dOffered[k] && !p.pending.some(e => e.kind === 'dEvent' && e.type === k) && roll(10)) {
            p.dOffered[k] = true;
            p.pending.push({
                kind: 'dEvent',
                type: k,
                t: n
            })
        }
}
function dDecision(accept) {
    let e = p.pending[0];
    if (e?.kind !== 'dEvent')
        return;
    p.pending.shift();
    p.dDone ??= {};
    let d = dEvents.find(d => d[0] === e.type);
    if (accept && p.rare && d && p.age >= d[2] && !p.dDone[d[0]]) {
        p.dDone[d[0]] = true;
        for (let i of d[3]) {
            p.pot[i] = Math.min(100, p.pot[i] + d[4]);
            p.real[i] = Math.round(p.real[i] * d[5])
        }
        gainFame(d[6]);
        log(d[1]);
        if (dEvents.every(d => p.dDone[d[0]])) {
            p.titles ??= [];
            if (!p.titles.includes('Dの意思'))
                p.titles.push('Dの意思')
        }
    }
    save();
    render()
}
const dAdv = advance;
advance = function() {
    clearLiberatedCountryCrisis();
    let y = p?.year;
    dAdv();
    if (p && p.year !== y && !p.dead) {
        dAnnual();
        save();
        render()
    }
}
;
titleEntry('人生・特殊経歴系', 'Dの意思', 'Dの一族の専用イベント3種達成', x => !!x.titles?.includes('Dの意思'));
titleStarMap.set('Dの意思', 5);

function auraMigration() {
    if (!p?.aura || p.auraEventSchema)
        return;
    let logs = p.logs || [];
    let count = t => logs.filter(l => l.t === '覇王色：' + t + '：実行した').length;
    p.auraWakeDone ??= count('王の資質に目覚める') > 0 && auraStage() > 0;
    p.auraMentorDone ??= count('伝説的な師匠との出会い') > 0;
    p.auraPotentialCount ??= Math.min(3, count('眠れる才能の覚醒'));
    p.auraEventSchema = 1
}
const youthRules = [['早熟の才', 2, 2, '30歳以下で対象実績1種類'], ['若き英雄', 3, 3, '20歳以下で対象実績1種類'], ['時代の寵児', 4, 5, '40歳以下で対象実績2系統または世界最高水準実績1種類'], ['世紀の天才', 5, 8, '40歳以下で最上位実績']];
const youthGroups = [['四皇', '海賊王'], ['大将', '元帥', '海軍元帥'], ['神の騎士団', '神の騎士団団長', '五老星', '世界の王'], ['サイファーポール0', '最強の諜報員'], ['革命軍隊長', '革命軍軍隊長', '革命軍参謀総長', '革命軍総司令官', '世界の解放者'], ['世界一の剣豪'], ['世界最強の生物'], ...['世界一の商人', '世界最高の科学者', '伝説の医者', '伝説の鍛冶職人', '歴史の解明者', '農業王', '伝説の漁師', '伝説の牧畜家', '世界一の料理人', '世界一の航海士', '伝説の船大工', '伝説の建築家', '世界一の音楽家', '世界的芸術家', '伝説の教育者', '新聞王', '世界一の賞金稼ぎ', '傭兵王', '王国軍総司令官'].map(n => [n])];
const youthRelevant = titleCatalog.filter(t => youthGroups.some(g => g.includes(t.name)));
const baseRarityScore = lifeRarityScore;
function youthCheck() {
    if (!p || p.age > 40 || p.dead)
        return;
    let seen = p.earlyGroups ??= {};
    for (let t of youthRelevant) {
        if (!seen[t.name] && (p.titles?.includes(t.name) || t.test?.(p)))
            seen[t.name] = true
    }
    let n = youthGroups.filter(g => g.some(t => seen[t])).length;
    if (!n)
        return;
    let v = baseRarityScore(p)
      , ok = [p.age <= 30, p.age <= 20, p.age <= 40 && (n >= 2 || v.world >= 1), p.age <= 40 && v.top];
    p.titles ??= [];
    for (let i = 0; i < 4; i++)
        if (ok[i] && !p.titles.includes(youthRules[i][0])) {
            p.titles.push(youthRules[i][0]);
            log('称号獲得：' + youthRules[i][0])
        }
}
lifeRarityScore = function(x) {
    let v = baseRarityScore(x)
      , b = Math.max(0, ...youthRules.filter(t => x.titles?.includes(t[0])).map(t => t[2])) + (x.titles?.includes('Dの意思') ? 5 : 0);
    return {
        ...v,
        achievement: v.achievement + b,
        score: v.score + b
    }
}
;
for (let[name,star,bonus,condition] of youthRules) {
    titleEntry('人生・特殊経歴系', name, condition, x => !!x.titles?.includes(name));
    titleStarMap.set(name, star)
}
// Existing album records keep their IDs; additional aura display titles are integrated as distinct entries.
for (let[name,star,condition] of [['選ばれし者', 2, '覇王色覚醒'], ['王者の器', 3, '覇王色第3段階以上']])
    if (!titleCatalog.some(t => t.name === name)) {
        titleEntry('特殊能力系', name, condition, x => x.auraTitles?.includes(name) || x.auraPeak >= (name === '選ばれし者' ? 1 : 3));
        titleStarMap.set(name, star)
    }
titleStarMap.set('王の資質を持つ者', 1);
titleStarMap.set('覇王', 4);
titleStarMap.set('伝説の覇王', 5);
function clearInvalidV80Events() {
    if (!p?.pending)
        return;
    clearLiberatedCountryCrisis();
    p.pending = p.pending.filter(e => !(p.job === '海軍' && e.kind === 'career' && (e.type === 'guard' || e.type === 'offer' && e.offer === '海軍')) && !(isAmazonLily() && (e.kind === 'familyLife' && ['date', 'wedding', 'baby'].includes(e.type) || e.kind === 'royal' && e.type === 'marriage' || e.kind === 'lifeChoice' && e.type === 'familyFuture')));
}
const v80Advance = advance;
advance = function() {
    clearInvalidV80Events();
    v80Advance();
    clearInvalidV80Events()
}
;
const finalSave = save;
save = function(n) {
    if (p) {
        clearInvalidV80Events();
        auraMigration();
        youthCheck()
    }
    return finalSave(n)
}
;
const finalRender = render;
render = function() {
    clearInvalidV80Events();
    finalRender();
    let e = p?.pending?.[0]
      , sec = $('app')?.querySelector('.notice');
    if (sec && e?.kind === 'dEvent' && !p.dead)
        sec.innerHTML = '<h2>' + esc(e.t) + '</h2><div class="grid">' + btn('実行する', 'dDecision(true)') + btn('見送る', 'dDecision(false)') + '</div>'
}
;
const finalResolve = resolve;
resolve = function(yes) {
    if (p?.pending?.[0]?.kind === 'dEvent')
        return dDecision(yes);
    return finalResolve(yes)
}
;
const finalFull = fullDecision;
fullDecision = function() {
    if (p?.pending?.[0]?.kind === 'dEvent')
        return dDecision(true);
    return finalFull()
}
;
home();
