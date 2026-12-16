// Module ID: 17533
// Function ID: 17534
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8279, 8281, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17533 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8281 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8279 */;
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
