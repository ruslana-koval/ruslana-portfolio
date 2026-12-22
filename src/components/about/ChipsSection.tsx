import { AboutSection } from "@/components/about/AboutSection";
import { Chip } from "@/components/ui/Chip";

type ChipsSectionProps = {
  title: string;
  items: string[];
};

export const ChipsSection = ({ title, items }: ChipsSectionProps) => (
  <AboutSection title={title}>
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="flex">
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  </AboutSection>
);
