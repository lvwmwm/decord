// Module ID: 9030
// Function ID: 9031
// Name: useIsUsingClientTheme
// Dependencies: [9031, 2]
// Exports: default

// Module 9030 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9031 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
