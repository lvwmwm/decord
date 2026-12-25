// Module ID: 19284
// Function ID: 19285
// Name: SoundboardSoundPicker
// Dependencies: [32, 19, 17, 19285, 5594, 1392, 6910, 19286, 1071, 21, 5398, 575, 1662, 563, 19287, 19277, 6912, 19276, 15579, 7518, 7834, 7861, 5932, 1267, 19291, 5836, 5837, 1383, 11541, 7818, 5998, 5925, 1114, 7586, 19301, 19302, 2]

// Module 19284 (SoundboardSoundPicker)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5837 */;
import SoundboardConstants from "SoundboardConstants" /* 6910 */;
import SoundboardTypes from "SoundboardTypes" /* 6912 */;
import searchSounds from "searchSounds" /* 15579 */;
import SoundboardStyleConstants from "SoundboardStyleConstants" /* 19286 */;
import SoundboardSoundPickerList from "SoundboardSoundPickerList" /* 19291 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ExpressionPickerStore from "ExpressionPickerStore" /* 19285 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let map;

let closure_12;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
const View = react_native.View;
({ setSearchQuery: metroRequire, useExpressionPickerStore: metroImportDefault } = ExpressionPickerStore);
let SoundboardPickerType = SoundboardConstants.SoundboardPickerType;
const SOUND_ROW_HORIZONTAL_PADDING = SoundboardStyleConstants.SOUND_ROW_HORIZONTAL_PADDING;
const EXPRESSION_FOOTER_HEIGHT = Constants.EXPRESSION_FOOTER_HEIGHT;
({ jsx: closure_12, jsxs: map1 } = Fragment);
let obj = { title: { marginBottom: 8 }, container: { flex: 1, alignItems: "center" }, header: obj2, body: { flex: 1, width: "100%" } };
obj2 = { paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING, padding: nativeDefault.space.PX_8, width: "100%" };
let closure_14 = createStyles.createStyles(obj);
const memoResult = react.memo(function SoundboardSoundPicker(channel) {
  let SearchBar;
  let _undefined;
  let analyticsSource;
  let c7;
  let intl;
  let intl2;
  let items10;
  let items11;
  let items4;
  let items9;
  let obj13;
  let obj6;
  let startExpanded;
  let tmp20;
  let tmp37;
  let tmp4;
  let tmp41;
  let tmp5;
  channel = channel.channel;
  ({ analyticsSource, startExpanded } = channel);
  if (startExpanded === undefined) {
    startExpanded = true;
  }
  let stateFromStores;
  let categories;
  let availableSounds;
  c7 = undefined;
  let sum1;
  let ref1;
  SoundboardPickerType = undefined;
  let ref2;
  let callback1;
  const onPressSound = channel.onPressSound;
  const tmp = closure_14();
  let obj = availableSounds;
  const tmp2 = categories;
  let tmp3 = categories(availableSounds.useState(0), 2);
  [tmp4, tmp5] = tmp3;
  const ref = availableSounds.useRef(null);
  let tmp7 = channel;
  let tmp8 = stateFromStores;
  const obj2 = channel(stateFromStores[12]);
  const sharedValue = obj2.useSharedValue(0);
  const items = [ref1];
  const obj3 = channel(stateFromStores[13]);
  stateFromStores = obj3.useStateFromStores(items, () => ref1.getCurrentUser());
  const items1 = [sum1];
  let tmp12 = ref;
  const obj4 = channel(stateFromStores[13]);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => sum1.getMediaSessionId());
  let tmp13 = ref(stateFromStores[14])(channel, { filterOutEmptyCurrentGuild: true });
  categories = tmp13.categories;
  availableSounds = tmp13.availableSounds;
  let tmp14 = ref(stateFromStores[15])();
  const isNewSound = tmp14.isNewSound;
  const items2 = [categories, isNewSound];
  const markGuildSeen = tmp14.markGuildSeen;
  const memo = availableSounds.useMemo(() => {
    let categoryInfo;
    let items;
    map = new Map();
    const iter = categories[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      ({ categoryInfo, items } = nextResult);
      let tmp3 = categoryInfo;
      if (categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD) {
        let num = 0;
        for (const item10029 of items) {
          let tmp7 = item10029;
          let tmp10 = item10029.type === SoundboardTypes.SoundboardSoundItemType.SOUND;
          if (tmp10) {
            tmp10 = isNewSound(tmp7.sound);
          }
          if (tmp10) {
            num = num + 1;
          }
          continue;
        }
        if (num > 0) {
          let result = map.set(tmp3.guild.id, num);
        }
      }
      continue;
    }
    return map;
  }, items2);
  let tmp16 = memo.size > 0;
  const SoundboardNewSoundsBadgeMobileExperiment = channel(stateFromStores[17]).SoundboardNewSoundsBadgeMobileExperiment;
  const tmp17 = SoundboardNewSoundsBadgeMobileExperiment.useConfig({ location: "SoundboardSoundPicker" }, { autoTrackExposure: tmp16 }).enabled && tmp16;
  let closure_6 = tmp17;
  let tmp18 = c7((searchQuery) => searchQuery.searchQuery);
  const useState = obj.useState;
  const tmp7Result = tmp7(tmp8[18]);
  [tmp20, c7] = tmp2(useState(tmp7Result.searchSounds(tmp18, availableSounds, stateFromStores, channel)), 2);
  tmp2(useState(tmp7Result.searchSounds(tmp18, availableSounds, stateFromStores, channel)), 2);
  const tmp7Result6 = tmp7(tmp8[14]);
  const searchCategories = tmp7Result6.useSearchCategories(categories, tmp20, tmp18);
  const sum = ref2 + tmp12(tmp8[19])({ isKeyboardAwareOnAndroid: false }).insets.bottom;
  sum1 = sum + tmp12(tmp8[11]).space.PX_16;
  const tmp12Result = tmp12(tmp8[20]);
  if (analyticsSource === tmp12(tmp8[21]).VOICE_PANEL_DOCK) {
    const items3 = [tmp12(tmp8[21]).VOICE_PANEL_DOCK];
    items4 = items3;
  } else {
    items4 = [];
  }
  const items5 = [channel, stateFromStores, availableSounds];
  const analyticsLocations = tmp12Result(items4, tmp12(tmp8[21]).SOUNDBOARD_ACTION_SHEET).analyticsLocations;
  const callback = obj.useCallback((arg0) => {
    metroRequire(arg0);
    const obj = searchSounds;
    _undefined(obj.searchSounds(arg0, availableSounds, stateFromStores, channel));
  }, items5);
  const obj5 = { type: tmp7(tmp8[23]).ImpressionTypes.HALFSHEET, name: tmp7(tmp8[23]).ImpressionNames.SOUNDBOARD_POPOUT, properties: obj6 };
  obj6 = { source: analyticsSource, guild_id: channel.guild_id, media_session_id: stateFromStores1, type: SoundboardPickerType.FULL_PICKER, premium_default_sounds_shown: false };
  const tmp12Result3 = tmp12(tmp8[22]);
  tmp12Result3(obj5);
  const tmp7Result7 = tmp7(tmp8[12]);
  const sharedValue1 = tmp7Result7.useSharedValue(-1);
  ref1 = obj.useRef(null);
  SoundboardPickerType = obj.useRef(startExpanded);
  ref2 = obj.useRef(null);
  const items6 = [categories, isNewSound, sum1, tmp17];
  callback1 = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    setImmediate(() => {
      let tmp4 = null != ref.current;
      const tmp3 = ref;
      if (tmp4) {
        tmp4 = null != tmp2;
      }
      if (tmp4) {
        const current = tmp3.current;
        let tmp10;
        const scrollToSoundboardCategory = SoundboardSoundPickerList.scrollToSoundboardCategory;
        const tmp5 = require;
        if (closure_6) {
          tmp10 = isNewSound;
        }
        const result = scrollToSoundboardCategory(current, tmp2, tmp, tmp8, tmp10);
        const tmp5Result = tmp5(5836);
        const result1 = tmp5Result.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
      }
    });
  }, items6);
  const items7 = [callback1];
  const items8 = [callback1];
  const callback2 = obj.useCallback((current) => {
    metroRequire("");
    if (ref.current) {
      callback1(current);
    } else {
      ref2.current = current;
      current = ref1.current;
      if (current != null) {
        current.expandActionSheet();
      }
    }
  }, items7);
  const callback3 = obj.useCallback(() => {
    ref.current = true;
    const current = ref2.current;
    ref2.current = null;
    if (null != current) {
      callback1(current);
    }
  }, items8);
  const tmp7Result8 = tmp7(tmp8[12]);
  const sharedValue2 = tmp7Result8.useSharedValue(false);
  const obj7 = { value: analyticsLocations, children: items9 };
  const AnalyticsLocationProvider = tmp7(tmp8[20]).AnalyticsLocationProvider;
  const tmp7Result9 = tmp7(tmp8[27]);
  let isIOSResult = tmp7Result9.isIOS();
  if (isIOSResult) {
    const obj8 = { animatedSheetIndex: sharedValue1, portalHostName: "soundboard-footer", followSystemKeyboard: true, constrainToActionSheet: true };
    isIOSResult = callback1(tmp12(tmp8[28]), obj8);
  }
  items9 = [isIOSResult, ];
  const obj9 = { ref: ref1, onExpand: callback3, animatedIndex: sharedValue1, scrollable: true, startExpanded, footer: tmp37, children: items11 };
  const BottomSheet = tmp7(tmp8[29]).BottomSheet;
  tmp37 = undefined;
  const tmp7Result10 = tmp7(tmp8[27]);
  if (tmp7Result10.isAndroid()) {
    tmp37 = callback1(tmp7(tmp8[30]).PortalHost, { name: "soundboard-footer" });
  }
  const obj10 = { style: tmp.container, children: items10 };
  const obj11 = { accessibilityRole: "header", variant: "heading-lg/semibold", style: tmp.title, children: intl.string(tmp7(tmp8[32]).t.ABjMWI) };
  const Text = tmp7(tmp8[31]).Text;
  intl = tmp7(tmp8[32]).intl;
  items10 = [callback1(Text, obj11), , , ];
  const obj12 = { style: tmp.header, children: callback1(SearchBar, obj13) };
  obj13 = { size: "md", placeholder: intl2.string(tmp7(tmp8[32]).t.sKt3xS), onChange: callback };
  SearchBar = tmp7(tmp8[33]).SearchBar;
  intl2 = tmp7(tmp8[32]).intl;
  items10[1] = callback1(isNewSound, obj12);
  const obj14 = { style: tmp.body, children: callback1(tmp7(tmp8[24]).SoundboardSoundPickerList, { listRef: ref, channel, insetBottom: sum1, scrollPosition: sharedValue, setCategoryIndex: tmp5, categories: searchCategories, shouldShowPremiumUpsell: sharedValue2, newSoundCountsByGuildId: memo, showNewSoundBadges: tmp17, isNewSound, onGuildSoundsSeen: markGuildSeen, onPressSound }) };
  items10[2] = callback1(isNewSound, obj14);
  items10[3] = callback1(tmp12(tmp8[34]), { shouldShow: sharedValue2 });
  items11 = [closure_13(isNewSound, obj10), ];
  const obj15 = { guildId: channel.guild_id, categories, categoryIndex: tmp4, newSoundCountsByGuildId: tmp41, onPressCategory: callback2 };
  tmp41 = undefined;
  const tmp12Result4 = tmp12(tmp8[35]);
  const tmp39 = callback1;
  if (tmp17) {
    tmp41 = memo;
  }
  items11[1] = tmp39(tmp12Result4, obj15);
  items9[1] = closure_13(BottomSheet, obj9);
  return closure_13(AnalyticsLocationProvider, obj7);
});
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPicker.tsx");

export default memoResult;
