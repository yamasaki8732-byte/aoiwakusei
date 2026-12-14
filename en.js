// Presentation-only localization. The simulation, saved strings, option values and title IDs remain Japanese.
(function(){
const pairs=`
Dの意思|Will of D
受け継がれる意思|Inherited Will
時代のうねり|The Tide of the Era
人の夢|People's Dreams
早熟の才|Early Talent
若き英雄|Young Hero
時代の寵児|Child of the Era
世紀の天才|Genius of the Century
Dの一族の専用イベント3種達成|Complete all three Will of D events
30歳以下で対象実績1種類|One qualifying achievement by age 30
20歳以下で対象実績1種類|One qualifying achievement by age 20
40歳以下で対象実績2系統または世界最高水準実績1種類|Two categories or one world-class achievement by age 40
40歳以下で最上位実績|A highest-tier achievement by age 40
選ばれし者|The Chosen One
王者の器|A King's Potential
覇王色覚醒|Awaken Conqueror's Haki
覇王色第3段階以上|Conqueror's Haki stage 3 or higher

同僚の海兵と交流する|Interact with fellow Marines
同僚の海兵と交流した|Interacted with fellow Marines
社会階級昇格：条件不足（納税後総資産10億ベリー・名声1000が必要）|Promotion requirements not met (1 billion berries in assets after tax and 1,000 fame required)
社会階級昇格：今回の抽選は見送り、翌年再判定可能|Promotion draw unsuccessful; eligible to try again next year
革命軍創設者|Founder of the Revolutionary Army
奴隷から革命軍の設立に成功|Successfully establish a revolutionary army from slavery
自由への渇望|Longing for freedom
仲間の奴隷からの信頼|Trust of fellow slaves
反乱計画の立案|Planning a rebellion
奴隷たちの蜂起|Slave uprising
自由を懸けた決戦|Battle for freedom
奴隷解放編|Liberation arc
信頼値|Trust
小規模反乱|Small rebellion
大規模反乱|Large rebellion
革命軍設立|Found the Revolutionary Army
革命軍との接触を試みたが、接触できなかった。|Tried to contact the Revolutionary Army but could not reach them.
機会を待つ|Wait for an opportunity
進める|Proceed
反乱計画が発覚|Rebellion plot discovered
革命軍を設立した|Founded the Revolutionary Army
反乱に失敗した|Rebellion failed
反乱に失敗し重傷を負った|Rebellion failed; severely injured

青い星のあなた|Your Life on the Blue Planet
航海・成長・世代交代|Voyage, growth and generations
記録帳|Records
次の人生へ|Next Life
起動中…|Loading…
新しい人生|New life
海円暦1441〜1541年。どの島に、どんな家族のもとに生まれるかは運命次第。|Born between Sea Calendar 1441 and 1541. Fate determines your island and family.
ランダム出生|Random birth
保存された人生|Saved lives
再開|Resume
まだ記録がありません。|No saved lives yet.
ゲームについて|About the game
数値ベースの非公式ファン制作人生シミュレーション。原作・権利者との関係はありません。セーブ・称号図鑑・ランキングはこのブラウザ内の個人記録です。別端末や別ブラウザに自動同期されず、ブラウザのデータ削除で記録が消えます。|Unofficial fan-made life simulation. Not affiliated with the original work or its rights holders. Saves, titles and rankings are stored in this browser only; clearing browser data deletes them.
非公式ファン制作・個人記録はブラウザ内保存|Unofficial fan project; records stored locally
称号図鑑|Title collection
歴代人物ランキング|Personal Hall of Fame
ランキングを開く|Open rankings
戻る|Back
取得済み|Unlocked
人生終了時に登録・端末内TOP10|Recorded at life end · local top 10
人生の希少度|Life rarity
一般的な人生|An ordinary life
身近な人々と日々を重ねた人生です。|A life shared with those close to you.
日々の積み重ねが実を結んだ人生です。|A lifetime of effort bore fruit.
自分の道を切り開いた人生です。|You forged your own path.
個性と経験に彩られた人生です。|A life rich in character and experience.
周囲に名を残した特別な人生です。|An exceptional life remembered by others.
多くの人に知られる傑出した人物です。|An outstanding figure known by many.
世界に名を残す英雄級の人生です。|A heroic life remembered across the world.
時代を代表する英雄級の人物です。|A hero who defined an era.
世界の歴史に名を刻む伝説級の人物です。|A legend immortalized in world history.
時代を変えるほどの伝説的な人生です。|A legendary life that changed an era.
割合は自動進行1万人を参考にした目安です。EXは複数の世界級功績も必要です。|Percentiles are estimates from 10,000 automated lives. EX also requires multiple world-class achievements.
ランク| Rank
人生の終幕|End of life
結果画像を保存・共有|Save / share result image
結果画像付きで引用ポスト|Quote post with result image
Xで結果を投稿|Post result on X
結果共有|Share result
人生結果の画像|Life result image
人生結果|Life result
画像を保存して引用投稿へ|Save image and open original post
引用元URL付き投稿文を開く|Open draft with original post link
画像を保存|Save image
画像付きで共有|Share with image
共有用画像を保存|Save image for sharing
Xで投稿文を開く|Open X draft
閉じる|Close
画像を保存して元の投稿を開きます。Xで引用を選び、画像を添付してください。|Save the image and open the original post. Select Quote on X and attach the image.
画像を保存、または共有メニューからXなどへ送れます。|Save the image or use your device sharing menu.
Xの投稿画面に画像が自動添付されない場合は、保存した画像を添付してください。|If X does not attach the image automatically, attach the saved image.
元の投稿でリポスト → 引用を選び、保存した画像を添付してください。|On the original post, choose Repost → Quote and attach the saved image.
あなたはどんな人生を歩む？|What life will you live?
人生年表|Life timeline
人生イベント|Life event
人生の転機|Turning point
どう行動する？|What will you do?
対応する|Respond
見送る|Skip
次の年へ進む|Advance one year
次の年へ|Next year
自動進行開始|Start auto-play
自動進行中|Auto-play running
自動進行|Auto-play
一時停止|Pause
年単位|Yearly
進行速度|Speed
イベント処理|Event handling
全イベントで停止|Pause at every event
重要な転機のみ停止|Pause at major events
全自動（すべて選択）|Fully automatic
手動進行中|Manual play
手動セーブ|Save manually
自動保存|Auto-save
利用可能|Available
利用不可|Unavailable
保存と仕様|Saving and game notes
保存しました|Saved
保存できませんでした|Could not save
名前|Name
海円暦|Sea Calendar
人間換算|Human-equivalent age
出生記録|Birth record
出生地|Birthplace
出生事情|Birth circumstances
出生|Birth
平均寿命|Life expectancy
種族|Race
男性|Male
女性|Female
家族|Family
両親の職|Parents' occupations
両親|Both parents
父子家庭|Single father
母子家庭|Single mother
祖父母|Grandparents
孤児院|Orphanage
孤児|Orphan
養子|Adopted child
捨て子|Abandoned child
山賊|Bandits
野生動物|Wild animals
師匠|Mentor
研究施設|Research facility
通常出生|Ordinary birth
多胎児|Multiple birth
王族の隠し子|Secret royal child
貴族の隠し子|Secret noble child
大海賊の子|Child of a great pirate
戦争難民|War refugee
人体改造|Human experimentation
遺伝子操作|Genetic modification
複製体|Clone
生来の天才|Born genius
Dの一族|Clan of D.
人間族|Human
古代巨人族|Ancient Giant
巨人族|Giant
半魚人|Half Fish-Man
魚人族|Fish-Man
半人魚|Half Merfolk
人魚族|Merfolk
ミンク|Mink
トンタッタ|Tontatta
ルナーリア族|Lunarian
バッカニア族|Buccaneer
空島人|Sky Islander
ウォータン|Wotan
手足長族|Longlimb
手長族|Longarm
足長族|Longleg
首長族|Longneck
三つ目族|Three-Eye Tribe
その他の混血種族|Other mixed heritage
一般市民|Commoner
最貧困層|Destitute
貧困層|Poor
裕福層|Wealthy
大富豪|Tycoon
被差別民|Discriminated class
奴隷|Slave
下級貴族|Lower noble
上級貴族|High noble
王族|Royalty
天竜人|Celestial Dragon
最高貴族|Celestial Dragon
無職|Unemployed
農家|Farmer
漁師|Fisher
牧畜業|Rancher
大商人|Great merchant
商人|Merchant
料理人|Cook
医者|Doctor
科学者|Scientist
考古学者|Archaeologist
航海士|Navigator
造船職人|Shipwright
鍛冶職人|Blacksmith
大工|Carpenter
音楽家|Musician
芸術家|Artist
教師|Teacher
新聞記者|Reporter
一般労働者|Laborer
王国軍|Royal Army
世界政府職員|World Government officer
賞金稼ぎ|Bounty hunter
傭兵|Mercenary
海賊|Pirate
革命軍|Revolutionary Army
海軍|Marine
イーストブルー|East Blue
ウエストブルー|West Blue
ノースブルー|North Blue
サウスブルー|South Blue
グランドライン|Grand Line
新世界|New World
空島|Sky Island
魚人島|Fish-Man Island
聖地マリージョア|Holy Land Mary Geoise
凪海|Calm Belt
ゴア王国|Goa Kingdom
オハラ|Ohara
フレバンス王国|Flevance
ソルベ王国|Sorbet Kingdom
ウォーターセブン|Water Seven
ドレスローザ王国|Dressrosa
スカイピア|Skypiea
リュウグウ王国|Ryugu Kingdom
マリージョア|Mary Geoise
アマゾン・リリー|Amazon Lily
知力|Intelligence
実効武力|Effective combat
武力|Combat
生命力|Vitality
運|Luck
健康|Health
精神|Spirit
体調|Condition
装備|Equipment
未装備|Unequipped
粗悪品|Poor quality
一般武器|Common weapon
最上大業物|Supreme Grade
大業物|Great Grade
良業物|Skillful Grade
業物|Grade
黒刀|Black blade
所持金|Cash
総資産|Total assets
最高総資産|Peak total assets
最高資産|Peak wealth
最高所持金|Peak cash
最終所持金|Final cash
最高懸賞金|Highest bounty
懸賞金|Bounty
名声|Fame
戦闘勝利|Battle victories
勝利|Wins
職業と資産|Career and assets
職業実績|Career achievements
最終職業|Final occupation
職業熟練度|Career proficiency
職業|Occupation
職歴|Career history
年収|Annual income
現在|Current
人間関係|Relationships
配偶者|Spouse
子供|Children
好感・信頼・恋愛|Affection / trust / romance
病気|Illness
なし|None
あり|Yes
不明|Unknown
終了理由|End reason
死因|Cause of death
享年|Age at death
逮捕時|Age at arrest
寿命|Old age
継承|Inherit
獲得称号|Earned titles
称号|Titles
功績|Achievements
海域|Sea region
訪れた土地|Places visited
資産|Assets
ベリー|Berries
熟練の|Skilled 
一流の|Elite 
伝説の|Legendary 
世界最高峰の|World-class 
世界一の|World's greatest 
世界最高の|World's greatest 
の達人| master
海賊王|Pirate King
海軍元帥|Fleet Admiral
元帥|Fleet Admiral
四皇|Emperor of the Sea
七武海|Warlord of the Sea
超新星|Supernova
サイファーポール9|Cipher Pol 9
サイファーポール0|Cipher Pol 0
神の騎士団団長|Commander of the God's Knights
神の騎士団|God's Knights
五老星|Five Elders
世界の王|King of the World
建国者|Nation founder
革命軍総司令官|Revolutionary Commander-in-Chief
革命軍参謀総長|Revolutionary Chief of Staff
世界の解放者|Liberator of the World
世界最強の生物|World's Strongest Creature
世界一の剣豪|World's Greatest Swordsman
剣豪|Master swordsman
剣士|Swordsman
六式|Six Powers
魚人空手|Fish-Man Karate
エレクトロ|Electro
スーロン|Sulong
悪魔の実|Devil Fruit
超人系|Paramecia
動物系・通常種|Standard Zoan
動物系・古代種|Ancient Zoan
動物系・幻獣種|Mythical Zoan
自然系|Logia
見聞色|Observation Haki
武装色|Armament Haki
覇王色|Conqueror's Haki
覇気|Haki
覚醒|Awakening
能力|Ability
潜在|Potential
実効|Effective
鍛造熟練度|Forging skill
製造成功|Crafting successful
製造失敗|Crafting failed
強化成功|Upgrade successful
強化失敗|Upgrade failed
資金不足|Insufficient funds
訓練|Training
休息した|Rested
治療を受けた|Received treatment
戦う|Fight
逃げる|Flee
挑戦する|Attempt
引き受ける|Accept
実行する|Carry out
断る|Decline
今の生活を続ける|Continue current life
転職する|Change jobs
就職した|Started a new job
に就職した| took a job
航海した| sailed
へ航海した| sailed to 
誕生した|Was born
が誕生した| was born
と結婚した| married
購入した| purchased
結婚する|Marry
国家運営|National governance
国家|Nation
建国する|Found a nation
貿易|Trade
公共事業|Public works
軍隊増強|Expand army
同盟締結|Form alliance
世界政府加盟|Join World Government
戦争|War
世界情勢|World affairs
世界政府|World Government
加盟国|Member nation
非加盟国|Non-member nation
国庫|Treasury
国軍|Army
人口|Population
税率|Tax rate
幸福度|Happiness
独裁度|Authority
レヴェリー|Reverie
ポーネグリフ|Poneglyph
ロードポーネグリフ|Road Poneglyph
修行|Train
会話|Talk
食事|Eat together
遊ぶ|Play
冒険|Adventure
贈り物|Gift
助ける|Help
告白|Confess
口論|Argue
裏切る|Betray
自動|Auto
最高|Peak
最長寿|Longest life
最多|Most
最年少|Youngest
取得条件|Unlock condition
未取得|Locked
取得|Unlocked
海賊系|Pirate titles
海軍系|Marine titles
世界政府・社会階級系|Government and social titles
革命軍系|Revolutionary titles
戦闘・武術系|Combat and martial arts
特殊能力系|Special abilities
経済・資産系|Economy and wealth
職人・学問系|Craft and scholarship
人生・特殊経歴系|Life and special careers
職業系|Career titles
海賊船長|Pirate Captain
賞金首|Wanted criminal
有名海賊|Famous pirate
大海賊|Great pirate
伝説の大海賊|Legendary pirate
解放の英雄|Hero of liberation
不敗の将|Undefeated commander
月夜の戦士|Moonlit warrior
雷撃の達人|Lightning master
王の資質を持つ者|Born to rule
伝説の覇王|Legendary conqueror
覇王|Conqueror
資産家|Wealthy owner
億万長者|Billionaire
実業家|Entrepreneur
大企業経営者|Major company executive
経済界の支配者|Economic ruler
名工|Master artisan
黒刀の所有者|Black blade owner
黒刀を生み出した者|Creator of a black blade
歴史の解明者|Unraveler of history
長寿者|Long-lived
不死身|Immortal
大家族|Large family
一族の繁栄|Thriving dynasty
大航海者|Great voyager
脱獄者|Prison escapee
自由を手にした者|Freed individual
成り上がり|Rags to royalty
奇跡の人生|Miraculous life
反逆者|Renegade
波乱万丈|Eventful life
奇跡の血統|Miraculous lineage
時代を変えた者|Era changer
歴史に刻まれし者|Immortalized in history
農業王|Agricultural king
新聞王|News king
傭兵王|Mercenary king
最強の諜報員|Strongest intelligence agent
上位|Top 
相当| approximately
以上| or higher
以下| or lower
歳| years old
年生| born
世代| generation
種類| types
雑用|Chore boy
三等兵|Seaman recruit
二等兵|Seaman apprentice
一等兵|Seaman
伍長|Corporal
軍曹|Sergeant
曹長|Master sergeant
准尉|Warrant officer
少尉|Ensign
中尉|Lieutenant junior grade
大尉|Lieutenant
少佐|Lieutenant commander
中佐|Commander
大佐|Captain
准将|Commodore
少将|Rear admiral
中将|Vice admiral
大将|Admiral
一般職員|Officer
主任|Supervisor
係長|Section chief
課長|Department chief
幹部|Executive
革命軍一般兵|Revolutionary soldier
革命軍隊長|Revolutionary captain
革命軍幹部補佐|Revolutionary deputy officer
革命軍幹部|Revolutionary officer
歴戦の戦士|Veteran warrior
熟練の戦士|Skilled warrior
伝説の戦士|Legendary warrior
狙撃手|Sniper
幻獣種の能力者|Mythical Zoan user
自然系の能力者|Logia user
悪魔の実の能力者|Devil Fruit user
覚醒者|Awakened user
伝説の牧畜家|Legendary rancher
伝説の船大工|Legendary shipwright
伝説の建築家|Legendary architect
伝説の教育者|Legendary educator
世界的芸術家|World-renowned artist
幻の海の発見者|Discoverer of the legendary sea
立志伝の人物|Self-made success
王国軍総司令官|Royal Army commander
豊作|Good harvest
大豊作|Abundant harvest
品種改良|Crop breeding
農地拡大|Expand farmland
大規模農園経営|Large-scale farming
国家への食糧供給|Supply a nation with food
世界的食糧危機の救済|Relieve a global food crisis
大漁|Large catch
希少魚捕獲|Catch a rare fish
巨大魚との格闘|Battle a giant fish
漁船大型化|Upgrade fishing vessel
幻の魚捕獲|Catch a legendary fish
伝説の海洋生物捕獲|Capture a legendary sea creature
繁殖成功|Successful breeding
優良品種誕生|Superior breed born
牧場拡大|Expand ranch
希少動物繁殖|Breed a rare animal
未知の動物発見|Discover an unknown animal
伝説の動物繁殖|Breed a legendary animal
商取引成功|Successful trade
大規模取引|Large transaction
航路開拓|Open trade routes
海外進出|Expand overseas
企業買収|Acquire a company
国家独占契約|National monopoly contract
世界的商業契約|Global trade contract
新料理開発|Create a new dish
人気料理誕生|Create a popular dish
希少食材発見|Discover rare ingredients
国内料理大会|National cooking contest
王族への料理提供|Cook for royalty
世界料理大会|World cooking contest
幻の海の発見|Discover the legendary sea
一般治療|Routine treatment
重傷患者救命|Save a critically injured patient
難病治療|Treat a rare disease
新薬開発|Develop a new medicine
王族治療|Treat royalty
国家規模の疫病終息|End a national epidemic
世界的難病克服|Conquer a global disease
研究発表|Publish research
新技術開発|Develop technology
特許取得|Obtain a patent
医療技術開発|Develop medical technology
政府研究依頼|Government research request
世界的大発明|World-class invention
歴史的発明|Historic invention
遺跡調査|Explore ruins
古代文献発見|Discover ancient documents
古代文字解読|Decipher ancient script
政府からの追跡|Pursued by the government
安全航海|Safe voyage
新航路発見|Discover a new route
危険海域突破|Cross dangerous waters
未知の島発見|Discover an unknown island
世界的航路開拓|Open a global sea route
世界一周|Circumnavigate the world
船製造|Build a ship
高性能船製造|Build a high-performance ship
大型船製造|Build a large ship
軍艦製造|Build a warship
大海賊の製造依頼|Commission from a great pirate
伝説の船製造|Build a legendary ship
特殊鍛造技術発見|Discover a special forging technique
製造|Crafting
住宅建築|Build a home
豪邸建築|Build a mansion
大型施設建設|Build a major facility
王宮建設|Build a royal palace
都市再建|Rebuild a city
歴史的建造物完成|Complete a historic building
演奏会|Concert
人気楽曲制作|Compose a popular song
全国巡業|National tour
王族への演奏|Perform for royalty
世界巡業|World tour
世界的名曲誕生|Compose a world-famous masterpiece
作品制作|Create artwork
美術展出展|Exhibit artwork
高額作品売却|Sell valuable artwork
王族からの依頼|Royal commission
世界美術展受賞|Win a world art exhibition
歴史的名作完成|Complete a historic masterpiece
生徒育成|Educate students
優秀な生徒発見|Discover an exceptional student
学校設立|Establish a school
天才育成|Educate a genius
世界的人物育成|Educate a world figure
歴史的英雄育成|Educate a historic hero
記事掲載|Publish an article
スクープ|Scoop
国家の不正発覚|Expose national corruption
世界的報道|Global news report
政府機密入手|Obtain government secrets
政府機密暴露|Expose government secrets
賞与|Bonus
昇給|Pay raise
技能習得|Learn a skill
管理職昇進|Promotion to management
独立|Become independent
大企業経営者就任|Become a major company executive
治安維持|Maintain public order
海賊討伐|Defeat pirates
国境防衛|Defend the border
他国との戦争|War with another nation
王族救出|Rescue royalty
国家存亡の戦い|Fight for national survival
機密情報収集|Gather intelligence
潜入任務|Infiltration mission
犯罪組織摘発|Expose a criminal organization
重要人物護衛|Protect a VIP
国家機密任務|Classified national mission
世界極秘任務|Top-secret global mission
護衛任務|Escort mission
紛争参加|Join a conflict
王国軍事依頼|Royal military contract
大規模戦争|Large-scale war
傭兵団設立|Found a mercenary company
世界的戦争勝利|Win a global war
ローズ|Rose
リリー|Lily
アイリス|Iris
デイジー|Daisy
ラベンダー|Lavender
ミモザ|Mimosa
コスモス|Cosmos
ジャスミン|Jasmine
ピオニー|Peony
カメリア|Camellia
ダリア|Dahlia
アスター|Aster
ポピー|Poppy
クローバー|Clover
リラ|Lilac
フリージア|Freesia
ネリネ|Nerine
アネモネ|Anemone
ゼラニウム|Geranium
スミレ|Violet
サクラ|Sakura
ツバキ|Camellia
リンドウ|Gentian
エリカ|Erica
ロータス|Lotus
フォックス|Fox
ウルフ|Wolf
レオ|Leo
パンサー|Panther
リンクス|Lynx
タイガー|Tiger
ベア|Bear
ライノ|Rhino
ラビット|Rabbit
オッター|Otter
ホーク|Hawk
イーグル|Eagle
ファルコン|Falcon
レイヴン|Raven
スワン|Swan
クレイン|Crane
ドルフィン|Dolphin
オルカ|Orca
シャーク|Shark
マンタ|Manta
シール|Seal
ペンギン|Penguin
ジャッカル|Jackal
コヨーテ|Coyote
レムール|Lemur
フェレット|Ferret
バイソン|Bison
カリブー|Caribou
インパラ|Impala
キツネ|Fox
タヌキ|Tanuki
カワセミ|Kingfisher
ツバメ|Swallow
`.trim().split('\n').filter(x=>x.includes('|')).map(x=>x.split('|'));
const direct=new Map(pairs), keys=[...direct.keys()].sort((a,b)=>b.length-a.length);
const re=new RegExp(keys.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
const jp=/[\u3040-\u30ff\u3400-\u9fff]/;
let lang='ja';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('soukai-language')||(navigator.language.startsWith('ja')?'ja':'en')}catch{}
lang=lang==='en'?'en':'ja';
window.gameEnglish=()=>lang==='en';
window.gameTranslate=function(value){const s=String(value??'');if(lang!=='en'||!jp.test(s))return s;return s.replace(re,x=>direct.get(x)).replace(/：/g,': ').replace(/（/g,' (').replace(/）/g,')').replace(/、/g,', ').replace(/。/g,'. ').replace(/・/g,' / ');};
const original=new WeakMap();
function localize(root){if(!root)return;const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement?.closest('script,style,textarea,[data-language-switch]'))continue;const prior=original.get(n);let raw=prior&&n.nodeValue===prior.translated?prior.raw:n.nodeValue;if(!jp.test(raw))continue;if(n.parentElement?.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=raw;const translated=gameTranslate(raw);original.set(n,{raw,translated});if(n.nodeValue!==translated)n.nodeValue=translated;} }
function refresh(){localize(document.body);document.documentElement.lang=lang;document.title=gameTranslate('青い星のあなた');}
function start(){const b=document.createElement('button');b.type='button';b.dataset.languageSwitch='1';b.textContent=lang==='en'?'日本語':'English';b.onclick=()=>{const next=lang==='en'?'ja':'en';try{localStorage.setItem('soukai-language',next)}catch{}const url=new URL(location.href);url.searchParams.set('lang',next);location.href=url.href};document.querySelector('header').append(b);if(lang==='en'){const note=document.createElement('small');note.textContent='English beta: some detailed events and conditions remain in Japanese.';note.style.cssText='display:block;margin:8px 0;color:#b6c9d4';document.querySelector('header').after(note)}refresh();new MutationObserver(()=>refresh()).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
