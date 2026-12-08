// Module ID: 17546
// Function ID: 17547
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8284, 8286, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17546 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8286 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8284 */;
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
