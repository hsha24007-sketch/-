// --- データ定義（各運勢10個の名言グループ ＆ ラッキーアイテム） ---
const fortuneData = {
    daikichi: {
        name: "大吉",
        class: "fortune-daikichi",
        bg: "#2e2511",
        quotes: [
            "絶好調すぎて怖い？怖がらずにそのまま突っ走りましょう！",
            "今日のあなたは歩くパワースポットです。周囲に元気を分け与えて！",
            "運命すらも『今日のあなたには勝てない』と一歩引いています。",
            "素晴らしい一日が約束されました。美味しいものを食べましょう！",
            "根拠のない自信を持って大丈夫。すべてが良い方向に転がります。",
            "今日のあなたの笑顔は、世界をほんの少し明るくする戦闘力があります。",
            "やりたかったことを始めるなら今日！追い風しか吹いていません。",
            "すべての信号が青になるレベルの強運。直感を信じて進め！",
            "小さな幸せが大きな雪だるま式に膨らむ日。楽しみですね。",
            "宇宙全体があなたを応援しています。堂々と胸を張って！"
        ]
    },
    kichi: {
        name: "吉",
        class: "fortune-kichi",
        bg: "#1c2815",
        quotes: [
            "一歩一歩が確実な成果に繋がる日。焦らなくて大丈夫。",
            "幸せは派手な場所ではなく、足元の小さな発見に隠れています。",
            "準備してきたことが花開く予感。自分のペースを崩さずに。",
            "人の意見より、自分の『心地よさ』を優先すると吉です。",
            "今日は通りすがりの人に優しくすると、巡り巡って大幸運に。",
            "大きな変化はなくても、それが最高の安定という名の幸運です。",
            "心がじんわり温まるような、素敵な言葉に出会える日。",
            "無理をせず、深呼吸を多めに。それだけで運気が整います。",
            "欲張らない心が、結果的に一番大きな果実を手に入れます。",
            "お気に入りの音楽を聴くと、眠っていた運気が一気に覚醒します。"
        ]
    },
    chukichi: {
        name: "中吉",
        class: "fortune-chukichi",
        bg: "#1f241d",
        quotes: [
            "ちょうどいい感じの幸福が滑り込んできます。見逃さないで！",
            "完璧を目指さないのが今日を最高にするコツ。70点でお見事！",
            "予定通りにいかなくても、それが面白いドラマの始まりになります。",
            "ちょっとしたユーモアが、今日のあなたをピンチから救います。",
            "おやつタイムをいつもより豪華にすると、午後からの運気が倍増！",
            "『まあいっか』精神が、今日のあなたを最強の無敵状態にします。",
            "想定外の場所から、嬉しいメッセージが届くかもしれません。",
            "自分の好きなところを3つ思い浮かべてみて。それが今日のエネルギー。",
            "肩の力を抜いたとき、一番良いアイデアがひらめきます。",
            "今日は聞き手に回ると、素晴らしい情報をゲットできそう。"
        ]
    },
    shokichi: {
        name: "小吉",
        class: "fortune-shokichi",
        bg: "#1e1e24",
        quotes: [
            "小さなラッキーがじわじわ効いてくる、小気味よい一日です。",
            "現状維持は退化ではない。次の大ジャンプへの助走期間です。",
            "引き出しの奥から忘れていた小銭が出てくるような、地味な嬉しさ。",
            "今日はとにかく『自分を褒める日』。生きてるだけで満点です。",
            "ちょっとした片付けが、新しい運気の通り道を作ります。",
            "大きな期待はせず、目の前のコーヒーの美味しさを噛み締めて。",
            "派手さはないけれど、トラブルを綺麗に回避できる守護の強い日。",
            "他人のペースに巻き込まれそうな時は、ココアでも飲んで一息ついて。",
            "小さな成功体験を積み重ねることで、夕方には大きな自信に。",
            "焦りは禁物。今日はのんびり、カメの歩みで丁度いいのです。"
        ]
    },
    kyo: {
        name: "凶",
        class: "fortune-kyo",
        bg: "#0f172a",
        quotes: [
            "ここが底なら、あとは上がるだけ！素晴らしい上昇気流の始まりです。",
            "今日起きるイマイチなことは、未来の大成功のための伏線です。",
            "無理に動かず、美味しいものを食べて早く寝る。これが最強の開運術。",
            "嵐の日はじっと本を読むに限る。知性を蓄える最高の一日に変えましょう。",
            "運気がお休みを求めています。今日は自分を甘やかす天才になって！",
            "凶を引いたということは、今日これ以上悪いことは起きないという証明！",
            "他人の機嫌に振り回されないで。あなたはあなたの王様です。",
            "デトックスの日。心の中のモヤモヤを全部吐き出してスッキリしよう。",
            "トラブルさえも『ブログのネタができた』と笑い飛ばせる強さを持とう。",
            "ピンチはクイズのようなもの。解いた先にはご褒美が待っています。"
        ]
    },
    lucky: {
        name: "ラッキー賞 🎉",
        class: "fortune-lucky",
        bg: "#3b102b",
        quotes: [
            "おめでとう！レア引きです！今日はもう何をやっても許される日！",
            "宝くじを買うなら今日かも！？あなたのエネルギーが爆発しています！",
            "奇跡みたいなタイミングで、嬉しい出来事が飛び込んでくる予感！",
            "今日はあなたが世界の主役。BGMを脳内に流して闊歩しましょう！",
            "これが出たあなたは天才！とりあえず目の前の人にハイタッチ！",
            "奇跡の引きを見せたあなたに、全宇宙からスタンディングオベーション！",
            "今日はわがまま放題に過ごしても、なぜかみんなが許してくれます！",
            "今日という日はあなたのためのステージ。思いっきり楽しんで！",
            "眠っていた隠れた才能が、今日突然覚醒するかもしれません！",
            "おめでとう！今日のあなたは100万人中1位のハッピー人間です！"
        ]
    },
    unlucky: {
        name: "アンラッキー賞 ⚡",
        class: "fortune-unlucky",
        bg: "#2e1045",
        isTarget: true, // 煽りフォントの対象
        quotes: [
            "逆に運良すぎ！この激レアを引く確率、実は大吉より低いですよ（笑）",
            "おめでとう（？）ございます！逆にここからの大逆転劇がバズります！",
            "ある意味神がかってます。今日すれ違う人はあなたを二度見するレベル！",
            "今日のあなたは逆に無敵。怖いもの見たさで何でも挑戦しちゃえ！",
            "このレア枠を引くなんて、今日の運気のクセが強すぎますね！",
            "アンラッキーを引いたあなたは、今日すべての不運をここで使い果たしました！",
            "おっとレア演出！今日のあなたは宝くじのハズレ券で芸術を作るレベルの奇才。",
            "逆に運良すぎ！今日ならどんな無理難題も笑いで突破できます。",
            "この結果を見てニヤッとしたあなた、もう精神レベルが強者すぎます。",
            "逆に神に愛されてる！今日のトラブルはすべて笑いの神様の仕業です。"
        ]
    }
};

