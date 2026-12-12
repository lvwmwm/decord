// Module ID: 12610
// Function ID: 12611
// Name: useAgeSpecificText
// Dependencies: [12611, 2]
// Exports: useAgeSpecificText

// Module 12610 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12611 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
