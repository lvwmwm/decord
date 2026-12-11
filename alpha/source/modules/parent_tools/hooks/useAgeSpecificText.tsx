// Module ID: 12595
// Function ID: 12596
// Name: useAgeSpecificText
// Dependencies: [12596, 2]
// Exports: useAgeSpecificText

// Module 12595 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12596 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
