export const Header = () => {
  return (
    <header className="text-center py-12 px-6">
      <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
        HookHub
      </h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-4 max-w-2xl mx-auto">
        Discover and explore Claude Code hooks from the community
      </p>
      <p className="text-sm text-zinc-500 dark:text-zinc-500 max-w-3xl mx-auto">
        Claude Code hooks are automation scripts that execute at specific points in the Claude Code lifecycle.
        Browse our curated collection to enhance your workflow with security, automation, and productivity tools.
      </p>
    </header>
  );
};
