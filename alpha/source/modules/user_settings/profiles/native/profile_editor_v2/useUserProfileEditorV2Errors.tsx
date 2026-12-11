// Module ID: 16615
// Function ID: 16616
// Name: useUserProfileEditorV2Errors
// Dependencies: [19, 8711, 504, 12550, 2]
// Exports: default

// Module 16615 (useUserProfileEditorV2Errors)
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8711 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/useUserProfileEditorV2Errors.tsx");

export default function useUserProfileEditorV2Errors(id) {
  let stateFromStores;
  _require = id;
  let obj = require("get initialized");
  const items = [UserProfileSettingsStore];
  const items1 = [id];
  stateFromStores = obj.useStateFromStores(items, () => UserProfileSettingsStore.getErrors(id), items1);
  let obj2 = require("AutomodQuarantineUtils");
  const guildAutomodProfileQuarantineErrors = obj2.useGuildAutomodProfileQuarantineErrors(id);
  const items2 = [id, guildAutomodProfileQuarantineErrors, stateFromStores];
  return guildAutomodProfileQuarantineErrors.useMemo(() => {
    let obj;
    if (null == id) {
      const obj2 = { nick: guildAutomodProfileQuarantineErrors.nick };
      const merged = Object.assign(stateFromStores);
      obj = obj2;
    } else {
      obj = {};
      const merged1 = Object.assign(guildAutomodProfileQuarantineErrors);
      const merged2 = Object.assign(stateFromStores);
    }
    return obj;
  }, items2);
};
