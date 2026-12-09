// Module ID: 12500
// Function ID: 12501
// Name: useIsParentExperience
// Dependencies: [8339, 8276, 2]
// Exports: default

// Module 12500 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8276 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8339 */;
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
