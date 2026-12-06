# 実装メモ

## 構成と要件の優先順位

`index.html`、`src/style.css`、ES modulesによるビルド不要の静的アプリです。公開名は「路地裏収蔵室」。`treasures.json`と`docs/research/*`は編集していません。

調査資料にある「価格を固定」「未知物には価格を付けない」と、今回の実装タスクの「基準価格±jitter」「fallback.jsonで未知物を生成」は異なります。今回は明示された実装要件を優先し、**画像のSHA-256とカテゴリから決定的に名前・価格を選ぶ**仕様にしました。同じファイル・同じ確定カテゴリ・同じ辞書なら同じ結果です。再撮影や別ファイルへの再圧縮ではseedが変わり、±15%の範囲で変わり得ます。結果は確定済みのスナップショットとして保存し、過去結果を辞書更新後に再計算しません。

## 認識・分類

- TensorFlow.js **4.22.0**、MobileNetパッケージ **2.1.1**、MobileNet **V2 / alpha 1.0 / 224px / model revision 2** を使用します。ライブラリURLはjsDelivrの完全な版指定。モデルURLはパッケージが指定するGoogleのモデルrevision 2です。重みの配信先はTFHubからKaggle/GCSへ転送されます。
- モデルのPromiseをページ内で共有し、成功したモデルは再鑑定で再取得しません。ページを再読み込みした際はHTTPキャッシュに従って取得・初期化します。サービスワーカーや永続モデル保存はありません。ロード失敗時のみ再試行可能にします。
- 写真は表示用に長辺1000px以下へ再描画し、認識用は中央正方形ROIを224×224へ固定リサイズします。画像デコード時のブラウザ標準の向き補正を利用。追加の色正規化はモデル内の前処理に任せ、ランダムcropやaugmentationは行いません。
- 推論はtop-20を取得します。翻訳・部分一致を用いず、完全一致のImageNet正規ラベルを固定対応表で引きます。未掲載ラベルはunknownです。同点は正規ラベルのIDとして英語ラベル順に整列します。
- top-1が対応済み、スコア≥0.60、かつ最上位の異なるカテゴリ（unknownを含む）との差≥0.20のときだけ自動採用。別カテゴリの証拠が取得範囲にない場合は確認に回します。スコアを再正規化しません。しきい値は未校正の初期値です。
- 曖昧な場合は重複を除いた最大3カテゴリ候補を示します。207カテゴリすべての手動選択と、未知物としての登録経路を用意しています。手動選択は分類を選ぶ操作であり、認識成功とは表示しません。
- 待機8秒で代替経路を表示、45秒で待機を打ち切り。モデルのネットワーク取得自体は強制終了できませんが、generation番号により中止・再鑑定後の古い結果を採用しません。確定前のスキップは中止として扱います。
- `tools/build-label-map.mjs` で版固定した公式ラベル一覧から対応表を再生成できます。`labels` と `classIds` の両方を保持し、実行時はMobileNetが返す `className` を完全一致で参照します。

