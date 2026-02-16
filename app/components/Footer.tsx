export const Footer = () => {
  return (
    <footer className="text-center py-12 px-6 border-t border-zinc-200 dark:border-zinc-800 mt-16">
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm text-zinc-600 dark:text-zinc-400">
        <a
          href="https://github.com/yourusername/hookhub"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 rounded"
          aria-label="View HookHub on GitHub"
        >
          View on GitHub
        </a>
        <span className="hidden sm:inline">•</span>
        <a
          href="https://github.com/yourusername/hookhub/blob/main/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 rounded"
          aria-label="Add your hook to HookHub"
        >
          Add Your Hook
        </a>
        <span className="hidden sm:inline">•</span>
        <a
          href="https://code.claude.com/docs/en/hooks"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 rounded"
          aria-label="Learn about Claude Code hooks"
        >
          Learn About Hooks
        </a>
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-600 mt-4">
        Built with Next.js 16 and Tailwind CSS v4
      </p>
    </footer>
  );
};
