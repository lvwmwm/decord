// Module ID: 14532
// Function ID: 14533
// Name: openConjureProjectsSheet
// Dependencies: [5373, 14533, 10771, 5620, 14536, 2124, 2]
// Exports: default, showConjureProjectsSheet

// Module 14532 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10771 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14533 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5373 */;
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
  obj2.openLazy(asyncRequire(14536, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14536, dependencyMap.paths), "ConjureProjectsSheet");
}
