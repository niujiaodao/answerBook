// pages/answerbook/index.js - 繁體中文版
const answersData = [
  { "id": 1, "zh": "就是現在", "en": "Now is the time." },
  { "id": 2, "zh": "順其自然", "en": "Let it be." },
  { "id": 3, "zh": "換個角度看問題", "en": "Look at it from a different perspective." },
  { "id": 4, "zh": "你需要尋求他人的建議", "en": "Seek advice from others." },
  { "id": 5, "zh": "保持耐心，結果會讓你驚喜", "en": "Be patient, the result will surprise you." },
  { "id": 6, "zh": "不要猶豫", "en": "Don't hesitate." },
  { "id": 7, "zh": "放下執念", "en": "Let go of your obsession." },
  { "id": 8, "zh": "你會為此付出代價", "en": "You will pay a price for this." },
  { "id": 9, "zh": "答案就在你心中", "en": "The answer is within you." },
  { "id": 10, "zh": "再試一次", "en": "Try again." },
  { "id": 11, "zh": "這不值得你投入精力", "en": "It is not worth your energy." },
  { "id": 12, "zh": "結局是樂觀的", "en": "The outcome will be positive." },
  { "id": 13, "zh": "現在就採取行動", "en": "Take action now." },
  { "id": 14, "zh": "保持低調", "en": "Keep a low profile." },
  { "id": 15, "zh": "結果可能會讓人失望", "en": "The result may be disappointing." },
  { "id": 16, "zh": "相信你的第一直覺", "en": "Trust your first instinct." },
  { "id": 17, "zh": "這需要巨大的勇氣", "en": "This requires great courage." },
  { "id": 18, "zh": "這會帶來意想不到的改變", "en": "It will bring unexpected changes." },
  { "id": 19, "zh": "關注那些細節", "en": "Pay attention to the details." },
  { "id": 20, "zh": "你會得到支持的", "en": "You will be supported." },
  { "id": 21, "zh": "情況很快就會發生好轉", "en": "Situations will improve soon." },
  { "id": 22, "zh": "不要在此時做出決定", "en": "Don't make a decision at this time." },
  { "id": 23, "zh": "是的，絕對是的", "en": "Yes, absolutely." },
  { "id": 24, "zh": "絕不", "en": "Never." },
  { "id": 25, "zh": "這是一個絕佳的機會", "en": "It's a wonderful opportunity." },
  { "id": 26, "zh": "換一種方式表達", "en": "Express it in another way." },
  { "id": 27, "zh": "重新考慮你的計劃", "en": "Reconsider your plan." },
  { "id": 28, "zh": "你會發現隱藏的真相", "en": "You will discover a hidden truth." },
  { "id": 29, "zh": "不要害怕說不", "en": "Don't be afraid to say no." },
  { "id": 30, "zh": "讓它過去吧", "en": "Let it go." },
  { "id": 31, "zh": "時機尚未成熟", "en": "The time is not yet ripe." },
  { "id": 32, "zh": "多聽，少說", "en": "Listen more, talk less." },
  { "id": 33, "zh": "這會是一次寶貴的經驗", "en": "It will be a valuable experience." },
  { "id": 34, "zh": "接受這種改變", "en": "Accept the change." },
  { "id": 35, "zh": "你需要更多的信息", "en": "You need more information." },
  { "id": 36, "zh": "這正是你需要的", "en": "This is exactly what you need." },
  { "id": 37, "zh": "去尋找更有趣的事", "en": "Look for something more interesting." },
  { "id": 38, "zh": "你需要休息一下", "en": "You need a break." },
  { "id": 39, "zh": "堅持你的立場", "en": "Stick to your stand." },
  { "id": 40, "zh": "放棄也是一種智慧", "en": "Giving up is also wisdom." },
  { "id": 41, "zh": "結果取決於你的努力", "en": "The outcome depends on your effort." },
  { "id": 42, "zh": "這將是一個轉折點", "en": "This will be a turning point." },
  { "id": 43, "zh": "別太嚴肅了", "en": "Don't be so serious." },
  { "id": 44, "zh": "不要把時間浪費在抱怨上", "en": "Don't waste time complaining." },
  { "id": 45, "zh": "這是一個挑戰", "en": "It's a challenge." },
  { "id": 46, "zh": "你會感到非常滿足", "en": "You will feel very satisfied." },
  { "id": 47, "zh": "遵循傳統的方式", "en": "Follow the traditional way." },
  { "id": 48, "zh": "保持靈活性", "en": "Keep flexibility." },
  { "id": 49, "zh": "這是命中註定的", "en": "It is destiny." },
  { "id": 50, "zh": "這只是一個小障礙", "en": "This is just a small obstacle." },
  { "id": 51, "zh": "你需要獨立完成它", "en": "You need to do it independently." },
  { "id": 52, "zh": "不要忽視你的感受", "en": "Don't ignore your feelings." },
  { "id": 53, "zh": "這是一個雙贏的局面", "en": "It's a win-win situation." },
  { "id": 54, "zh": "結果會比你預想的快", "en": "It will happen sooner than you expect." },
  { "id": 55, "zh": "去冒險吧", "en": "Take the risk." },
  { "id": 56, "zh": "答案可能會讓你驚喜", "en": "The answer might surprise you." },
  { "id": 57, "zh": "不要被情緒左右", "en": "Don't be swayed by emotions." },
  { "id": 58, "zh": "你需要做出妥協", "en": "You need to make a compromise." },
  { "id": 59, "zh": "你會找到更好的", "en": "You will find something better." },
  { "id": 60, "zh": "一切都會好起來的", "en": "Everything will be fine." },
  { "id": 61, "zh": "多運動一下", "en": "Get more exercise." },
  { "id": 62, "zh": "聽一聽音樂", "en": "Listen to some music." },
  { "id": 63, "zh": "去旅行吧", "en": "Go on a trip." },
  { "id": 64, "zh": "保持微笑", "en": "Keep smiling." },
  { "id": 65, "zh": "給老朋友打個電話", "en": "Call an old friend." },
  { "id": 66, "zh": "換個髮型", "en": "Change your hairstyle." },
  { "id": 67, "zh": "買件新衣服", "en": "Buy some new clothes." },
  { "id": 68, "zh": "早點睡覺", "en": "Go to bed early." },
  { "id": 69, "zh": "別吃太飽", "en": "Don't overeat." },
  { "id": 70, "zh": "多喝水", "en": "Drink more water." },
  { "id": 71, "zh": "你會成功的", "en": "You will succeed." },
  { "id": 72, "zh": "這不是你的錯", "en": "It's not your fault." },
  { "id": 73, "zh": "相信奇蹟", "en": "Believe in miracles." },
  { "id": 74, "zh": "別想太多", "en": "Don't think too much." },
  { "id": 75, "zh": "順其自然吧", "en": "Just let it be." },
  { "id": 76, "zh": "你已經做得很好了", "en": "You've done a great job." },
  { "id": 77, "zh": "明天會更好", "en": "Tomorrow will be better." },
  { "id": 78, "zh": "勇敢一點", "en": "Be brave." },
  { "id": 79, "zh": "你是最棒的", "en": "You are the best." },
  { "id": 80, "zh": "別放棄", "en": "Don't give up." },
  { "id": 81, "zh": "這是一個坑", "en": "It's a trap." },
  { "id": 82, "zh": "快跑", "en": "Run fast." },
  { "id": 83, "zh": "別傻了", "en": "Don't be silly." },
  { "id": 84, "zh": "洗洗睡吧", "en": "Go wash up and sleep." },
  { "id": 85, "zh": "你想多了", "en": "You're overthinking." },
  { "id": 86, "zh": "沒門", "en": "No way." },
  { "id": 87, "zh": "做夢吧", "en": "Keep dreaming." },
  { "id": 88, "zh": "醒醒吧", "en": "Wake up." },
  { "id": 89, "zh": "那是必須的", "en": "That's for sure." },
  { "id": 90, "zh": "當然可以", "en": "Of course." },
  { "id": 91, "zh": "沒問題", "en": "No problem." },
  { "id": 92, "zh": "妥妥的", "en": "Definitely." },
  { "id": 93, "zh": "必須行", "en": "It must work." },
  { "id": 94, "zh": "看心情", "en": "Depends on mood." },
  { "id": 95, "zh": "看緣分", "en": "Depends on fate." },
  { "id": 96, "zh": "看臉", "en": "Depends on looks." },
  { "id": 97, "zh": "看錢包", "en": "Depends on wallet." },
  { "id": 98, "zh": "看天氣", "en": "Depends on weather." },
  { "id": 99, "zh": "保密", "en": "It's a secret." },
  { "id": 100, "zh": "不可說", "en": "Unspeakable." },
  { "id": 101, "zh": "換個人問問", "en": "Ask someone else." },
  { "id": 102, "zh": "等會兒再問", "en": "Ask again later." },
  { "id": 103, "zh": "你確定要問？", "en": "Are you sure you want to ask?" },
  { "id": 104, "zh": "別問我", "en": "Don't ask me." },
  { "id": 105, "zh": "我也沒主意", "en": "I have no idea either." },
  { "id": 106, "zh": "你自己定吧", "en": "Decide for yourself." },
  { "id": 107, "zh": "問問你媽", "en": "Ask your mom." },
  { "id": 108, "zh": "問問你爸", "en": "Ask your dad." },
  { "id": 109, "zh": "問問你對象", "en": "Ask your partner." },
  { "id": 110, "zh": "問問你老闆", "en": "Ask your boss." },
  { "id": 111, "zh": "去做吧", "en": "Just do it." },
  { "id": 112, "zh": "別做了", "en": "Stop doing it." },
  { "id": 113, "zh": "再想想", "en": "Think it over." },
  { "id": 114, "zh": "再等兩天", "en": "Wait two more days." },
  { "id": 115, "zh": "現在就去", "en": "Go right now." },
  { "id": 116, "zh": "慢點來", "en": "Take it slow." },
  { "id": 117, "zh": "快點做", "en": "Do it quickly." },
  { "id": 118, "zh": "用心做", "en": "Do it with your heart." },
  { "id": 119, "zh": "隨便做", "en": "Do it casually." },
  { "id": 120, "zh": "認真點", "en": "Be serious." },
  { "id": 121, "zh": "別太累", "en": "Don't get too tired." },
  { "id": 122, "zh": "拼一把", "en": "Give it a shot." },
  { "id": 123, "zh": "隨它去", "en": "Let it go." },
  { "id": 124, "zh": "別後悔", "en": "No regrets." },
  { "id": 125, "zh": "向前看", "en": "Look forward." },
  { "id": 126, "zh": "回頭看", "en": "Look back." },
  { "id": 127, "zh": "向上看", "en": "Look up." },
  { "id": 128, "zh": "向下看", "en": "Look down." },
  { "id": 129, "zh": "向左看", "en": "Look left." },
  { "id": 130, "zh": "向右看", "en": "Look right." },
  { "id": 131, "zh": "會有好運", "en": "Good luck will come." },
  { "id": 132, "zh": "會有驚喜", "en": "There will be a surprise." },
  { "id": 133, "zh": "會有麻煩", "en": "There will be trouble." },
  { "id": 134, "zh": "會有轉機", "en": "There will be a turn." },
  { "id": 135, "zh": "會有收穫", "en": "There will be a harvest." },
  { "id": 136, "zh": "會有損失", "en": "There will be a loss." },
  { "id": 137, "zh": "會有禮物", "en": "There will be a gift." },
  { "id": 138, "zh": "會有愛情", "en": "There will be love." },
  { "id": 139, "zh": "會有金錢", "en": "There will be money." },
  { "id": 140, "zh": "會有健康", "en": "There will be health." },
  { "id": 141, "zh": "相信自己", "en": "Trust yourself." },
  { "id": 142, "zh": "相信他人", "en": "Trust others." },
  { "id": 143, "zh": "相信直覺", "en": "Trust your intuition." },
  { "id": 144, "zh": "相信邏輯", "en": "Trust logic." },
  { "id": 145, "zh": "相信時間", "en": "Trust time." },
  { "id": 146, "zh": "相信緣分", "en": "Trust fate." },
  { "id": 147, "zh": "相信真理", "en": "Trust truth." },
  { "id": 148, "zh": "相信法律", "en": "Trust law." },
  { "id": 149, "zh": "相信科學", "en": "Trust science." },
  { "id": 150, "zh": "相信上帝", "en": "Trust God." },
  { "id": 151, "zh": "這是一個誤會", "en": "It's a misunderstanding." },
  { "id": 152, "zh": "這是一個機會", "en": "It's an opportunity." },
  { "id": 153, "zh": "這是一個考驗", "en": "It's a test." },
  { "id": 154, "zh": "這是一個笑話", "en": "It's a joke." },
  { "id": 155, "zh": "這是一個秘密", "en": "It's a secret." },
  { "id": 156, "zh": "這是一個開始", "en": "It's a beginning." },
  { "id": 157, "zh": "這是一個結束", "en": "It's an end." },
  { "id": 158, "zh": "這是一個過程", "en": "It's a process." },
  { "id": 159, "zh": "這是一個教訓", "en": "It's a lesson." },
  { "id": 160, "zh": "這是一個禮物", "en": "It's a gift." },
  { "id": 161, "zh": "別太貪心", "en": "Don't be too greedy." },
  { "id": 162, "zh": "別太自私", "en": "Don't be too selfish." },
  { "id": 163, "zh": "別太死板", "en": "Don't be too rigid." },
  { "id": 164, "zh": "別太衝動", "en": "Don't be too impulsive." },
  { "id": 165, "zh": "別太懶惰", "en": "Don't be too lazy." },
  { "id": 166, "zh": "別太驕傲", "en": "Don't be too proud." },
  { "id": 167, "zh": "別太自卑", "en": "Don't be too humble." },
  { "id": 168, "zh": "別太固執", "en": "Don't be too stubborn." },
  { "id": 169, "zh": "別太軟弱", "en": "Don't be too weak." },
  { "id": 170, "zh": "別太強硬", "en": "Don't be too tough." },
  { "id": 171, "zh": "保持安靜", "en": "Keep quiet." },
  { "id": 172, "zh": "保持熱情", "en": "Keep enthusiastic." },
  { "id": 173, "zh": "保持理智", "en": "Keep rational." },
  { "id": 174, "zh": "保持清醒", "en": "Keep awake." },
  { "id": 175, "zh": "保持善良", "en": "Keep kind." },
  { "id": 176, "zh": "保持誠實", "en": "Keep honest." },
  { "id": 177, "zh": "保持神秘", "en": "Keep mysterious." },
  { "id": 178, "zh": "保持自信", "en": "Keep confident." },
  { "id": 179, "zh": "保持謙虛", "en": "Keep humble." },
  { "id": 180, "zh": "保持平衡", "en": "Keep balance." },
  { "id": 181, "zh": "你需要學習", "en": "You need to learn." },
  { "id": 182, "zh": "你需要放鬆", "en": "You need to relax." },
  { "id": 183, "zh": "你需要改變", "en": "You need to change." },
  { "id": 184, "zh": "你需要堅持", "en": "You need to persevere." },
  { "id": 185, "zh": "你需要原諒", "en": "You need to forgive." },
  { "id": 186, "zh": "你需要道歉", "en": "You need to apologize." },
  { "id": 187, "zh": "你需要獨立", "en": "You need to be independent." },
  { "id": 188, "zh": "你需要合作", "en": "You need to cooperate." },
  { "id": 189, "zh": "你需要勇氣", "en": "You need courage." },
  { "id": 190, "zh": "你需要智慧", "en": "You need wisdom." },
  { "id": 191, "zh": "去讀書吧", "en": "Go read a book." },
  { "id": 192, "zh": "去運動吧", "en": "Go exercise." },
  { "id": 193, "zh": "去社交吧", "en": "Go socializing." },
  { "id": 194, "zh": "去睡覺吧", "en": "Go to sleep." },
  { "id": 195, "zh": "去大吃一頓吧", "en": "Go have a big meal." },
  { "id": 196, "zh": "去買買買吧", "en": "Go shopping." },
  { "id": 197, "zh": "去發呆吧", "en": "Go dazing." },
  { "id": 198, "zh": "去冥想吧", "en": "Go meditating." },
  { "id": 199, "zh": "去唱歌吧", "en": "Go singing." },
  { "id": 200, "zh": "去跳舞吧", "en": "Go dancing." },
  { "id": 201, "zh": "這是一個圈套", "en": "It's a snare." },
  { "id": 202, "zh": "別被忽悠了", "en": "Don't be fooled." },
  { "id": 203, "zh": "擦亮眼睛", "en": "Keep your eyes open." },
  { "id": 204, "zh": "捂緊錢包", "en": "Hold your wallet tight." },
  { "id": 205, "zh": "留個心眼", "en": "Be cautious." },
  { "id": 206, "zh": "別當真", "en": "Don't take it seriously." },
  { "id": 207, "zh": "隨他去吧", "en": "Let it be." },
  { "id": 208, "zh": "別理他", "en": "Ignore him." },
  { "id": 209, "zh": "你是对的", "en": "You are right." },
  { "id": 210, "zh": "你是錯的", "en": "You are wrong." },
  { "id": 211, "zh": "這太難了", "en": "This is too difficult." },
  { "id": 212, "zh": "這太容易了", "en": "This is too easy." },
  { "id": 213, "zh": "這太瘋狂了", "en": "This is too crazy." },
  { "id": 214, "zh": "這太無聊了", "en": "This is too boring." },
  { "id": 215, "zh": "這太棒了", "en": "This is great." },
  { "id": 216, "zh": "這太糟糕了", "en": "This is terrible." },
  { "id": 217, "zh": "這太神奇了", "en": "This is amazing." },
  { "id": 218, "zh": "這太普通了", "en": "This is ordinary." },
  { "id": 219, "zh": "這太貴了", "en": "This is too expensive." },
  { "id": 220, "zh": "這太便宜了", "en": "This is too cheap." },
  { "id": 221, "zh": "珍惜眼前人", "en": "Cherish the one in front of you." },
  { "id": 222, "zh": "忘掉過去", "en": "Forget the past." },
  { "id": 223, "zh": "活在當下", "en": "Live in the moment." },
  { "id": 224, "zh": "展望未來", "en": "Look to the future." },
  { "id": 225, "zh": "愛自己", "en": "Love yourself." },
  { "id": 226, "zh": "愛他人", "en": "Love others." },
  { "id": 227, "zh": "保持好奇心", "en": "Keep curious." },
  { "id": 228, "zh": "保持童心", "en": "Keep a childlike heart." },
  { "id": 229, "zh": "保持平常心", "en": "Keep a normal heart." },
  { "id": 230, "zh": "保持進取心", "en": "Keep enterprising." },
  { "id": 231, "zh": "換個環境", "en": "Change the environment." },
  { "id": 232, "zh": "換個心情", "en": "Change the mood." },
  { "id": 233, "zh": "換個口味", "en": "Change the taste." },
  { "id": 234, "zh": "換個思路", "en": "Change the thinking." },
  { "id": 235, "zh": "換個朋友", "en": "Change friends." },
  { "id": 236, "zh": "換個話題", "en": "Change the topic." },
  { "id": 237, "zh": "換個角度", "en": "Change the angle." },
  { "id": 238, "zh": "換個說法", "en": "Change the wording." },
  { "id": 239, "zh": "換個活法", "en": "Change the way of living." },
  { "id": 240, "zh": "換個夢想", "en": "Change the dream." },
  { "id": 241, "zh": "別自尋煩惱", "en": "Don't look for trouble." },
  { "id": 242, "zh": "別鑽牛角尖", "en": "Don't go into a dead end." },
  { "id": 243, "zh": "別杞人憂天", "en": "Don't worry about nothing." },
  { "id": 244, "zh": "別異想天開", "en": "Don't be whimsical." },
  { "id": 245, "zh": "別得意忘形", "en": "Don't get carried away." },
  { "id": 246, "zh": "別垂頭喪氣", "en": "Don't be dejected." },
  { "id": 247, "zh": "別心猿意馬", "en": "Don't be distracted." },
  { "id": 248, "zh": "別優柔寡斷", "en": "Don't be indecisive." },
  { "id": 249, "zh": "別固執己見", "en": "Don't be opinionated." },
  { "id": 250, "zh": "別隨波逐流", "en": "Don't drift with the tide." },
  { "id": 251, "zh": "這是一個坑", "en": "It's a pit." },
  { "id": 252, "zh": "繞著走", "en": "Walk around it." },
  { "id": 253, "zh": "跳過去", "en": "Jump over." },
  { "id": 254, "zh": "填平它", "en": "Fill it up." },
  { "id": 255, "zh": "掉進去也沒事", "en": "It's fine to fall in." },
  { "id": 256, "zh": "會有救援", "en": "There will be rescue." },
  { "id": 257, "zh": "自己爬出來", "en": "Climb out by yourself." },
  { "id": 258, "zh": "在坑裡歇會兒", "en": "Rest in the pit for a while." },
  { "id": 259, "zh": "坑裡有寶藏", "en": "There are treasures in the pit." },
  { "id": 260, "zh": "坑外有風景", "en": "There are sceneries outside." },
  { "id": 261, "zh": "聽天由命", "en": "Leave it to fate." },
  { "id": 262, "zh": "人定勝天", "en": "Man can conquer nature." },
  { "id": 263, "zh": "盡力而為", "en": "Do your best." },
  { "id": 264, "zh": "量力而行", "en": "Act according to your capability." },
  { "id": 265, "zh": "順勢而為", "en": "Act according to the trend." },
  { "id": 266, "zh": "反其道而行之", "en": "Do the opposite." },
  { "id": 267, "zh": "謀事在人", "en": "Planning lies with man." },
  { "id": 268, "zh": "成事在天", "en": "Success lies with heaven." },
  { "id": 269, "zh": "天道酬勤", "en": "God rewards the diligent." },
  { "id": 270, "zh": "厚德載物", "en": "Great virtue carries all things." },
  { "id": 271, "zh": "沒那麼糟", "en": "Not that bad." },
  { "id": 272, "zh": "比這更糟", "en": "Worse than this." },
  { "id": 273, "zh": "已經到頭了", "en": "It has come to an end." },
  { "id": 274, "zh": "剛開始呢", "en": "It's just beginning." },
  { "id": 275, "zh": "還會再見的", "en": "Will see each other again." },
  { "id": 276, "zh": "永別了", "en": "Farewell forever." },
  { "id": 277, "zh": "沒人在乎", "en": "Nobody cares." },
  { "id": 278, "zh": "大家都在看", "en": "Everyone is watching." },
  { "id": 279, "zh": "這是個錯覺", "en": "It's an illusion." },
  { "id": 280, "zh": "這是現實", "en": "This is reality." },
  { "id": 281, "zh": "你會很累", "en": "You will be very tired." },
  { "id": 282, "zh": "你會很輕鬆", "en": "You will be very relaxed." },
  { "id": 283, "zh": "你會很窮", "en": "You will be very poor." },
  { "id": 284, "zh": "你會很富", "en": "You will be very rich." },
  { "id": 285, "zh": "你會很美", "en": "You will be very beautiful." },
  { "id": 286, "zh": "你會很帥", "en": "You will be very handsome." },
  { "id": 287, "zh": "你會很聰明", "en": "You will be very smart." },
  { "id": 288, "zh": "你會很幸福", "en": "You will be very happy." },
  { "id": 289, "zh": "你會很健康", "en": "You will be very healthy." },
  { "id": 290, "zh": "你會很長壽", "en": "You will have a long life." },
  { "id": 291, "zh": "就是它了", "en": "That's it." },
  { "id": 292, "zh": "不是它", "en": "Not that." },
  { "id": 293, "zh": "再找找", "en": "Look further." },
  { "id": 294, "zh": "別找了", "en": "Stop looking." },
  { "id": 295, "zh": "它就在那", "en": "It's right there." },
  { "id": 296, "zh": "它不在那", "en": "It's not there." },
  { "id": 297, "zh": "遠在天邊", "en": "Far away." },
  { "id": 298, "zh": "近在眼前", "en": "Right before your eyes." },
  { "id": 299, "zh": "眾裡尋他千百度", "en": "Searched for it a thousand times." },
  { "id": 300, "zh": "驀然回首", "en": "Suddenly looking back." }
];

