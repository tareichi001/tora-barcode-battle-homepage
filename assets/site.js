/* とらのバーコードバトル公式サイト 共通スクリプト（日英切替辞書＋下部固定バー） */
(function(){
  "use strict";
  /* ===== 英語表示（日本語⇔英語トグル）: 静的テキストは辞書で差し替え、動的表示は __toraSetLang が再描画する。チラシは言語ごとの専用シート（日本語版／英語版）を切り替える。 ===== */
  var I18N = {
    "お知らせ": "News",
    "お知らせ一覧を見る →": "See all news →",
    "アプリの更新や公式サイトのお知らせをまとめています。": "Updates about the app and this official site.",
    "どんなゲーム？": "About the Game",
    "遊び方": "How to Play",
    "遊び方 3ステップ": "How to Play: 3 Steps",
    "きょうのせんし": "Today's Warrior",
    "お試し召喚": "Trial Summon",
    "お試しバトル": "Trial Battle",
    "戦士たち": "The Warriors",
    "せんしずかん": "Warrior Gallery",
    "コラム": "Column",
    "モード": "Modes",
    "遊べるモード": "Game Modes",
    "ストーリー": "Story",
    "仲間たち": "Characters",
    "よくある質問": "FAQ",
    "ダウンロード": "Download",
    "Google Playで入手": "Get it on Google Play",
    "バーコードをスキャンして戦士を召喚！君だけの最強のバーコードをさがす旅に出よう。": "<span class=\"phrase\">Scan a barcode,</span> <span class=\"hl phrase\">summon a warrior!</span><br><span class=\"phrase\">Find your own</span> <span class=\"phrase\">strongest barcode</span> <span class=\"phrase\">and set out on an adventure.</span>",
    "お菓子の箱、飲み物の缶、本の裏表紙……。いつもの日常の中に、まだ見ぬ強さの戦士が眠っています。同じバーコードからは、いつも同じ戦士がやってきます。": "Candy boxes, drink cans, the back covers of books... Warriors of unknown strength sleep inside everyday things. The same barcode always brings the same warrior.",
    "Google Play でダウンロード": "<span class=\"tri\" aria-hidden=\"true\"></span>Download on Google Play",
    "Google Playでダウンロード": "<span class=\"tri\" aria-hidden=\"true\"></span>Download on Google Play",
    "無料 ／ Android スマートフォン・タブレット対応": "Free / For Android phones and tablets",
    "戦士 全36種": "36 Warriors",
    "レア度 5段階": "5 Rarities",
    "ボックス 最大200体": "Box: up to 200",
    "5言語対応": "5 Languages",
    "2026年12月3日": "Dec 3, 2026",
    "このサイトでは、アクセス解析のためにGoogleアナリティクスを使用しています。データは匿名で収集されており、個人を特定するものではありません。": "This site uses Google Analytics for access analysis. Data is collected anonymously and does not identify individuals.",
    "アプリを更新しました（v0.9.29）。スキルの説明文を分かりやすくしました。戦士カードを共有するときに、ハッシュタグと公式ホームページのURLが本文に入るようになりました。": "<strong>The app has been updated (v0.9.29).</strong> Skill descriptions are now easier to understand. When you share a warrior card, a hashtag and the official website URL are now included in the post text.",
    "2026年12月2日": "Dec 2, 2026",
    "2026年12月1日": "Dec 1, 2026",
    "公式ホームページを強化しました。お試し召喚の戦士ときょうのせんしで戦える「お試しバトル」、結果カードの画像保存、過去のきょうのせんし（アーカイブ）、攻略コラム、英語表示を追加しました。": "<strong>The official site got an upgrade.</strong> We added a Trial Battle (your trial-summon warrior vs. today's warrior), result-card image saving, a Today's Warrior archive, a tips column, and English display.",
    "公式ホームページを公開しました。このページでは、毎日の「きょうのせんし」の確認と、バーコード番号を入力して遊べる「お試し召喚」が楽しめます。": "<strong>The official website is now live.</strong> Check the daily Warrior of the Day and play Trial Summon by entering a barcode number.",
    "「とらのバーコードバトル」製品版をリリースしました。Google Playで無料配信中です。バーコードをスキャンして戦士を召喚し、君だけの最強のバーコードをさがそう！": "<strong>Tora's Barcode Battle has been released.</strong> Free on Google Play. Scan barcodes, summon warriors, and find your strongest barcode!",
    "「とらのバーコードバトル」は、身のまわりの商品バーコードをスマホのカメラで読み取ると、その番号から戦士を呼び出すバーコードバトルゲームです。戦士の強さはバーコードが決めるので、勝負のカギは「どのバーコードを見つけるか」。買い物ついでに、散歩ついでに、最強のバーコードをさがすワクワクが毎日つづきます。集めた戦士でのたいせんもオートで遊べるので、子どもから大人までスキマ時間に楽しめる無料のスマホゲームです。": "Tora's Barcode Battle is a <strong>barcode battle game</strong>: scan a product barcode with your phone's camera, and the number summons a warrior. The barcode decides the warrior's strength, so the key to victory is which barcodes you find. The <strong>thrill of hunting for the strongest barcode</strong> continues every day — while shopping, while strolling. Battles with your collected warriors are automatic too, making it a free game that kids and adults alike can enjoy in spare moments.",
    "むずかしい操作はありません。バーコードを見つけて、読み取って、戦わせるだけ！": "No complicated controls. Just find a barcode, scan it, and battle!",
    "さがす": "Find",
    "スキャン": "Scan",
    "たいせん": "Battle",
    "家の中やお店でバーコードをさがそう。お菓子、飲み物、本、雑貨……バーコードのあるところ、戦士の眠るところ。13桁・8桁のバーコードが使えます。": "Look for barcodes at home and in stores. Snacks, drinks, books, household goods... wherever there's a barcode, a warrior sleeps. 13-digit and 8-digit barcodes work.",
    "カメラでバーコードを読み取ると、その番号から戦士を召喚！ たいりょく・こうげきりょく・ぼうぎょりょく・のうりょくの4つのパラメーターと、人型・動物型・モンスター型の見た目が決まります。番号の手入力でも召喚できます。": "Scan a barcode with the camera to summon a warrior from its number! Four stats (HP, ATK, DEF, Ability) and its look (Human, Animal, or Monster type) are decided by the number. You can also summon by typing the number in by hand.",
    "集めた戦士でたいせん！ 戦闘はオートで20〜30秒で決着するから、スキマ時間にサクッと遊べます。スキルや必殺技が光る、相性じゃんけん入りの本格たいせんです。": "Battle with your collected warriors! Battles are automatic and finish in 20-30 seconds, perfect for spare moments. A full-fledged battle system with skills, special moves, and type matchups.",
    "あそべるコーナー": "Play Corner",
    "アプリを入れる前に、ここでもちょっと遊べます。戦士の決まり方はゲーム本体とまったく同じ仕組み。ここで出た戦士は、アプリでも同じバーコードから同じ姿・同じ強さで召喚されます。": "You can play a little right here before installing the app. Warriors are decided by exactly the same rules as the game itself — a warrior you meet here will be summoned in the app from the same barcode, with the same look and strength.",
    "🎁きょうのせんし": "<span aria-hidden=\"true\">🎁</span>Today's Warrior",
    "🔮お試し召喚": "<span aria-hidden=\"true\">🔮</span>Trial Summon",
    "⚔️お試しバトル": "<span aria-hidden=\"true\">⚔️</span>Trial Battle",
    "この戦士は、アプリの「🎁 きょうのせんし」からそのまま召喚できます。戦士は毎日0時に切り替わります。": "You can summon this very warrior in the app from \"Today's Warrior.\" The warrior changes every day at midnight.",
    "※きょうのせんしは、ランダムに決まる日替わりの戦士です。実在の商品・企業・団体とは一切関係ありません。": "Note: Today's warrior is chosen at random each day. It has no connection to any real product, company, or organization.",
    "この戦士で お試し召喚する": "Summon This Warrior",
    "Google Play で入手": "Get it on Google Play",
    "きょうのせんしをシェア：": "Share today's warrior:",
    "この戦士をシェア：": "Share this warrior:",
    "𝕏Xでポスト": "<span class=\"sic\" aria-hidden=\"true\">𝕏</span>Post on X",
    "💬LINEで送る": "<span class=\"sic\" aria-hidden=\"true\">💬</span>Send via LINE",
    "結果カードを画像で保存": "Save Result Card as Image",
    "画像をシェア": "Share Image",
    "過去のきょうのせんし（アーカイブ）": "Past Warriors of the Day (Archive)",
    "過去3日分の戦士です。気になる日があれば「お試し召喚」でそのまま呼び出せます。": "Warriors from the past 3 days. See one you like? Summon it right away with Trial Summon.",
    "バーコード番号（13桁・8桁）": "Barcode number (13 or 8 digits)",
    "戦士召喚": "Summon Warrior",
    "ハイフンが入っていても大丈夫です。12桁の番号は、先頭に0を足して13桁として判定します。": "Hyphens are OK. A 12-digit number is treated as 13 digits with a 0 added at the front.",
    "番号を入れて「戦士召喚」を押すと、ここに戦士があらわれます。": "Enter a number and press \"Summon Warrior\" — a warrior will appear here.",
    "出た戦士が気に入ったら、その番号をアプリで入力すれば、同じ戦士を本当に召喚できます。強い戦士が出る番号をさがしてみよう！": "Like the warrior you got? Enter the same number in the app to summon it for real. Hunt for numbers that bring out strong warriors!",
    "お試し召喚で出した戦士と、きょうのせんしが1対1で対決！ まずは上のお試し召喚で戦士を出してから、バトルをはじめよう。相性じゃんけん（有利な側はダメージ×1.15）、スキルゲージ、命中率（88〜98％）の考え方はアプリと同じです。たいせんはオートで進みます。": "Your trial-summon warrior faces today's warrior in a 1-on-1 duel! First summon a warrior with Trial Summon above, then start the battle. Type matchups (the advantaged side deals x1.15 damage), the skill gauge, and accuracy (88-98%) work the same way as in the app. The battle plays out automatically.",
    "召喚できる戦士は全36種。どのバーコードからどの戦士が出るかは、読み取ってみてのお楽しみ！": "There are 36 warriors to summon. Which barcode brings out which warrior? Scan and find out!",
    "ドラゴン": "Dragon",
    "魔法使い": "Wizard",
    "ロボット": "Robot",
    "トラ": "Tiger",
    "ヒーロー": "Hero",
    "スライム": "Slime",
    "忍者": "Ninja",
    "ライオン": "Lion",
    "人型": "Human",
    "動物型": "Animal",
    "モンスター型": "Monster",
    "召喚できる戦士": "Warriors to summon",
    "ボックスの最大保存数": "Max box storage",
    "レジェンドの合計パラメーター": "Legend total stats",
    "たいせん1回の目安時間": "Time per battle",
    "レア度は5段階": "5 Rarity Tiers",
    "ノーマル合計 160,000": "Normal<small>Total 160,000</small>",
    "レア合計 200,000": "Rare<small>Total 200,000</small>",
    "スーパーレア合計 240,000": "Super Rare<small>Total 240,000</small>",
    "ウルトラレア合計 280,000": "Ultra Rare<small>Total 280,000</small>",
    "レジェンド合計 320,000": "Legend<small>Total 320,000</small>",
    "召喚した戦士は「せんしずかん」に登録されます。全36種コンプリートを目指そう！ お気に入りの戦士には名前もつけられます。": "Summoned warriors are registered in the Warrior Gallery. Aim to complete all 36! You can even give your favorite warriors names.",
    "召喚できる戦士、全36種の一覧です。人型・動物型・モンスター型の3タイプがいて、タイプ同士には相性じゃんけん（人型→動物型→モンスター型→人型に強い）があります。お気に入りの一体を見つけて、その戦士が出るバーコードをさがそう！": "All 36 summonable warriors. There are three types — Human, Animal, and Monster — with a rock-paper-scissors relationship (Human beats Animal, Animal beats Monster, Monster beats Human). Find your favorite, then hunt for the barcode that summons it!",
    "剣士": "Swordsman",
    "騎士": "Knight",
    "狩人": "Hunter",
    "占い師": "Fortune Teller",
    "武道家": "Martial Artist",
    "エルフ": "Elf",
    "ヴァンパイア": "Vampire",
    "ジン": "Genie",
    "カウボーイ": "Cowboy",
    "オオカミ": "Wolf",
    "クマ": "Bear",
    "タカ": "Hawk",
    "キツネ": "Fox",
    "パンダ": "Panda",
    "コアラ": "Koala",
    "フクロウ": "Owl",
    "イノシシ": "Boar",
    "シカ": "Deer",
    "ヘビ": "Snake",
    "オニ": "Oni",
    "スケルトン": "Skeleton",
    "キョウリュウ": "Dinosaur",
    "ユウレイ": "Ghost",
    "エイリアン": "Alien",
    "カボチャ魔人": "Pumpkin Fiend",
    "クモ": "Spider",
    "サソリ": "Scorpion",
    "オクトパス": "Octopus",
    "強いバーコード、見つけた？": "Found a Strong Barcode?",
    "#とらのバーコードバトル": "#TorasBarcodeBattle",
    "レアやレジェンドが出たバーコードを見つけたら、Xで教えてください。投稿のしかたは簡単。バーコード番号と出た戦士の名前・レア度を書いて、このハッシュタグをつけるだけです。": "Found a barcode that summoned a Rare or a Legend? Tell us on X. It's easy: write the <strong>barcode number</strong> and the <strong>warrior's name and rarity</strong>, and add this hashtag.",
    "みんなの発見が集まれば、最強のバーコード探しはもっと楽しくなります。お試し召喚の結果カードの下にあるシェアボタンから、そのまま投稿もできます。": "When everyone's discoveries come together, the hunt for the strongest barcode gets even more fun. You can also post directly from the share buttons under a Trial Summon result card.",
    "𝕏Xで報告する": "<span class=\"sic\" aria-hidden=\"true\">𝕏</span>Report on X",
    "お試し召喚で探してみる": "Hunt with Trial Summon",
    "攻略・豆知識コラム": "Tips & Trivia Column",
    "強い戦士との出会い方と、たいせんで勝つための仕組みをまとめました。": "How to meet strong warriors, and the systems behind winning battles.",
    "バーコード探し": "Barcode Hunting",
    "仕組み": "How It Works",
    "強いバーコードの探し方": "How to Find Strong Barcodes",
    "レア度の仕組みを知ろう": "How Rarity Works",
    "相性とスキルで逆転しよう": "Turn the Tables with Matchups and Skills",
    "このゲームでは、同じバーコードからは、いつも同じ戦士が同じ強さで召喚されます。つまり育成ではなく「探すこと」が攻略の中心。強い戦士が出た番号は、そのままあなたの最強の武器になります。": "In this game, <strong>the same barcode always summons the same warrior at the same strength</strong>. So the heart of the game isn't raising warriors — it's searching. A number that brought out a strong warrior becomes your mightiest weapon, just as it is.",
    "まずは家中のバーコードを片っ端から試すのがおすすめ。お菓子の箱、飲み物、本の裏表紙など、13桁・8桁の番号が対象です。このページの「お試し召喚」なら、アプリを開く前でも当たり番号をさがせます。": "Start by trying every barcode in your house. Snack boxes, drinks, book back covers — any 13- or 8-digit number works. With Trial Summon on this page, you can hunt for winning numbers before even opening the app.",
    "良い番号を見つけたら、番号をメモしておこう。アプリで入力すれば、いつでも同じ戦士を呼び出せます。": "Found a good number? Write it down. Enter it in the app any time to call the same warrior again.",
    "レア度は5段階で、出る割合はノーマル65％／レア23％／スーパーレア9％／ウルトラレア2.5％／レジェンド0.5％。レア度ごとにパラメーターの合計は決まっていて、レジェンドは合計320,000です。": "There are 5 rarity tiers, appearing at <strong>Normal 65% / Rare 23% / Super Rare 9% / Ultra Rare 2.5% / Legend 0.5%</strong>. Each tier has a fixed stat total — Legend totals 320,000.",
    "ただし、合計の中身（たいりょく・こうげきりょく・ぼうぎょりょく・のうりょくの配分）はバーコードごとに違います。同じレア度でも「攻撃特化」「かたい守り型」など個性が出るので、合計だけでなく配分もチェックしよう。": "But how that total is split among HP, ATK, DEF, and Ability differs by barcode. Even at the same rarity, warriors have personalities — attack specialists, sturdy defenders — so check the distribution, not just the total.",
    "豆知識：命中率は「のうりょく」から決まります（88〜98％）。のうりょくが高い戦士は、攻撃が当たりやすく、スキルの威力も上がります。": "Trivia: <strong>accuracy is decided by Ability</strong> (88-98%). Warriors with high Ability land attacks more reliably, and their skills hit harder too.",
    "戦士には人型・動物型・モンスター型の3タイプがあり、人型→動物型→モンスター型→人型の相性じゃんけんになっています。有利な側は与えるダメージが×1.15に。レア度が少し下でも、相性で勝てることがあります。": "Warriors come in three types — Human, Animal, and Monster — in a rock-paper-scissors cycle: <strong>Human → Animal → Monster → Human</strong>. The advantaged side deals <strong>x1.15</strong> damage, so a slightly lower rarity can still win on matchup.",
    "スキルは5種類。必殺技は通常攻撃の約2.4倍、攻撃魔法は相手の防御を半減させて大ダメージ、回復は体力を戻し、バフ／デバフは攻撃力と防御力を6ターン上下させます。スキルゲージが満タンになると確率で発動するので、長い戦いほどスキルの差が出ます。": "There are 5 skills. Special Moves hit for about 2.4x a normal attack; Attack Magic halves the foe's defense for heavy damage; Heal restores HP; Buffs and Debuffs raise or lower ATK and DEF for 6 turns. Skills trigger by chance once the gauge is full, so the longer the battle, the more skills matter.",
    "相手のタイプを見て編成を変えるのが、ストーリーやCPUたいせん攻略のコツです。": "Adjusting your team to the opponent's types is the key to clearing Story and CPU battles.",
    "記事を読む →": "Read article →",
    "← コラム一覧へもどる": "← Back to column list",
    "ほかの記事": "More Articles",
    "同じバーコードからは、いつも同じ戦士が同じ強さで召喚されます。だから攻略の中心は育成ではなく「探すこと」。当たり番号の見つけ方と、良い番号の残し方をまとめました。": "The same barcode always summons the same warrior at the same strength. So the heart of the game isn't raising warriors — it's searching. Here's how to find winning numbers, and how to keep track of the good ones.",
    "レア度は5段階で、出る割合もパラメーターの合計も決まっています。配分の見方と、命中率を決める「のうりょく」の豆知識まで解説します。": "There are 5 rarity tiers, and both their appearance rates and stat totals are fixed. Here's how to read the stat distribution, plus the trivia behind Ability, which decides accuracy.",
    "人型・動物型・モンスター型の相性じゃんけんと、5種類のスキルの仕組みを知れば、レア度が少し下でも逆転できます。編成のコツをまとめました。": "Learn the Human / Animal / Monster matchup cycle and how the 5 skills work, and you can turn the tables even at a slightly lower rarity. Here are the team-building tips.",
    "まずは家中のバーコードを片っ端から試すのがおすすめ。お菓子の箱、飲み物、本の裏表紙など、13桁・8桁の番号が対象です。「あそべるコーナー」のお試し召喚なら、アプリを開く前でも当たり番号をさがせます。": "Start by trying every barcode in your house. Snack boxes, drinks, book back covers — any 13- or 8-digit number works. With Trial Summon in the Play Corner, you can hunt for winning numbers before even opening the app.",
    "→ お試し召喚であそぶ": "→ Play Trial Summon",
    "ひとりでも、友達とでも。いろんな戦い方で楽しめます。": "Solo or with friends — enjoy battles in many styles.",
    "CPUたいせん": "CPU Battle",
    "2人たいせん": "2P Battle",
    "ネットたいせん": "Online Battle",
    "どこまでモード": "Endless Mode",
    "もりのせんし大会の優勝を目指す、とらと仲間たちの物語。全7話＋エンディング。クリアした話は敵が強くなる「つよいモード」でも再挑戦できます。": "Tora and friends aim to win the Forest Warrior Tournament. 7 episodes plus an ending. Cleared episodes can be replayed in Hard Mode with stronger enemies.",
    "選んだ戦士（最大5体）で勝ち抜き戦。CPUの体数とレア度は自由に設定できるので、腕試しにも編成の実験にもぴったりです。": "A knockout run with your chosen warriors (up to 5). Freely set the CPU's team size and rarity — perfect for testing your skill or experimenting with teams.",
    "1台のスマホを渡し合ってたいせんする、その場が盛り上がるモード。お互いの「最強のバーコード」をぶつけ合おう。": "Pass one phone back and forth and battle on the spot. Pit your \"strongest barcodes\" against each other!",
    "部屋番号やクイックマッチで、離れた友達とオンラインたいせん。自分の戦士を応援する実況つきで白熱します。": "Battle faraway friends online with room numbers or quick match. Live commentary cheers for your warriors.",
    "勝ち抜きで何体倒せるかに挑戦するエンドレスモード。倒すほど敵は強くなっていきます。最高記録を更新しよう！": "An endless knockout challenge: how many can you defeat? Enemies grow stronger as you go. Beat your best record!",
    "日替わりのバーコードが毎日届きます。タップするだけで、その日の戦士をそのまま召喚。毎日の出会いが楽しみに。": "A new barcode arrives every day. One tap summons that day's warrior. A daily meeting to look forward to.",
    "→ 今日の戦士は このページでも見られます": "→ See today's warrior on this page",
    "グッズ": "Goods",
    "2026年12月23日": "Dec 23, 2026",
    "noteに紹介記事を書きました。「家にあるバーコードが、戦士になる。」というタイトルで、ゲームの紹介記事を公開しました。": "<strong>We published an intro article on note.</strong> A Japanese article introducing the game, titled \u201cThe barcodes in your home become warriors.\u201d",
    "noteの記事を読む": "Read the note article (Japanese)",
    "2026年12月15日": "Dec 15, 2026",
    "アプリを更新しました（v0.9.31）。ストーリークリア後にそのまま次の話へ進めるようになり、会話AUTOの速さも選べるようになりました。ボックスではジョブで絞り込めるようになり、たいせんは倍速×4に対応。ダメージの数字が量に応じて大きく表示され、振動のON/OFF設定も追加しました。": "<strong>The app has been updated (v0.9.31).</strong> After clearing a story episode you can now go straight to the next one, and conversation AUTO speed can be adjusted. The Box can now be filtered by job, and battles support 4x speed. Damage numbers now grow with the amount of damage, and a vibration on/off setting was added.",
    "2026年12月14日": "Dec 14, 2026",
    "宣伝用Tシャツのデザインを新しくしました。バーコードを持ったとらと、召喚された戦士ヒーローが並ぶデザインになりました。白・黒・グレーの3色、3,421円。詳しくは「グッズ」ページをご覧ください。": "<strong>The promo T-shirt got a new design.</strong> Now it shows Tora holding a barcode, side by side with the summoned warrior Hero. White, black, and gray, \u00a53,421. See the Goods page for details.",
    "☰ メニュー": "☰ Menu",
    "2026年12月11日": "Dec 11, 2026",
    "アプリを更新しました（v0.9.30）。ストーリーの会話を自動で進めるAUTOボタンを追加しました。バトルでは攻撃が当たったときなどに漫画の擬音が出るようになり、スキャン結果には戦士の相性が表示されるようになりました。": "<strong>The app has been updated (v0.9.30).</strong> Added an AUTO button that advances story conversations automatically. Battles now show manga-style sound effects when attacks land, and scan results show each warrior's type matchup.",
    "2026年12月7日": "Dec 7, 2026",
    "宣伝用Tシャツができました。タイトルロゴととら、PlayストアへのQRコードつきのTシャツをSUZURIで販売中です。白・黒・グレーの3色、3,421円。詳しくは「グッズ」ページをご覧ください。": "<strong>The promo T-shirt is ready.</strong> A T-shirt with the title logo, Tora, and a QR code to Google Play, now on sale on SUZURI. White, black, and gray, ¥3,421. See the Goods page for details.",
    "バーコードを持ったとらと、召喚された戦士ヒーロー、PlayストアへのQRコードつきの宣伝用Tシャツです。白・黒・グレーの3色で、SUZURIで販売中です。": "A promo T-shirt with Tora holding a barcode, the summoned warrior Hero, and a QR code to Google Play. White, black, and gray, now on sale on SUZURI.",
    "とらのバーコードバトル配信中！": "Tora's Barcode Battle Is Out Now!",
    "3,421円（税込）": "¥3,421 (tax included)",
    "TシャツのQRコードを読み取ると、Playストアのアプリページに飛びます。": "Scan the QR code on the shirt to open the app page on Google Play.",
    "SUZURIで買う": "Buy on SUZURI",
    "スタンダードTシャツ ／ 白・黒・グレー ／ サイズ：S〜XXXL ／ 販売はSUZURI（外部サイト）です。表示価格はSUZURIのページでご確認ください。": "Standard T-Shirt / White, black, gray / Sizes: S–XXXL / Sold on SUZURI (external site). Please check the price on the SUZURI page.",
    "色は3色": "Three Colors",
    "白": "White",
    "黒": "Black",
    "グレー": "Gray",
    "ロゴのオレンジととらの黄色が映える、明るい1枚です。": "The orange logo and Tora's yellow pop on this bright one.",
    "白いフチが効いて、ロゴととらがシャツから浮いて見えます。": "The white outline makes the logo and Tora stand out from the shirt.",
    "白いフチで読みやすく、落ち着いた色合いの1枚です。": "Easy to read thanks to the white outline, in a calm shade.",
    "デザインは白・黒・グレーで同じ1枚です。白いフチつきなので、どの色でもロゴととら、QRコードが読みやすく見えます。": "The same design is used for white, black, and gray. The white outline keeps the logo, Tora, and QR code easy to see on every color.",
    "タイトルロゴととら、QRコードつきの宣伝用Tシャツ。白・黒・グレーの3色です。": "A promo T-shirt with the title logo, Tora, and a QR code. White, black, and gray.",
    "「とらのバーコードバトル」は、身のまわりのバーコードをスキャンすると戦士を召喚できるゲームです。同じバーコードからは、いつも同じ戦士。お菓子の箱、飲み物の缶、本の裏表紙……日常の中に、まだ見ぬ強さの戦士が眠っています。": "\"Tora's Barcode Battle\" is a game where you scan barcodes around you to summon warriors. The same barcode always summons the same warrior. Snack boxes, drink cans, book back covers... warriors of unknown strength sleep inside everyday things.",
    "集めた戦士でCPUや友達とたいせんしよう。戦士は人型・動物型・モンスター型の全36種、レア度はノーマルからレジェンドまでの5段階。ボックスに最大200体までコレクションできます。": "Battle with your collected warriors, against the CPU or friends. 36 warriors across Human, Animal, and Monster types, in 5 rarities from Normal to Legend. Collect up to 200 in your box.",
    "ゲーム画面・プレイ動画": "Screenshots & Video",
    "実際のゲーム画面と、スキャン→召喚→たいせんまでの流れを収めたプレイ動画です。": "Real game screenshots and a gameplay video covering scan → summon → battle.",
    "タイトル画面": "Title Screen",
    "スキャンで召喚": "Scan & Summon",
    "コレクションボックス": "Collection Box",
    "タイトルロゴととらがお出迎え。ここからストーリーやスキャンへ。": "The title logo and Tora welcome you. Head to Story or Scan from here.",
    "バーコードを読み取ると戦士が登場。姿もパラメーターも番号しだいです。": "Scan a barcode and a warrior appears. Its look and stats depend on the number.",
    "オートで進む白熱のたいせん。必殺技のカットインや仲間の応援も。": "Heated auto-battles, with special-move cut-ins and friends cheering you on.",
    "集めた戦士は最大200体まで保存。並び替えや絞り込みもできます。": "Store up to 200 collected warriors, with sorting and filtering.",
    "動画は音なしで自動再生されます。アプリはスマホ1画面でサクサク遊べる画面切り替え式です。": "The video autoplays without sound. The app uses snappy single-screen navigation on your phone.",
    "舞台は、森のみんなが暮らす町と、近所の喫茶店。もりのせんし大会の開催が決まり、とらは仲間たちと優勝を目指します。出会う順に仲間が増えていき、たいせんの実況や応援もにぎやかに。決勝の相手は、前回王者のあの人――。大会のあとには、うれしい出会いも待っています。": "The stage is the forest town and the neighborhood café. With the <strong>Forest Warrior Tournament</strong> announced, Tora and friends aim for the championship. New friends join as you meet them, and battle commentary gets livelier. The final opponent is the previous champion — that person... After the tournament, a happy new encounter awaits.",
    "とら": "Tora",
    "ピコ": "Pico",
    "はりまる": "Harimaru",
    "キララ": "Kirara",
    "ミル": "Miru",
    "主人公": "Main Character",
    "友人": "Friend",
    "とらの親戚": "Tora's Relative",
    "喫茶店のマスター代理": "Acting Café Master",
    "「バーコードを さがして、さいきょうの せんしを みつけよう！」": "\"Let's find barcodes and discover the strongest warriors!\"",
    "「お、おいらも ついていくよ……！」": "\"I-I'm coming with you too...!\"",
    "「ボクも いっしょに がんばるよ！」": "\"I'll do my best together with you!\"",
    "「まかせて。おねえさんが来たからには大丈夫よ」": "\"Leave it to me. Now that I'm here, everything will be fine.\"",
    "「いらっしゃいませ。……大会では、手加減しませんよ」": "\"Welcome. ...Though at the tournament, I won't hold back.\"",
    "金黄色のとら。元気で前向きな主人公。もりのせんし大会の優勝を目指して、今日もバーコード探しに大忙し。スキャンの案内役もつとめます。": "A golden-yellow tiger. The cheerful, positive hero. Busy every day hunting barcodes to win the Forest Warrior Tournament. Also your guide on the scan screen.",
    "黄色い頭と緑の体が目印。臆病でおどおどしているけれど、とらの一番の友達。たいせんでは実況で盛り上げてくれます。": "Recognizable by his yellow head and green body. Timid and nervous, but Tora's best friend. He livens up battles with his commentary.",
    "クリーム色の体に茶色のトゲが特徴。とら、ピコと一緒に大会を目指す仲間です。": "A cream-colored body with brown spines. A friend aiming for the tournament alongside Tora and Pico.",
    "清掃業を営む、とらの親戚。青いオーバーオールとリュックがトレードマークの、頼れるおねえさんです。": "Tora's relative, who runs a cleaning business. Her blue overalls and backpack are her trademark — a dependable big-sister figure.",
    "本名ミル・チェスナット。近所の喫茶店でマスター代理を務める接客のプロ。そして前回のもりのせんし大会の王者でもあります。": "Full name: Miru Chestnut. A hospitality pro serving as acting master of the neighborhood café — and the reigning champion of the last Forest Warrior Tournament.",
    "うさ": "Usa",
    "ぽんた": "Ponta",
    "しろくろ": "Shirokuro",
    "なかま": "Friend",
    "とらと仲間たち8人の紹介はこちら。": "Meet Tora and all eight friends.",
    "もりのせんし大会を目指す、とらと仲間たち8人の紹介です。": "Meet Tora and friends — eight of them, aiming for the Forest Warrior Tournament.",
    "「まかせなさいうさ」": "\u201cLeave it to Usa.\u201d",
    "ミントグリーンのスカーフが目印。かわいいけれど毒舌で、大人にあこがれるお年頃です。": "Known by her mint-green scarf. Cute but sharp-tongued, and at the age where she admires grown-ups.",
    "「おれに まかせろ！ おやつも わすれるなよ」": "\u201cLeave it to me! And don\u2019t forget the snacks.\u201d",
    "若草色のバンダナと、おやつ入れの巾着が目印。陽気な大食いで、みんなを笑わせるムードメーカーです。": "Known by his light-green bandana and snack pouch. A cheerful big eater who keeps everyone laughing.",
    "「わたしが みんなを まもります」": "\u201cI will protect everyone.\u201d",
    "赤いマフラーが目印。力持ちで優しく、頼れる大きな存在です。": "Known by the red scarf. Strong, kind, and a big, reliable presence.",
    "「とらのバーコードバトル」について、よく聞かれる質問をまとめました。": "Frequently asked questions about Tora's Barcode Battle.",
    "Q無料で遊べますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>Is it free to play?",
    "Q対応しているスマホを教えてください。": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>Which phones are supported?",
    "Qどんなバーコードが使えますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>What barcodes can I use?",
    "Q同じバーコードを読み取るとどうなりますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>What happens if I scan the same barcode again?",
    "Q戦士は何種類いますか？集めた戦士はどこに保存されますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>How many warriors are there? Where are collected warriors stored?",
    "Q友達とたいせんできますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>Can I battle my friends?",
    "Qホームページでも戦士を召喚できますか？": "<span class=\"qmark\" aria-hidden=\"true\">Q</span>Can I summon warriors on this website too?",
    "はい、無料で遊べます。Google Playからインストールするだけで、バーコードをスキャンして戦士を召喚する遊びをすぐに始められます。": "Yes, it's <strong>free to play</strong>. Just install it from Google Play and you can start scanning barcodes and summoning warriors right away.",
    "Androidスマートフォン・タブレット対応です。Google Playからダウンロードできます。対応言語は日本語・英語・繁體中文・한국어・Españolの5言語で、初回起動時は端末の言語に合わせて自動で表示されます。": "<strong>Android phones and tablets</strong> are supported, via Google Play. The game supports Japanese, English, Traditional Chinese, Korean, and Spanish, and automatically matches your device's language on first launch.",
    "13桁・8桁のバーコードが使えます。お菓子の箱、飲み物の缶、本の裏表紙など、身のまわりの商品バーコードをカメラで読み取ってください。カメラの代わりに、番号を手入力して戦士を召喚することもできます。": "<strong>13-digit and 8-digit barcodes</strong> work. Scan product barcodes around you — snack boxes, drink cans, book back covers — with the camera. You can also type the number in by hand instead of using the camera.",
    "同じバーコードからは、いつも同じ戦士が同じパラメーターで召喚されます。だからこそ、強い戦士が出るバーコードを見つけることが、このゲームの一番の楽しみです。": "The same barcode <strong>always summons the same warrior with the same stats</strong>. That's why finding barcodes that bring out strong warriors is the game's greatest joy.",
    "召喚できる戦士は全36種で、レア度はノーマルからレジェンドまで5段階あります。集めた戦士はボックスに最大200体まで保存でき、召喚した戦士は「せんしずかん」に登録されます。": "There are <strong>36 warriors</strong> to summon, across 5 rarities from Normal to Legend. Collected warriors can be stored in the box, up to <strong>200</strong>, and summoned warriors are registered in the Warrior Gallery.",
    "はい。1台のスマホを渡し合う2人たいせんと、部屋番号やクイックマッチで離れた友達と戦うネットたいせんがあります。ひとりで遊べるストーリー（全7話＋エンディング）、CPUたいせん、エンドレスの「どこまでモード」も搭載しています。たいせんはオートで20〜30秒で決着します。": "Yes. There's <strong>2P Battle</strong> on one phone passed back and forth, and <strong>Online Battle</strong> with room numbers or quick match for faraway friends. Solo players get Story (7 episodes + ending), CPU Battle, and the endless Endless Mode. Battles are automatic and finish in 20-30 seconds.",
    "はい。この公式サイトの「お試し召喚」では、手元の商品のバーコード番号を入力すると、ゲーム本体と同じ仕組みで戦士がその場で表示されます。「きょうのせんし」では、その日の戦士を毎日確認できます。気に入った番号は、アプリで入力すれば同じ戦士を召喚できます。": "Yes. With <strong>Trial Summon</strong> on this site, enter a product's barcode number and a warrior appears on the spot, using the same rules as the game. With <strong>Today's Warrior</strong> you can check each day's warrior. Find a number you like, and you can summon the same warrior in the app.",
    "チラシを印刷する": "Print a Flyer",
    "A4サイズのチラシです。印刷して、みんなにバーコード探しを広めよう。下のボタンから印刷画面を開いて、PDFに保存もできます。": "An A4 flyer. Print it and spread the joy of barcode hunting. Open the print dialog from the button below — you can also save it as a PDF.",
    "🖨️ チラシを印刷 / PDFで保存": "🖨️ Print Flyer / Save as PDF",
    "印刷画面ではチラシだけがA4で出力されます。貼る場所のルールは、その場所の管理者に確認してください。": "Only the flyer prints, in A4. Please check the rules of wherever you post it with the manager there.",
    "とらのバーコードバトルGoogle Play で配信中！": "Tora's Barcode Battle<br>Now on Google Play!",
    "インストールは無料。スマホのカメラでバーコードを読み取るだけですぐに遊べます。QRコードを読み取るか、ボタンからストアへどうぞ。": "Free to install. Just scan barcodes with your phone's camera and play right away. Scan the QR code or tap the button to visit the store.",
    "スマホで読み取ってそのままダウンロード": "Scan with your phone<br>to download",
    "対応言語：日本語・英語・繁體中文・한국어・Español の5言語。初回起動時は端末の言語に合わせて自動で表示されます。": "Languages: Japanese, English, Traditional Chinese, Korean, and Spanish. On first launch, the game automatically matches your device's language.",
    "カメラはバーコードの読み取りだけに使用し、撮影した画像を外部に送信することはありません。": "The camera is used only to read barcodes; captured images are never sent anywhere.",
    "ネットたいせんでは、たいせんのために選んだ戦士のバーコード情報がサーバーに送信されます。": "For Online Battle, the barcode data of the warriors you select for the battle is sent to the server.",
    "とらのバーコードバトル": "Tora's Barcode Battle",
    "バーコードをスキャンして戦士を召喚する、Android向け無料バーコードバトルゲーム「とらのバーコードバトル」の公式サイトです。戦士全36種・レア度5段階・ボックス最大200体。ストーリー、CPUたいせん、2人たいせん、ネットたいせん、どこまでモード（エンドレス）で遊べます。": "The official site of Tora's Barcode Battle, a free Android barcode battle game where you scan barcodes to summon warriors. 36 warriors, 5 rarities, a box holding up to 200. Play Story, CPU Battle, 2P Battle, Online Battle, and the endless Endless Mode.",
    "Google Play ストアページ": "Google Play Store page",
    "とらのバーコードバトル無料 ／ Android対応 ・ バーコードをスキャンして戦士を召喚！": "Tora's Barcode Battle<small>Free / Android — Scan barcodes to summon warriors!</small>"
,
    "トップ": "Top",
    "攻略コラム": "Tips Column",
    "チラシ": "Flyer",
    "ほかのページ": "More Pages",
    "全36種ギャラリー": "All 36 Warriors",
    "きょうのせんしとお試し召喚、お試しバトルで今すぐ遊べます。": "Play right now with Today's Warrior, Trial Summon, and Trial Battle.",
    "戦士たちとレア度、全36種のギャラリーはこちら。": "Meet the warriors, see the 5 rarity tiers, and browse the gallery of all 36.",
    "強いバーコードの探し方や、たいせん攻略のコツをまとめました。": "How to hunt for strong barcodes, plus tips for winning battles.",
    "A4チラシを印刷して、みんなに広めよう。": "Print the A4 flyer and spread the word.",
    "ページを見る →": "View page →",
    "→ 今日の戦士は「あそべるコーナー」でも見られます": "→ See today's warrior in the Play Corner",
  };
  var SKIP_IDS = { dailyDate:1, toraBubble:1, trialBubble:1, trialError:1, battleResult:1, battleLog:1, archiveList:1, dailyWarrior:1, langToggle:1, btnBattle:1, };
  function depthOf(el){ var d = 0; while(el.parentElement){ d++; el = el.parentElement; } return d; }
  function applyLang(lang){
    var all = document.querySelectorAll("body *");
    var cands = [];
    for(var i = 0; i < all.length; i++){
      var el = all[i], tag = el.tagName;
      if(tag === "SCRIPT" || tag === "STYLE" || tag === "IMG" || tag === "BR" || tag === "VIDEO") continue;
      if(el.id && SKIP_IDS[el.id]) continue;
      if(el.closest(".flyer-sheet") || el.closest(".wcard") || el.closest(".vs-side") || el.closest("#archiveList") || el.closest("#battleLog") || el.closest(".summoning")) continue;
      var ok = true;
      for(var j = 0; j < el.children.length; j++){
        var ct = el.children[j].tagName;
        if(ct !== "STRONG" && ct !== "EM" && ct !== "SPAN" && ct !== "SMALL" && ct !== "BR"){ ok = false; break; }
      }
      if(!ok) continue;
      var key = el.dataset.i18nKey || el.textContent.replace(/\s+/g, " ").trim();
      if(I18N[key]) cands.push({ el: el, key: key, depth: depthOf(el) });
    }
    cands.sort(function(a, b){ return b.depth - a.depth; });
    var done = [];
    for(var k = 0; k < cands.length; k++){
      var c = cands[k], skip = false;
      for(var m = 0; m < done.length; m++){ if(done[m].contains(c.el)){ skip = true; break; } }
      if(skip) continue;
      if(!c.el.dataset.jaHtml) c.el.dataset.jaHtml = c.el.innerHTML;
      c.el.dataset.i18nKey = c.key;
      c.el.innerHTML = lang === "en" ? I18N[c.key] : c.el.dataset.jaHtml;
      done.push(c.el);
    }
  }
  var JA_TITLE = document.title;
  var EN_TITLE = window.__EN_TITLE || "Tora's Barcode Battle [Official] | Scan Barcodes to Summon Warriors! Free Android Game";
  var cur = "ja";
  var btn = document.getElementById("langToggle");
  /* ページ間リンクに言語を引き継ぐ（英語表示中は ?lang=en を付ける） */
  function syncPageLinks(){
    var links = document.querySelectorAll("a.pg");
    for(var i = 0; i < links.length; i++){
      var base = links[i].getAttribute("data-href");
      if(!base) continue;
      if(cur === "en"){
        var parts = base.split("#");
        links[i].href = parts[0] + "?lang=en" + (parts[1] ? "#" + parts[1] : "");
      } else {
        links[i].href = base;
      }
    }
  }
  function setLang(l){
    cur = l;
    document.documentElement.lang = cur;
    document.title = cur === "en" ? EN_TITLE : JA_TITLE;
    applyLang(cur);
    if(window.__toraSetLang) window.__toraSetLang(cur);
    btn.textContent = cur === "en" ? "🌐 日本語" : "🌐 English";
    syncPageLinks();
  }
  btn.addEventListener("click", function(){ setLang(cur === "ja" ? "en" : "ja"); });
  if(/[?&]lang=en(&|$)/.test(location.search)) setLang("en");
})();

