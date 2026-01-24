import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GPIO Introduction",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
