// Module ID: 13160
// Function ID: 13161
// Name: useAgeSpecificText
// Dependencies: [13161, 2]
// Exports: useAgeSpecificText

// Module 13160 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13161 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
