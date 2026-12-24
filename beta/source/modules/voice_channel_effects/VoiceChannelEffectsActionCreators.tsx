// Module ID: 14868
// Function ID: 14869
// Name: VoiceChannelEffectsActionCreators
// Dependencies: [6281, 5300, 5588, 14869, 14692, 1071, 6908, 12, 14691, 1289, 14870, 7859, 6910, 5762, 5775, 2]
// Exports: sendVoiceChannelCustomCallSoundEffect, sendVoiceChannelSoundboardEcho, sendVoiceChannelSoundboardEffect

// Module 14868 (VoiceChannelEffectsActionCreators)
import QualtricsActionCreators from "QualtricsActionCreators" /* 5762 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5775 */;
import SoundboardConstants from "SoundboardConstants" /* 6908 */;
import VoiceChannelEffectsConstants from "VoiceChannelEffectsConstants" /* 14692 */;
import EmojiStore from "EmojiStore" /* 6281 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5300 */;
import VoiceStateStore from "VoiceStateStore" /* 5588 */;
import VoiceChannelEffectsPersistedStore from "VoiceChannelEffectsPersistedStore" /* 14869 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c9;
let metroImportAll;
const constants = VoiceChannelEffectsConstants.VoiceChannelEffectAnimationType;
({ Endpoints: metroImportAll, NOOP_NULL: c9 } = Constants);
const DEFAULT_SOUND_GUILD_ID = SoundboardConstants.DEFAULT_SOUND_GUILD_ID;
const result = size.fileFinishedImporting("modules/voice_channel_effects/VoiceChannelEffectsActionCreators.tsx");

export const VoiceChannelEffectSentLocation = { EMOJI_PICKER: "emoji_picker", EFFECT_BAR: "effect_bar" };
export function sendVoiceChannelCustomCallSoundEffect(id, soundById, arg2) {
  let tmp2Result;
  _require = id;
  const abortController = new AbortController();
  const obj = require("module_12");
  const throttleResult = obj.throttle(() => {
    const tmp2 = SelectedChannelStore.getVoiceChannelId() !== closure_0 && null == VoiceStateStore.getVoiceStateForChannel(tmp);
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  let BASIC = VoiceChannelEffectsPersistedStore.getState().animationType;
  if (BASIC == null) {
    BASIC = constants.BASIC;
  }
  const obj2 = { animation_type: BASIC, animation_id: tmp2Result.sampleAnimationId(BASIC, require("VoiceChannelEffectsUtils").CUSTOM_CALL_SOUND_ANIMATION_RANGE) };
  tmp2Result = require("VoiceChannelEffectsUtils");
  const HTTP = tmp2(1289).HTTP;
  const request = { url: closure_8.CUSTOM_CALL_SOUNDS(id), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const postResult = HTTP.post(request);
  postResult.then(closure_9, () => {

  });
  const items = [];
  const tmp7 = abortController(14870);
  items[0] = abortController(7859).CHANNEL_CALL;
  tmp7(items, arg2, soundById, require("SoundboardTypes").AnalyticsSoundType.ENTRY);
}
export function sendVoiceChannelSoundboardEffect(arg0, emojiId, arg2, arg3, arg4) {
  let closure_0;
  let emojiName;
  _require = arg0;
  let customEmojiById = null;
  if (null != emojiId.emojiId) {
    customEmojiById = EmojiStore.getCustomEmojiById(emojiId.emojiId);
  }
  _require = arg0;
  const abortController = new AbortController();
  let obj = require("module_12");
  const obj2 = { sound_id: emojiId.soundId, emoji_id: emojiId.emojiId, emoji_name: emojiName };
  emojiName = emojiId.emojiName;
  const throttleResult = obj.throttle(() => {
    const tmp2 = SelectedChannelStore.getVoiceChannelId() !== closure_0 && null == VoiceStateStore.getVoiceStateForChannel(tmp);
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  if (emojiName == null) {
    let name;
    if (customEmojiById != null) {
      name = customEmojiById.name;
    }
    emojiName = name;
  }
  if (emojiId.guildId !== DEFAULT_SOUND_GUILD_ID) {
    obj2.source_guild_id = emojiId.guildId;
  }
  let items = arg3;
  const HTTP = tmp4(1289).HTTP;
  const request = { url: closure_8.SEND_SOUNDBOARD_SOUND(arg0), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const postResult = HTTP.post(request);
  postResult.then(() => {
    if (SelectedChannelStore.getVoiceChannelId() === closure_0) {
      const obj = QualtricsActionCreators;
      obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.SOUNDBOARD_SOUND_SENT);
    }
  }, () => {

  });
  const tmp9 = abortController(14870);
  if (arg3 == null) {
    items = [];
  }
  tmp9(items, arg2, emojiId, require("SoundboardTypes").AnalyticsSoundType.DEFAULT, arg4);
}
export function sendVoiceChannelSoundboardEcho(arg0, soundId, arg2, arg3) {
  let closure_0;
  let items = arg3;
  _require = arg0;
  const abortController = new AbortController();
  let tmp2 = _require;
  const obj = require("module_12");
  const obj2 = { sound_id: soundId.soundId, source_guild_id: soundId.guildId };
  const throttleResult = obj.throttle(() => {
    const tmp2 = SelectedChannelStore.getVoiceChannelId() !== closure_0 && null == VoiceStateStore.getVoiceStateForChannel(tmp);
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  const HTTP = require("HTTPUtils").HTTP;
  const request = { url: closure_8.SEND_SOUNDBOARD_ECHO(arg0), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const postResult = HTTP.post(request);
  postResult.then(closure_9, () => {

  });
  const tmp6 = abortController(14870);
  if (arg3 == null) {
    items = [];
  }
  tmp6(items, arg2, soundId, tmp2(6910).AnalyticsSoundType.ECHO);
}
