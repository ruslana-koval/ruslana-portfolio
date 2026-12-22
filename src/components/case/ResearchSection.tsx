import { CaseSection } from "@/components/case/CaseSection";
import { InterviewsBlock } from "@/components/case/InterviewsBlock";
import { PersonaSwitcher } from "@/components/case/PersonaSwitcher";
import { ProcessSteps } from "@/components/case/ProcessSteps";
import { SectionHeader } from "@/components/case/SectionHeader";
import { SurveyBlock } from "@/components/case/SurveyBlock";
import { UserStoriesBlock } from "@/components/case/UserStoriesBlock";
import type { ResearchContent } from "@/content/cases/types";

type ResearchSectionProps = ResearchContent;

export const ResearchSection = ({
  intro,
  steps,
  interviews,
  survey,
  personas,
  userStories,
}: ResearchSectionProps) => (
  <CaseSection id="research" className="gap-18 lg:gap-26 @3xl:mt-26">
    <div className="flex flex-col gap-8 @3xl:gap-12">
      <SectionHeader {...intro} />
      <ProcessSteps steps={steps} />
      <InterviewsBlock {...interviews} />
    </div>
    <SurveyBlock {...survey} />
    <PersonaSwitcher {...personas} />
    <UserStoriesBlock {...userStories} />
  </CaseSection>
);
