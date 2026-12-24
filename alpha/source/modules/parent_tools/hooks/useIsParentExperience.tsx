// Module ID: 13087
// Function ID: 13088
// Name: useIsParentExperience
// Dependencies: [8581, 8517, 2]
// Exports: default

// Module 13087 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8517 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8581 */;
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
