export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center w-full py-8">
      <div className="w-full max-w-6xl">{children}</div>
    </div>
  );
}
