// Module ID: 17985
// Function ID: 17986
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8416, 8419, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17985 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8419 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8416 */;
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
