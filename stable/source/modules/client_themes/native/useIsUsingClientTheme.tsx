// Module ID: 9032
// Function ID: 9033
// Name: useIsUsingClientTheme
// Dependencies: [9033, 2]
// Exports: default

// Module 9032 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9033 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
