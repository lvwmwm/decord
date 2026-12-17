// Module ID: 14767
// Function ID: 14768
// Name: openConjureProjectsSheet
// Dependencies: [5495, 14768, 10953, 5755, 14771, 2127, 2]
// Exports: default

// Module 14767 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10953 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14768 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5495 */;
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
  obj2.openLazy(asyncRequire(14771, dependencyMap.paths), "ConjureProjectsSheet");
};
