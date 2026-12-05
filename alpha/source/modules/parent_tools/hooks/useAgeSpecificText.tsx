// Module ID: 12403
// Function ID: 12404
// Name: useAgeSpecificText
// Dependencies: [12404, 2]
// Exports: useAgeSpecificText

// Module 12403 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12404 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
