// Module ID: 13161
// Function ID: 13162
// Name: useIsParentExperience
// Dependencies: [8582, 8518, 2]
// Exports: default

// Module 13161 (useIsParentExperience)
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
