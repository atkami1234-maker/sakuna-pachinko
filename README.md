# 結城さくなパチンコ（Windows PWAパッケージ）

結城さくなの非公式ファン作品です。公式とは関係ありません。無料で遊べるシミュレーションで、換金・景品交換はありません。

現在の表示版は ver.24 です（平均総払出の表示を理論値どおり約3,320発に訂正し、横向き・タブレット縦向き等のレイアウトと、引き継ぎ・キュイン・バナー・フォーカスまわりを修正。画像は `IMG` 定数に各1回だけ埋め込み、参照側は定数を引く形に一元化しました。meta description／OGPは ver.21 で追加済みで、OGP画像は既存の `icon-512.png` を公開URLで参照します）。

## Windowsにインストールする

このパッケージをHTTPSで配信できる場所（GitHub Pages等）に置いてから、そのURLをWindowsのブラウザで開いてインストールします。`index.html` をファイルとして直接開くだけではPWAインストールはできません（Service WorkerはHTTPSまたはlocalhostでのみ動きます）。

### Microsoft Edge
1. 公開URLをEdgeで開く
2. 右上の「…」→「アプリ」→「このサイトをアプリとしてインストール」
3. 名前を確認して「インストール」

### Google Chrome
1. 公開URLをChromeで開く
2. アドレスバー右のインストールアイコン、または「…」→「キャスト、保存、共有」→「ページをアプリとしてインストール」

インストール後はデスクトップ／スタートメニューのアイコンから専用ウィンドウで起動し、オフラインでも遊べます。

## GitHub Pagesへアップロードする

1. GitHubでリポジトリを作成する（例：`sakuna-pachislot` / `sakuna-pachinko`）
2. このフォルダの中身（`index.html`、`manifest.webmanifest`、`sw.js`、`icon-192.png`、`icon-512.png`）をリポジトリのルートにアップロードする
3. リポジトリの Settings → Pages → Branch を `main` / `(root)` にして保存する
4. 数分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で開けるようになる

## 更新するとき

- ゲームを更新したら `index.html` と `sw.js` を再アップロードする（アイコンやmanifestが変わったときはそれらも）
- その際 `sw.js` の `CACHE_NAME` のバージョン番号を必ず上げる（現在：`sakuna-pachinko-pwa-v25`）。上げないと古いキャッシュが表示され続けることがあります
- インストール済みアプリは、次回起動時（オンライン時）に新しいバージョンへ更新されます
- 更新が検知されると「新しいバージョンがあります」バナーが表示されます（プレイ中のゲームが終わってから再読み込みしてください）

## ファイル構成

- `index.html` … ゲーム本体（画像等は埋め込み済みで自己完結。末尾にPWA更新バナー用の `<!-- PWA-SW:BEGIN (sakuna-pachinko-pwa) -->`〜`<!-- PWA-SW:END -->` マーク付きブロックが入ります。次回パッケージ更新時はこのブロックを保持してください）
- `manifest.webmanifest` … PWAマニフェスト
- `sw.js` … オフライン用Service Worker（CACHE_NAME: `sakuna-pachinko-pwa-v25`）
- `icon-192.png` / `icon-512.png` … アプリアイコン

## アクセス解析（GoatCounter）

- ver.9 から、Cookieを使わないアクセス解析（GoatCounter）で訪問数を数えています。管理画面は https://sakuna-pachinko.goatcounter.com/ です。画面にカウンタは表示されません。
- 計測タグは `index.html` 末尾の `<!-- GOATCOUNTER:BEGIN ... -->`〜`<!-- GOATCOUNTER:END ... -->` ブロックで、公開URL（atkami1234-maker.github.io/sakuna-pachinko/）のときだけ読み込まれます。パッケージ更新時はPWAブロックと一緒にこのブロックも保持してください。
