// Module ID: 14288
// Function ID: 14289
// Name: openConjureProjectsSheet
// Dependencies: [6935, 14289, 11464, 5258, 14292, 2121, 2]
// Exports: default, showConjureProjectsSheet

// Module 14288 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11464 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14289 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6935 */;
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
  obj2.openLazy(asyncRequire(14292, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14292, dependencyMap.paths), "ConjureProjectsSheet");
}
