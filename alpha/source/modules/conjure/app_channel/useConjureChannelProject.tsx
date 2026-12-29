// Module ID: 14380
// Function ID: 14381
// Name: useConjureChannelProject
// Dependencies: [5311, 5262, 5330, 1392, 5552, 7906, 504, 1456, 14123, 2]
// Exports: default

// Module 14380 (useConjureChannelProject)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import useEditableConjureProject from "useEditableConjureProject" /* 14123 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/app_channel/useConjureChannelProject.tsx");

export default function useConjureChannelProject(guild_id) {
  const tmp = require;
  const obj = require("ConjureUtils");
  const conjureChannelAppIdResult = obj.conjureChannelAppId(guild_id);
  require = conjureChannelAppIdResult;
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  if (guild_id == null) {
    guild_id = null;
  }
  const items = [ConjureProjectStore, GuildStore, GuildMemberStore, PermissionStore, UserStore, ];
  const useStateFromStores = tmp(tmp2[6]).useStateFromStores;
  tmp(guild_id[6]);
  items[5] = tmp(guild_id[7]).ApexExperimentStore;
  const items1 = [conjureChannelAppIdResult, guild_id];
  return useStateFromStores(items, () => {
    if (null == require) {
      return null;
    } else {
      const result = ConjureProjectStore.findProjectByApplicationId(tmp);
      if (null != result) {
        let tmp6;
        if (!isProjectOwner(result)) {
          tmp6 = null;
          if (result.guild_id === guild_id) {
            tmp6 = null;
            useEditableConjureProject;
          }
        }
        return tmp6;
      }
      tmp6 = result;
    }
  }, items1);
};
