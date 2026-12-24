// Module ID: 19854
// Function ID: 19855
// Name: createConjureProject
// Dependencies: [5, 8038, 7986, 11319, 2]
// Exports: default

// Module 19854 (createConjureProject)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import size from "module_2" /* 2 */;

let closure_1, value;

let c3;
let closure_4;
let obj = function _createConjureProject() {
  obj = _asyncToGenerator(async (guild_id) => {
    let closure_3;
    let c4 = 0;
    let c5 = 0;
    const iter = (async (arg0) => {
      let c0;
      let c1;
      let obj6;
      value = tmp;
      ({ guildId: c0, modelSettings: c1 } = closure_0);
      await "formatToPlainString";
      const createProject = closure_131_0(closure_131_1[2]).createProject;
      closure_131_0(closure_131_1[2]);
      if (null != guild_id) {
        obj6 = { guild_id };
      } else {
        obj6 = {};
      }
      value = await createProject(obj6);
      closure_131_3(value);
      closure_1 = c1;
      const tmp30 = closure_131_4;
      const tmp31 = value;
      if (c1 == null) {
        closure_1 = closure_131_0(closure_131_1[3]).CONJURE_DEFAULT_TIER_SETTINGS;
      }
      tmp30(tmp31, closure_1);
      return value;
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
({ ensureConnection: c3, stageModelSettings: closure_4 } = ConjureConnectionStore);
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProject.tsx");

export default function createConjureProject() {
  return obj(...arguments);
};