(function(){
  "use strict";
  /* 下部固定ダウンロードバー：ヒーロー（無いページではスクロール量）を過ぎたら表示、閉じたらこのページを開いている間は再表示しない */
  var bar = document.getElementById("stickyBar");
  var dismissed = false;
  var pastHero = false;
  var dlSeen = false;
  function update(){
    var show = pastHero && !dismissed && !dlSeen;
    bar.classList.toggle("show", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
    document.body.style.paddingBottom = show ? (bar.offsetHeight + "px") : "";
  }
  var heroEl = document.querySelector(".hero");
  if("IntersectionObserver" in window && heroEl){
    new IntersectionObserver(function(es){ pastHero = !es[0].isIntersecting; update(); }, { threshold: 0 }).observe(heroEl);
  } else {
    window.addEventListener("scroll", function(){ pastHero = window.scrollY > 480; update(); }, { passive: true });
  }
  var dl = document.getElementById("download");
  if(dl && "IntersectionObserver" in window){
    new IntersectionObserver(function(es){ dlSeen = es[0].isIntersecting; update(); }, { threshold: 0.12 }).observe(dl);
  }
  document.getElementById("stickyClose").addEventListener("click", function(){ dismissed = true; update(); });
  window.addEventListener("resize", update);
})();

(function(){
  "use strict";
  /* v4 ハンバーガーメニュー：開閉と、リンクをタップしたら閉じる */
  var btn = document.getElementById("navToggle");
  if(!btn) return;
  var nav = btn.closest(".topnav");
  btn.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var links = nav.querySelectorAll(".nav-links a");
  for(var i = 0; i < links.length; i++){
    links[i].addEventListener("click", function(){
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  }
})();
