import PlatformPage from "@/components/PlatformPage";
import { platformById } from "@/lib/platforms";

export default function Page() {
  return (
    <>
      <PlatformPage platform={platformById("ignis")} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/platform-ignis.jpg"
        alt="A neural network lattice being forged in molten gold, sparks rising in the dark"
        className="banner-img"
      />
    </>
  );
}
