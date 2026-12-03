// Module ID: 12335
// Function ID: 12336
// Name: useAgeSpecificText
// Dependencies: [12336, 2]
// Exports: useAgeSpecificText

// Module 12335 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12336 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
