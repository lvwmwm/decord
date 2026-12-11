// Module ID: 14601
// Function ID: 14602
// Name: openConjureProjectsSheet
// Dependencies: [5421, 14602, 10821, 5668, 14605, 2125, 2]
// Exports: default, showConjureProjectsSheet

// Module 14601 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10821 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14602 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5421 */;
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
  obj2.openLazy(asyncRequire(14605, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14605, dependencyMap.paths), "ConjureProjectsSheet");
}
