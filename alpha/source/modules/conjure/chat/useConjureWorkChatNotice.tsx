// Module ID: 19602
// Function ID: 19603
// Name: useConjureWorkChatNotice
// Dependencies: [32, 19, 5260, 5550, 504, 18945, 1114, 4497, 2]
// Exports: default

// Module 19602 (useConjureWorkChatNotice)
import _modDef4497 from "module_4497" /* 4497 */;
import useConjureProjectServerChange from "useConjureProjectServerChange" /* 18945 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5260 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const set = new Set();
let result = size.fileFinishedImporting("modules/conjure/chat/useConjureWorkChatNotice.tsx");

export default function useConjureWorkChatNotice(arg0) {
  let closure_0;
  let closure_1;
  let first;
  let intl;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureProjectStore, GuildStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (null == guild_id) {
      return false;
    } else {
      const guild = GuildStore.getGuild(guild_id);
      let result = null != guild;
      if (result) {
        const obj = useConjureProjectServerChange;
        result = obj.isConjureStaffOnlyServer(guild);
      }
      return result;
    }
  }, items1);
  [first, importDefault] = react.useState(() => set.has(closure_0));
  const items2 = [arg0];
  const effect = react.useEffect(() => {
    closure_1(set.has(closure_0));
  }, items2);
  [][0] = arg0;
  let tmp8 = null;
  const tmp = _require;
  if (stateFromStores) {
    tmp8 = null;
    if (!first) {
      const obj2 = { message: intl.string(_modDef4497.A1sdmJ), onDismiss: tmp7 };
      intl = tmp(1114).intl;
      tmp8 = obj2;
    }
  }
  return tmp8;
};
