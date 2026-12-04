// Module ID: 9056
// Function ID: 9057
// Name: useIsUsingClientTheme
// Dependencies: [9057, 2]
// Exports: default

// Module 9056 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9057 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
