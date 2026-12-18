// Module ID: 9106
// Function ID: 9107
// Name: useIsUsingClientTheme
// Dependencies: [9107, 2]
// Exports: default

// Module 9106 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9107 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
