// Module ID: 14523
// Function ID: 14524
// Name: openConjureProjectsSheet
// Dependencies: [5370, 14524, 10761, 5617, 14527, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14523 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10761 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14524 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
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
  obj2.openLazy(asyncRequire(14527, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14527, dependencyMap.paths), "ConjureProjectsSheet");
}
