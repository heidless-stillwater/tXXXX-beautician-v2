import { Header } from "@/components/header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen items-center justify-center bg-background">
        <h1 className="text-5xl font-bold text-primary">cs-app base text</h1>
      </main>
    </>
  );
}
