# 本アプリの系列と207カテゴリの所属案

2026-12-06。**レビュー用。現行JSONのseriesは変更していない。** 命名軸の補足は[naming-axis.md](naming-axis.md)。従来の18系列の撤回案を置き換える設計資料である。

11系列は物理的な棚でなく、異星の鑑定者が物へ与えた意味の棚とする。同じ物の5候補は、原則として同じ大系列の意味を保つ。各カテゴリにA〜Lを均等に割り当てない。系列内のすべての名前を同じ語尾にせず、近い品に反復と対を作る。

207カテゴリを8〜12系列へ全て入れる依頼を優先し、3〜10カテゴリという目安は近い品を比較する小グループ用とした。Kは各系列で最大一カテゴリに限る候補枠で、必須の件数ではない。K指定のカテゴリでも全5案を素っ気なくする訳ではない。下記のK枠のうち、今回実際に名と文章まで作るのはリモコンの一案のみ。

## 11系列の定義

| ID / 系列 | カテゴリ数 | 主な型 | 意味と命名規則 | 避ける単純化 | Kの候補枠 |
| --- | ---: | --- | --- | --- | --- |
| `inner_weather` / ほどけない気分シリーズ | 5 | G＋B | 硬い物・輝く物を、感情や精神作用を閉じ込めた器官として評価する。小さな分類名と概念語を組み合わせ、技術的な外来語も同居させる。 | 石や貝を必ず結晶と呼ばない。記憶や感情が固まったという意味の軸を共有する。 | 今回はなし |
| `absent_owner` / 消えた持ち主シリーズ | 28 | D＋L | 持ち主を失った記録具や身分の印を、言い残した言葉・役職・約束・仕事の記憶として読む。近い品だけ語尾や肩書きを対応させる。 | 単語を感傷的にするだけでなく、その形へ何を託したかを固有に記す。 | receipt（将来案を一枠だけ確保） |
| `edible_ambition` / ひとくちの野心シリーズ | 28 | A＋H | 栄養を蓄えた実や食物を、生き物の企み・欲・偽装として読む。カタカナ和語と短い生態名を主にする。 | 同じ実の変種は対応名。近縁でない食材を全てノミで統一しない。 | banana_peel |
| `oversized_neighbors` / となりの大人物シリーズ | 15 | C＋I | 生体や生体を模す物を、小さな観察者から見た階級・領土・気分・役割で読む。称号と呼び名を混ぜる。 | 生体と模型の差は解析文へ残す。売買・捕獲対象として扱わない。 | 今回はなし |
| `borrowed_persona` / もうひとつの素顔シリーズ | 26 | I＋D | 身に付ける品を、持ち主の体や社会的な顔の身代わりと考える。目・足・口のもう一人の役職や私生活が名前に出る。 | 単なる機能増幅装置と説明しない。左右の対は意味の対にもできる。 | mask（状態が見える場合のみ） |
| `unseen_visitors` / 聞こえない来客シリーズ | 14 | B＋J | 映像・声・命令を、離れた知性や噂が訪れる仕組みとして読む。機械名へ気分や秘密の語を混ぜる。 | 情報機器を一律に窓と呼び替える方式は採らない。高度な通信を知る宇宙船の価値観で扱う。 | remote の1候補 |
| `indoor_lodgers` / はたらく居候シリーズ | 32 | I＋D | 住まいへ常駐して住民の仕事や休息を肩代わりする品。働き者と怠け者、迎える側と待つ側の態度を与える。 | 家電、家具、清掃具の形は違っても、住民との労働関係を意味の軸とする。 | box |
| `dormant_power` / ねむれる動力シリーズ | 7 | B＋J | 小さな殻や線に、未発現の力・意志・動力源を見出す。機械風の造語と精神的な燃料を併置する。 | 電池を全部種や豆へ言い換えず、どんな力を信じているかで近縁名を作る。 | 今回はなし |
| `circular_odyssey` / 終点知らずの冒険シリーズ | 23 | B＋I | 移動や遊びを、使命・征服・未完の旅と誤解する。乗物の殻の形だけでなく、進み方や戻り方を肩書きへする。 | 競技道具をすべて兵器にしない。大小の模型は対の格差にもできる。 | toy_car |
| `bottomless_welcome` / もてなしの底なしシリーズ | 18 | B＋D | 器や食具へ、迎える客や食欲に対する見栄・期待・儀礼を読み取る。蓄える品と渡す品で互いに対応する名を置く。 | 前稿の水面をダムへ縮めるだけの系列は廃止。何のために空けて待つかを語る。 | wine_glass（将来案を一枠だけ確保） |
| `abandoned_garden` / 置きざりの庭シリーズ | 11 | A＋D | 成長する物と落ちた自然物を、まだ続く支度・果たせない帰郷・季節の記録として読む。生態名と私生活の語が混じる。 | 園芸の機能説明や、全品を空気工場へ置き換える命名は避ける。 | sand |

