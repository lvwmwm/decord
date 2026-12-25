// Module ID: 18120
// Function ID: 18121
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8518, 8521, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 18120 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8521 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8518 */;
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
