// Module ID: 17568
// Function ID: 17569
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8300, 8302, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17568 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8302 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8300 */;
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
