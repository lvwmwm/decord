// Module ID: 17179
// Function ID: 17180
// Name: useFreshBadgeCatalog
// Dependencies: [19, 9096, 504, 9101, 2]
// Exports: default

// Module 17179 (useFreshBadgeCatalog)
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 9101 */;
import react from "react" /* 19 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 9096 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/badges/useFreshBadgeCatalog.tsx");

export default function useFreshBadgeCatalog(arg0) {
  let closure_0;
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.fetchOnOpen;
  if (flag === undefined) {
    flag = false;
  }
  let ref;
  let obj2 = require("get initialized");
  const items = [ref];
  const items1 = [arg0];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let invalidatedAt = null;
    if (null != closure_0) {
      invalidatedAt = BadgeDirectoryStore.getInvalidatedAt(tmp);
    }
    return invalidatedAt;
  }, items1);
  ref = stateFromStores.useRef(false);
  const items2 = [arg0, stateFromStores, flag];
  const effect = stateFromStores.useEffect(() => {
    if (null != closure_0) {
      if (BadgeDirectoryStore.hasCatalogFor(closure_0)) {
        if (!BadgeDirectoryStore.isCatalogStaleFor(closure_0)) {
          ref.current = true;
        }
      }
      const obj2 = { isAutomatic: true, ignoreBackoff: flag && !ref.current, startedAfter: stateFromStores };
      const obj = BadgeDirectoryActionCreators;
      const badgeDirectory = obj.fetchBadgeDirectory(tmp, obj2);
    }
  }, items2);
};
