// Module ID: 13089
// Function ID: 13090
// Name: useIsParentExperience
// Dependencies: [8582, 8518, 2]
// Exports: default

// Module 13089 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8518 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8582 */;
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
