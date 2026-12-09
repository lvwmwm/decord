// Module ID: 12535
// Function ID: 12536
// Name: useAgeSpecificText
// Dependencies: [12536, 2]
// Exports: useAgeSpecificText

// Module 12535 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12536 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