Page({
  data: {
    answer: null,
    isFlipping: false,
    isShowingAnswer: false,
    countdown: 6,
    history: []
  },

  // 獲取答案
  getAnswer() {
    if (this.data.answer) return;

    // 震動反饋
    wx.vibrateShort({
      type: 'medium'
    });

    // 模擬翻書動畫時間
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * answersData.length);
      const answer = answersData[randomIndex];

      this.setData({
        answer: answer,
        isShowingAnswer: true,
        countdown: 6
      });

      // 開始倒計時
      this.startCountdown();

      // 添加到歷史記錄
      const history = this.data.history;
      history.unshift(answer);
      if (history.length > 5) {
        history.pop();
      }
      this.setData({
        history: history
      });
    }, 600);
  },

  // 開始倒計時
  startCountdown() {
    let seconds = 6;

    // 立即更新一次
    this.setData({
      countdown: seconds
    });

    this.countdownTimer = setInterval(() => {
      seconds--;
      this.setData({
        countdown: seconds
      });

      if (seconds <= 0) {
        clearInterval(this.countdownTimer);
        // 倒計時結束後回到封面
        this.setData({
          answer: null,
          isShowingAnswer: false,
          countdown: 6
        });
      }
    }, 1000);
  },

  // 打開書
  openBook() {
    // 如果已有答案，不允許點擊
    if (this.data.answer) {
      return;
    }
    this.getAnswer();
  },

  // 重置書
  resetBook() {
    if (this.data.isShowingAnswer) {
      // 如果正在展示答案，顯示提示
      wx.showToast({
        title: `請等待 ${this.data.countdown} 秒`,
        icon: 'none',
        duration: 2000
      });
      return;
    }

    // 清除倒計時定時器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }

    // 清除答案
    this.setData({
      answer: null,
      isShowingAnswer: false,
      countdown: 6
    });
  },

  onUnload() {
    // 清除定時器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '答案之書 - 心中的疑惑，這裡都有答案',
      path: '/pages/answerbook/index'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '答案之書 - 心中的疑惑，這裡都有答案',
      imageUrl: '/images/share.png'
    };
  }
});