モデルのAPI参照: [TensorFlow公式MobileNet README](https://github.com/tensorflow/tfjs-models/blob/master/mobilenet/README.md)。ライセンス・著作権表記は `assets/THIRD_PARTY_NOTICES.txt` と `assets/APACHE-2.0.txt`。

## 未知物の生成

中央ROIの32×32縮小画像から平均RGBを取り、固定ルールで色IDを選びます。形状は `irregular`、サイズは `medium` の既定値を使用し、形や実物の大きさを画像から推定したかのように表示しません。名前のprefix/suffix/templateは元ファイルのSHA-256から選び、価格・重さはfallback.jsonの加算ルールを適用します。最大運搬数も辞書の式を使用します。結果には「平均色と画像ハッシュによる架空の登録」と明示します。

## 演出・共有・保持

実処理後3.35秒の登録票演出、書記素相当の文字送り、価格カウントアップ、独自合成音、任意の振動を用意。音・振動は初期OFFです。常設の「結果へ」で確定値を即表示し、音・振動・animation frameを停止します。reduced motionと「演出を短く」では静止表示。画面非表示時も音・振動を止め、確定済みなら完成形を表示します。「演出を短く」の設定はそのタブ内だけで保持します。

結果1件と縮小写真を `rojiura:last:v1` のlocalStorageに上書き保存します。図鑑・履歴・サーバー保存はありません。保存禁止・容量超過の場合はメッセージを表示し、その画面での共有は可能です。結果から保存データを削除できます。

カードはcanvasで1200×630 PNGを生成。写真なしを初期状態とし、写真の有無を選んでプレビューした後、別の明示ボタンでファイル共有またはダウンロードします。X Intentは本文と共通サイトURLのみで、写真・結果を外部へ自動送信しません。投稿も自動実行しません。OGPは共通画像で個別結果をホストしません。

## 検証結果（2026-12-06）

- `node tools/check.mjs`: PASS。20代表ラベル×30 seed、全207カテゴリの複数seed、色別fallback、計4,065件で未置換変数・禁止語・出力型・価格±15%・重量・決定性を検査。低信頼、同点、候補不足、自動採用条件も検査。
- JavaScript構文チェック成功。`npm audit` は開発依存を含め0 vulnerabilities（serve 14.2.8採用）。
- アプリ独自JS 4ファイルは合計20,337 bytes、連結gzip測定7,640 bytes（モデル・外部ライブラリ・辞書・CSSを含まない）。演出専用追加ライブラリと外部音源はありません。
- `npx serve . -l 4173` をOrcaターミナルで起動し、Orca内蔵Chromium、390×844で実操作確認。実モデルのCDN取得・推論・候補表示、手動クリップ分類、演出、結果、写真なしカードを確認しました。横スクロールなし。
- 結果→再鑑定→前回結果、ページ再読込→前回結果で価格64・名前が保持されることを確認。X Intentの本文と公開URLを確認しました。X投稿の送信は行っていません。
- 検証時のみブラウザ上でモデルロードを拒否するfixtureに差し替え、失敗メッセージ→未知物登録→スキップ→結果を確認。結果は価格50・用途不明表記で、前回結果1件が上書きされました。これは実ネットワーク障害の実機再現ではありません。
- 写真ありカードでもPNG生成・ダウンロードの開始を確認（1200×630、130,741 bytes）。保存結果の削除でlocalStorageキーが消え、トップの前回ボタンが隠れることも確認しました。
- 遅延モデルのfixtureで、認識を中止してから推論が完了しても確認画面が維持され、結果が保存されないことを検証。次の鑑定ではロード済みモデルを再利用し、自動分類の結果が生成されることを確認（load呼び出し1回）。検証後はfixtureと保存結果を消して通常のトップに戻しました。
- スクリーンショットは `docs/screens/`。01-home / 02-confirm / 03-recognition / 04-result / 05-share。写真fixtureには独自OGP画像を使用しました。04はページ全体です。
- Android / iOSの実カメラ、実際の振動・音量、OSファイル共有、実機メモリ、読み上げ・200%表示、公開後のXカード取得は未検証です。公開前チェック項目として残します。

GitHubリポジトリ作成・commit・push・公開は指示により実施していません。workflowは公開の準備であり、公開済みという意味ではありません。

## 対応範囲

ImageNet 1,000クラス中359クラスを固定対応表に掲載。辞書207カテゴリ中112カテゴリ（54.1%）に自動分類経路があり、95カテゴリは手動選択または未知物生成で扱います。認識精度・実写真でのカバー率を意味する数値ではありません。

| 状態 | カテゴリID |
|---|---|
| 対応済み（112） | bicycle, car, motorcycle, airplane, bus, train, truck, boat, traffic_light, bench, bird, cat, dog, sheep, cow, elephant, bear, zebra, backpack, umbrella, handbag, tie, skis, sports_ball, tennis_racket, bottle, wine_glass, cup, knife, spoon, bowl, banana, apple, orange, broccoli, hot_dog, pizza, chair, couch, potted_plant, bed, dining_table, toilet, tv, laptop, mouse, remote, keyboard, cell_phone, microwave, oven, toaster, sink, refrigerator, book, clock, vase, teddy_bear, hair_drier, pen, eraser, wallet, glasses, plastic_bottle, shoes, lipstick, flower, shell, towel, soap, watch, necklace, mask, hat, socks, shirt, pants, belt, slippers, water_bottle, mug, plate, kettle, frying_pan, pot, jar, bread, ice_cream, strawberry, lemon, potato, cucumber, speaker, camera, game_controller, light_bulb, flashlight, fan, vacuum_cleaner, washing_machine, pillow, door, window, ruler, envelope, perfume, trash_bin, shopping_bag, box, safety_pin, acorn, feather |
| 未対応（95） | person, fire_hydrant, stop_sign, parking_meter, horse, giraffe, suitcase, frisbee, snowboard, kite, baseball_bat, baseball_glove, skateboard, surfboard, fork, sandwich, carrot, donut, cake, scissors, toothbrush, pencil, notebook, key, plush_toy, snack_bag, earphones, charger, cosmetics_compact, hand, plant, leaf, stone, coin, receipt, tissue, shampoo, toothpaste, comb, hair_clip, mirror, ring, bracelet, chopsticks, rice_cooker, food_container, can, rice_ball, egg, chocolate, cookie, candy, potato_chips, grapes, tomato, onion, banana_peel, usb_cable, power_bank, headphones, battery, power_strip, air_conditioner, hanger, laundry_clip, cushion, blanket, doorknob, stapler, adhesive_tape, glue, paper_clip, rubber_band, card, calendar, medicine_bottle, nail_polish, hand_cream, cotton_swab, cotton_pad, sponge, gift_box, toy_car, figurine, building_blocks, playing_cards, dice, button, zipper, sewing_thread, seed, pine_cone, sand, snow, rock_salt |
