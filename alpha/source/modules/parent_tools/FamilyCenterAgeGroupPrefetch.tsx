// Module ID: 17771
// Function ID: 17772
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8419, 8422, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17771 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8422 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8419 */;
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
