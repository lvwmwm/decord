// Module ID: 14414
// Function ID: 14415
// Name: openConjureProjectsSheet
// Dependencies: [5402, 14415, 10674, 5645, 14418, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14414 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10674 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14415 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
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
  obj2.openLazy(asyncRequire(14418, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14418, dependencyMap.paths), "ConjureProjectsSheet");
}
