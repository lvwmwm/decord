// Module ID: 9057
// Function ID: 9058
// Name: useIsUsingClientTheme
// Dependencies: [9058, 2]
// Exports: default

// Module 9057 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9058 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
