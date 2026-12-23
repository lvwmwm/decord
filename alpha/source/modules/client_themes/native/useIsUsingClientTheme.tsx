// Module ID: 9297
// Function ID: 9298
// Name: useIsUsingClientTheme
// Dependencies: [9298, 2]
// Exports: default

// Module 9297 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9298 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
