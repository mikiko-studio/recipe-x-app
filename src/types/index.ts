// ==============================
// レシピ
// ==============================
export type Recipe = {
  id: string;
  title: string;
  description: string;       // 一言メモ
  ingredients: string[];     // 材料リスト
  steps: string[];           // 手順リスト
  tags: string[];            // タグ（例: "燻製", "自家製"）
  image?: string;            // 画像パス（任意）
  createdAt: string;         // ISO 8601
  updatedAt: string;         // ISO 8601
};

// ==============================
// X投稿
// ==============================

// スレッド形式（複数ツイート）
export type TweetThread = {
  tweets: string[];          // 各ツイートのテキスト（140字以内）
};

// 投稿リクエスト
export type PostRequest = {
  recipeId: string;
  mode: "text" | "image";    // テキストのみ or 画像付き
  thread: TweetThread;
  imageBase64?: string;      // 画像モードのときのみ
};

// 投稿結果
export type PostResult = {
  success: boolean;
  tweetIds?: string[];
  error?: string;
};

// ==============================
// API レスポンス共通
// ==============================
export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
