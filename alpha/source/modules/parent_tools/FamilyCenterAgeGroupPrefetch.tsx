// Module ID: 17403
// Function ID: 17404
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8304, 8306, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17403 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8306 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8304 */;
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
