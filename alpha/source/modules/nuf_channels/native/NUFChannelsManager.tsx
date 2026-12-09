// Module ID: 9080
// Function ID: 9081
// Name: NUFChannelsManager
// Dependencies: [5116, 5075, 5236, 1389, 1071, 5122, 1072, 510, 5259, 7580, 5380, 5379, 1407, 5634, 9081, 2125, 2]

// Module 9080 (NUFChannelsManager)
import Storage3 from "Storage" /* 510 */;
import Constants from "Constants" /* 1071 */;
import RouteConstants from "RouteConstants" /* 1072 */;
import FlagUtils from "FlagUtils" /* 1407 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5122 */;
import UserUtils from "UserUtils" /* 5259 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import RootNavigationRef from "RootNavigationRef" /* 5380 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import GuildStore from "GuildStore" /* 5075 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;
import UserStore from "UserStore" /* 1389 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

const GuildFeatures = Constants.GuildFeatures;
const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
const WATERWHEELS = RouteConstants.WATERWHEELS;
let c10 = "2020_02_nuf_channels";
let c11 = "2020_02_nuf_voice_channels";
class NUFChannelsManager extends AutomaticLifecycleManager {
  constructor() {
    let currentUser;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      LOGOUT() {
        return require.clear();
      }
    };
    applyArgumentsResult.handleNavigationStateChanged = function handleNavigationStateChanged() {
      const obj = NavigationRouteUtils;
      const tmp2 = dependencyMap;
      if ("guilds" === obj.getCurrentNavigationRouteName()) {
        const guildId = SelectedGuildStore.getGuildId();
        if (guildId !== WATERWHEELS) {
          const guild = GuildStore.getGuild(guildId);
          let tmp5 = null != guildId;
          if (tmp5) {
            let hasItem;
            if (guild != null) {
              const features = guild.features;
              hasItem = features.has(GuildFeatures.HUB);
            }
            tmp5 = !hasItem;
          }
          let selfMember = null;
          if (null != guild) {
            selfMember = GuildMemberStore.getSelfMember(guild.id);
          }
          let hasItem1 = null != guild;
          if (hasItem1) {
            const features2 = guild.features;
            hasItem1 = features2.has(GuildFeatures.GUILD_ONBOARDING);
          }
          if (hasItem1) {
            let num;
            const hasFlag = FlagUtils.hasFlag;
            FlagUtils;
            if (selfMember != null) {
              num = selfMember.flags;
            }
            if (num == null) {
              num = 0;
            }
            hasItem1 = hasFlag(num, GuildMemberFlags.STARTED_ONBOARDING);
          }
          if (hasItem1) {
            let num2;
            const hasFlag2 = FlagUtils.hasFlag;
            FlagUtils;
            if (selfMember != null) {
              num2 = selfMember.flags;
            }
            if (num2 == null) {
              num2 = 0;
            }
            hasItem1 = !hasFlag2(num2, GuildMemberFlags.COMPLETED_ONBOARDING);
          }
          if (tmp5) {
            tmp5 = !hasItem1;
          }
          if (tmp5) {
            const Storage = tmp(510).Storage;
            const value = Storage.get(c10);
            let isNewUserResult = !value;
            const tmp14 = c10;
            if (isNewUserResult) {
              const tmpResult4 = UserUtils;
              isNewUserResult = tmpResult4.isNewUser(UserStore.getCurrentUser());
            }
            if (isNewUserResult) {
              const obj3 = ActionSheetActionCreatorsDefault;
              obj3.openLazy(asyncRequire(9081, tmp2.paths), "NUFChannelsActionSheet");
              const Storage2 = tmp(510).Storage;
              const result = Storage2.set(tmp14, true);
            }
            require.terminate();
          }
        }
      }
    };
    applyArgumentsResult.requiresVoiceChannelsOnboard = function requiresVoiceChannelsOnboard() {
      const Storage = Storage3.Storage;
      const value = Storage.get(closure_1_11);
      let isNewUserResult = !value;
      const tmp = require;
      const tmp2 = dependencyMap;
      if (isNewUserResult) {
        const tmpResult = tmp(tmp2[8]);
        isNewUserResult = tmpResult.isNewUser(currentUser.getCurrentUser());
      }
      return isNewUserResult;
    };
    applyArgumentsResult.handleVoiceChannelsOnboard = function handleVoiceChannelsOnboard() {
      const Storage = Storage3.Storage;
      const result = Storage.set(closure_1_11, true);
    };
    applyArgumentsResult.clear = function clear() {
      const Storage = Storage3.Storage;
      Storage.remove(closure_1_10);
      const Storage2 = Storage3.Storage;
      Storage2.remove(closure_1_11);
    };
    return applyArgumentsResult;
  }
  _initialize() {
    const Storage = Storage3.Storage;
    const value = Storage.get(c10);
    let isNewUserResult = !value;
    if (isNewUserResult) {
      const tmpResult = UserUtils;
      isNewUserResult = tmpResult.isNewUser(UserStore.getCurrentUser());
    }
    if (isNewUserResult) {
      const tmpResult2 = RootNavigationRef;
      const rootNavigationRef = tmpResult2.getRootNavigationRef();
      if (rootNavigationRef != null) {
        const self = this;
        rootNavigationRef.addListener("state", this.handleNavigationStateChanged);
      }
    }
  }
  _terminate() {
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (rootNavigationRef != null) {
      const self = this;
      rootNavigationRef.removeListener("state", this.handleNavigationStateChanged);
    }
  }
}
const prototype = NUFChannelsManager.prototype;
const nUFChannelsManager = new NUFChannelsManager();
let result = size.fileFinishedImporting("modules/nuf_channels/native/NUFChannelsManager.tsx");

export default nUFChannelsManager;
