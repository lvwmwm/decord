// Module ID: 16953
// Function ID: 16954
// Name: useLoadTeenSettings
// Dependencies: [19, 16937, 8343, 2]
// Exports: default

// Module 16953 (useLoadTeenSettings)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8343 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let result = size.fileFinishedImporting("modules/parent_tools/hooks/useLoadTeenSettings.tsx");

export default function useLoadTeenSettings(id2, impl) {
  let closure_2;
  _require = id2;
  let obj = require("useSelectedTeenUser");
  const hasLoadedSettingsForTeen = obj.useHasLoadedSettingsForTeen(id2);
  dependencyMap = react.useEffectEvent(impl);
  const items = [id2, hasLoadedSettingsForTeen];
  const effect = react.useEffect(() => {
    if (null != id2) {
      const tmp2 = hasLoadedSettingsForTeen;
      if (!tmp2) {
        const obj = FamilyCenterActionCreatorsDefault;
        const result = obj.onTeenSettingsLoadFailure(tmp, closure_2);
        const obj2 = FamilyCenterActionCreatorsDefault;
        const teenSettingsAndConsents = obj2.fetchTeenSettingsAndConsents(tmp);
        return result;
      }
    }
  }, items);
  return hasLoadedSettingsForTeen;
};
