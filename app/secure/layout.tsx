import GlobalSidenvMainpg from "./global/ui/sidenv";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GlobalSidenvMainpg />
      <section className="flex h-full w-full flex-wrap items-start justify-center px-3 py-16 md:px-6 md:py-16">
        {children}
      </section>
    </>
  );
}
