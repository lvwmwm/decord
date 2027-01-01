// Module ID: 9302
// Function ID: 9303
// Name: useIsUsingClientTheme
// Dependencies: [9303, 2]
// Exports: default

// Module 9302 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9303 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
