// Module ID: 17678
// Function ID: 17679
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8347, 8349, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17678 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8349 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8347 */;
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
