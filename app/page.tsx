import { Header } from "@/app/components/Header";
import { HookGrid } from "@/app/components/HookGrid";
import { Footer } from "@/app/components/Footer";
import { hooks } from "@/app/data/hooks";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 pb-12">
        <HookGrid hooks={hooks} />
      </main>
      <Footer />
    </div>
  );
}
