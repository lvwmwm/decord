// Module ID: 9029
// Function ID: 9030
// Name: useIsUsingClientTheme
// Dependencies: [9030, 2]
// Exports: default

// Module 9029 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9030 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