## 所属案: 207カテゴリ

同じカテゴリを二重所属させず、既存JSONのidと英語ラベルを維持した。表は現在の辞書順（先頭80件はCOCO順）。分類の妥当性もレビュー対象であり、所属を確定した実装ではない。

| No. | ID / 英語ラベル | 日本語 | 提案する系列 |
| ---: | --- | --- | --- |
| 1 | `person` / person | 人 | となりの大人物シリーズ |
| 2 | `bicycle` / bicycle | 自転車 | 終点知らずの冒険シリーズ |
| 3 | `car` / car | 自動車 | 終点知らずの冒険シリーズ |
| 4 | `motorcycle` / motorcycle | バイク | 終点知らずの冒険シリーズ |
| 5 | `airplane` / airplane | 飛行機 | 終点知らずの冒険シリーズ |
| 6 | `bus` / bus | バス | 終点知らずの冒険シリーズ |
| 7 | `train` / train | 電車 | 終点知らずの冒険シリーズ |
| 8 | `truck` / truck | トラック | 終点知らずの冒険シリーズ |
| 9 | `boat` / boat | 船 | 終点知らずの冒険シリーズ |
| 10 | `traffic_light` / traffic light | 信号機 | 聞こえない来客シリーズ |
| 11 | `fire_hydrant` / fire hydrant | 消火栓 | はたらく居候シリーズ |
| 12 | `stop_sign` / stop sign | 停止標識 | 聞こえない来客シリーズ |
| 13 | `parking_meter` / parking meter | パーキングメーター | 聞こえない来客シリーズ |
| 14 | `bench` / bench | ベンチ | はたらく居候シリーズ |
| 15 | `bird` / bird | 鳥 | となりの大人物シリーズ |
| 16 | `cat` / cat | 猫 | となりの大人物シリーズ |
| 17 | `dog` / dog | 犬 | となりの大人物シリーズ |
| 18 | `horse` / horse | 馬 | となりの大人物シリーズ |
| 19 | `sheep` / sheep | 羊 | となりの大人物シリーズ |
| 20 | `cow` / cow | 牛 | となりの大人物シリーズ |
| 21 | `elephant` / elephant | 象 | となりの大人物シリーズ |
| 22 | `bear` / bear | 熊 | となりの大人物シリーズ |
| 23 | `zebra` / zebra | シマウマ | となりの大人物シリーズ |
| 24 | `giraffe` / giraffe | キリン | となりの大人物シリーズ |
| 25 | `backpack` / backpack | リュック | 終点知らずの冒険シリーズ |
| 26 | `umbrella` / umbrella | 傘 | 終点知らずの冒険シリーズ |
| 27 | `handbag` / handbag | ハンドバッグ | 終点知らずの冒険シリーズ |
| 28 | `tie` / tie | ネクタイ | もうひとつの素顔シリーズ |
| 29 | `suitcase` / suitcase | スーツケース | 終点知らずの冒険シリーズ |
| 30 | `frisbee` / frisbee | フリスビー | 終点知らずの冒険シリーズ |
| 31 | `skis` / skis | スキー板 | 終点知らずの冒険シリーズ |
| 32 | `snowboard` / snowboard | スノーボード | 終点知らずの冒険シリーズ |
| 33 | `sports_ball` / sports ball | ボール | 終点知らずの冒険シリーズ |
| 34 | `kite` / kite | たこ | 終点知らずの冒険シリーズ |
| 35 | `baseball_bat` / baseball bat | バット | 終点知らずの冒険シリーズ |
| 36 | `baseball_glove` / baseball glove | グローブ | 終点知らずの冒険シリーズ |
| 37 | `skateboard` / skateboard | スケートボード | 終点知らずの冒険シリーズ |
| 38 | `surfboard` / surfboard | サーフボード | 終点知らずの冒険シリーズ |
| 39 | `tennis_racket` / tennis racket | テニスラケット | 終点知らずの冒険シリーズ |
| 40 | `bottle` / bottle | 瓶 | もてなしの底なしシリーズ |
| 41 | `wine_glass` / wine glass | ワイングラス | もてなしの底なしシリーズ |
| 42 | `cup` / cup | コップ | もてなしの底なしシリーズ |
| 43 | `fork` / fork | フォーク | もてなしの底なしシリーズ |
| 44 | `knife` / knife | ナイフ | もてなしの底なしシリーズ |
| 45 | `spoon` / spoon | スプーン | もてなしの底なしシリーズ |
| 46 | `bowl` / bowl | ボウル | もてなしの底なしシリーズ |
| 47 | `banana` / banana | バナナ | ひとくちの野心シリーズ |
| 48 | `apple` / apple | りんご | ひとくちの野心シリーズ |
| 49 | `sandwich` / sandwich | サンドイッチ | ひとくちの野心シリーズ |
| 50 | `orange` / orange | オレンジ | ひとくちの野心シリーズ |
| 51 | `broccoli` / broccoli | ブロッコリー | ひとくちの野心シリーズ |
| 52 | `carrot` / carrot | にんじん | ひとくちの野心シリーズ |
| 53 | `hot_dog` / hot dog | ホットドッグ | ひとくちの野心シリーズ |
| 54 | `pizza` / pizza | ピザ | ひとくちの野心シリーズ |
| 55 | `donut` / donut | ドーナツ | ひとくちの野心シリーズ |
| 56 | `cake` / cake | ケーキ | ひとくちの野心シリーズ |
| 57 | `chair` / chair | 椅子 | はたらく居候シリーズ |
| 58 | `couch` / couch | ソファ | はたらく居候シリーズ |
| 59 | `potted_plant` / potted plant | 鉢植え | 置きざりの庭シリーズ |
| 60 | `bed` / bed | ベッド | はたらく居候シリーズ |
| 61 | `dining_table` / dining table | 食卓 | はたらく居候シリーズ |
| 62 | `toilet` / toilet | トイレ | はたらく居候シリーズ |
| 63 | `tv` / tv | テレビ | 聞こえない来客シリーズ |
| 64 | `laptop` / laptop | ノートパソコン | 聞こえない来客シリーズ |
| 65 | `mouse` / mouse | マウス | 聞こえない来客シリーズ |
| 66 | `remote` / remote | リモコン | 聞こえない来客シリーズ |
| 67 | `keyboard` / keyboard | キーボード | 聞こえない来客シリーズ |
| 68 | `cell_phone` / cell phone | スマートフォン | 聞こえない来客シリーズ |
| 69 | `microwave` / microwave | 電子レンジ | はたらく居候シリーズ |
| 70 | `oven` / oven | オーブン | はたらく居候シリーズ |
| 71 | `toaster` / toaster | トースター | はたらく居候シリーズ |
| 72 | `sink` / sink | シンク | はたらく居候シリーズ |
| 73 | `refrigerator` / refrigerator | 冷蔵庫 | はたらく居候シリーズ |
| 74 | `book` / book | 本 | 消えた持ち主シリーズ |
| 75 | `clock` / clock | 時計 | 消えた持ち主シリーズ |
| 76 | `vase` / vase | 花瓶 | 置きざりの庭シリーズ |
| 77 | `scissors` / scissors | はさみ | 消えた持ち主シリーズ |
| 78 | `teddy_bear` / teddy bear | くまのぬいぐるみ | となりの大人物シリーズ |
| 79 | `hair_drier` / hair drier | ドライヤー | もうひとつの素顔シリーズ |
| 80 | `toothbrush` / toothbrush | 歯ブラシ | もうひとつの素顔シリーズ |
| 81 | `pen` / pen | ペン | 消えた持ち主シリーズ |
| 82 | `pencil` / pencil | 鉛筆 | 消えた持ち主シリーズ |
| 83 | `eraser` / eraser | 消しゴム | 消えた持ち主シリーズ |
| 84 | `notebook` / notebook | ノート | 消えた持ち主シリーズ |
| 85 | `wallet` / wallet | 財布 | 消えた持ち主シリーズ |
| 86 | `key` / key | 鍵 | 消えた持ち主シリーズ |
| 87 | `glasses` / glasses | メガネ | もうひとつの素顔シリーズ |
| 88 | `plush_toy` / plush toy | ぬいぐるみ | となりの大人物シリーズ |
| 89 | `plastic_bottle` / plastic bottle | ペットボトル | もてなしの底なしシリーズ |
| 90 | `snack_bag` / snack bag | 袋菓子 | ひとくちの野心シリーズ |
| 91 | `shoes` / shoes | 靴 | もうひとつの素顔シリーズ |
| 92 | `earphones` / earphones | イヤホン | 聞こえない来客シリーズ |
| 93 | `charger` / charger | 充電器 | ねむれる動力シリーズ |
| 94 | `lipstick` / lipstick | 口紅 | もうひとつの素顔シリーズ |
| 95 | `cosmetics_compact` / cosmetics compact | 化粧コンパクト | もうひとつの素顔シリーズ |
| 96 | `hand` / hand | 手 | となりの大人物シリーズ |
| 97 | `plant` / plant | 植物 | 置きざりの庭シリーズ |
| 98 | `flower` / flower | 花 | 置きざりの庭シリーズ |
| 99 | `leaf` / leaf | 葉 | 置きざりの庭シリーズ |
| 100 | `stone` / stone | 石 | ほどけない気分シリーズ |
| 101 | `shell` / shell | 貝殻 | ほどけない気分シリーズ |
| 102 | `coin` / coin | 硬貨 | 消えた持ち主シリーズ |
| 103 | `receipt` / receipt | レシート | 消えた持ち主シリーズ |
| 104 | `tissue` / tissue | ティッシュ | はたらく居候シリーズ |
| 105 | `towel` / towel | タオル | はたらく居候シリーズ |
| 106 | `soap` / soap | せっけん | もうひとつの素顔シリーズ |
| 107 | `shampoo` / shampoo | シャンプー | もうひとつの素顔シリーズ |
| 108 | `toothpaste` / toothpaste | 歯みがき粉 | もうひとつの素顔シリーズ |
| 109 | `comb` / comb | くし | もうひとつの素顔シリーズ |
| 110 | `hair_clip` / hair clip | ヘアクリップ | もうひとつの素顔シリーズ |
| 111 | `mirror` / mirror | 鏡 | もうひとつの素顔シリーズ |
| 112 | `watch` / watch | 腕時計 | 消えた持ち主シリーズ |
| 113 | `ring` / ring | 指輪 | ほどけない気分シリーズ |
| 114 | `necklace` / necklace | ネックレス | ほどけない気分シリーズ |
| 115 | `bracelet` / bracelet | ブレスレット | ほどけない気分シリーズ |
| 116 | `mask` / mask | マスク | もうひとつの素顔シリーズ |
| 117 | `hat` / hat | 帽子 | もうひとつの素顔シリーズ |
| 118 | `socks` / socks | 靴下 | もうひとつの素顔シリーズ |
| 119 | `shirt` / shirt | シャツ | もうひとつの素顔シリーズ |
| 120 | `pants` / pants | ズボン | もうひとつの素顔シリーズ |
| 121 | `belt` / belt | ベルト | もうひとつの素顔シリーズ |
| 122 | `slippers` / slippers | スリッパ | もうひとつの素顔シリーズ |
| 123 | `water_bottle` / water bottle | 水筒 | もてなしの底なしシリーズ |
| 124 | `mug` / mug | マグカップ | もてなしの底なしシリーズ |
| 125 | `plate` / plate | 皿 | もてなしの底なしシリーズ |
| 126 | `chopsticks` / chopsticks | 箸 | もてなしの底なしシリーズ |
| 127 | `kettle` / kettle | やかん | もてなしの底なしシリーズ |
| 128 | `frying_pan` / frying pan | フライパン | もてなしの底なしシリーズ |
| 129 | `pot` / pot | 鍋 | もてなしの底なしシリーズ |
| 130 | `rice_cooker` / rice cooker | 炊飯器 | はたらく居候シリーズ |
| 131 | `food_container` / food container | 保存容器 | もてなしの底なしシリーズ |
| 132 | `can` / can | 缶 | もてなしの底なしシリーズ |
| 133 | `jar` / jar | ガラス容器 | もてなしの底なしシリーズ |
| 134 | `bread` / bread | パン | ひとくちの野心シリーズ |
| 135 | `rice_ball` / rice ball | おにぎり | ひとくちの野心シリーズ |
| 136 | `egg` / egg | 卵 | ひとくちの野心シリーズ |
| 137 | `chocolate` / chocolate | チョコレート | ひとくちの野心シリーズ |
| 138 | `cookie` / cookie | クッキー | ひとくちの野心シリーズ |
| 139 | `candy` / candy | あめ | ひとくちの野心シリーズ |
| 140 | `potato_chips` / potato chips | ポテトチップス | ひとくちの野心シリーズ |
| 141 | `ice_cream` / ice cream | アイスクリーム | ひとくちの野心シリーズ |
| 142 | `strawberry` / strawberry | いちご | ひとくちの野心シリーズ |
| 143 | `grapes` / grapes | ぶどう | ひとくちの野心シリーズ |
| 144 | `lemon` / lemon | レモン | ひとくちの野心シリーズ |
| 145 | `tomato` / tomato | トマト | ひとくちの野心シリーズ |
| 146 | `onion` / onion | 玉ねぎ | ひとくちの野心シリーズ |
| 147 | `potato` / potato | じゃがいも | ひとくちの野心シリーズ |
| 148 | `cucumber` / cucumber | きゅうり | ひとくちの野心シリーズ |
| 149 | `banana_peel` / banana peel | バナナの皮 | ひとくちの野心シリーズ |
| 150 | `usb_cable` / usb cable | USBケーブル | ねむれる動力シリーズ |
| 151 | `power_bank` / power bank | モバイルバッテリー | ねむれる動力シリーズ |
| 152 | `headphones` / headphones | ヘッドホン | 聞こえない来客シリーズ |
| 153 | `speaker` / speaker | スピーカー | 聞こえない来客シリーズ |
| 154 | `camera` / camera | カメラ | 聞こえない来客シリーズ |
| 155 | `game_controller` / game controller | ゲームコントローラー | 聞こえない来客シリーズ |
| 156 | `light_bulb` / light bulb | 電球 | ねむれる動力シリーズ |
| 157 | `flashlight` / flashlight | 懐中電灯 | ねむれる動力シリーズ |
| 158 | `battery` / battery | 乾電池 | ねむれる動力シリーズ |
| 159 | `power_strip` / power strip | 電源タップ | ねむれる動力シリーズ |
| 160 | `fan` / fan | 扇風機 | はたらく居候シリーズ |
| 161 | `air_conditioner` / air conditioner | エアコン | はたらく居候シリーズ |
| 162 | `vacuum_cleaner` / vacuum cleaner | 掃除機 | はたらく居候シリーズ |
| 163 | `washing_machine` / washing machine | 洗濯機 | はたらく居候シリーズ |
| 164 | `hanger` / hanger | ハンガー | はたらく居候シリーズ |
| 165 | `laundry_clip` / laundry clip | 洗濯ばさみ | はたらく居候シリーズ |
| 166 | `cushion` / cushion | クッション | はたらく居候シリーズ |
| 167 | `blanket` / blanket | 毛布 | はたらく居候シリーズ |
| 168 | `pillow` / pillow | 枕 | はたらく居候シリーズ |
| 169 | `door` / door | ドア | はたらく居候シリーズ |
| 170 | `window` / window | 窓 | はたらく居候シリーズ |
| 171 | `doorknob` / doorknob | ドアノブ | はたらく居候シリーズ |
| 172 | `ruler` / ruler | 定規 | 消えた持ち主シリーズ |
| 173 | `stapler` / stapler | ホチキス | 消えた持ち主シリーズ |
| 174 | `adhesive_tape` / adhesive tape | テープ | 消えた持ち主シリーズ |
| 175 | `glue` / glue | のり | 消えた持ち主シリーズ |
| 176 | `paper_clip` / paper clip | クリップ | 消えた持ち主シリーズ |
| 177 | `rubber_band` / rubber band | 輪ゴム | 消えた持ち主シリーズ |
| 178 | `envelope` / envelope | 封筒 | 消えた持ち主シリーズ |
| 179 | `card` / card | カード | 消えた持ち主シリーズ |
| 180 | `calendar` / calendar | カレンダー | 消えた持ち主シリーズ |
| 181 | `medicine_bottle` / medicine bottle | 薬の容器 | もうひとつの素顔シリーズ |
| 182 | `perfume` / perfume | 香水 | もうひとつの素顔シリーズ |
| 183 | `nail_polish` / nail polish | マニキュア | もうひとつの素顔シリーズ |
| 184 | `hand_cream` / hand cream | ハンドクリーム | もうひとつの素顔シリーズ |
| 185 | `cotton_swab` / cotton swab | 綿棒 | もうひとつの素顔シリーズ |
| 186 | `cotton_pad` / cotton pad | コットン | もうひとつの素顔シリーズ |
| 187 | `sponge` / sponge | スポンジ | はたらく居候シリーズ |
| 188 | `trash_bin` / trash bin | ゴミ箱 | はたらく居候シリーズ |
| 189 | `shopping_bag` / shopping bag | 買い物袋 | はたらく居候シリーズ |
| 190 | `box` / box | 箱 | はたらく居候シリーズ |
| 191 | `gift_box` / gift box | ギフト箱 | はたらく居候シリーズ |
| 192 | `toy_car` / toy car | ミニカー | 終点知らずの冒険シリーズ |
| 193 | `figurine` / figurine | フィギュア | となりの大人物シリーズ |
| 194 | `building_blocks` / building blocks | 積み木 | 消えた持ち主シリーズ |
| 195 | `playing_cards` / playing cards | トランプ | 消えた持ち主シリーズ |
| 196 | `dice` / dice | サイコロ | 消えた持ち主シリーズ |
| 197 | `button` / button | ボタン | 消えた持ち主シリーズ |
| 198 | `zipper` / zipper | ファスナー | 消えた持ち主シリーズ |
| 199 | `safety_pin` / safety pin | 安全ピン | 消えた持ち主シリーズ |
| 200 | `sewing_thread` / sewing thread | 糸 | 消えた持ち主シリーズ |
| 201 | `seed` / seed | 種 | 置きざりの庭シリーズ |
| 202 | `pine_cone` / pine cone | 松ぼっくり | 置きざりの庭シリーズ |
| 203 | `acorn` / acorn | どんぐり | 置きざりの庭シリーズ |
| 204 | `feather` / feather | 羽根 | 置きざりの庭シリーズ |
| 205 | `sand` / sand | 砂 | 置きざりの庭シリーズ |
| 206 | `snow` / snow | 雪 | 置きざりの庭シリーズ |
| 207 | `rock_salt` / rock salt | 塩 | ひとくちの野心シリーズ |

## 今回の代表案だけに加える2カテゴリ

| ラベル案 | 対象 | 提案する系列 | 扱い |
| --- | --- | --- | --- |
| `marble` | ビー玉 | ほどけない気分シリーズ | 小玉のローマ字概念と大玉の超能力語を対応。207件の集計には含めない |
| `bottle_cap` | 瓶の蓋 | 消えた持ち主シリーズ | 印章が誰の何の感情を示すかという読み。207件の集計には含めない |

## 照合結果

既存207件のidを読み込み、所属なし0、二重所属0、未知id0、系列11件を確認した。追加2カテゴリを将来JSONへ加える場合の総数は209になるが、今回は追加していない。代表名の内容・型・条件・原作名との比較は[naming-sample.md](naming-sample.md)を参照。

