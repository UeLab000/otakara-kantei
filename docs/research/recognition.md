# スマホ写真の物体認識・費用調査

確認日: **2026-12-06（JST）**。料金・公開状況はこの日付で公式ページを確認。USD、税・為替手数料別。性能は実機測定していないため、以下のブラウザ時間・精度評価・未確認の容量はすべて**推定**。

## 推奨

**第一案は無料モードのみで完結: TensorFlow.js MobileNet V2（alpha 1.0）+ 固定ラベル対応表 + 固定価格辞書、Vite + 素のJS、Cloudflare Pagesの静的配信。** ユーザーはAPIキー未作成であり、初版はAPIキー・中継Worker・利用量DB・有料切替UIを不要とする。写真の認識、命名、価格決定、直近結果の保持、共有カード生成をブラウザで行う。

MobileNetはCOCOの80種類より対象が広く、CLIPより初回転送が小さい。**同じ採用ラベルなら必ず同じカテゴリ・同じ価格**になる静的対応表を使う。単一物体を中央に大きく撮るUIと候補確認で認識の揺れを抑える。将来APIを追加する場合だけHaikuを候補にするが、価格はAPIに生成させず同じ固定辞書から取得する。

## 1. 無料・端末内の比較

「検出」は複数物体の位置と種類、「分類」は写真全体の種類を返す。今回の1個撮影では分類で足りる。ラベル数が多くても、対応しない物（王冠、電池、輪ゴム、石の種類など）を正しく認識できるとは限らない。

| 方式・採用候補 | ラベル・身近な物への適性（精度感は推定） | モデルDL容量 | 実装・ライセンス |
|---|---|---|---|
| TF.js COCO-SSD / lite_mobilenet_v2 | COCO固定80クラス。瓶・カップ・ハサミ・携帯・果物など。複数物体を切り出せるが小物の種類不足 | 約18MB（推定、重みのみ） | 易。`detect()`でbbox取得。ライブラリ/配布元はApache-2.0 [L1] |
| **TF.js MobileNet V2 / alpha 1.0** | ImageNet固定1,000クラス。食器・道具・果物等は対象が増える。動物種に多くの枠があり、背景や未学習物を誤分類する | 約14MB（推定）。V1/alpha 0.25など小型設定もあるが精度と交換 | **易**。採用ラベル→固定対応表、曖昧時はtop-3確認。Apache-2.0 [L2][L1] |
| MediaPipe Object Detector / EfficientDet-Lite0 int8 | COCO固定80クラス。COCO-SSDと語彙の制約は同じ。検出枠が必要なら有力 | **4.6MB**（配布ファイル表示）。JS/WASMは別 | 中。Tasks Vision、モデル、WASM、worker配置。コード/当該検出モデルはApache-2.0 [L3][L4] |
| MediaPipe Image Classifier / EfficientNet-Lite0 int8 | ImageNet固定1,000クラス。MobileNetと同種の制約。小型で有力な代案 | 約5～6MB（推定）。JS/WASMは別 | 中。推論をWeb Workerへ分離。コードApache-2.0、重みは採用ファイルのカード/NOTICEも確認 [L4][L5] |
| Transformers.js / CLIP ViT-B/32 q8 | 固定クラス数なし。辞書のカテゴリ名を候補として渡せる。瓶の蓋、電池等も候補化できるが小物・材質・細部の識別は保証なし | text約64.5MB + vision約89.1MB = **約153.6MB**、または結合モデル約154MB。片方の構成だけ取得 | 中～高。ONNX/WASM、候補英語化、閾値調整。JS Apache-2.0、このCLIP重みMIT [L6][L7] |
| Teachable Machine / 自前MobileNet分類 | 自分で用意したカテゴリ。少数の身近な物に絞れば改善可能、未知物や撮影条件変化に弱い | 数MB～十数MB（推定、設定依存） | 学習画像収集・再学習・評価が必要。ライブラリ/土台モデル/学習写真の権利を個別確認 [L8] |
| 手動カテゴリ選択（必須の補助手段） | 辞書カテゴリ全部。認識失敗でも鑑定を完了できる | モデルなし | 最小。無料で処理可能な最後の経路 |

