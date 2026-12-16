// Module ID: 9185
// Function ID: 9186
// Name: useIsUsingClientTheme
// Dependencies: [9186, 2]
// Exports: default

// Module 9185 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9186 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
