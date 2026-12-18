// Module ID: 12842
// Function ID: 12843
// Name: useIsParentExperience
// Dependencies: [8507, 8443, 2]
// Exports: default

// Module 12842 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8443 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8507 */;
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
