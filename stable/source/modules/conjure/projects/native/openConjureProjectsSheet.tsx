// Module ID: 14525
// Function ID: 14526
// Name: openConjureProjectsSheet
// Dependencies: [5372, 14526, 10763, 5619, 14529, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14525 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10763 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14526 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5372 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/projects/native/openConjureProjectsSheet.tsx");

export default function openConjureProjectsSheet() {
  if ("success" === ConjureProjectStore.getOwnedProjectsFetchState()) {
    const obj = useConjureProjectGroups;
    if (0 === obj.getListedConjureProjects().length) {
      openConjureHomeScreenDefault();
    }
  }
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(14529, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14529, dependencyMap.paths), "ConjureProjectsSheet");
}
