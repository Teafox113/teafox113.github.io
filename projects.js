// 公開展示清單。每一件作品共用一個固定的 id，站台與程式庫放在同一筆。
const projects = [
  {
    id:'library', name:'微光書庫', category:'互動網站', platform:'WebGL 2 · 2.5D 視差', screen:'jpg',
    line:'WEBGL 多層架構2.5D場景建構遊戲試做。',
    body:'以 WebGL 2 將書架、樓梯和枝葉分層，透過視差模擬景深。可在場景中放置光源、縮放視角，並用手機傾斜控制鏡頭。',
    tags:'glow library 深度圖 互動場景 光影 閱讀 NB3 Codex', site:'https://glow-library-7m4k.beanfox.chatgpt.site', action:'進入書庫', repo:'glow-library'
  },
  {
    id:'yig', name:'伊格四張牌', category:'遊戲', platform:'網頁 · 邏輯解謎', screen:'jpg',
    line:'用六條線索，解開四張牌和 54 的祕密。',
    body:'從 26 張候選牌中選出四張，依序放上牌座。先讀最能縮小範圍的線索，再檢查牌面和所在位置是否同時滿足條件。手機可以點選或拖曳。',
    tags:'yig four cards 桌遊 推理 數字 益智', site:'https://yig-four-cards.beanfox.chatgpt.site', action:'開始解謎'
  },
  {
    id:'novel', name:'Novel Studio', category:'創作工具', platform:'Windows · 長篇寫作', screen:'png',
    line:'用 Tauri 和 SQLite 開發的本機小說編輯器。',
    body:'用 React 和 Tauri 製作的 Windows 小說編輯器，稿件與設定存放在本機 SQLite 資料庫。支援打字機模式、人物設定、世界觀管理與雙軸時間線。',
    tags:'繁體中文 小說 編輯器 世界觀 本機 React Tauri SQLite',repo:'novel-studio',release:true
  },
  {
    id:'bit', name:'BIT DRAW', category:'創作工具',platform:'JavaScript · 像素編輯',screen:'svg',caption:'專案原始標題圖',
    line:'JavaScript 像素畫編輯與圖像轉換工具。',
    body:'從照片或插畫重建像素格，每格保留單一顏色。支援逐格繪製、色盤與圖層編輯，也能用 JSON 指令描述編輯步驟。',
    tags:'bit draw 像素畫 美術 圖片 繪圖',repo:'bit-draw'
  },
  {
    id:'abyss', name:'Abyss / Ricochet',category:'遊戲',platform:'深淵彈珠 · 網頁 · v0.11.0',screen:'jpg',caption:'實際畫面 · 第一章「潮聲之下」｜沉沒檔案館',imageVersion:'0110',
    line:'用銀球敲開書閘，尋找妹妹留下的三頁手記。',
    body:'妹妹失蹤七天後，海浪送回了她的館員證。選擇雙撥片或反彈橫條，從沉沒檔案館一路打到深海之王的書桌。三章九波的旅程中，有十六種遺物可供搭配，還能把銀球送上第二層軌道。手機請直向遊玩。',
    tags:'克蘇魯 彈球 街機 深淵彈珠 pinball Roguelike 遺物',site:'https://abyss-ricochet-pocket.beanfox.chatgpt.site',action:'進入球桌'
  },
  {
    id:'fly', name:'果蠅桌寵',category:'實用工具',platform:'Windows · 實驗原型',screen:'png',
    line:'以 MaleCNS 神經模型模擬果蠅的桌寵原型。',
    body:'用 Python 製作的 Windows 桌寵，以果蠅神經模型模擬活動。腦圖同步顯示模擬訊號，方便對照果蠅動作與神經活動。',
    tags:'FlyCNS desktop pet Python 模擬 MaleCNS 桌面',repo:'FlyCNS-Desktop-Pet'
  },
  {
    id:'teafox',name:'Teafox 技術庫',category:'實用工具',platform:'Markdown · JSON · Python',
    line:'支援 Python 命令列查詢的繁中技術選型庫。',
    body:'依開發需求整理技術卡，記錄適用情境、限制與參考來源。可直接閱讀 Markdown、用 Python 命令列查詢，或由程式讀取 JSON 索引。',
    tags:'Teafox Technology Library 開發者 AI 技術選型 參考資料',repo:'Teafox-Technology-Library'
  },
  {
    id:'princess',name:'公主的防線',status:'開發中',category:'遊戲',platform:'網頁 · 復原試玩版',screen:'jpg',
    line:'在手機上重溫守住城堡的防守關卡。',
    body:'這是為朋友試玩整理的復原版本。把手機轉成橫向再進入遊戲，畫面會有更充裕的操作空間。進度留在遊玩的瀏覽器中，換裝置時不會跟著移動。',
    tags:'princess defense 防守 塔防 城堡',site:'https://princess-defense-playtest.beanfox.chatgpt.site',action:'開啟試玩版'
  },
  {
    id:'phone',name:'Phone Bridge',category:'實用工具',platform:'Windows · 區域網路傳輸',screen:'png',
    line:'以 C# 製作的手機與電腦區網傳檔工具。',
    body:'以 Windows 電腦作為接收端，透過區域網路接收手機的照片與影片。手機連上同一個私人 Wi-Fi 後，用瀏覽器即可傳送檔案。',
    tags:'iPhone Bridge 檔案 傳輸 照片 C#',repo:'iphone-bridge',release:true
  },
  {
    id:'pdf',name:'Vulpedit',category:'實用工具',platform:'Chrome / Edge · PDF 整理',
    line:'瀏覽器離線 PDF 拆分、合併與排序工具。',
    body:'在 Chrome 或 Edge 本機編輯 PDF，支援抽取頁面、重排、合併、蓋章與匯出。儲存庫保留歷史版原始碼，離線版可從發行頁取得。',
    tags:'PDF Manager 文件 編輯 離線',repo:'PDF_manager',release:true,related:'pdf-manager-chrome-policy'
  },
  {
    id:'inky',name:'Inky 繁中版',category:'創作工具',platform:'Inky 衍生版本 · 互動敘事',
    line:'Ink 分支劇本編輯與繁中翻譯工具。',
    body:'以 inkle 的 Inky 編輯器為基礎，加入繁體中文介面與 Ink 文字翻譯功能。可在同一個編輯環境檢視故事分支、對照原文與譯文。這是非官方衍生版本。',
    tags:'inky_tra inkle 故事 劇情 編譯器 fork',repo:'inky_tra'
  },
  {
    id:'chiangmai',name:'慢慢清邁',category:'互動網站',platform:'手機網頁 · 旅行指南',screen:'jpg',
    line:'把清邁和清萊的六天行程，裝進手機裡。',
    body:'用每天的路線串起寺院、餐廳和夜市。出門前可以翻景點圖鑑，走在路上再打開互動地圖，看看下一站和附近可以停留的地方。',
    tags:'泰國 清萊 旅遊 旅行地圖 Chiang Mai',site:'https://slow-chiangmai-feb2027-5p.beanfox.chatgpt.site',action:'瀏覽指南'
  },
  {
    id:'ferrea',name:'鐵狐體',category:'創作工具',platform:'Vulpes Ferrea · 拉丁標題字型',screen:'png',caption:'原始字型樣張',
    line:'自創字形 : 哥德字的筆畫搭配俐落的幾何斜角。',
    body:'自創字形 : 哥德字的筆畫搭配俐落的幾何斜角。適用於遊戲標題與大尺寸字樣，提供 OTF、TTF 和 WOFF2 格式。試字欄支援拉丁字母和數字。',
    tags:'Vulpes Ferrea OFL font 字體 字型 試字',repo:'vulpes-ferrea'
  }
];
