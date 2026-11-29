# muse-tuner

楽器用クロマチックチューナー。スマホ / PC / Mac のブラウザで動作します。

公開URL: https://muse-tuner.star-crimson.workers.dev/

## 機能

- マイク入力から音程を検出（自己相関方式、端末内処理のみ・録音/送信なし）
- 音名・周波数（Hz）・セント単位のズレを針メーターで表示（±5セント以内で一致判定）
- 楽器プリセット: ギター / ベース / バイオリン / ヴィオラ / チェロ / ウクレレ / クロマチック
- 弦ボタンを押すと基準音を再生し、その音に固定して判定
- 基準ピッチ A4 を 415〜466 Hz で変更可能（設定はブラウザに保存）

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | チューナー本体（単一ファイルのWebアプリ） |
| `worker.js` | `index.html` を埋め込んで配信する Cloudflare Worker（ビルド生成物） |
| `build.mjs` | `index.html` から `worker.js` を生成するビルドスクリプト |
| `wrangler.toml` | Workers の設定 |

DBは使用しません。音声はブラウザ内だけで処理されます。

## デプロイ

Cloudflare Workers に `muse-tuner` としてデプロイ済みです。
編集するのは `index.html` だけで大丈夫です。ビルド時に `node build.mjs` が `worker.js` を再生成します（手元では `node build.mjs` を実行してからデプロイしてください）。