容量はモデル重みであり、ライブラリ・WASM・テキスト処理ファイル・実行メモリを含まない。ライセンス表記・NOTICEをモデルごと保持する。ImageNet等の学習データの条件と、コードのライセンスは別に扱う。

### スマホの時間目安（すべて推定）

条件: iPhone 12～15相当のSafari / Androidの中価格帯～Pixel 6相当のChrome、実効20Mbps、初回キャッシュなし。初回は**必要なJS/WASM転送 + 重み転送 + 初期化 + 最初の1回の推論**。2回目以降はモデル常駐、224～320px入力での推論のみ。写真の撮影・巨大画像デコード時間は別。低速回線、古い端末、省電力、発熱時は範囲を超え得る。

| 方式 | Safari 初回 / 常駐後1回 | Chrome 初回 / 常駐後1回 | 主な前提 |
|---|---|---|---|
| COCO-SSD lite | 10～25秒 / 100～800ms | 9～25秒 / 80～700ms | TF.js WebGL。CPU fallbackはさらに遅い |
| MobileNet V2 1.0 | 8～18秒 / 40～300ms | 7～18秒 / 30～250ms | TF.js WebGL、1枚の静止画 |
| MediaPipe Detector int8 | 5～15秒 / 80～500ms | 4～14秒 / 60～400ms | WASM/CPU、ランタイム数MB～の転送を仮定 |
| MediaPipe Classifier int8 | 5～15秒 / 30～250ms | 4～14秒 / 20～200ms | WASM/CPU、worker内実行 |
| CLIP q8（画像+テキスト） | 75～180秒 / 1～10秒 | 70～180秒 / 0.8～8秒 | WASM基準。初回候補埋め込みも含む。RAM不足・タブ再読込の可能性 |
| 自前小型分類 | 4～15秒 / 30～300ms | 4～15秒 / 20～250ms | モデル構成に依存 |

根拠は転送下限 `重みMB × 8 ÷ 20Mbps` と初期化余裕。例えばCLIPだけで約61秒、MobileNetで約5.6秒。上記は公認ベンチマークではない。Google掲載のPixel 6ネイティブ参考値（EfficientDet-Lite0 int8 CPU 29.31ms / EfficientNet-Lite0 int8 CPU 10.08ms）は**ブラウザの速度として流用していない** [L3][L5]。

Safari/Chrome共通で動かす基準はWebGLまたはWASM。WebGPUは`navigator.gpu`の有無だけでなくモデルの実行成功まで確認して使う任意高速化とする。Transformers.jsはブラウザではWASMが既定で、WebGPUを明示選択できる [L6]。SharedArrayBufferを使うWASM並列化にはcross-origin isolation等が関係するため、初版は単一スレッドで成立させる。

### CLIPと命名辞書の相性

- 辞書の安定ID（例: `bottle_cap`）に英語候補 `a photo of a metal bottle cap` を対応付ければ、固定1,000クラスからの変換よりカテゴリ設計が自由になる。日本語の創作名そのものを候補にしない。候補ID→辞書→創作名の順に処理する [L9]。
- 候補が固定ならテキスト埋め込みを開発時に生成し、画像エンコーダだけ配信する構成も可能。q8では約89MBまで減らせるが、通常のpipelineではなく画像・テキスト特徴の正規化と内積の実装、モデル/候補版管理が必要。
- 類似度のsoftmaxは「候補の中での相対値」であり正解確率ではない。候補に正解がなくても何かを選ぶ。「不明」、top-3修正、候補間マージンを実写真で調整する。
- 本アプリの初版は導入しない。数十～100候補の試作で、キャップ・電池・石などの取りこぼし改善がDL負担に見合う場合に追加する。4bitファイルもあるが、対応演算・メモリ・精度を実機で確認せず採用しない [L7]。

### 価格の安定性: 固定対応表を採用する

**価格は認識スコアや撮影画像から計算しない。確定ラベル→カテゴリ→固定整数価格の純粋な参照に限定する。** この設計はアプリ側の提案であり、認識モデルそのものの正解率・再現性を保証するものではない。

