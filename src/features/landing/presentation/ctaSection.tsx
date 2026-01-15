import PreviousTestsCard from "./previousTestsCard";
import StartTestCard from "./startTestCard";

interface Props {
  onStartTest: () => void;
}

export default function CtaSection({ onStartTest }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <StartTestCard onStart={() => onStartTest()} />
      <PreviousTestsCard />
    </div>
  );
}
