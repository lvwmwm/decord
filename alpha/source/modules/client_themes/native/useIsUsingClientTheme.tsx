// Module ID: 9183
// Function ID: 9184
// Name: useIsUsingClientTheme
// Dependencies: [9184, 2]
// Exports: default

// Module 9183 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9184 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
