export default function SignInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center w-full py-8">
      <div className="w-full max-w-lg">{children}</div>
    </div>
  );
}
