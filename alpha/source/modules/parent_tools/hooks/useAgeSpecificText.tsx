// Module ID: 12841
// Function ID: 12842
// Name: useAgeSpecificText
// Dependencies: [12842, 2]
// Exports: useAgeSpecificText

// Module 12841 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12842 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
