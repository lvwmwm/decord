// Module ID: 15202
// Function ID: 15203
// Name: searchSounds
// Dependencies: [6118, 1071, 551, 1258, 11090, 6747, 5188, 6631, 14461, 2]
// Exports: rankSounds, searchSounds, trackSearchResultViewed, trackSearchStart, trackSoundSearch

// Module 15202 (searchSounds)
import debounceDefault from "debounce" /* 551 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5188 */;
import fuzzysearchDefault from "fuzzysearch" /* 6631 */;
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6747 */;
import ExpressionPickerSession from "ExpressionPickerSession" /* 11090 */;
import EmojiStore from "EmojiStore" /* 6118 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let tmp4;
const SoundboardUtils = tmp4(14461);
function trackSearchStart(location_stack, channel_id) {
  const obj = { channel_id, search_type: hasOwnProperty.SOUNDBOARD, location_stack };
  const track = AnalyticsUtilsDefault.track;
  const SEARCH_STARTED = constants.SEARCH_STARTED;
  AnalyticsUtilsDefault;
  const obj2 = ExpressionPickerSession;
  const merged = Object.assign(obj2.getSearchSessionPayload());
  track(SEARCH_STARTED, obj);
}
function trackSearchResultViewed(arg0, location_stack, channel_id, query) {
  const obj = { search_type: hasOwnProperty.SOUNDBOARD, channel_id, query, total_results: arg0.length, location_stack };
  const track = AnalyticsUtilsDefault.track;
  const SEARCH_RESULT_VIEWED = constants.SEARCH_RESULT_VIEWED;
  AnalyticsUtilsDefault;
  const obj2 = ExpressionPickerSession;
  const merged = Object.assign(obj2.getSearchSessionPayload());
  track(SEARCH_RESULT_VIEWED, obj);
}
({ AnalyticEvents: closure_4, SearchTypes: hasOwnProperty } = Constants);
let closure_6 = debounceDefault(trackSearchStart, 350);
let closure_7 = debounceDefault(trackSearchResultViewed, 350);
let result = size.fileFinishedImporting("modules/soundboard/searchSounds.tsx");

export { trackSearchStart };
export { trackSearchResultViewed };
export function rankSounds(arg0, arr, arg2, arg3) {
  let closure_0 = arg0;
  let closure_1 = arg2;
  let closure_2 = arg3;
  let closure_3 = arr.reduce((acc, soundId) => {
    let names;
    soundId = soundId.soundId;
    const toLocaleLowerCaseResult = closure_0.toLocaleLowerCase();
    const obj = NitroPremiumSoundUtils;
    const soundboardSoundName = obj.getSoundboardSoundName(soundId);
    const toLocaleLowerCaseResult1 = soundboardSoundName.toLocaleLowerCase();
    let customEmojiById = null;
    const tmp2 = stateFromStores;
    const tmp3 = channel;
    if (null != soundId.emojiId) {
      customEmojiById = EmojiStore.getCustomEmojiById(soundId.emojiId);
    }
    let result = null;
    if (null != soundId.emojiName) {
      const obj4 = UnicodeEmojisDefault;
      result = obj4.convertSurrogateToName(soundId.emojiName, false);
    }
    let byName = null;
    if (null != result) {
      const obj5 = UnicodeEmojisDefault;
      byName = obj5.getByName(result);
    }
    if (null != customEmojiById) {
      const items = [customEmojiById.name];
      names = items;
    } else {
      names = undefined;
      if (byName != null) {
        names = byName.names;
      }
      if (names == null) {
        names = [];
      }
    }
    let num = 0;
    if (toLocaleLowerCaseResult === toLocaleLowerCaseResult1) {
      num = 8;
    }
    let sum = num;
    if (names.includes(toLocaleLowerCaseResult)) {
      sum = num + 7;
    }
    let sum1 = sum;
    if (toLocaleLowerCaseResult1.startsWith(toLocaleLowerCaseResult)) {
      sum1 = sum + 6;
    }
    let sum2 = sum1;
    if (names.some((item) => item.startsWith(toLocaleLowerCaseResult))) {
      sum2 = sum1 + 5;
    }
    let sum3 = sum2;
    if (toLocaleLowerCaseResult1.endsWith(toLocaleLowerCaseResult)) {
      sum3 = sum2 + 4;
    }
    let sum4 = sum3;
    if (names.some((item) => item.endsWith(toLocaleLowerCaseResult))) {
      sum4 = sum3 + 3;
    }
    let sum5 = sum4;
    if (fuzzysearchDefault(toLocaleLowerCaseResult, toLocaleLowerCaseResult1)) {
      sum5 = sum4 + 2;
    }
    let sum6 = sum5;
    if (names.some((item) => stateFromStores(channel[7])(toLocaleLowerCaseResult, item))) {
      sum6 = sum5 + 1;
    }
    let result1 = sum6 > 0;
    if (0 < sum6) {
      const tmp4Result = SoundboardUtils;
      result1 = tmp4Result.canUseSoundboardSound(tmp2, soundId, tmp3);
    }
    let sum7 = sum6;
    if (result1) {
      sum7 = sum6 + 100;
    }
    acc[soundId] = sum7;
    return acc;
  }, {});
  const found = arr.filter((item) => closure_3[item.soundId] > 0);
  return found.sort((arg0, arg1) => closure_3[arg1.soundId] - closure_3[arg0.soundId]);
}
export function trackSoundSearch(arg0, arg1, arg2, id, arg4) {
  if (arg1.length > 0) {
    id = undefined;
    const tmp = closure_6;
    if (id != null) {
      id = id.id;
    }
    tmp(arg4, id);
  }
  let id1;
  const tmp5 = closure_7;
  if (id != null) {
    id1 = id.id;
  }
  tmp5(arg2, arg4, id1, arg0);
}
export function searchSounds(arg0, availableSounds, stateFromStores, channel, arg4) {
  let closure_0 = arg0;
  let closure_1 = stateFromStores;
  let closure_2 = channel;
  let closure_3 = availableSounds.reduce((acc, soundId) => {
    let names;
    soundId = soundId.soundId;
    const toLocaleLowerCaseResult = closure_0.toLocaleLowerCase();
    const obj = NitroPremiumSoundUtils;
    const soundboardSoundName = obj.getSoundboardSoundName(soundId);
    const toLocaleLowerCaseResult1 = soundboardSoundName.toLocaleLowerCase();
    let customEmojiById = null;
    const tmp2 = stateFromStores;
    const tmp3 = channel;
    if (null != soundId.emojiId) {
      customEmojiById = EmojiStore.getCustomEmojiById(soundId.emojiId);
    }
    let result = null;
    if (null != soundId.emojiName) {
      const obj4 = UnicodeEmojisDefault;
      result = obj4.convertSurrogateToName(soundId.emojiName, false);
    }
    let byName = null;
    if (null != result) {
      const obj5 = UnicodeEmojisDefault;
      byName = obj5.getByName(result);
    }
    if (null != customEmojiById) {
      const items = [customEmojiById.name];
      names = items;
    } else {
      names = undefined;
      if (byName != null) {
        names = byName.names;
      }
      if (names == null) {
        names = [];
      }
    }
    let num = 0;
    if (toLocaleLowerCaseResult === toLocaleLowerCaseResult1) {
      num = 8;
    }
    let sum = num;
    if (names.includes(toLocaleLowerCaseResult)) {
      sum = num + 7;
    }
    let sum1 = sum;
    if (toLocaleLowerCaseResult1.startsWith(toLocaleLowerCaseResult)) {
      sum1 = sum + 6;
    }
    let sum2 = sum1;
    if (names.some((item) => item.startsWith(toLocaleLowerCaseResult))) {
      sum2 = sum1 + 5;
    }
    let sum3 = sum2;
    if (toLocaleLowerCaseResult1.endsWith(toLocaleLowerCaseResult)) {
      sum3 = sum2 + 4;
    }
    let sum4 = sum3;
    if (names.some((item) => item.endsWith(toLocaleLowerCaseResult))) {
      sum4 = sum3 + 3;
    }
    let sum5 = sum4;
    if (fuzzysearchDefault(toLocaleLowerCaseResult, toLocaleLowerCaseResult1)) {
      sum5 = sum4 + 2;
    }
    let sum6 = sum5;
    if (names.some((item) => stateFromStores(channel[7])(toLocaleLowerCaseResult, item))) {
      sum6 = sum5 + 1;
    }
    let result1 = sum6 > 0;
    if (0 < sum6) {
      const tmp4Result = SoundboardUtils;
      result1 = tmp4Result.canUseSoundboardSound(tmp2, soundId, tmp3);
    }
    let sum7 = sum6;
    if (result1) {
      sum7 = sum6 + 100;
    }
    acc[soundId] = sum7;
    return acc;
  }, {});
  const found = availableSounds.filter((item) => closure_3[item.soundId] > 0);
  const sorted = found.sort((arg0, arg1) => closure_3[arg1.soundId] - closure_3[arg0.soundId]);
  if (availableSounds.length > 0) {
    let tmp3 = null;
    let id;
    let tmp2 = closure_6;
    if (channel != null) {
      id = channel.id;
    }
    tmp2(arg4, id);
  }
  let id1;
  const tmp6 = closure_7;
  if (channel != null) {
    id1 = channel.id;
  }
  tmp6(sorted, arg4, id1, arg0);
  return sorted;
}
