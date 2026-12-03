// Module ID: 14018
// Function ID: 14019
// Name: VoiceChannelEffectsUtils
// Dependencies: [1388, 14019, 14020, 14021, 14022, 14023, 14024, 14025, 14026, 14027, 14028, 14029, 14030, 14031, 14032, 14033, 14034, 14035, 14036, 14037, 14038, 14039, 14040, 14041, 12, 1450, 1415, 5100, 5104, 1112, 2]
// Exports: getEffectAnnouncement, getEffectUrl, sampleAnimationId

// Module 14018 (VoiceChannelEffectsUtils)
import intl4 from "intl" /* 1112 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1415 */;
import ImageLoaderUtils from "ImageLoaderUtils" /* 1450 */;
import UnicodeEmojisDefault from "UnicodeEmojis" /* 5100 */;
import AssetRegistryDefault from "AssetRegistry" /* 14020 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14021 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14022 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14023 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14024 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14025 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14026 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14027 */;
import AssetRegistryDefault9 from "AssetRegistry" /* 14028 */;
import AssetRegistryDefault10 from "AssetRegistry" /* 14029 */;
import AssetRegistryDefault11 from "AssetRegistry" /* 14030 */;
import AssetRegistryDefault12 from "AssetRegistry" /* 14031 */;
import AssetRegistryDefault13 from "AssetRegistry" /* 14032 */;
import AssetRegistryDefault14 from "AssetRegistry" /* 14033 */;
import AssetRegistryDefault15 from "AssetRegistry" /* 14034 */;
import AssetRegistryDefault16 from "AssetRegistry" /* 14035 */;
import AssetRegistryDefault17 from "AssetRegistry" /* 14036 */;
import AssetRegistryDefault18 from "AssetRegistry" /* 14037 */;
import AssetRegistryDefault19 from "AssetRegistry" /* 14038 */;
import AssetRegistryDefault20 from "AssetRegistry" /* 14039 */;
import AssetRegistryDefault21 from "AssetRegistry" /* 14040 */;
import AssetRegistryDefault22 from "AssetRegistry" /* 14041 */;
import UserStore from "UserStore" /* 1388 */;
import VoiceChannelEffectsConstants from "VoiceChannelEffectsConstants" /* 14019 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

let src;

let VoiceChannelEffectAnimationType;
let closure_4;
({ EMOJI_SIZE: closure_4, VoiceChannelEffectAnimationType } = VoiceChannelEffectsConstants);
const items = [AssetRegistryDefault];
const items1 = [AssetRegistryDefault2, AssetRegistryDefault3, AssetRegistryDefault4, AssetRegistryDefault5, AssetRegistryDefault6, AssetRegistryDefault7, AssetRegistryDefault8, AssetRegistryDefault9, AssetRegistryDefault10, AssetRegistryDefault11, AssetRegistryDefault12, AssetRegistryDefault13, AssetRegistryDefault14, AssetRegistryDefault15, AssetRegistryDefault16, AssetRegistryDefault17, AssetRegistryDefault18, AssetRegistryDefault19, AssetRegistryDefault20, AssetRegistryDefault21, AssetRegistryDefault22];
const AnimationTypeToAnimations = { [VoiceChannelEffectAnimationType.BASIC]: items, [VoiceChannelEffectAnimationType.PREMIUM]: items1 };
const memoizeResult = module_12.memoize((src) => {
  const promise = new Promise((arg0) => {
    let closure_0;
    src = arg0;
    const image = new globalThis.Image();
    image.src = src;
    image.crossOrigin = "Anonymous";
    image.onload = () => {
      const obj = ImageLoaderUtils;
      const result = React3 * obj.getDevicePixelRatio();
      if (image.width === result) {
        if (image.height === result) {
          closure_0(closure_0);
        }
      }
      const element = <canvas />;
      element.width = result;
      element.height = result;
      const context = element.getContext("2d");
      if (context != null) {
        context.drawImage(image, 0, 0);
      }
      closure_0(element.toDataURL("image/png"));
    };
  });
  return promise;
});
let result = size.fileFinishedImporting("modules/voice_channel_effects/VoiceChannelEffectsUtils.tsx");

export const CUSTOM_CALL_SOUND_ANIMATION_RANGE = { start: 10, end: 15 };
export { AnimationTypeToAnimations };
export const getResizedEmojiData = memoizeResult;
export function sampleAnimationId(BASIC, CUSTOM_CALL_SOUND_ANIMATION_RANGE) {
  const arr = obj[BASIC];
  if (null != CUSTOM_CALL_SOUND_ANIMATION_RANGE) {
    if (BASIC === VoiceChannelEffectAnimationType.PREMIUM) {
      const sum = CUSTOM_CALL_SOUND_ANIMATION_RANGE.end + 1;
      const _Math = Math;
      const _Math2 = Math;
      return Math.floor(Math.random() * (CUSTOM_CALL_SOUND_ANIMATION_RANGE.start - sum) + sum);
    }
  }
  return Math.floor(Math.random() * arr.length);
}
export function getEffectUrl(emoji) {
  let animated;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = React3;
  }
  if (null != emoji.id) {
    const obj3 = { id: null, animated, size: tmp };
    ({ id: obj4.id, animated } = emoji);
    const getEmojiURL = AvatarUtilsDefault.getEmojiURL;
    AvatarUtilsDefault;
    if (animated == null) {
      animated = false;
    }
    return getEmojiURL(obj3);
  } else {
    const obj = UnicodeEmojisDefault;
    const result = obj.convertSurrogateToName(emoji.name, false);
    const obj2 = UnicodeEmojisDefault;
    const byName = obj2.getByName(result);
    let str = "";
    const tmp2 = importDefault;
    if (null != byName) {
      const tmp2Result = tmp2(5104);
      str = tmp2Result.getURL(byName.surrogates);
    }
    return str;
  }
}
export function getEffectAnnouncement(items) {
  let username2;
  let username4;
  const f107273 = (item) => {
    let tmp = item[emojiName];
    if (tmp == null) {
      tmp = null;
    }
    return tmp;
  };
  const f107274 = (item) => null != item;
  if (items.length < 1) {
    return "";
  } else {
    let joined;
    const userId = "userId";
    const arr = module_12(items);
    const mapped = arr.map(f107273);
    const found = mapped.filter(f107274);
    const iter = found.uniq();
    const valueResult = iter.value();
    const emojiName = "emojiName";
    const arr4 = module_12(items);
    const mapped1 = arr4.map(f107273);
    const found1 = mapped1.filter(f107274);
    const iter2 = found1.uniq();
    const valueResult2 = iter2.value();
    if (valueResult2.length < 2) {
      let str2;
      if (valueResult2 != null) {
        str2 = valueResult2[0];
      }
      if (str2 == null) {
        str2 = "";
      }
      joined = str2;
    } else {
      joined = valueResult2.join(", ");
    }
    let str3 = "";
    if (valueResult.length >= 1) {
      let formatToPlainString2Result;
      if (1 === valueResult.length) {
        const intl2 = intl4.intl;
        const formatToPlainString2 = intl2.formatToPlainString;
        const yZYxzF = intl4.t.yZYxzF;
        const user = UserStore.getUser(valueResult[0]);
        let username;
        if (user != null) {
          username = user.username;
        }
        const obj3 = { firstUsername: username, emojiNames: joined };
        formatToPlainString2Result = formatToPlainString2(yZYxzF, obj3);
      } else if (2 === valueResult.length) {
        const intl = intl4.intl;
        const formatToPlainString = intl.formatToPlainString;
        const v8rmtbd = intl4.t["8rmtbd"];
        const user1 = UserStore.getUser(valueResult[0]);
        let username1;
        const obj2 = UserStore;
        if (user1 != null) {
          username1 = user1.username;
        }
        const obj4 = { firstUsername: username1, secondUsername: username2, emojiNames: joined };
        const user2 = obj2.getUser(valueResult[1]);
        username2 = undefined;
        if (user2 != null) {
          username2 = user2.username;
        }
        formatToPlainString2Result = formatToPlainString(v8rmtbd, obj4);
      } else {
        const intl3 = intl4.intl;
        const formatToPlainString3 = intl3.formatToPlainString;
        const prop = intl4.t["/okjv0"];
        const user3 = UserStore.getUser(valueResult[0]);
        let username3;
        const obj7 = UserStore;
        if (user3 != null) {
          username3 = user3.username;
        }
        const obj = { firstUsername: username3, secondUsername: username4, count: valueResult.length - 2, emojiNames: joined };
        const user4 = obj7.getUser(valueResult[1]);
        username4 = undefined;
        if (user4 != null) {
          username4 = user4.username;
        }
        formatToPlainString2Result = formatToPlainString3(prop, obj);
      }
      str3 = formatToPlainString2Result;
    }
    return str3;
  }
}
