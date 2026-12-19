// Module ID: 19562
// Function ID: 19563
// Name: useConjureAutomodSettingsLink
// Dependencies: [19, 5163, 5231, 5453, 7897, 1071, 21, 504, 5454, 1114, 4434, 10911, 2]
// Exports: ConjureAutomodSettingsLink, default

// Module 19562 (useConjureAutomodSettingsLink)
import Constants from "Constants" /* 1071 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import openConjureDestination from "openConjureDestination" /* 10911 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5163 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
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
  const intl = guildId(1114).intl;
  const format = intl.format;
  const tmp3 = _modDef4434;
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
