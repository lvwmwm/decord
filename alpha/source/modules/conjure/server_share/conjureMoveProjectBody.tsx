// Module ID: 19418
// Function ID: 19419
// Name: conjureMoveProjectBody
// Dependencies: [5453, 1114, 4434, 2]
// Exports: default

// Module 19418 (conjureMoveProjectBody)
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import size from "module_2" /* 2 */;

const canRemixProject = ConjureProjectStore.canRemixProject;
const result = size.fileFinishedImporting("modules/conjure/server_share/conjureMoveProjectBody.tsx");

export default function conjureMoveProjectBody(arg0, onMakeCopy) {
  let fromServer;
  let project;
  ({ project, fromServer } = arg0);
  if (null != project) {
    let formatResult;
    if (canRemixProject(project)) {
      const intl2 = intl3.intl;
      const format = intl2.format;
      const tmp7 = _modDef4434;
      const obj = { onMakeCopy };
      formatResult = format(fromServer ? tmp7.CYYB01 : tmp7.Tm08Vx, obj);
    }
    return formatResult;
  }
  const intl = intl3.intl;
  const string = intl.string;
  const tmp2 = _modDef4434;
  formatResult = string(fromServer ? tmp2.ZepqrX : tmp2.V2LFbV);
};
