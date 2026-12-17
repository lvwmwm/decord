// Module ID: 9195
// Function ID: 9196
// Name: useIsUsingClientTheme
// Dependencies: [9196, 2]
// Exports: default

// Module 9195 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9196 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
