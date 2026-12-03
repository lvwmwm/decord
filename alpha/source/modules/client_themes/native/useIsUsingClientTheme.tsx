// Module ID: 8993
// Function ID: 8994
// Name: useIsUsingClientTheme
// Dependencies: [8994, 2]
// Exports: default

// Module 8993 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 8994 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
