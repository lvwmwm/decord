// Module ID: 14494
// Function ID: 14495
// Name: useConjureChannelProject
// Dependencies: [5311, 5262, 5330, 1392, 5552, 7908, 7906, 504, 1456, 14241, 2]
// Exports: default

// Module 14494 (useConjureChannelProject)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import useEditableConjureProject from "useEditableConjureProject" /* 14241 */;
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
  const obj = require("conjureDMAppChannel");
  const dMAppChannelApplicationId = obj.useDMAppChannelApplicationId(guild_id);
  const obj2 = require("ConjureUtils");
  let conjureChannelAppIdResult = obj2.conjureChannelAppId(guild_id);
  if (conjureChannelAppIdResult == null) {
    conjureChannelAppIdResult = dMAppChannelApplicationId;
  }
  require = conjureChannelAppIdResult;
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  if (guild_id == null) {
    guild_id = null;
  }
  const items = [ConjureProjectStore, GuildStore, GuildMemberStore, PermissionStore, UserStore, ];
  const useStateFromStores = tmp(tmp2[7]).useStateFromStores;
  tmp(guild_id[7]);
  items[5] = tmp(guild_id[8]).ApexExperimentStore;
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
