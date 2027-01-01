// Module ID: 13292
// Function ID: 13293
// Name: useAgeSpecificText
// Dependencies: [13293, 2]
// Exports: useAgeSpecificText

// Module 13292 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13293 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
