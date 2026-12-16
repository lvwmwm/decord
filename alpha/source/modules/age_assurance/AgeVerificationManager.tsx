// Module ID: 20467
// Function ID: 20468
// Name: AgeVerificationManager
// Dependencies: [5, 8381, 5162, 6238, 5214, 1390, 1071, 3, 1093, 12735, 8320, 6133, 11678, 5143, 7690, 5957, 5970, 8413, 6627, 2]

// Module 20467 (AgeVerificationManager)
import LoggerDefault from "Logger" /* 3 */;
import MessageEmbedTypes from "MessageEmbedTypes" /* 1093 */;
import UserStore2 from "UserStore" /* 1390 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5143 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5957 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5970 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6133 */;
import ChannelMessagesDefault from "ChannelMessages" /* 6627 */;
import ManualReviewActionCreators from "ManualReviewActionCreators" /* 8320 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8413 */;
import AgeVerificationSystemNotificationUtils from "AgeVerificationSystemNotificationUtils" /* 12735 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelSectionStore from "ChannelSectionStore" /* 8381 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import MessageStore from "MessageStore" /* 6238 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7690 */;
import size from "module_2" /* 2 */;

const UserStore = UserStore2;
let c4, c5, channel, closure_2;

let c10;
let unpackModuleId;
function handleMessageCreate(channelId) {
  const message = MessageStore.getMessage(channelId.channelId, channelId.message.id);
  let type;
  if (message != null) {
    const embeds = message.embeds;
    if (embeds != null) {
      const first = embeds[0];
      if (first != null) {
        type = first.type;
      }
    }
  }
  if (type === MessageEmbedTypes.MessageEmbedTypes.AGE_VERIFICATION_SYSTEM_NOTIFICATION) {
    let found;
    if (message != null) {
      const embeds2 = message.embeds;
      if (embeds2 != null) {
        const first1 = embeds2[0];
        if (first1 != null) {
          const fields = first1.fields;
          if (fields != null) {
            found = fields.find((rawName) => rawName.rawName === AgeVerificationSystemNotificationUtils.AgeVerificationSystemNotificationEmbedKeys.CONTENT_TYPE);
          }
        }
      }
    }
    let rawValue;
    if (found != null) {
      rawValue = found.rawValue;
    }
    if (rawValue === AgeVerificationSystemNotificationUtils.AgeVerificationSystemNotificationContentType.MANUAL_REVIEW_SUBMITTED) {
      const tmp4Result = ManualReviewActionCreators;
      const result = tmp4Result.invalidateAgeVerificationCaches();
    }
  }
}
function handleLoadChannelMessages(channelId) {
  const obj = MessageActionCreatorsDefault;
  const obj2 = { channelId, limit: unpackModuleId };
  const messages = obj.fetchMessages(obj2);
}
let actions = function _handleReloadSettings() {
  let obj = _asyncToGenerator(async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let closure_0;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            closure_0 = tmp4;
            c3 = 1;
            const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
            c4 = 2;
            c5 = 1;
            const obj4 = { value: PreloadedUserSettingsActionCreators.loadIfNecessary(true), done: false };
            return obj4;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            closure_0 = closure_2;
            closure_129_12.warn("Error reloading settings", closure_0);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp14) {
        closure_2 = tmp14;
        if (0 === c3) {
          c5 = 3;
          throw tmp14;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const transformUser = UserStore2.transformUser;
({ ChannelTypes: c10, MAX_MESSAGES_PER_CHANNEL: unpackModuleId } = Constants);
let tmp3 = new LoggerDefault("AgeVerificationManager");
let closure_12 = tmp3;
class AgeVerificationManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult._previousAgeVerificationStatus = null;
    applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
      const currentUser = UserStore.getCurrentUser();
      let prop;
      const tmp = require;
      if (currentUser != null) {
        prop = currentUser.ageVerificationStatus;
      }
      if (prop == null) {
        prop = null;
      }
      tmp._previousAgeVerificationStatus = prop;
    };
    applyArgumentsResult.handleCurrentUserUpdate = function handleCurrentUserUpdate(user) {
      let constants;
      function handleReloadSettings() {
        return closure_1_15(...arguments);
      }
      function handleLoadForumPosts(arg0) {
        channel = channel.getChannel(arg0);
        let type;
        if (channel != null) {
          type = channel.type;
        }
        let tmp4 = type !== constants.GUILD_FORUM;
        if (tmp4) {
          let type1;
          if (channel != null) {
            type1 = channel.type;
          }
          tmp4 = type1 !== tmp3.GUILD_MEDIA;
        }
        if (!tmp4) {
          const obj = closure_1_0(closure_1_2[12]);
          obj.preloadForumThreads(channel);
        }
      }
      let prop = transformUser(user.user).ageVerificationStatus;
      if (prop == null) {
        prop = null;
      }
      const tmp3 = require._previousAgeVerificationStatus !== prop;
      let isAdultStatusResult = tmp3;
      if (isAdultStatusResult) {
        let obj = AgeVerificationUtils;
        isAdultStatusResult = obj.isAdultStatus(prop);
      }
      if (tmp3) {
        const obj2 = ManualReviewActionCreators;
        const result = obj2.invalidateManualReviewCache();
      }
      try {
        if (isAdultStatusResult) {
          const obj3 = RegionalFeatureConfigUtils;
          if (obj3.isSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY)) {
            handleReloadSettings();
          }
          const arr = ChannelMessagesDefault;
          const item = arr.forEach((channelId) => {
            channelId = channelId.channelId;
            const obj = closure_1_1(closure_1_2[18]);
            return obj.clear(channelId);
          });
          let channelId = SelectedChannelStore.getChannelId();
          if (null != channelId) {
            handleLoadChannelMessages(channelId);
            handleLoadForumPosts(channelId);
            const currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(tmp20);
            const tmp21 = handleLoadChannelMessages;
            if (null != currentSidebarChannelId) {
              tmp21(currentSidebarChannelId);
            }
          }
        }
        require._previousAgeVerificationStatus = prop;
      } catch (tmp29) {
        require._previousAgeVerificationStatus = prop;
        throw tmp29;
      }
    };
    actions = { POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen, CURRENT_USER_UPDATE: applyArgumentsResult.handleCurrentUserUpdate, MESSAGE_CREATE: handleMessageCreate };
    applyArgumentsResult.actions = actions;
    return applyArgumentsResult;
  }
}
const ageVerificationManager = new AgeVerificationManager();
let result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationManager.tsx");

export default ageVerificationManager;
