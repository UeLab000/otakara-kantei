# 路地裏収蔵室

身近なものを撮影し、端末内で分類して架空の珍品登録票を作る静的Webアプリ。ビルド不要のHTML / CSS / ES modulesです。

```sh
npx serve . -l 4173
node tools/check.mjs
```

公開先: https://uelab000.github.io/otakara-kantei/

詳しい公開・共有手順は [docs/publish-guide.md](docs/publish-guide.md)、認識と辞書の実装判断・検証状況は [docs/impl-notes.md](docs/impl-notes.md) を参照してください。写真は端末外に送信せず、初回に認識ライブラリとモデルだけを取得します。
