// Module ID: 14346
// Function ID: 14347
// Name: openConjureProjectsSheet
// Dependencies: [6992, 14347, 11522, 5315, 14350, 2121, 2]
// Exports: default, showConjureProjectsSheet

// Module 14346 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11522 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14347 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6992 */;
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
  obj2.openLazy(asyncRequire(14350, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14350, dependencyMap.paths), "ConjureProjectsSheet");
}
