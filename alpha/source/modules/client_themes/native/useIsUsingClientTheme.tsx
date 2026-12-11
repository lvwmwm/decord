// Module ID: 9101
// Function ID: 9102
// Name: useIsUsingClientTheme
// Dependencies: [9102, 2]
// Exports: default

// Module 9101 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9102 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
