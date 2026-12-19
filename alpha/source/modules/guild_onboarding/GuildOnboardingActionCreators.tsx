// Module ID: 7541
// Function ID: 7542
// Name: GuildOnboardingActionCreators
// Dependencies: [5, 32, 5205, 5151, 5212, 1391, 7536, 1071, 5218, 6168, 1288, 572, 5666, 5679, 1245, 6732, 12, 7542, 1258, 7678, 1259, 5687, 7679, 11, 1409, 7682, 7689, 2]

// Module 7541 (GuildOnboardingActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5218 */;
import QualtricsActionCreators from "QualtricsActionCreators" /* 5666 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5679 */;
import ReadStateConstants from "ReadStateConstants" /* 6168 */;
import ImpersonateActionCreators from "ImpersonateActionCreators" /* 6732 */;
import OptInChannelsActionCreators from "OptInChannelsActionCreators" /* 7682 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ImpersonateStore from "ImpersonateStore" /* 5205 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import UserStore from "UserStore" /* 1391 */;
import GuildOnboardingPromptsStore from "GuildOnboardingPromptsStore" /* 7536 */;
import Constants from "Constants" /* 1071 */;
import module_12_mod from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, error;

let c10;
let closure_12;
let module_12;
let tmp13;
let unpackModuleId;
const SnowflakeUtilsDefault = tmp13(11);
function _updateOnboardingResponses(guildId, arg1) {
  let closure_1;
  let obj5;
  let obj6;
  _require = guildId;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let onboardingResponses;
  let obj3;
  let obj4;
  if (!ImpersonateStore.isFullServerPreview(guildId)) {
    let onboardingPromptsForOnboarding;
    let obj2;
    let catchPromise;
    let obj = GuildOnboardingPromptsStore;
    if (flag) {
      onboardingPromptsForOnboarding = obj.getOnboardingPromptsForOnboarding(guildId);
      obj2 = obj;
    } else {
      onboardingPromptsForOnboarding = obj.getOnboardingPrompts(guildId);
      obj2 = obj;
    }
    onboardingResponses = obj2.getOnboardingResponses(guildId);
    const mapped = onboardingPromptsForOnboarding.map((options) => {
      options = options.options;
      return options.filter((id) => closure_1_1.includes(id.id));
    });
    const flatResult = mapped.flat();
    obj3 = {};
    obj4 = {};
    let item = onboardingPromptsForOnboarding.forEach((id) => {
      obj3[id.id] = Date.now();
      const options = id.options;
      const item = options.forEach((id) => {
        id = id.id;
        const timestamp = Date.now();
        obj4[id] = timestamp;
        return timestamp;
      });
    });
    const HTTP = require("HTTPUtils").HTTP;
    if (flag) {
      const request = { url: closure_12.GUILD_ONBOARDING_RESPONSES(guildId), body: obj5, rejectWithError: true };
      const post = HTTP.post;
      obj5 = { onboarding_responses: flatResult.map((id) => id.id), onboarding_prompts_seen: obj3, onboarding_responses_seen: obj4 };
      const postResult = post(request);
      const nextPromise = postResult.then((body) => {
        if (null != body.body) {
          obj3 = { type: "GUILD_ONBOARDING_UPDATE_RESPONSES_SUCCESS", guildId, options: body.body.onboarding_responses, prompts_seen: body.body.onboarding_prompts_seen, options_seen: body.body.onboarding_responses_seen };
          const obj2 = DispatcherDefault;
          obj2.dispatch(obj3);
          const isViewingRolesResult = ImpersonateStore.isViewingRoles(guildId) || set.has(tmp9);
          if (!isViewingRolesResult) {
            set.add(guildId);
            const obj = QualtricsActionCreators;
            obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.ONBOARDING_RESPONSES_SAVED);
          }
        }
      });
      catchPromise = nextPromise.catch((error) => {
        const obj = closure_1(obj3[14]);
        return obj.captureException(error);
      });
    } else {
      const request1 = { url: closure_12.GUILD_ONBOARDING_RESPONSES(guildId), body: obj6, rejectWithError: false };
      const put = HTTP.put;
      obj6 = { onboarding_responses: flatResult.map((id) => id.id), onboarding_prompts_seen: obj3, onboarding_responses_seen: obj4 };
      const putResult = put(request1);
      const nextPromise1 = putResult.then((body) => {
        if (null != body.body) {
          const obj2 = { type: "GUILD_ONBOARDING_UPDATE_RESPONSES_SUCCESS", guildId, options: body.body.onboarding_responses, prompts_seen: body.body.onboarding_prompts_seen, options_seen: body.body.onboarding_responses_seen };
          const obj = DispatcherDefault;
          obj.dispatch(obj2);
        }
      });
      catchPromise = nextPromise1.catch((error) => {
        const captureException = SentryUtilsDefault.captureException;
        const obj = { cause: error };
        SentryUtilsDefault;
        error = new Error("Failed to update onboarding responses for guild " + guildId + ": " + error.statusCode, obj);
        captureException(error);
      });
    }
    return catchPromise;
  }
}
({ AnalyticEvents: c10, AnalyticsPages: unpackModuleId, Endpoints: closure_12 } = Constants);
const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
const ReadStateTypes = ReadStateConstants.ReadStateTypes;
let set = new Set();
let obj = {
  selectOption(guildId, id, id2, selected) {
    const onboardingPrompt = GuildOnboardingPromptsStore.getOnboardingPrompt(id);
    if (null != onboardingPrompt) {
      let withoutResult;
      if (onboardingPrompt.singleSelect) {
        const without = module_12.without;
        module_12;
        const arr2 = module_12;
        withoutResult = without(arr2.map(onboardingPrompt.options, "id"), id2);
      } else {
        withoutResult = [];
      }
      const obj2 = { type: "GUILD_ONBOARDING_SELECT_OPTION", guildId, promptId: id, optionId: id2, selected, removedOptionIds: withoutResult };
      const obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  },
  updateOnboardingResponses: module_12.debounce(_updateOnboardingResponses, 1000),
  updateRolesLocal(guildId, items2, difference2Result) {
    let difference;
    let obj2;
    const selfMember = GuildMemberStore.getSelfMember(guildId);
    let roles;
    if (selfMember != null) {
      roles = selfMember.roles;
    }
    if (roles == null) {
      roles = [];
    }
    if (ImpersonateStore.isViewingRoles(guildId)) {
      const updateImpersonatedRoles = ImpersonateActionCreators.updateImpersonatedRoles;
      ImpersonateActionCreators;
      const difference2 = module_12.difference;
      module_12;
      const obj3 = module_12;
      const result = updateImpersonatedRoles(guildId, difference2(obj3.union(roles, items2), difference2Result));
    } else {
      const tmp2 = items2.length > 0 || difference2Result.length > 0;
      if (tmp2) {
        const obj = { type: "GUILD_MEMBER_UPDATE_LOCAL", guildId, roles: difference(obj2.union(roles, items2), difference2Result), addedRoleIds: items2, removedRoleIds: difference2Result };
        const dispatch = DispatcherDefault.dispatch;
        DispatcherDefault;
        difference = module_12.difference;
        module_12;
        obj2 = module_12;
        dispatch(obj);
      }
    }
  },
  completeOnboarding(guildId, prompts) {
    let arr3;
    let arr4;
    let channel;
    let defaultChannelIds;
    let items1;
    let num2;
    let obj8;
    let tmp2Result20;
    let tmp = null;
    if (prompts.length > 0) {
      tmp = prompts[prompts.length - 1];
    }
    const selectedOptions = GuildOnboardingPromptsStore.getSelectedOptions(guildId);
    const obj2 = items1(7542);
    const selectedRoleIds = obj2.getSelectedRoleIds(selectedOptions);
    const obj3 = items1(7542);
    const selectedChannelIds = obj3.getSelectedChannelIds(selectedOptions);
    if (GuildOnboardingPromptsStore.getEnabled(guildId)) {
      defaultChannelIds = obj.getDefaultChannelIds(guildId);
    } else {
      defaultChannelIds = [];
    }
    const tmp2Result = items1(7542);
    [arr3, arr4] = tmp2Result.getChannelCoverageForOnboarding(guildId, prompts, defaultChannelIds);
    const items = [...defaultChannelIds];
    _slicedToArray(tmp2Result.getChannelCoverageForOnboarding(guildId, prompts, defaultChannelIds), 2);
    const mapped = items.map((item) => channel.getChannel(item));
    const found = mapped.filter(tmp2(1258).isNotNullish);
    const getFlattenedChannels = items1(7678).getFlattenedChannels;
    items1(7678);
    set = new Set(items);
    const length = getFlattenedChannels(guildId, set, found, true).length;
    if (null == tmp) {
      items1 = [];
    } else {
      const options = tmp.options;
      items1 = options.map((id) => id.id);
    }
    const connections = obj.getConnections(guildId);
    const tmp2Result12 = items1(7542);
    const providerConnectionState = tmp2Result12.getProviderConnectionState(connections);
    const tmp2Result13 = items1(7542);
    const applicationConnectionState = tmp2Result13.getApplicationConnectionState(connections);
    const obj4 = { step: prompts.length - 1, options_selected: num2, skipped: items1.length > 0, back: false, in_onboarding: true, is_final_step: true, roles_granted: selectedRoleIds.size, channels_granted: length, guild_onboarding_covered_channel_ids: arr3.map((id) => id.id), guild_onboarding_uncovered_channel_ids: arr4.map((id) => id.id) };
    const track = AnalyticsUtilsDefault.track;
    const GUILD_ONBOARDING_STEP_COMPLETED = constants.GUILD_ONBOARDING_STEP_COMPLETED;
    AnalyticsUtilsDefault;
    const tmp2Result14 = items1(5687);
    const merged = Object.assign(tmp2Result14.collectGuildAnalyticsMetadata(guildId));
    num2 = 0;
    if (null != tmp) {
      num2 = selectedOptions.filter((id) => items1.includes(id.id)).length;
    }
    ({ connected: obj7.provider_connections_connected, notConnected: obj7.provider_connections_not_connected } = providerConnectionState);
    ({ connected: obj7.application_connections_connected, notConnected: obj7.application_connections_not_connected } = applicationConnectionState);
    track(GUILD_ONBOARDING_STEP_COMPLETED, obj4);
    const ackGuildFeature = items1(7679).ackGuildFeature;
    const GUILD_ONBOARDING_QUESTION = ReadStateTypes.GUILD_ONBOARDING_QUESTION;
    items1(7679);
    const tmp13Result = SnowflakeUtilsDefault;
    ackGuildFeature(guildId, GUILD_ONBOARDING_QUESTION, tmp13Result.fromTimestamp(Date.now()));
    _updateOnboardingResponses(guildId, true);
    if (ImpersonateStore.isFullServerPreview(guildId)) {
      const tmp2Result16 = items1(6732);
      const result = tmp2Result16.updateImpersonatedChannels(guildId, items, []);
      const obj5 = { optInEnabled: defaultChannelIds.length > 0 };
      const tmp2Result17 = items1(6732);
      const result1 = tmp2Result17.updateImpersonatedData(guildId, obj5);
      const _Array = Array;
      const tmp2Result18 = items1(6732);
      const result2 = tmp2Result18.updateImpersonatedRoles(guildId, Array.from(selectedRoleIds));
      const currentUser = UserStore.getCurrentUser();
      if (null != currentUser) {
        const member = GuildMemberStore.getMember(guildId, currentUser.id);
        let num3;
        if (member != null) {
          num3 = member.flags;
        }
        if (num3 == null) {
          num3 = 0;
        }
        const obj6 = { memberOptions: obj8 };
        obj8 = { flags: tmp2Result20.setFlag(num3, GuildMemberFlags.COMPLETED_ONBOARDING, true) };
        const updateImpersonatedData = items1(6732).updateImpersonatedData;
        items1(6732);
        tmp2Result20 = items1(1409);
        const result3 = updateImpersonatedData(guildId, obj6);
      }
    }
  },
  onboardExistingMember(id, set) {
    let defaultChannelIds;
    set = new Set(set);
    const obj = GuildOnboardingPromptsStore;
    if (GuildOnboardingPromptsStore.getEnabled(id)) {
      defaultChannelIds = obj.getDefaultChannelIds(id);
    } else {
      defaultChannelIds = [];
    }
    const item = defaultChannelIds.forEach((item) => set.add(item));
    if (set.size > 0) {
      const _Array = Array;
      const obj2 = OptInChannelsActionCreators;
      const obj3 = { page: unpackModuleId.GUILD_ONBOARDING };
      obj2.bulkOptInChannels(id, Array.from(set), true, obj3);
    }
  },
  finishOnboarding(guildId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "GUILD_ONBOARDING_COMPLETE", guildId };
    obj.dispatch(obj2);
  },
  setUserOnboardingStep(guildId, step) {
    const obj = DispatcherDefault;
    const obj2 = { type: "GUILD_ONBOARDING_SET_STEP", guildId, step };
    obj.dispatch(obj2);
  },
  resetOnboarding(arg0) {
    let closure_0 = arg0;
    return (async (arg0, value) => {
      let currentUser;
      let member;
      let obj3;
      if (c1 === 2) {
        c1 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c1 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              currentUser = currentUser.getCurrentUser();
              if (null != currentUser) {
                member = member.getMember(closure_0, currentUser.id);
                let flags;
                const tmp5 = closure_0;
                if (member != null) {
                  flags = member.flags;
                }
                let v0 = flags;
                if (flags == null) {
                  v0 = 0;
                }
                const obj5 = { flags: obj3.setFlag(v0, constants.COMPLETED_ONBOARDING, false) };
                const updateGuildSelfMember = v0(c2[26]).updateGuildSelfMember;
                const tmp11 = v0(c2[26]);
                obj3 = v0(c2[24]);
                c2 = 1;
                c1 = 1;
                const obj6 = { value: updateGuildSelfMember(tmp5, obj5), done: false };
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c1 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp13) {
          c1 = 3;
          throw tmp13;
        }
      }
    })();
  }
};
module_12 = module_12_mod;
let result = size.fileFinishedImporting("modules/guild_onboarding/GuildOnboardingActionCreators.tsx");

export default obj;
