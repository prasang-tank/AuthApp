import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <div className="w-40 bg-amber-400 h-svh py-2 px-4">
        <ul>
          <li>
            <Link href={"/dashboard"}> Dashboard</Link>
          </li>

          <li>
            <Link href={"/todo"}> Todo</Link>
          </li>
        </ul>
        <li>
          <Link href={"/newTodo"}>NewTodo</Link>
        </li>
        <li>
          <Link href={"/newCardApi"}>New
            Card </Link>
        </li>
      </div>
      <div className="p-4 w-full">{children}</div>
    </div>
  );
}


























































































