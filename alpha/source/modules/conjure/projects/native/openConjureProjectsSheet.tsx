// Module ID: 14415
// Function ID: 14416
// Name: openConjureProjectsSheet
// Dependencies: [5402, 14416, 10675, 5645, 14419, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14415 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10675 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14416 */;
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
  obj2.openLazy(asyncRequire(14419, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14419, dependencyMap.paths), "ConjureProjectsSheet");
}
