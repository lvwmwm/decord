// Module ID: 12509
// Function ID: 12510
// Name: useAgeSpecificText
// Dependencies: [12510, 2]
// Exports: useAgeSpecificText

// Module 12509 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12510 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
