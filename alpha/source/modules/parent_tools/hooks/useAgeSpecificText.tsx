// Module ID: 13078
// Function ID: 13079
// Name: useAgeSpecificText
// Dependencies: [13079, 2]
// Exports: useAgeSpecificText

// Module 13078 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13079 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
