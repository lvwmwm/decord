// Module ID: 12596
// Function ID: 12597
// Name: useIsParentExperience
// Dependencies: [8403, 8340, 2]
// Exports: default

// Module 12596 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8340 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8403 */;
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
