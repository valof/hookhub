import { Hook } from "@/app/types/hook";

interface HookCardProps {
  hook: Hook;
}

const categoryColors = {
  Security: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  Automation: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  Formatting: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  Notifications: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  Workflow: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Testing: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
  Other: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
};

export const HookCard = ({ hook }: HookCardProps) => {
  return (
    <article
      className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-lg transition-shadow flex flex-col gap-4"
      tabIndex={0}
      aria-label={`${hook.name} hook`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`text-xs font-medium px-3 py-1 rounded-full ${categoryColors[hook.category]}`}>
          {hook.category}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">
          {hook.name}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {hook.description}
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black text-sm font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
          aria-label={`View ${hook.name} repository on GitHub`}
        >
          View Repo
        </a>
        {hook.eventTypes && hook.eventTypes.length > 0 && (
          <span className="text-xs px-2 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded">
            {hook.eventTypes[0]}
          </span>
        )}
      </div>

      {(hook.stars || hook.author) && (
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500">
          {hook.stars && (
            <span className="flex items-center gap-1">
              <span aria-label="stars">★</span> {hook.stars}
            </span>
          )}
          {hook.stars && hook.author && <span>•</span>}
          {hook.author && <span>@{hook.author}</span>}
        </div>
      )}
    </article>
  );
};
