// Module ID: 13088
// Function ID: 13089
// Name: useAgeSpecificText
// Dependencies: [13089, 2]
// Exports: useAgeSpecificText

// Module 13088 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13089 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
