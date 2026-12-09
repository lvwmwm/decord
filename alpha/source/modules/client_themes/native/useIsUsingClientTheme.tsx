// Module ID: 9054
// Function ID: 9055
// Name: useIsUsingClientTheme
// Dependencies: [9055, 2]
// Exports: default

// Module 9054 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9055 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
