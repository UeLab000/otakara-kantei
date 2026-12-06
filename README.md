# ちいさな星の鑑定船

地球に不時着した小さな宇宙人たちの解析船で、身近なものを回収・鑑定する静的Webアプリ。端末内の認識から、7.1秒の回収・解析演出、写真つき発見レポートの共有までをHTML / CSS / ES modulesで実装しています。ビルド不要です。

```sh
npx serve . -l 4173
node tools/check.mjs
```

公開先: https://uelab000.github.io/otakara-kantei/

詳しい公開・共有手順は [docs/publish-guide.md](docs/publish-guide.md)、認識と辞書の実装判断・検証状況は [docs/impl-notes.md](docs/impl-notes.md) を参照してください。写真は端末外に送信せず、初回に認識ライブラリとモデルだけを取得します。
