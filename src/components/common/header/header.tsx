import HomeHeaderContent from "@/components/common/header/headerContent";
export default function HomeHeader() {
  return (
    <header className="sticky px-4 top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <HomeHeaderContent />
    </header>
  );
}