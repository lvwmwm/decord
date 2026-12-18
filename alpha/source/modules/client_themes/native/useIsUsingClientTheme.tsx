// Module ID: 9211
// Function ID: 9212
// Name: useIsUsingClientTheme
// Dependencies: [9212, 2]
// Exports: default

// Module 9211 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9212 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
