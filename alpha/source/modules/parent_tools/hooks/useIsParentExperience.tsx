// Module ID: 12746
// Function ID: 12747
// Name: useIsParentExperience
// Dependencies: [8482, 8418, 2]
// Exports: default

// Module 12746 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8418 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8482 */;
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
