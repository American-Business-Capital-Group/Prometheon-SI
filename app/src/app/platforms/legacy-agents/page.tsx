import PlatformPage from "@/components/PlatformPage";
import CreateAgentForm from "@/components/CreateAgentForm";
import { platformById } from "@/lib/platforms";

export default function Page() {
  return (
    <>
      <PlatformPage platform={platformById("legacy")} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/platform-legacy.jpg"
        alt="A new agent figure taking shape out of golden light in a dark creator's workshop"
        className="banner-img"
      />
      <CreateAgentForm />
    </>
  );
}
