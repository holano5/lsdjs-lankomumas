import LoginForm from "./LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Lankomumo sekimas</h1>
        <p className="mt-1 text-sm text-neutral-500">Įveskite slaptažodį, kad tęstumėte</p>
      </div>
      <LoginForm from={from ?? "/"} />
    </main>
  );
}
