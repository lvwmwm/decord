// Module ID: 19278
// Function ID: 19279
// Name: SoundboardSoundPreviewActionSheet
// Dependencies: [32, 19, 17, 5250, 1392, 5593, 1071, 21, 5398, 575, 1383, 19276, 504, 12286, 14869, 19279, 7876, 1114, 7798, 13098, 5925, 7113, 7022, 10084, 10082, 11419, 5939, 6985, 8140, 2]
// Exports: default

// Module 19278 (SoundboardSoundPreviewActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12286 */;
import SoundboardUtils from "SoundboardUtils" /* 14869 */;
import trackSoundPreviewedDefault from "trackSoundPreviewed" /* 19279 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import UserStore from "UserStore" /* 1392 */;
import SoundboardStore from "SoundboardStore" /* 5593 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size_mod from "module_2" /* 2 */;

let c10;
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
const AnalyticsObjects = Constants.AnalyticsObjects;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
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
let closure_12 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPreviewActionSheet.tsx");

export default function SoundboardSoundPreviewActionSheet(channel) {
  let Button;
  let PlayIcon;
  let StarOutlineIcon;
  let _undefined;
  let c6;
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
  let str;
  let stringResult;
  let tmp10;
  let tmp19;
  channel = channel.channel;
  const sound = channel.sound;
  const analyticsSource = channel.analyticsSource;
  c6 = undefined;
  let stateFromStores3;
  let tmp = closure_12();
  let id = channel.id;
  let obj = channel(analyticsSource[11]);
  const soundboardSoundLock = obj.useSoundboardSoundLock(sound, channel);
  ({ isLocked, lockedAccessibilityHint, onLockedPress } = soundboardSoundLock);
  let obj2 = channel(analyticsSource[12]);
  let items = [stateFromStores3];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const currentUser = stateFromStores3.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items1 = [SoundboardStore];
  const obj3 = channel(analyticsSource[12]);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => SoundboardStore.isFavoriteSound(sound.soundId));
  let obj4 = channel(analyticsSource[12]);
  const items2 = [SoundboardStore];
  const items3 = [sound];
  const stateFromStores2 = obj4.useStateFromStores(items2, () => SoundboardStore.isPlayingSound(sound.soundId), items3);
  const items4 = [SoundboardStore];
  const items5 = [stateFromStores];
  const obj5 = channel(analyticsSource[12]);
  stateFromStores3 = obj5.useStateFromStores(items4, () => {
    const isUserPlayingSoundsResult = null != stateFromStores && SoundboardStore.isUserPlayingSounds(tmp);
    return isUserPlayingSoundsResult;
  }, items5);
  [tmp10, c6] = id(stateFromStores.useState(false), 2);
  let tmp11 = !tmp10 && stateFromStores2 && stateFromStores3;
  const tmp9 = id(stateFromStores.useState(false), 2);
  stateFromStores3 = tmp10;
  const items6 = [stateFromStores1, sound];
  const items7 = [channel, id, sound, tmp10, analyticsSource];
  const callback = obj6.useCallback(() => {
    let obj2;
    if (stateFromStores1) {
      const tmpResult = SoundboardActionCreators;
      tmpResult.removeFavoriteSound(sound.soundId);
    } else {
      const obj = { sound, location: obj2 };
      obj2 = { object: AnalyticsObjects.SOUNDBOARD_SOUND };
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
      const obj = { sound, channel, location_stack: items, location_guild_id: guild_id };
      items = [analyticsSource];
      const tmp6 = trackSoundPreviewedDefault;
      channel = ChannelStore.getChannel(id);
      guild_id = undefined;
      const tmp11 = id;
      const tmp7 = sound;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      tmp6(obj);
      const obj2 = SoundboardActionCreators;
      obj2.playSoundLocally(tmp11, tmp7);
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
  if (tmp11) {
    prop = tmp.soundPresentationPlaying;
  }
  const obj7 = { style: items9, accessible: true, accessibilityLabel: sound.name, accessibilityValue: tmp19, children: items12 };
  items9[1] = prop;
  tmp19 = undefined;
  if (tmp11) {
    const obj8 = { text: intl.string(channel(analyticsSource[17]).t.diasud) };
    intl = tmp2(tmp3[17]).intl;
    tmp19 = obj8;
  }
  const obj9 = { fastImageStyle: items10, textEmojiStyle: items11, src: sound(analyticsSource[19])(sound, 64), name: str };
  items10 = [, ];
  ({ emoji: arr11[0], emojiFastImage: arr11[1] } = tmp);
  items11 = [, ];
  ({ emoji: arr12[0], emojiText: arr12[1] } = tmp);
  str = sound.emojiName;
  const tmp20 = sound(analyticsSource[18]);
  if (str == null) {
    str = "";
  }
  items12 = [closure_10(tmp20, obj9), ];
  const obj10 = { style: tmp.text, variant: "heading-lg/semibold", children: sound.name };
  items12[1] = closure_10(channel(analyticsSource[20]).Text, obj10);
  const items13 = [tmp16(stateFromStores1, obj7), , ];
  const TableRowGroup = tmp2(tmp3[21]).TableRowGroup;
  const TableRow = tmp2(tmp3[22]).TableRow;
  if (stateFromStores1) {
    StarOutlineIcon = tmp2(tmp3[23]).StarIcon;
  } else {
    StarOutlineIcon = tmp2(tmp3[24]).StarOutlineIcon;
  }
  const obj11 = { icon: closure_10(StarOutlineIcon, obj12), label: stringResult, onPress: callback };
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
  items14 = [closure_10(TableRow, obj11), ];
  const obj14 = { label: intl3.string(channel(analyticsSource[17]).t.SKNnqq), icon: closure_10(channel(analyticsSource[25]).WaveformIcon, obj15), onPress: callback1 };
  const TableRow2 = tmp2(tmp3[22]).TableRow;
  intl3 = tmp2(tmp3[17]).intl;
  obj15 = { style: tmp.icon };
  items14[1] = closure_10(TableRow2, obj14);
  items13[1] = closure_11(TableRowGroup, obj13);
  const obj16 = { style: tmp.buttonContainer, children: closure_10(Button, obj19) };
  Button = tmp2(tmp3[26]).Button;
  if (isLocked) {
    PlayIcon = tmp2(tmp3[27]).LockIcon;
  } else {
    PlayIcon = tmp2(tmp3[28]).PlayIcon;
  }
  const obj17 = { startExpanded: true, children: closure_11(stateFromStores1, obj18) };
  obj18 = { children: items13 };
  obj19 = { variant: "primary", icon: closure_10(PlayIcon, obj20), text: intl4.string(channel(analyticsSource[17]).t.RscU7I), disabled: isLocked, accessibilityHint: lockedAccessibilityHint, onPress: callback2, onPressDisabled: onLockedPress };
  obj20 = { style: tmp.primaryIcon };
  intl4 = tmp2(tmp3[17]).intl;
  items13[2] = closure_10(stateFromStores1, obj16);
  return closure_10(ActionSheet, obj17);
};
