// Module ID: 12501
// Function ID: 12502
// Name: useAgeSpecificText
// Dependencies: [12502, 2]
// Exports: useAgeSpecificText

// Module 12501 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
