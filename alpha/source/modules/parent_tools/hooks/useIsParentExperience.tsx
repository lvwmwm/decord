// Module ID: 12611
// Function ID: 12612
// Name: useIsParentExperience
// Dependencies: [8408, 8345, 2]
// Exports: default

// Module 12611 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8345 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8408 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsParentExperience.tsx");

export default function useIsParentExperience() {
  let hasActiveTeenLinks = useIsInAdultAgeGroupDefault();
  const obj = useUserLinks;
  if (!hasActiveTeenLinks) {
    hasActiveTeenLinks = obj.useHasActiveTeenLinks();
  }
  return hasActiveTeenLinks;
};
