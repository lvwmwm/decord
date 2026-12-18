// Module ID: 14798
// Function ID: 14799
// Name: openConjureProjectsSheet
// Dependencies: [5481, 14799, 10971, 5764, 14802, 2127, 2]
// Exports: default

// Module 14798 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10971 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14799 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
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
  obj2.openLazy(asyncRequire(14802, dependencyMap.paths), "ConjureProjectsSheet");
};
