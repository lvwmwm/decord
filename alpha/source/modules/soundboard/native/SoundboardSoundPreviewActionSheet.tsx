// Module ID: 18819
// Function ID: 18820
// Name: SoundboardSoundPreviewActionSheet
// Dependencies: [32, 19, 17, 5091, 1389, 5450, 1071, 21, 5242, 575, 1381, 18817, 504, 11848, 14461, 1258, 7708, 1113, 7632, 12615, 5762, 6947, 6856, 9884, 9882, 10962, 5776, 6819, 7961, 2]
// Exports: default

// Module 18819 (SoundboardSoundPreviewActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 11848 */;
import SoundboardUtils from "SoundboardUtils" /* 14461 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import UserStore from "UserStore" /* 1389 */;
import SoundboardStore from "SoundboardStore" /* 5450 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

let currentUser;

let c10;
let c9;
let closure_12;
let num;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
let size2;
let unpackModuleId;
const View = react_native.View;
({ AnalyticEvents: c9, AnalyticsObjects: c10 } = Constants);
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { soundPresentation: obj2, soundPresentationPlaying: obj3, emoji: size, emojiFastImage: { width: 128, height: 128 }, emojiText: { fontSize: num, lineHeight: 74 }, text: obj4, buttonContainer: obj5, icon: size1, primaryIcon: size2 };
obj2 = { borderWidth: 2, borderColor: "transparent", borderRadius: nativeDefault.radii.lg, paddingBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED };
size = { marginTop: nativeDefault.space.PX_16, width: 64, height: 64, alignSelf: "center" };
num = undefined;
if (PlatformUtils.isIOS()) {
  num = 60;
}
obj4 = { marginTop: nativeDefault.space.PX_16, alignSelf: "center" };
obj5 = { marginTop: nativeDefault.space.PX_24 };
size1 = { width: 16, height: 16, tintColor: nativeDefault.colors.TEXT_DEFAULT };
size2 = { width: 16, height: 16, tintColor: nativeDefault.colors.CONTROL_PRIMARY_TEXT_DEFAULT };
let closure_13 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPreviewActionSheet.tsx");

export default function SoundboardSoundPreviewActionSheet(analyticsSource) {
  let Button;
  let PlayIcon;
  let StarOutlineIcon;
  let _undefined;
  let c5;
  let channel;
  let intl;
  let intl3;
  let intl4;
  let isLocked;
  let items10;
  let items11;
  let items12;
  let items14;
  let lockedAccessibilityHint;
  let obj12;
  let obj15;
  let obj18;
  let obj19;
  let obj20;
  let onLockedPress;
  let sound;
  let str;
  let stringResult;
  let tmp10;
  let tmp19;
  ({ channel, sound } = analyticsSource);
  analyticsSource = analyticsSource.analyticsSource;
  c5 = undefined;
  let tmp = closure_13();
  let id = channel.id;
  let obj = sound(id[11]);
  const soundboardSoundLock = obj.useSoundboardSoundLock(sound, channel);
  ({ isLocked, lockedAccessibilityHint, onLockedPress } = soundboardSoundLock);
  let obj2 = sound(id[12]);
  let items = [UserStore];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items1 = [SoundboardStore];
  const obj3 = sound(id[12]);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => SoundboardStore.isFavoriteSound(sound.soundId));
  let obj4 = sound(id[12]);
  const items2 = [SoundboardStore];
  const items3 = [sound];
  const stateFromStores2 = obj4.useStateFromStores(items2, () => SoundboardStore.isPlayingSound(sound.soundId), items3);
  const items4 = [SoundboardStore];
  const items5 = [stateFromStores];
  const obj5 = sound(id[12]);
  let stateFromStores3 = obj5.useStateFromStores(items4, () => {
    const isUserPlayingSoundsResult = null != stateFromStores && SoundboardStore.isUserPlayingSounds(tmp);
    return isUserPlayingSoundsResult;
  }, items5);
  [tmp10, c5] = stateFromStores(stateFromStores1.useState(false), 2);
  const tmp9 = stateFromStores(stateFromStores1.useState(false), 2);
  if (tmp10) {
    tmp10 = stateFromStores3;
  }
  stateFromStores3 = tmp10;
  const items6 = [stateFromStores1, sound];
  const items7 = [id, sound, tmp10, analyticsSource];
  const callback = obj6.useCallback(() => {
    let obj2;
    if (stateFromStores1) {
      const tmpResult = SoundboardActionCreators;
      tmpResult.removeFavoriteSound(sound.soundId);
    } else {
      const obj = { sound, location: obj2 };
      obj2 = { object: constants2.SOUNDBOARD_SOUND };
      const tmpResult2 = SoundboardUtils;
      tmpResult2.trackSoundFavorited(obj);
      const obj4 = SoundboardActionCreators;
      obj4.addFavoriteSound(sound.soundId);
    }
  }, items6);
  const items8 = [sound, id, analyticsSource];
  const callback1 = obj6.useCallback(() => {
    let guild_id;
    let items;
    const tmp = stateFromStores3;
    if (!tmp) {
      _undefined(true);
      const obj = { sound_id: null, sound_name: null, sound_guild_id: null, location_guild_id: guild_id, location_stack: items };
      ({ soundId: obj.sound_id, name: obj.sound_name, guildId: obj.sound_guild_id } = sound);
      const track = AnalyticsUtilsDefault.track;
      const EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED = constants.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED;
      AnalyticsUtilsDefault;
      const channel = ChannelStore.getChannel(id);
      guild_id = undefined;
      const tmp10 = id;
      const tmp8 = sound;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      items = [analyticsSource];
      track(EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, obj);
      const obj2 = SoundboardActionCreators;
      obj2.playSoundLocally(tmp10, tmp8);
    }
  }, items7);
  const callback2 = obj6.useCallback(() => {
    _undefined(false);
    const items = [analyticsSource];
    const obj = SoundboardUtils;
    obj.playSound(sound, id, items);
  }, items8);
  const items9 = [tmp.soundPresentation, ];
  let prop = null;
  const ActionSheet = tmp2(tmp3[16]).ActionSheet;
  if (!tmp10 && stateFromStores2 && stateFromStores3) {
    prop = tmp.soundPresentationPlaying;
  }
  const obj7 = { style: items9, accessible: true, accessibilityLabel: sound.name, accessibilityValue: tmp19, children: items12 };
  items9[1] = prop;
  tmp19 = undefined;
  if (!tmp10 && stateFromStores2 && stateFromStores3) {
    const obj8 = { text: intl.string(sound(id[17]).t.diasud) };
    intl = tmp2(tmp3[17]).intl;
    tmp19 = obj8;
  }
  const obj9 = { fastImageStyle: items10, textEmojiStyle: items11, src: analyticsSource(id[19])(sound, 64), name: str };
  items10 = [, ];
  ({ emoji: arr11[0], emojiFastImage: arr11[1] } = tmp);
  items11 = [, ];
  ({ emoji: arr12[0], emojiText: arr12[1] } = tmp);
  str = sound.emojiName;
  const tmp20 = analyticsSource(id[18]);
  if (str == null) {
    str = "";
  }
  items12 = [closure_11(tmp20, obj9), ];
  const obj10 = { style: tmp.text, variant: "heading-lg/semibold", children: sound.name };
  items12[1] = closure_11(sound(id[20]).Text, obj10);
  const items13 = [tmp16(c5, obj7), , ];
  const TableRowGroup = tmp2(tmp3[21]).TableRowGroup;
  const TableRow = tmp2(tmp3[22]).TableRow;
  if (stateFromStores1) {
    StarOutlineIcon = tmp2(tmp3[23]).StarIcon;
  } else {
    StarOutlineIcon = tmp2(tmp3[24]).StarOutlineIcon;
  }
  const obj11 = { icon: closure_11(StarOutlineIcon, obj12), label: stringResult, onPress: callback };
  obj12 = { style: tmp.icon };
  const intl2 = tmp2(tmp3[17]).intl;
  const string = intl2.string;
  const t = tmp2(tmp3[17]).t;
  if (stateFromStores1) {
    stringResult = string(t.eFWBML);
  } else {
    stringResult = string(t.GljgLJ);
  }
  const obj13 = { hasIcons: true, children: items14 };
  items14 = [closure_11(TableRow, obj11), ];
  const obj14 = { label: intl3.string(sound(id[17]).t.SKNnqq), icon: closure_11(sound(id[25]).WaveformIcon, obj15), onPress: callback1 };
  const TableRow2 = tmp2(tmp3[22]).TableRow;
  intl3 = tmp2(tmp3[17]).intl;
  obj15 = { style: tmp.icon };
  items14[1] = closure_11(TableRow2, obj14);
  items13[1] = closure_12(TableRowGroup, obj13);
  const obj16 = { style: tmp.buttonContainer, children: closure_11(Button, obj19) };
  Button = tmp2(tmp3[26]).Button;
  if (isLocked) {
    PlayIcon = tmp2(tmp3[27]).LockIcon;
  } else {
    PlayIcon = tmp2(tmp3[28]).PlayIcon;
  }
  const obj17 = { startExpanded: true, children: closure_12(c5, obj18) };
  obj18 = { children: items13 };
  obj19 = { variant: "primary", icon: closure_11(PlayIcon, obj20), text: intl4.string(sound(id[17]).t.RscU7I), disabled: isLocked, accessibilityHint: lockedAccessibilityHint, onPress: callback2, onPressDisabled: onLockedPress };
  obj20 = { style: tmp.primaryIcon };
  intl4 = tmp2(tmp3[17]).intl;
  items13[2] = closure_11(c5, obj16);
  return closure_11(ActionSheet, obj17);
};
