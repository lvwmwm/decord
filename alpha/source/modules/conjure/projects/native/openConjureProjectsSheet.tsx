// Module ID: 14618
// Function ID: 14619
// Name: openConjureProjectsSheet
// Dependencies: [5425, 14619, 10830, 5671, 14622, 2125, 2]
// Exports: default, showConjureProjectsSheet

// Module 14618 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10830 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14619 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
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
  obj2.openLazy(asyncRequire(14622, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14622, dependencyMap.paths), "ConjureProjectsSheet");
}
