import PlatformPage from "@/components/PlatformPage";
import { platformById } from "@/lib/platforms";

export default function Page() {
  return (
    <>
      <PlatformPage platform={platformById("lampas")} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/platform-lampas.jpg"
        alt="Nested spirals of golden light branching outward into further generations of smaller spirals"
        className="banner-img"
      />
    </>
  );
}
