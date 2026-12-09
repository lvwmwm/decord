// Module ID: 19379
// Function ID: 19380
// Name: useConjureOtherOwnProjects
// Dependencies: [5387, 504, 5389, 2]
// Exports: default

// Module 19379 (useConjureOtherOwnProjects)
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureOtherOwnProjects.tsx");

export default function useConjureOtherOwnProjects(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  return obj.useStateFromStoresArray(items, () => {
    const ownedProjects = ConjureProjectStore.getOwnedProjects();
    return ownedProjects.filter((item) => {
      const obj = closure_0(dependencyMap[2]);
      return obj.conjureServerProjectGuildId(item) !== closure_1_0;
    });
  }, items1);
};
