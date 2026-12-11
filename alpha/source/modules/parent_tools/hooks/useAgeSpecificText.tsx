// Module ID: 12578
// Function ID: 12579
// Name: useAgeSpecificText
// Dependencies: [12579, 2]
// Exports: useAgeSpecificText

// Module 12578 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
