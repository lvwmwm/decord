// Module ID: 12743
// Function ID: 12744
// Name: useAgeSpecificText
// Dependencies: [12744, 2]
// Exports: useAgeSpecificText

// Module 12743 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12744 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
