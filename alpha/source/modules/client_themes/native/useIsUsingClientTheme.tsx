// Module ID: 9299
// Function ID: 9300
// Name: useIsUsingClientTheme
// Dependencies: [9300, 2]
// Exports: default

// Module 9299 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9300 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
