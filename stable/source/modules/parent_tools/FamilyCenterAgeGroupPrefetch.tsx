// Module ID: 17173
// Function ID: 17174
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8271, 8273, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17173 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8273 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8271 */;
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
