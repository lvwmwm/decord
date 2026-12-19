// Module ID: 14704
// Function ID: 14705
// Name: SoundboardUtils
// Dependencies: [5, 1234, 5154, 502, 2139, 5231, 1391, 5491, 5494, 6812, 1071, 1230, 5127, 6815, 2182, 13700, 12125, 14705, 572, 14709, 14710, 14711, 563, 5499, 5135, 5132, 6814, 1259, 5687, 14712, 2]
// Exports: getAmplitudinalSoundboardVolume, hasSetAnyCustomJoinSound, isLockedNitroPremiumSound, maybePlayCustomJoinSound, playEcho, playSound, removeCustomJoinSound, trackCustomCallSoundExternallyDeleted, trackSoundFavorited, updateCustomJoinSound, useSoundBoardDismissContentTypes

// Module 14704 (SoundboardUtils)
import useStateFromStores from "useStateFromStores" /* 563 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1230 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2182 */;
import UserSettings from "UserSettings" /* 5127 */;
import dismissible_content from "dismissible_content" /* 5135 */;
import ChannelRecord from "ChannelRecord" /* 5154 */;
import UserUtils from "UserUtils" /* 5499 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import SoundboardTypes from "SoundboardTypes" /* 6814 */;
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6815 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12125 */;
import useMuteStates from "useMuteStates" /* 13700 */;
import VoiceChannelEffectsActionCreators from "VoiceChannelEffectsActionCreators" /* 14705 */;
import getCurrentVoiceChannelDefault from "getCurrentVoiceChannel" /* 14709 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaEngineStore from "MediaEngineStore" /* 2139 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import UserStore from "UserStore" /* 1391 */;
import VoiceStateStore from "VoiceStateStore" /* 5491 */;
import SoundboardStore from "SoundboardStore" /* 5494 */;
import SoundboardConstants from "SoundboardConstants" /* 6812 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4, dependencyMap, getVoiceState;

let closure_12;
let closure_14;
let closure_15;
let map1;
let tmp;
const getSoundboardSectionKindDefault = tmp(14712);
const f109556 = (joinSound) => null != joinSound.joinSound;
function hasPermissionToPlaySound(guildId, guild_id) {
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let canResult = null == guild_id || PermissionStore.can(constants.USE_EXTERNAL_SOUNDS, guild_id) || guildId.guildId === map1;
  if (!canResult) {
    let guild_id1;
    guildId = guildId.guildId;
    if (guild_id != null) {
      guild_id1 = guild_id.guild_id;
    }
    canResult = guildId === guild_id1;
  }
  return canResult;
}
function canUseSoundboardSound(currentUser, sound, channel) {
  let flag = arg3;
  if (arg3 === undefined) {
    flag = true;
  }
  obj = NitroPremiumSoundUtils;
  let isNitroPremiumSoundResult = obj.isNitroPremiumSound(sound);
  if (isNitroPremiumSoundResult) {
    const obj2 = PremiumUtilsDefault;
    const result = obj2.canUseSoundboardEverywhere(currentUser);
    let tmp5 = !result;
    if (result) {
      tmp5 = !sound.available;
    }
    isNitroPremiumSoundResult = tmp5;
  }
  let tmp6 = !isNitroPremiumSoundResult;
  if (tmp6) {
    const obj3 = PremiumUtilsDefault;
    let result1 = obj3.canUseSoundboardEverywhere(currentUser);
    if (!result1) {
      let guild_id;
      const guildId = sound.guildId;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      result1 = guildId === guild_id;
    }
    if (!result1) {
      result1 = sound.guildId === map1;
    }
    if (result1) {
      let guild_id1;
      if (channel != null) {
        guild_id1 = channel.guild_id;
      }
      let canResult = null == guild_id1 || PermissionStore.can(constants.USE_EXTERNAL_SOUNDS, channel) || sound.guildId === map1;
      if (!canResult) {
        let guild_id2;
        const guildId2 = sound.guildId;
        if (channel != null) {
          guild_id2 = channel.guild_id;
        }
        canResult = guildId2 === guild_id2;
      }
      result1 = canResult;
    }
    if (result1) {
      let available = !flag;
      if (flag) {
        available = sound.available;
      }
      result1 = available;
    }
    tmp6 = result1;
  }
  return tmp6;
}
function canMakeSound(channel) {
  obj = useMuteStates;
  const obj2 = { channel };
  const muteStates = obj.getMuteStates(obj2);
  return !muteStates.mute && !muteStates.suppress;
}
let obj = function _maybePlayCustomJoinSound() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp57Result2;
    function isDeafenedInChannel(getGuildId) {
      getVoiceState = getVoiceState.getVoiceState;
      const guildId = getGuildId.getGuildId();
      const voiceState = getVoiceState(guildId, id.getId());
      let isDeafResult = deaf.isDeaf();
      if (!isDeafResult) {
        let isVoiceDeafenedResult;
        if (voiceState != null) {
          isVoiceDeafenedResult = voiceState.isVoiceDeafened();
        }
        isDeafResult = true === isVoiceDeafenedResult;
      }
      return isDeafResult;
    }
    function playCustomJoinSound(soundById, id) {
      obj = closure_1_0(closure_1_2[16]);
      obj.playSoundLocally(id, soundById);
      const obj2 = closure_1_0(closure_1_2[17]);
      const result = obj2.sendVoiceChannelCustomCallSoundEffect(id, soundById, false);
    }
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let soundId;
        let soundById;
        let id;
        let customJoinSound;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp2;
            currentUser = undefined;
            soundId = undefined;
            soundById = undefined;
            currentUser = currentUser.getCurrentUser();
            const tmp56 = getCurrentVoiceChannelDefault();
            id = tmp56;
            const obj9 = require("useCustomJoinSound");
            customJoinSound = obj9.getCustomJoinSound(closure_0);
            const tmp54 = importDefault;
            if (null != tmp56) {
              if (!set.has(tmp56.type)) {
                if (null != customJoinSound) {
                  const tmp54Result = tmp54(dependencyMap[14]);
                  if (tmp54Result.canUseCustomCallSounds(currentUser)) {
                    const tmp57Result = require("canChannelUseSoundboard");
                    if (tmp57Result.canSelectedVoiceChannelUseSoundboard()) {
                      c3 = 1;
                      c4 = 1;
                      const obj4 = { value: tmp57Result2.maybeFetchSoundboardSounds(), done: false };
                      tmp57Result2 = require("SoundboardActionCreators");
                      return obj4;
                    }
                  }
                }
              }
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          soundId = customJoinSound.soundId;
          if (customJoinSound.guildId === closure_130_12) {
            soundById = closure_130_11.getSoundById(soundId);
          } else {
            soundById = closure_130_11.getSound(customJoinSound.guildId, soundId);
          }
          if (null != soundById) {
            let tmp25 = null;
            if (closure_130_17(soundById, id)) {
              const flag = true;
              tmp25 = null;
              if (closure_130_18(currentUser, soundById, id, true)) {
                tmp25 = null;
                if (closure_130_19(id)) {
                  tmp25 = null;
                  if (!isDeafenedInChannel(id)) {
                    playCustomJoinSound(soundById, id.id);
                  }
                }
              }
            }
            c4 = 3;
            obj = { value: tmp25, done: true };
            return obj;
          }
        }
        c4 = 3;
        return { value: "JSON", done: "+95" };
      } catch (tmp37) {
        c4 = 3;
        throw tmp37;
      }
    }
  });
  return obj(...arguments);
};
let closure_5 = ChannelRecord.SILENT_JOIN_LEAVE_CHANNEL_TYPES;
({ CUSTOM_CALL_SOUND_GLOBAL_GUILD_ID: closure_12, DEFAULT_SOUND_GUILD_ID: map1 } = SoundboardConstants);
({ Permissions: closure_14, AnalyticEvents: closure_15 } = Constants);
const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
let result = size.fileFinishedImporting("modules/soundboard/SoundboardUtils.tsx");

export function getAmplitudinalSoundboardVolume() {
  const SoundboardSettings = UserSettings.SoundboardSettings;
  const setting = SoundboardSettings.getSetting();
  let num;
  if (setting != null) {
    num = setting.volume;
  }
  if (num == null) {
    num = 100;
  }
  return num;
}
export { hasPermissionToPlaySound };
export function isLockedNitroPremiumSound(currentUser, available) {
  obj = NitroPremiumSoundUtils;
  let isNitroPremiumSoundResult = obj.isNitroPremiumSound(available);
  if (isNitroPremiumSoundResult) {
    const obj2 = PremiumUtilsDefault;
    const result = obj2.canUseSoundboardEverywhere(currentUser);
    let tmp6 = !result;
    if (result) {
      tmp6 = !available.available;
    }
    isNitroPremiumSoundResult = tmp6;
  }
  return isNitroPremiumSoundResult;
}
export { canUseSoundboardSound };
export { canMakeSound };
export function playSound(soundId, id, arg2, arg3) {
  obj = SoundboardActionCreators;
  obj.playSoundLocally(id, soundId);
  const obj2 = VoiceChannelEffectsActionCreators;
  const result = obj2.sendVoiceChannelSoundboardEffect(id, soundId, false, arg2, arg3);
  const obj3 = DispatcherDefault;
  const obj4 = { type: "SOUNDBOARD_TRACK_USAGE", soundId: soundId.soundId };
  obj3.dispatch(obj4);
}
export function playEcho(soundId, id, arg2) {
  obj = SoundboardActionCreators;
  obj.playSoundLocally(id, soundId);
  const obj2 = VoiceChannelEffectsActionCreators;
  const result = obj2.sendVoiceChannelSoundboardEcho(id, soundId, false, arg2);
  const obj3 = DispatcherDefault;
  const obj4 = { type: "SOUNDBOARD_TRACK_USAGE", soundId: soundId.soundId };
  obj3.dispatch(obj4);
}
export function hasSetAnyCustomJoinSound() {
  const guilds = UserSettingsProtoStore.settings.guilds;
  obj = undefined;
  if (guilds != null) {
    obj = guilds.guilds;
  }
  if (obj == null) {
    obj = {};
  }
  const values = Object.values(obj);
  return values.some(f109556);
}
export function maybePlayCustomJoinSound() {
  return obj(...arguments);
}
export function useSoundBoardDismissContentTypes(isSoundboardButtonDisabled) {
  let currentUser;
  let flag = isSoundboardButtonDisabled.isSoundboardButtonDisabled;
  if (flag === undefined) {
    flag = false;
  }
  const items = [UserStore];
  obj = useStateFromStores;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const items1 = [];
  if (!flag) {
    const guilds = UserSettingsProtoStore.settings.guilds;
    let obj2;
    if (guilds != null) {
      obj2 = guilds.guilds;
    }
    if (obj2 == null) {
      obj2 = {};
    }
    const _Object = Object;
    const values = Object.values(obj2);
    if (!values.some(f109556)) {
      const tmpResult = UserUtils;
      const result = tmpResult.ageEligibleForPremiumUpsell(stateFromStores);
      const obj5 = PremiumUtilsDefault;
      const tmp9 = obj5.canUseCustomCallSounds(stateFromStores) || result;
      if (tmp9) {
        items1.push(dismissible_content.DismissibleContent.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
      }
    }
  }
  return items1;
}
export function removeCustomJoinSound(guildId, _location) {
  _require = guildId;
  obj = require("UserSettingsProtoActionCreators");
  const result = obj.updateUserGuildSettings(guildId, (arg0) => {
    let changeType;
    let num;
    let soundSource;
    let soundType;
    arg0.joinSound = undefined;
    obj = { guildId, changeType: SoundboardTypes.AnalyticsChangeType.REMOVED, soundType: SoundboardTypes.AnalyticsSoundType.ENTRY, location: _location };
    guildId = obj.guildId;
    ({ changeType, soundType, soundSource, location: _location } = obj);
    const obj2 = { location_stack: _location, guild_id: num, change_type: changeType, sound_type: soundType, sound_source: soundSource };
    num = 0;
    const track = AnalyticsUtilsDefault.track;
    const USER_CUSTOM_CALL_SOUND_SETTING_UPDATED = constants.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED;
    AnalyticsUtilsDefault;
    if ("" !== guildId) {
      const _Number = Number;
      num = Number(guildId);
    }
    track(USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, obj2);
  }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION);
}
export function updateCustomJoinSound(guildId, arg1, location_stack) {
  _require = guildId;
  guildId = arg1;
  dependencyMap = location_stack;
  obj = require("UserSettingsProtoActionCreators");
  const result = obj.updateUserGuildSettings(guildId, (joinSound) => {
    let ADDED;
    let CUSTOM;
    let num;
    let tmp6;
    const AnalyticsSoundSource = SoundboardTypes.AnalyticsSoundSource;
    if (guildId.guildId === map1) {
      CUSTOM = AnalyticsSoundSource.DEFAULT;
      tmp6 = tmp3;
    } else {
      CUSTOM = AnalyticsSoundSource.CUSTOM;
      tmp6 = tmp3;
    }
    if (null != joinSound.joinSound) {
      ADDED = tmp6(6814).AnalyticsChangeType.UPDATED;
    } else {
      ADDED = tmp6(6814).AnalyticsChangeType.ADDED;
    }
    joinSound.joinSound = { soundId: guildId.soundId, guildId: guildId.guildId === map1 ? authStore2 : guildId.guildId };
    const ENTRY = tmp6(6814).AnalyticsSoundType.ENTRY;
    obj = { location_stack, guild_id: num, change_type: ADDED, sound_type: ENTRY, sound_source: CUSTOM };
    num = 0;
    const track = AnalyticsUtilsDefault.track;
    const USER_CUSTOM_CALL_SOUND_SETTING_UPDATED = constants.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED;
    AnalyticsUtilsDefault;
    const tmp7 = closure_0;
    if ("" !== closure_0) {
      const _Number = Number;
      num = Number(tmp7);
    }
    track(USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, obj);
  }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION);
}
export function trackCustomCallSoundExternallyDeleted(location) {
  const _location = location.location;
  obj = AnalyticsUtilsDefault;
  obj.track(constants2.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, { location_stack: _location });
}
export function trackSoundFavorited(location) {
  let section;
  let sound;
  let tmp4;
  ({ sound, section } = location);
  const _location = location.location;
  obj = { location: _location, expression_type: ExpressionPickerViewType.SOUNDBOARD, expression_id: sound.soundId, expression_name: sound.name, expression_guild_id: sound.guildId, expression_picker_section: tmp4 };
  tmp4 = undefined;
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const EXPRESSION_FAVORITED = constants2.EXPRESSION_FAVORITED;
  AppAnalyticsUtilsDefault;
  if (null != section) {
    tmp4 = getSoundboardSectionKindDefault(section);
  }
  trackWithMetadata(EXPRESSION_FAVORITED, obj);
}
