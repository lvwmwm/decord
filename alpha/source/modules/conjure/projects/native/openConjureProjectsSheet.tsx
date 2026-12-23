// Module ID: 15030
// Function ID: 15031
// Name: openConjureProjectsSheet
// Dependencies: [5550, 15031, 11264, 5832, 15034, 2128, 2]
// Exports: default

// Module 15030 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11264 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15031 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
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
  obj2.openLazy(asyncRequire(15034, dependencyMap.paths), "ConjureProjectsSheet");
};
