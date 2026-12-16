// Module ID: 19387
// Function ID: 19388
// Name: useConjureInviteGuildId
// Dependencies: [5489, 504, 2]
// Exports: default

// Module 19387 (useConjureInviteGuildId)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureInviteGuildId.tsx");

export default function useConjureInviteGuildId(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let guild_id = null;
    if (null != project) {
      guild_id = null;
      if ("guild" === project.install_scope) {
        guild_id = null;
        if (null != project.guild_id) {
          guild_id = null;
          if (isProjectOwner(project)) {
            guild_id = project.guild_id;
          }
        }
      }
    }
    return guild_id;
  }, items1);
};
