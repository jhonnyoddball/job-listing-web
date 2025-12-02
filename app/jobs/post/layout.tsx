export default function PostJobLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full max-w-6xl">{children}</div>
    </div>
  );
}
