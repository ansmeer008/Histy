import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-muted">
      <Card className="w-full max-w-xl p-6">
        <h1 className="text-2xl font-bold mb-2">Histy</h1>
        <p className="text-sm text-muted-foreground">
          Ask your history
        </p>
      </Card>
    </main>
  );
}
