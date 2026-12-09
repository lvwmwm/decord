// Module ID: 19371
// Function ID: 19372
// Name: createConjureProject
// Dependencies: [5, 7819, 7774, 19372, 2]
// Exports: default

// Module 19371 (createConjureProject)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7819 */;
import size from "module_2" /* 2 */;

let closure_1, value;

let c3;
let closure_4;
let obj = function _createConjureProject() {
  obj = _asyncToGenerator(async (guild_id) => {
    let templateId;
    let c4 = 0;
    let c5 = 0;
    const iter = (async (arg0) => {
      let c0;
      let c1;
      let c2;
      let obj6;
      value = tmp4;
      ({ guildId: c0, modelSettings: c1, templateId: c2 } = closure_0);
      await "formatToPlainString";
      const createProject = closure_131_0(closure_131_1[2]).createProject;
      closure_131_0(closure_131_1[2]);
      if (null != guild_id) {
        obj6 = { guild_id };
      } else {
        obj6 = {};
      }
      value = await createProject(obj6);
      const obj9 = { templateId };
      closure_131_3(value, obj9);
      closure_1 = c1;
      const tmp31 = closure_131_4;
      const tmp32 = value;
      if (c1 == null) {
        closure_1 = closure_131_0(closure_131_1[3]).CONJURE_DEFAULT_TIER_SETTINGS;
      }
      tmp31(tmp32, closure_1);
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
