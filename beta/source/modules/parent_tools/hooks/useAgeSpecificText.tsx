// Module ID: 12612
// Function ID: 12613
// Name: useAgeSpecificText
// Dependencies: [12613, 2]
// Exports: useAgeSpecificText

// Module 12612 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12613 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
