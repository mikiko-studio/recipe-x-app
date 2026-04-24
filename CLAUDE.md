\# CLAUDE.md — recipe-x-app



\## Project Overview

自分専用のレシピ管理＋X（Twitter）投稿ツール。

レシピをシンプルにメモし、X用に整形してテキスト（スレッド）または画像付きで投稿できる。



\## Tech Stack

\- \*\*Framework\*\*: Next.js 14 (App Router) + TypeScript

\- \*\*Styling\*\*: Tailwind CSS

\- \*\*Data\*\*: ローカルJSONファイル（`/data/recipes.json`）

\- \*\*X連携\*\*: X API v2（OAuth 2.0 PKCE）

\- \*\*画像生成\*\*: html2canvas（レシピカード画像化）

\- \*\*State管理\*\*: React useState / useReducer（外部ライブラリ不要）



\## Directory Structure

```

recipe-x-app/

├── CLAUDE.md                  # このファイル

├── docs/

│   ├── architecture.md        # 設計メモ

│   ├── decisions.md           # 技術選定の理由・変更履歴

│   └── progress.md            # 進捗・次のタスク

├── .claude/

│   └── commands/

│       ├── review.md          # コードレビュー観点

│       └── add-feature.md     # 機能追加時のチェックリスト

├── src/

│   ├── app/                   # Next.js App Router

│   │   ├── page.tsx           # レシピ一覧（トップ）

│   │   ├── recipes/

│   │   │   ├── new/page.tsx   # レシピ新規作成

│   │   │   └── \[id]/page.tsx  # レシピ詳細・編集

│   │   ├── post/

│   │   │   └── \[id]/page.tsx  # X投稿プレビュー・送信

│   │   └── api/

│   │       ├── recipes/       # レシピCRUD API

│   │       └── twitter/       # X API連携

│   ├── components/

│   │   ├── RecipeCard.tsx

│   │   ├── RecipeForm.tsx

│   │   ├── ThreadPreview.tsx  # スレッドプレビュー

│   │   └── ImageCard.tsx      # 投稿用画像カード

│   ├── lib/

│   │   ├── recipes.ts         # レシピ読み書きロジック

│   │   └── twitter.ts         # X API ラッパー

│   └── types/

│       └── index.ts           # 型定義

└── data/

&#x20;   └── recipes.json           # レシピデータ（gitignore推奨）

```



\## Core Data Model

```typescript

type Recipe = {

&#x20; id: string;

&#x20; title: string;

&#x20; description: string;       // 一言メモ

&#x20; ingredients: string\[];     // 材料リスト

&#x20; steps: string\[];           // 手順リスト

&#x20; tags: string\[];            // タグ（例: "燻製", "自家製"）

&#x20; image?: string;            // 画像パス（任意）

&#x20; createdAt: string;

&#x20; updatedAt: string;

};

```



\## Key Features

1\. \*\*レシピ管理\*\*: 作成・編集・削除・タグ検索

2\. \*\*スレッド生成\*\*: レシピを140字×複数ツイートに自動分割

3\. \*\*画像カード生成\*\*: html2canvasでレシピカードを画像化

4\. \*\*X投稿\*\*: テキストのみ or 画像付きで投稿

5\. \*\*投稿プレビュー\*\*: 送信前に仕上がりを確認



\## Rules（Claudeへの指示）

\- \*\*既存コードのリファクタは指示がない限りしない\*\*

\- 型ヒント（TypeScript）は省略しない

\- コンポーネントは1ファイル1責務で小さく保つ

\- X APIのキー・トークンは必ず`.env.local`に格納し、コードにハードコードしない

\- セキュリティ関連の変更は必ず事前に確認を取る

\- コメントは日本語でOK



\## Environment Variables（必要なもの）

```

TWITTER\_CLIENT\_ID=

TWITTER\_CLIENT\_SECRET=

TWITTER\_CALLBACK\_URL=http://localhost:3000/api/twitter/callback

```



\## Current Status

\- \[x] プロジェクト初期設定

\- \[x] レシピCRUD実装

\- \[ ] スレッド分割ロジック

\- \[ ] 画像カード生成

\- \[ ] X OAuth連携

\- \[ ] 投稿プレビュー画面

\- \[ ] 投稿実行



\## Known Constraints

\- X API v2の無料プランは月1,500ツイートまで

\- html2canvasはCORSに注意（外部画像は使わない）

\- `data/recipes.json`は`.gitignore`に追加してプライベートデータを守る

