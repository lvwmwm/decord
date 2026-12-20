// Module ID: 19360
// Function ID: 19361
// Name: useConjureAutomodSettingsLink
// Dependencies: [19, 5115, 5176, 5423, 7827, 1071, 21, 504, 5424, 1113, 4381, 10831, 2]
// Exports: ConjureAutomodSettingsLink, default

// Module 19360 (useConjureAutomodSettingsLink)
import Constants from "Constants" /* 1071 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5424 */;
import openConjureDestination from "openConjureDestination" /* 10831 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5115 */;
import PermissionStore from "PermissionStore" /* 5176 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c9;
let metroImportAll;
const Permissions = Constants.Permissions;
({ Fragment: metroImportAll, jsxs: c9 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjureAutomodSettingsLink.tsx");

export default function useConjureAutomodSettingsLink(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureProjectStore, ConjurePublishStatusStore, GuildStore, PermissionStore];
  return obj.useStateFromStoresObject(items, () => {
    let guild_id;
    const project = ConjureProjectStore.getProject(closure_0);
    const tmp = closure_0;
    if (null != project) {
      if ("guild" === project.install_scope) {
        if (null != project.guild_id) {
          const supported_surfaces = project.supported_surfaces;
          let hasItem;
          if (supported_surfaces != null) {
            hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD);
          }
          let tmp6 = true === hasItem;
          if (!tmp6) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
            let surface;
            if (publishStatus != null) {
              surface = publishStatus.surface;
            }
            tmp6 = "automod" === surface;
          }
          const guild = GuildStore.getGuild(project.guild_id);
          const obj = { automod: tmp6, guildId: guild_id };
          guild_id = null;
          const canResult = null != guild && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
          if (tmp6) {
            guild_id = null;
            if (canResult) {
              guild_id = project.guild_id;
            }
          }
          return obj;
        }
      }
    }
    return { automod: false, guildId: null };
  });
};
export function ConjureAutomodSettingsLink(guildId) {
  let items;
  guildId = guildId.guildId;
  const update = guildId.update;
  const intl = guildId(1113).intl;
  const format = intl.format;
  const tmp3 = _modDef4381;
  let obj = { children: items };
  let obj2 = {
    onOpen() {
      const obj = openConjureDestination;
      const obj2 = { type: "automod", guildId };
      return obj.openConjureDestination(obj2);
    }
  };
  items = [" ", format(update ? tmp3.esEGL5 : tmp3["XrN+Bg"], obj2)];
  return closure_9(closure_8, obj);
}
