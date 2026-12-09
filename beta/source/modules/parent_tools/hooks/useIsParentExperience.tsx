// Module ID: 12502
// Function ID: 12503
// Name: useIsParentExperience
// Dependencies: [8341, 8278, 2]
// Exports: default

// Module 12502 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8278 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8341 */;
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
