// Module ID: 9090
// Function ID: 9091
// Name: useIsUsingClientTheme
// Dependencies: [9091, 2]
// Exports: default

// Module 9090 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9091 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
