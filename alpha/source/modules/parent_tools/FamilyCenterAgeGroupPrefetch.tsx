// Module ID: 18142
// Function ID: 18143
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8519, 8522, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 18142 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8522 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8519 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeGroupPrefetch.tsx");

export function prefetchFamilyCenterAgeGroup() {
  if (null == FamilyCenterStore.getAgeGroup()) {
    if (!FamilyCenterStore.isLoading()) {
      if (FamilyCenterStore.canRefetch()) {
        const obj2 = FamilyCenterActionCreatorsDefault;
        obj2.initialPageLoad();
      }
    }
  }
}