| 方式 | 同じ認識結果の価格 | 撮り直したときの揺れ | 判断 |
|---|---|---|---|
| **MobileNet / COCO等のラベル→カテゴリ対応表** | ラベルIDごとの対応を固定すれば必ず同じ。類似ラベルを同じカテゴリへ束ねられる | ラベルが変わっても同じカテゴリへ写れば価格は同じ。別カテゴリへ変わる場合だけ確認が必要 | **推奨: MobileNet + 固定対応表**。小型・監査しやすい。COCOも変換の安定性は同等だが80クラスで対象が狭い |
| CLIPで辞書カテゴリを直接候補化 | 同じ確定カテゴリなら固定価格にできる。直接マッチだから価格が安定するわけではない | 写真の差で近い候補が入れ替わる。候補集合・説明文・モデルを変更すると同じ写真でも順位/相対スコアが変わり得る | 語彙の自由度は利点だが、撮り直しの安定性とDL量で初版は見送る。候補IDと英語文も版固定が必要 |
| 手動確定カテゴリ | 選んだカテゴリが同じなら同額 | 利用者が同じカテゴリを選ぶ限り同額 | 対応外・曖昧時の無料の完了経路 |

再撮影時の認識の安定性がMobileNetとCLIPのどちらで高いかは未検証。ここで固定対応表を選ぶ理由は、変換規則を監査・固定しやすく、初回DLも小さいためであり、モデル精度の比較結果ではない。

固定するデータの概念例（名前・価格は説明用の仮値。別タスクの辞書を変更する指示ではない）:

```js
// labelIdは固定したモデル版のクラスID。表示用翻訳はキーにしない。
const labelToCategory = { drinking_vessel: 'cup', coffee_mug: 'cup' };
const categoryToPrice = { cup: 120 }; // 常に固定整数
// 一度採用したlabelIdでは、confidenceや写真hashを使って価格を変えない。
const price = categoryToPrice[labelToCategory[acceptedLabelId]];
```

実装ではモデルの数値クラスID/正規ラベルを固定一覧に対応させ、全ラベルに1つのカテゴリIDを与える（未対応は`unknown`）。同義語や複数の器ラベルは同じカテゴリに束ねる。表示名の部分一致、翻訳結果、実行時のLLM判断で対応先を変えない。価格に乱数・時刻・確信度倍率・撮影ごとのレア度を使わない。命名にも揺れを出したくない場合はカテゴリごとの固定名、または固定カテゴリIDと辞書版をseedにした決定的選択とする。

モデル・前処理・対応表・価格辞書の版を一組で固定する。同じラベルの価格維持が要件なので、既存対応先/価格は原則不変とし、新規追加は既存項目を変えない。変更が必要なら明示した別ルール版として扱い、既存の直近結果は確定価格のスナップショットで表示する。ファイルを差し替えて過去結果を再計算しない。

### 同じ物を2回撮っても揺れにくくする手順

同じ物の撮り直しは別の画像なので、認識ラベルの一致は保証できない。対応表はその下流を決定的にする。しきい値は**採用/確認待ちの判断だけ**に使い、同じ確定ラベルから別カテゴリ・別価格を返す用途には使わない。

| 段階 | 方針 |
|---|---|
| 撮影・前処理 | 1物体を中央ガイド内に大きく撮る。向き補正、中央ROI、resize、色正規化をモデル版ごとに固定。ランダムcrop/augmentationは使わない。暗い・ぼけた画像は再撮影を案内 |
| 上位候補 | top-3を固定対応表へ写し、同じカテゴリを重複表示しない。別ラベルでも同じカテゴリなら価格は変えない。候補からランダムに選んだり、試すたびに次点を採用したりしない |
| 自動確定の条件 | 初期検証案はtop-1スコア≥0.60、かつ最上位の**異なるカテゴリ**の候補との差≥0.20（ともに仮値・未検証）。差を調べるための候補がtop-3で足りなければ取得数を増やすか、確認待ちにする。top-3が同カテゴリでも、それだけで正解とみなさない |
| 曖昧時 | 価格を出してから揺らすのではなく「候補を選んで鑑定」にする。カテゴリ名付きの候補を固定順で提示し、利用者の選択で初めて固定価格を表示。`unknown`は再撮影/手動選択へ進め、架空の確定価格を付けない |
| 同点・丸め誤差 | 同点の整列は安定したID順。自動確定のマージンを満たさない同点は確認待ち。同じ画像でもbackend差の微小なスコア差はあり得るので、完全な数値一致を前提にしない |
| 直近写真の再実行 | 最新1枚の元画像hashとモデル/辞書版が一致する場合だけ、端末内の直近確定結果を再利用する。新規写真の類似hashだけで価格を流用しない |
| 撮り直し中の表示 | 前回の確定カテゴリ/価格を保持して比較表示し、新しい曖昧候補で自動上書きしない。違うカテゴリなら「前回と同じ物」かを利用者が明示確定する。一般の新規鑑定には前回カテゴリを引き継がない |