const luckyItems = [
    "いつもよりお高めのコーヒー", "お気に入りの靴下", "ちょっとした深呼吸", 
    "昔好きだった曲", "スマホの画面拭き", "ピカピカの10円玉", 
    "コンビニの新作スイーツ", "背筋をピッと伸ばすこと", "お気に入りのペン",
    "明るい挨拶", "5分間のデジタルデトックス", "窓から見える青空"
];

// --- メインロジック ---
document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("start-screen");
    const resultScreen = document.getElementById("result-screen");
    const drawBtn = document.getElementById("draw-btn");
    const omikujiBox = document.getElementById("omikuji-box");
    const effectOverlay = document.getElementById("effect-overlay");
    
    const fortuneText = document.getElementById("fortune-text");
    const quoteText = document.getElementById("quote-text");
    const itemText = document.getElementById("item-text");

    // ローカルストレージキーの定義
    const STORAGE_KEY_RESULT = "omikuji_daily_result";
    const STORAGE_KEY_DATE = "omikuji_daily_date";

    // 本日の日付（YYYY-MM-DD）を取得
    function getTodayString() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }

    // すでに今日引いているかチェック
    function checkExistingResult() {
        const savedDate = localStorage.getItem(STORAGE_KEY_DATE);
        const todayStr = getTodayString();

        if (savedDate === todayStr) {
            const savedResult = JSON.parse(localStorage.getItem(STORAGE_KEY_RESULT));
            if (savedResult) {
                showResultScreen(savedResult, false); // 演出なしで表示
            }
        }
    }

    // おみくじの抽選
    function drawOmikuji() {
        const keys = Object.keys(fortuneData);
        
        // 確率調整（通常枠：大吉, 吉, 中吉, 小吉, 凶 = 各19%, レア枠：ラッキー, アンラッキー = 各5%）
        const rand = Math.random() * 100;
        let selectedKey = "daikichi";

        if (rand < 19) selectedKey = "daikichi";
        else if (rand < 38) selectedKey = "kichi";
        else if (rand < 57) selectedKey = "chukichi";
        else if (rand < 76) selectedKey = "shokichi";
        else if (rand < 90) selectedKey = "kyo";
        else if (rand < 95) selectedKey = "lucky";
        else selectedKey = "unlucky";

        const fortune = fortuneData[selectedKey];
        
        // 名言グループからランダム抽出
        const randomQuote = fortune.quotes[Math.floor(Math.random() * fortune.quotes.length)];
        
        // ラッキーアイテムをランダム抽出
        const randomItem = luckyItems[Math.floor(Math.random() * luckyItems.length)];

        return {
            key: selectedKey,
            name: fortune.name,
            class: fortune.class,
            bg: fortune.bg,
            isTarget: fortune.isTarget || false,
            quote: randomQuote,
            item: randomItem
        };
    }

    // 結果画面への反映と表示
    function showResultScreen(result, triggerAnimation = true) {
        // テキストの埋め込み
        fortuneText.innerText = result.name;
        fortuneText.className = `fortune-display ${result.class}`;
        quoteText.innerText = result.quote;
        itemText.innerText = result.item;

        // アンラッキー賞用（ふにゃっとした煽りフォント）の適用切り替え
        if (result.isTarget) {
            quoteText.classList.add("funya-font");
        } else {
            quoteText.classList.remove("funya-font");
        }

        // 背景色の変更
        document.body.style.backgroundColor = result.bg;
        document.body.classList.add("result-mode");

        if (triggerAnimation) {
            // 演出ありの場合
            runEffects(result.key);
            setTimeout(() => {
                startScreen.classList.add("hidden");
                resultScreen.classList.remove("hidden");
            }, 600); // 演出のフラッシュ後に画面切り替え
        } else {
            // 既に引いていて固定表示の場合
            startScreen.classList.add("hidden");
            resultScreen.classList.remove("hidden");
        }
    }

    // 運勢に応じたド派手な演出の実行
    function runEffects(key) {
        effectOverlay.innerHTML = ""; // 初期化

        if (key === "lucky") {
            // クラッカー（ポップで超明るい、カラフルなパーティクル）
            effectOverlay.classList.add("flash-white");
            createParticles(["#ff007f", "#00ffff", "#ffff00", "#00ff00", "#ff9900"], 60);
        } 
        else if (key === "kyo" || key === "unlucky") {
            // 雷や激しい光（サイバー・ダークパープルな閃光フラッシュ）
            effectOverlay.classList.add("flash-thunder");
            if (key === "unlucky") {
                createParticles(["#a855f7", "#c084fc", "#ffffff"], 30); // アンラッキーは紫の破片
            }
        } 
        else {
            // 通常の吉系（神社のご利益・神々しい和風：ゴールドや桜色のパーティクル）
            effectOverlay.classList.add("flash-white");
            createParticles(["#f59e0b", "#fbbf24", "#fef08a", "#fbcfe8"], 40);
        }

        // アニメーションクラスのクリーンアップ
        setTimeout(() => {
            effectOverlay.classList.remove("flash-white", "flash-thunder");
        }, 1000);
    }

    // パーティクルの生成
    function createParticles(colors, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle");
            
            // ランダムな位置・サイズ・色・速度を設定
            particle.style.left = Math.random() * 100 + "vw";
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 8 + 6;
            particle.style.width = size + "px";
            particle.style.height = size + "px";
            
            // クラッカー用に形状を四角や丸にばらつかせる
            if (Math.random() > 0.5) {
                particle.style.borderRadius = "0%";
            }

            particle.style.animationDuration = Math.random() * 2 + 1.5 + "s";
            particle.style.animationDelay = Math.random() * 0.4 + "s";

            effectOverlay.appendChild(particle);
        }
    }

    // ボタンクリック時のイベント
    drawBtn.addEventListener("click", () => {
        // ボタン連打防止
        drawBtn.disabled = true;
        
        // 直前の少し暗い状態から「シャカシャカ」と箱を振るアクション
        omikujiBox.classList.add("shaking");

        setTimeout(() => {
            omikujiBox.classList.remove("shaking");
            
            // おみくじの決定
            const result = drawOmikuji();

            // ローカルストレージに今日の結果を保存
            localStorage.setItem(STORAGE_KEY_DATE, getTodayString());
            localStorage.setItem(STORAGE_KEY_RESULT, JSON.stringify(result));

            // 結果の表示
            showResultScreen(result, true);
        }, 1200); // 1.2秒間振る演出
    }


);

    // 初期化チェック
    checkExistingResult();
});