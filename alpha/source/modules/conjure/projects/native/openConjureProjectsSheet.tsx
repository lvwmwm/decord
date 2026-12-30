// Module ID: 15124
// Function ID: 15125
// Name: openConjureProjectsSheet
// Dependencies: [5552, 15125, 11043, 5835, 15128, 2128, 2]
// Exports: default

// Module 15124 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11043 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15125 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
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
  obj2.openLazy(asyncRequire(15128, dependencyMap.paths), "ConjureProjectsSheet");
};
