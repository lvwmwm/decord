// Module ID: 14705
// Function ID: 14706
// Name: VoiceChannelEffectsActionCreators
// Dependencies: [6185, 5203, 5491, 14706, 14529, 1071, 6812, 12, 14528, 1288, 14707, 7761, 6814, 5666, 5679, 2]
// Exports: sendVoiceChannelCustomCallSoundEffect, sendVoiceChannelSoundboardEcho, sendVoiceChannelSoundboardEffect

// Module 14705 (VoiceChannelEffectsActionCreators)
import QualtricsActionCreators from "QualtricsActionCreators" /* 5666 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5679 */;
import SoundboardConstants from "SoundboardConstants" /* 6812 */;
import VoiceChannelEffectsConstants from "VoiceChannelEffectsConstants" /* 14529 */;
import EmojiStore from "EmojiStore" /* 6185 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import VoiceStateStore from "VoiceStateStore" /* 5491 */;
import VoiceChannelEffectsPersistedStore from "VoiceChannelEffectsPersistedStore" /* 14706 */;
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
  const HTTP = tmp2(1288).HTTP;
  const request = { url: closure_8.CUSTOM_CALL_SOUNDS(id), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const postResult = HTTP.post(request);
  postResult.then(closure_9, () => {

  });
  const items = [];
  const tmp7 = abortController(14707);
  items[0] = abortController(7761).CHANNEL_CALL;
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
  const HTTP = tmp4(1288).HTTP;
  const request = { url: closure_8.SEND_SOUNDBOARD_SOUND(arg0), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const postResult = HTTP.post(request);
  postResult.then(() => {
    if (SelectedChannelStore.getVoiceChannelId() === closure_0) {
      const obj = QualtricsActionCreators;
      obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.SOUNDBOARD_SOUND_SENT);
    }
  }, () => {

  });
  const tmp9 = abortController(14707);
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
  const tmp6 = abortController(14707);
  if (arg3 == null) {
    items = [];
  }
  tmp6(items, arg2, soundId, tmp2(6814).AnalyticsSoundType.ECHO);
}
