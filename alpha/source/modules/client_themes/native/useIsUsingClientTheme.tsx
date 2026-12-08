// Module ID: 9038
// Function ID: 9039
// Name: useIsUsingClientTheme
// Dependencies: [9039, 2]
// Exports: default

// Module 9038 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9039 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
