import type { TweetThread } from "@/src/types";

type Props = {
  thread: TweetThread;
};

export default function ThreadPreview({ thread }: Props) {
  return (
    <div className="space-y-3">
      {thread.tweets.map((tweet, i) => (
        <div key={i} className="border border-zinc-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-zinc-400">
              {i + 1} / {thread.tweets.length}
            </span>
            <span className="text-xs text-zinc-400">{tweet.length} 文字</span>
          </div>
          <p className="text-sm whitespace-pre-wrap">{tweet}</p>
        </div>
      ))}
    </div>
  );
}
