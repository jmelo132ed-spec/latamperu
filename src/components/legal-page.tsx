export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-heading text-4xl">{title}</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-[#3d4654]">{children}</div>
    </article>
  );
}
