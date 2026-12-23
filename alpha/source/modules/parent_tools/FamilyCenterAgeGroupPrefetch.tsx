// Module ID: 18105
// Function ID: 18106
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8514, 8517, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 18105 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8517 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8514 */;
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
