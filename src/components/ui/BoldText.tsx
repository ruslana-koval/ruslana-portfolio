type BoldTextProps = {
  /** Words between ** and ** become bold. */
  children: string;
};

const BOLD = /\*\*(.+?)\*\*/;

export const BoldText = ({ children }: BoldTextProps) =>
  // Splitting by a group puts the bold parts at the odd places.
  children.split(BOLD).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
