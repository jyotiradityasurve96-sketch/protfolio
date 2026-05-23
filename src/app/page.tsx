import ScrollyCanvas from "@/components/ScrollyCanvas";
import Works from "@/components/Works";
import Resume from "@/components/Resume";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* 
        ScrollyCanvas provides a 500vh container with sticky scroll-based canvas
        rendering and parallax overlay text.
      */}
      <ScrollyCanvas />

      {/* 
        Portfolio works and Resume grid sections that sit below the scrollytelling container. 
      */}
      <div className="w-full relative z-20 bg-[#121212]">
        <Works />
        <Resume />
      </div>
    </main>
  );
}
