/** Position in a list as two digits: 0 becomes "01". */
export const formatOrdinal = (index: number) =>
  String(index + 1).padStart(2, "0");
