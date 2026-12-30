// Module ID: 9300
// Function ID: 9301
// Name: useIsUsingClientTheme
// Dependencies: [9301, 2]
// Exports: default

// Module 9300 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9301 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