top-3のスコアを再正規化すると低信頼でも高く見えるため行わない。異なるカテゴリ候補の差は同一モデル内のスコアで扱い、CLIPのsoftmax値や別モデルの値へ同じしきい値を流用しない。初版は単発写真+候補確認に絞り、追加の連続撮影や多数決は実測で効果がある場合だけ検討する。

検証は各物を同じ条件/角度・背景違いで複数回撮り、カテゴリ一致率、**同一物の価格変動率**、自動確定率、誤った自動確定率を記録する。自動確定率だけを上げず、価格が変わる誤りを減らすようしきい値を調整する。純粋な対応表については「全ラベルの対応先が一意」「カテゴリ価格が固定」「類似ラベルが同額」「未対応は確認へ」を検証する。

## 2. 将来オプション: 有料・画像APIの比較

**初版には実装しない参考資料。キー取得も現時点では不要。** 以下は将来、端末内で対応しにくい物を補う場合の費用比較。

比較対象は**画像入力→短い分類JSON出力**。画像生成API、検索、ツール、Batch、プロンプトキャッシュ割引、地域専用エンドポイントは使わない。

| 候補（モデルID） | 入力 / 出力 USD・100万tokens | 無料枠・条件 | 適性と注意 | 公式料金・確認日 |
|---|---|---|---|---|
| Gemini 3.5 Flash-Lite (`gemini-3.5-flash-lite`) | **0.30 / 2.50** | 対象地域のアカウント/プロジェクトにFree Tierあり。RPM/TPM/RPDはプロジェクトのAI Studio表示で確認。無料データの製品改善利用に注意 | 辞書カテゴリのJSON分類に適する。画像解像度とthinking設定で費用が変わる | [料金](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite)、2026-12-06 |
| **Claude Haiku 5.5 (`claude-haiku-5-5`)** | **0.10 / 0.50**（入力100K以下） | 継続利用を保証する一般API無料枠は確認できない。試用・契約特典は見積もりに含めない | 画像→カテゴリ分類向け。adaptive thinkingが既定。低effortと出力上限を設定し、隠れた思考も予算に含める | [料金](https://claude.com/pricing)、[公式価格表](https://platform.claude.com/docs/en/about-claude/pricing)、2026-12-06 |
| OpenAI GPT-5.4 mini (`gpt-5.4-mini-2026-03-17`) | **0.75 / 4.50** | このモデルのAPI Free tierは非対応。ChatGPTプランとAPI課金を同一視しない | 画像入力・structured outputs。`reasoning.effort: none`が既定。今回の単価は上2つより高い | [モデル別公式料金](https://developers.openai.com/api/docs/models/gpt-5.4-mini)、2026-12-06 |

Geminiの無料枠は「端末内の無料モード」とは別物。常時無料のサービス容量には算入しない。無料サービスの利用条件・地域・年齢条件と写真の利用目的を公開前に確認する [A1][A2]。3社とも、この用途での実写真の正解率・応答時間は未測定。API往復の体感は概ね1～5秒程度を仮置きするが**推定・保証なし**。

**旧モデルの安さに注意:** 2.5 Flash-Liteは公式料金0.10/0.40だが、現在は過去のGemini 2.5利用実績がアクセス条件。新規構成の推奨から外す。2.5 Flashは2026-12-01以降3.5 Flash-Liteへ自動転送されるため、古い料金を使わない。3.1 Flash-Liteは0.25/1.50だが停止予定が2027-05-07。GPT-5 miniも公式にDeprecated表示があるため比較の主対象から外した [A3][A4]。

### 画像tokensと1鑑定の計算条件

長辺512px以下のJPEGを1枚。代表計算を512×512に揃える（4:3写真512×384ならClaude/OpenAIは減る）。各社のtokenizer差を含め**テキスト入力150tokens、総出力256tokensを仮定した推定**。総出力は分類JSONと課金対象のreasoning/thinkingの合計であり、JSON本文が256tokensという意味ではない。候補辞書全体を長文で送る場合は入力が増える。

| 方式 | 画像tokensの根拠 | 見積もりの画像tokens / 総入力 |
|---|---|---|
| Gemini 3.5 Flash-Lite | `media_resolution: low`の画像割当目安280。high/既定は1120。512pxだから自動で258になるとは扱わない [A5] | **280 / 430** |
| Claude Haiku 5.5 | 現行公式は28×28pxパッチ: `ceil(512/28)² = 19²` [A6] | **361 / 511** |
| GPT-5.4 mini | 32pxパッチ×モデル係数1.2: `ceil(ceil(512/32)² × 1.2)`。`detail: high`、拡大なし [A7] | **308 / 458** |

`1回費用 = (総入力tokens × 入力単価 + 総出力tokens × 出力単価) ÷ 1,000,000`。

| 方式（全件APIの場合） | 1回 USD（推定） | 1,000回 USD/月 | 10,000回 USD/月 | 100,000回 USD/月 |
|---|---:|---:|---:|---:|
| 端末内無料モード | 0 | 0 | 0 | 0 |
| Gemini 3.5 Flash-Lite / low | 0.000769 | 0.769 | 7.69 | 76.90 |
| **Claude Haiku 5.5** | **0.0001791** | **0.1791** | **1.791** | **17.91** |
| GPT-5.4 mini | 0.0014955 | 1.4955 | 14.955 | 149.55 |

無料枠控除なし、成功1回につき1リクエスト、再試行なし。無料モード90%・API10%ならAPI金額は表の1/10。円額は請求時レートを掛ける（参考の固定レートを最新相場として扱わない）。

感度: 出力が60tokens・思考なしならHaikuは0.0000811USD/回。逆に出力が1,000tokensなら0.0005511USD/回。Geminiの画像をhighにすると、lowとの差840tokens×0.30/100万 = **0.000252USD/回増**。実際のusageを集計し、前提を更新する。画像縮小だけでは出力思考の費用は制御できない。

### 将来追加する場合の中継・暴走対策

| 対策 | 具体策 |
|---|---|
| 秘密・入力制限 | Worker Secretにキーを保管。固定モデル/候補JSON schema/最大出力のみ許可し、画像1枚・長辺512px・body例300KBをサーバーでも検証 |
| 個別・全体上限 | IP/匿名セッションごとの制限、必要時のチャレンジ。SQLite Durable Objectで日/月予算をAPI送信前に原子的予約し、request IDで二重送信防止。KVは厳密カウンタに不適 [H5] |
| 金額の予約例 | Haikuの入力≤1,000tokens・総出力≤512を保証できる設計なら **0.000356USD/回**を予約。例2USD/月で停止し、不明な失敗課金は予約を残す。モデル/料金変更時は更新 |
| 停止・無料復帰 | 上限/429/障害/不正JSONで無料へ。別APIへの自動再試行なし。利用上限・停止フラグ・通知を併用し、通知だけを停止装置にしない |
| 価格の安定 | APIはカテゴリ候補だけ返し、固定辞書から価格を取得。認識器を切り替えた結果が別カテゴリなら利用者に確認。API出力に金額を決めさせない |

初版の無料構成ではこれらの中継・カウンタは不要。将来のAPIモードだけ、写真/鑑定履歴を保存せず短命の利用量カウンタを持つ。

## 3. ホスティング

| 先 | 無料枠・制約（確認日2026-12-06） | 本用途への判断・出典 |
|---|---|---|
| GitHub Pages | 公開repoはGitHub Freeで利用可。公開サイト1GB、月100GB帯域はsoft limit。サーバー実行なし | 無料モードだけなら簡単。14MBのモデルを全員DLすると100GBは約7,000人分（推定、他資産除外）。中継は別途必要。[公式制限](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) |
| **Cloudflare Pages** | 静的リクエストは無料・無制限。Freeは500build/月、単一資産25MiB、20,000ファイル | 推奨。小型モデルを自ホスト可能。大きなCLIPの単一ONNXは上限超過するので別配信が必要。[資産課金](https://developers.cloudflare.com/pages/functions/pricing/)、[制限](https://developers.cloudflare.com/pages/platform/limits/) |
| Workers Free（将来の中継のみ） | 100,000requests/日、CPU10ms/呼出。Pages Functionsと共有。Paidは最低5USD/月 | **初版は不要**。将来のAPI中継時のみCPU等を実測。[公式料金](https://developers.cloudflare.com/workers/platform/pricing/) |
| SQLite Durable Objects Free（将来の上限管理のみ） | Workers Freeでも利用可。無料枠超過時はその操作がエラー。00:00 UTCに日枠リセット | **初版は不要**。将来の予算予約で使用。[公式料金](https://developers.cloudflare.com/durable-objects/platform/pricing/) |

**初版は静的配信だけで運用費0USDを目指す**（端末の通信料・独自ドメイン代は別）。将来APIを追加する場合は上表の利用枠を確認し、枠不足なら端末内へ戻す。

## 4. 推奨構成の具体化

| 層 | 採用・動作 |
|---|---|
| フロント | Vite + 素のES modules/CSS。React等は不要。ビルドは依存固定・必要なTF.js backendのみ同梱・遅延importのために使う。利用者へは静的ファイルだけ配信 |
| 無料認識 | MobileNet V2 1.0 / WebGL。撮影操作後に遅延ロード、ダウンロード進捗表示。固定バージョンのモデルを同一originから配信しブラウザキャッシュ |
| 認識から価格へ | `labelId`→版固定の対応表→`categoryId`→固定整数価格。候補確認前は価格未確定。`source: local|manual`とモデル/辞書版を結果に含める |
| 失敗時の経路 | 低信頼・モデルDL/推論失敗・非対応端末でも手動カテゴリ選択で無料の鑑定を完了。初版に有料モードや切替UIは置かない |
| 直近結果 | localStorageに最新1件の確定テキスト・カテゴリ・価格・モデル/辞書版・元画像hash・時刻。写真が必要ならIndexedDBの縮小Blobを最新1枚だけ。保存失敗でも鑑定可。公開結果URL・サーバー図鑑なし |
| X共有 | 鑑定名・価値・アプリURLのテキストを共有。画像はcanvasで作る結果カードをWeb Share APIの`canShare({files})`対応時に渡し、未対応時は保存導線。テキスト投稿URLだけで写真が自動添付されるとは設計しない |

初版のディレクトリ案（この調査では作成しない。naming関連の別タスクと統合時に調整）:

```text
index.html
src/
  main.js                  # 撮影→候補確認→固定価格→表示
  capture.js               # orientation/縮小/プレビュー
  recognition/local.js     # MobileNet遅延import・top-3
  recognition/normalize.js # 決定的なモデルラベル→辞書ID
  recognition/labels.js    # モデル版ごとの固定対応表
  naming/                  # 別タスクの命名辞書・ルール
  latest.js                # 最新1件だけ
  share.js                 # 結果カード・共有
public/models/mobilenet/   # model.json・重み・LICENSE/NOTICE
docs/research/recognition.md
```

ビルドなしHTML/JSでもMobileNetは実装可能。ただしCDN参照とバージョン漂流を避け、公開時の依存・モデル配信を管理するためViteを選ぶ。Service Worker/PWAは初版の必須にせず、まずHTTPキャッシュを使う。完全オフライン起動は別途SWを実装・確認するまで保証しない。

将来APIを採用すると決めた場合だけ`recognition/api.js`と`worker/`（中継・予算管理）を追加し、外部送信の明示同意付きで切り替える。今の実装やセットアップの前提にしない。

## 5. 公開前の確認・残るリスク

| リスク | 確認方法・対応 |
|---|---|
| 固定ラベルで小物を取り逃す | 瓶・蓋・電池・硬貨・輪ゴム・鍵・石・紙・食器等を背景/角度違いで30～50枚ずつ用意。辞書カテゴリ単位のtop-1/top-3と`unknown`を比較。無料の誤りは候補選択で補完 |
| 撮り直しで価格が変わる | 同じ物の反復撮影でカテゴリ/価格一致率と誤った自動確定率を測定。対応表・価格辞書の固定性を検証し、曖昧な場合は確定前に候補確認。認識自体の不変性とは区別 |
| iPhone/Androidの実性能 | 少なくとも古め/現行のiPhone Safariと中価格帯Android Chromeで、初回/キャッシュ後/常駐後、転送量、p50/p95、タブ落ち、画像回転を測定。ここにある時間は合格実績ではない |
| モデル/画像decodeのメモリ | 12MP写真を繰り返し撮影してリーク確認。Blob URL解放、推論tensor解放、最新1枚だけ保持。HEIC・写真選択はOS/ブラウザ差のエラー導線を用意 |
| 将来APIを追加する場合 | usage・総出力・JSON検証、上限直前の並行送信/障害時の未送信を確認。公開前に価格/廃止予定を再確認し、価格生成を禁止 |
| 写真・個人情報 | 初版は端末内処理。将来API追加時だけ外部送信を明示し、EXIF除去、画像をログに出さない処理、API事業者の保持方針を確認 |

## 出典索引（すべて確認日2026-12-06）

- [L1] [TF.js COCO-SSD README](https://raw.githubusercontent.com/tensorflow/tfjs-models/master/coco-ssd/README.md)、[tfjs-models LICENSE](https://raw.githubusercontent.com/tensorflow/tfjs-models/master/LICENSE)
- [L2] [TF.js MobileNet README](https://raw.githubusercontent.com/tensorflow/tfjs-models/master/mobilenet/README.md)
- [L3] [MediaPipe Object Detector / models・参考benchmark](https://ai.google.dev/edge/mediapipe/solutions/vision/object_detector/index)、[配布モデル容量・ライセンス](https://huggingface.co/litert-community/MediaPipe-ObjectDetector-EfficientDet-Lite0/tree/main)
- [L4] [MediaPipe LICENSE](https://raw.githubusercontent.com/google-ai-edge/mediapipe/master/LICENSE)
- [L5] [MediaPipe Image Classifier / models・参考benchmark](https://ai.google.dev/edge/mediapipe/solutions/vision/image_classifier/index)
- [L6] [Transformers.js / WASM・WebGPU・量子化](https://huggingface.co/docs/transformers.js/en/index)、[JS LICENSE](https://raw.githubusercontent.com/huggingface/transformers.js/main/LICENSE)
- [L7] [Xenova CLIP ONNXファイル・容量・MIT表示](https://huggingface.co/Xenova/clip-vit-base-patch32/tree/main/onnx)
- [L8] [Teachable Machine image library](https://raw.githubusercontent.com/googlecreativelab/teachablemachine-community/master/libraries/image/README.md)
- [L9] [Transformers.js ZeroShotImageClassificationPipeline](https://huggingface.co/docs/transformers.js/en/api/pipelines#module_pipelines.ZeroShotImageClassificationPipeline)
- [A1] [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [A2] [Gemini対象地域・アクセス条件](https://ai.google.dev/gemini-api/docs/available-regions)
- [A3] [Gemini deprecations・2.5アクセス制約](https://ai.google.dev/gemini-api/docs/deprecations)
- [A4] [GPT-5 mini Deprecated表示](https://developers.openai.com/api/docs/models/gpt-5-mini)
- [A5] [Gemini media resolution・画像token割当](https://ai.google.dev/gemini-api/docs/media-resolution)
- [A6] [Claude vision・パッチ計算](https://platform.claude.com/docs/en/build-with-claude/vision)、[Haiku 5.5仕様](https://platform.claude.com/docs/en/models/haiku-5-5/overview)、[thinkingと費用](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost)
- [A7] [OpenAI Images and vision・モデル係数](https://developers.openai.com/api/docs/guides/images-vision)
- [H5] [Cloudflare KV consistency](https://developers.cloudflare.com/kv/concepts/how-kv-works/)
