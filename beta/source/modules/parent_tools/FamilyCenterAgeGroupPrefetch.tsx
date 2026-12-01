// Module ID: 17116
// Function ID: 17117
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8214, 8216, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17116 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8216 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8214 */;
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
