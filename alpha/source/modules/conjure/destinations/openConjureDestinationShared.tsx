// Module ID: 11025
// Function ID: 11026
// Name: openConjureDestinationShared
// Dependencies: [11026, 1071, 11027, 8027, 11032, 11034, 5488, 8015, 1100, 9202, 8189, 11035, 9442, 2]
// Exports: openSharedConjureDestination

// Module 11025 (openConjureDestinationShared)
import router_utils from "router_utils" /* 1100 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5488 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 8027 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8189 */;
import transitionToGuild from "transitionToGuild" /* 9202 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9442 */;
import openFrameDefault from "openFrame" /* 11035 */;
import WidgetStore from "WidgetStore" /* 11026 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_4;
let hasOwnProperty;
function prepareConjureProfileWidgetOffer(guildId, applicationId) {
  if (null == guildId) {
    if (null != applicationId) {
      let savedWidgets;
      _require = applicationId;
      const obj6 = WidgetStore;
      if (WidgetStore.hasPendingChanges()) {
        let pendingWidgets = obj6.getPendingWidgets();
        if (pendingWidgets == null) {
          pendingWidgets = [];
        }
        savedWidgets = pendingWidgets;
      } else {
        const obj2 = require("WidgetUtils");
        savedWidgets = obj2.getSavedWidgets();
      }
      if (!savedWidgets.some((item) => {
        const obj = UserProfileApplicationWidgetTypes;
        return obj.isApplicationWidgetWithId(item, applicationId);
      })) {
        const obj4 = require("conjureCopyWidgetOffer");
        const result = obj4.setConjureCopyWidgetOffered(applicationId, true);
      }
      const ignoreErrors = require("utils/FunctionUtils").ignoreErrors;
      require("utils/FunctionUtils");
      const obj5 = require("ApplicationWidgetConfigActions");
      ignoreErrors(obj5.fetchWidgetConfigs(applicationId, { force: true }));
    }
  } else {
    let obj = require("ConjureServerWidgetActionCreators");
    const conjureServerProfileWidgets = obj.fetchConjureServerProfileWidgets();
  }
}
({ GuildSettingsSections: closure_4, Routes: hasOwnProperty } = Constants);
let result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestinationShared.tsx");

export { prepareConjureProfileWidgetOffer };
export function openSharedConjureDestination(type, transitionToGuildFirst) {
  type = type.type;
  if ("app_channel" !== type) {
    if ("voice_channel" !== type) {
      if ("server" === type) {
        const obj7 = transitionToGuild;
        obj7.transitionToGuild(type.guildId);
        return true;
      } else if ("bot_dm" === type) {
        const obj4 = { recipientIds: type.botUserId };
        const obj5 = ChannelActionCreatorsDefault;
        obj5.openPrivateChannel(obj4);
        return true;
      } else if ("activity" === type) {
        const obj6 = { applicationId: type.applicationId, channel: null };
        const obj3 = utils_FunctionUtils;
        obj3.ignoreErrors(openFrameDefault(obj6).launched);
        return true;
      } else if ("automod" === type) {
        const obj2 = GuildSettingsActionCreatorsDefault;
        obj2.open(type.guildId, constants.GUILD_AUTOMOD);
        return true;
      } else if ("profile_widget" === type) {
        let prop;
        if (transitionToGuildFirst != null) {
          prop = transitionToGuildFirst.transitionToGuildFirst;
        }
        const tmp4 = true === prop && null != type.guildId;
        if (tmp4) {
          const obj = transitionToGuild;
          obj.transitionToGuild(type.guildId);
        }
        prepareConjureProfileWidgetOffer(type.guildId, type.applicationId);
        return false;
      } else {
        return false;
      }
    }
  }
  const obj8 = router_utils;
  obj8.transitionTo(hasOwnProperty.CHANNEL(type.guildId, type.channelId));
  return true;
}
