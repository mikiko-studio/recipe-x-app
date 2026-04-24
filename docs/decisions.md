\# Architecture Decision Records (ADR)



\## ADR-001: Next.js App Router を採用

\- \*\*決定\*\*: Next.js 14 App Router

\- \*\*理由\*\*: X OAuth のコールバック処理にAPI Routesが必要。App RouterはServer Componentsでレシピ一覧の初期表示が速い。

\- \*\*代替案\*\*: Vite + Express → API分離が手間なので却下



\## ADR-002: データストアをローカルJSONにする

\- \*\*決定\*\*: `data/recipes.json`

\- \*\*理由\*\*: 個人ツールなのでDBは過剰。シンプルに始めてSupabase等へ移行しやすい構造にする。

\- \*\*移行トリガー\*\*: レシピが100件超えたら or 複数デバイスで使いたくなったら



\## ADR-003: 画像生成に html2canvas を使う

\- \*\*決定\*\*: html2canvas

\- \*\*理由\*\*: サーバーサイド不要、ブラウザで完結。レシピカードのデザインをCSSで自由にできる。

\- \*\*注意\*\*: 外部URL画像はCORSエラーになるため、画像は全てローカルパスを使う



\## ADR-004: X API v2 + OAuth 2.0 PKCE

\- \*\*決定\*\*: OAuth 2.0 PKCE フロー

\- \*\*理由\*\*: 個人アカウント向け。シークレットをクライアントに渡さない設計が安全。

\- \*\*無料プラン制限\*\*: 月1,500投稿まで（個人ツールなら十分）

