import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { ChatFigure } from "@/components/case/ChatFigure";
import { PosterHeader } from "@/components/case/PosterHeader";
import { PullQuote } from "@/components/case/PullQuote";
import { StageCards } from "@/components/case/StageCards";
import { StatRow } from "@/components/case/StatRow";
import { Reveal } from "@/components/ui/Reveal";
import type { ChatAuditContent } from "@/content/cases/types";

type ChatAuditSectionProps = ChatAuditContent;

export const ChatAuditSection = ({
  tag,
  quote,
  chats,
  method,
  stages,
  stats,
  market,
}: ChatAuditSectionProps) => (
  <CaseSection id="research" className="gap-14 @3xl:gap-18">
    <Reveal>
      <CaseTag variant="mono" isLarge>{tag}</CaseTag>
    </Reveal>
    <PullQuote lines={quote} />
    <ChatFigure {...chats} />
    <Reveal className="flex max-w-148 flex-col gap-4.5">
      <CaseTag variant="mono" isLarge>{method.tag}</CaseTag>
      <p className="indent-19 text-xl leading-snug tracking-tight @3xl:text-2xl @3xl:leading-8">
        {method.text}
      </p>
    </Reveal>
    <StageCards {...stages} />
    <StatRow stats={stats} />
    <div className="@3xl:pt-26">
      <PosterHeader {...market} />
    </div>
  </CaseSection>
);
