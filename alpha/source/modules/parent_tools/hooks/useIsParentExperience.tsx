// Module ID: 12536
// Function ID: 12537
// Name: useIsParentExperience
// Dependencies: [8362, 8299, 2]
// Exports: default

// Module 12536 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8299 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8362 */;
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
