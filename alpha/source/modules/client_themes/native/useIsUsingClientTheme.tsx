// Module ID: 9303
// Function ID: 9304
// Name: useIsUsingClientTheme
// Dependencies: [9304, 2]
// Exports: default

// Module 9303 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9304 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
