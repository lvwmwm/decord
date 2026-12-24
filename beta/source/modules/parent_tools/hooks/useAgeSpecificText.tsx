// Module ID: 13076
// Function ID: 13077
// Name: useAgeSpecificText
// Dependencies: [13077, 2]
// Exports: useAgeSpecificText

// Module 13076 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13077 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
