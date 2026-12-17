// Module ID: 10921
// Function ID: 10922
// Name: openConjureDestinationShared
// Dependencies: [1071, 10922, 5434, 7931, 1100, 9100, 8105, 10924, 9340, 2]
// Exports: openSharedConjureDestination, prepareConjureProfileWidgetOffer

// Module 10921 (openConjureDestinationShared)
import router_utils from "router_utils" /* 1100 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5434 */;
import ApplicationWidgetConfigActions from "ApplicationWidgetConfigActions" /* 7931 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8105 */;
import transitionToGuild from "transitionToGuild" /* 9100 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9340 */;
import ConjureServerWidgetActionCreators from "ConjureServerWidgetActionCreators" /* 10922 */;
import openFrameDefault from "openFrame" /* 10924 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ GuildSettingsSections: c3, Routes: closure_4 } = Constants);
const result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestinationShared.tsx");

export function prepareConjureProfileWidgetOffer(arg0, applicationId) {
  if (null == arg0) {
    if (null != applicationId) {
      const ignoreErrors = utils_FunctionUtils.ignoreErrors;
      utils_FunctionUtils;
      const obj2 = ApplicationWidgetConfigActions;
      ignoreErrors(obj2.fetchWidgetConfigs(applicationId, { force: true }));
    }
  } else {
    const obj = ConjureServerWidgetActionCreators;
    const conjureServerProfileWidgets = obj.fetchConjureServerProfileWidgets();
  }
}
export function openSharedConjureDestination(type, transitionToGuildFirst) {
  type = type.type;
  if ("app_channel" !== type) {
    if ("voice_channel" !== type) {
      if ("server" === type) {
        const obj9 = transitionToGuild;
        obj9.transitionToGuild(type.guildId);
        return true;
      } else if ("bot_dm" === type) {
        const obj6 = { recipientIds: type.botUserId };
        const obj7 = ChannelActionCreatorsDefault;
        obj7.openPrivateChannel(obj6);
        return true;
      } else if ("activity" === type) {
        const obj8 = { applicationId: type.applicationId, channel: null };
        const obj5 = utils_FunctionUtils;
        obj5.ignoreErrors(openFrameDefault(obj8).launched);
        return true;
      } else if ("automod" === type) {
        const obj4 = GuildSettingsActionCreatorsDefault;
        obj4.open(type.guildId, constants.GUILD_AUTOMOD);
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
        const applicationId = type.applicationId;
        if (null == type.guildId) {
          if (null != applicationId) {
            const ignoreErrors = utils_FunctionUtils.ignoreErrors;
            utils_FunctionUtils;
            const obj3 = ApplicationWidgetConfigActions;
            ignoreErrors(obj3.fetchWidgetConfigs(applicationId, { force: true }));
          }
        } else {
          const obj2 = ConjureServerWidgetActionCreators;
          const conjureServerProfileWidgets = obj2.fetchConjureServerProfileWidgets();
        }
        return false;
      } else {
        return false;
      }
    }
  }
  const obj10 = router_utils;
  obj10.transitionTo(React3.CHANNEL(type.guildId, type.channelId));
  return true;
}
