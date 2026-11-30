import Australian from "@/components/australia";
import Oneko from "@/components/oneko";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Oneko />
      <Australian>{children}</Australian>
    </>
  );
}
