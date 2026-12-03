// Module ID: 11298
// Function ID: 11299
// Name: EmojiPickerActionSheet
// Dependencies: [32, 19, 17, 1388, 10868, 1071, 1391, 21, 5154, 575, 8351, 1657, 10864, 7255, 1632, 1380, 7569, 7596, 10866, 5581, 11297, 11299, 5672, 1112, 7323, 11301, 2177, 11286, 2123, 5583, 5584, 10854, 7555, 5744, 10867, 10908, 10927, 2]
// Exports: default

// Module 11298 (EmojiPickerActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1112 */;
import EmojiConstants from "EmojiConstants" /* 1391 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import Text_Text from "Text/Text" /* 5672 */;
import SearchBar2 from "SearchBar" /* 7323 */;
import EmojiPickerUtils from "EmojiPickerUtils" /* 10864 */;
import EmojiPickerListConstants from "EmojiPickerListConstants" /* 10868 */;
import openEmojiPickerActionSheet from "openEmojiPickerActionSheet" /* 11297 */;
import BurstReactionToggleDefault from "BurstReactionToggle" /* 11301 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1388 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let c10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let tmp5;
let unpackModuleId;
const DoubleTapReminderToast = tmp5(11299);
let react = react_mod;
const View = react_native.View;
const EmojiPickerSource = EmojiPickerListConstants.EmojiPickerSource;
const EXPRESSION_FOOTER_HEIGHT = Constants.EXPRESSION_FOOTER_HEIGHT;
const EmojiIntention = EmojiConstants.EmojiIntention;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
const EmojiPickerActionSheet_str = "EmojiPickerActionSheet";
let createStyles = createStyles_mod;
let obj = { header: { flexDirection: "column" }, searchContainer: obj2, content: obj3, background: obj4, headerText: obj5, headerSpacer: obj6, burstReaction: obj7 };
obj2 = { display: "flex", flexDirection: "row", marginBottom: -nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT };
obj4 = { backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT };
obj5 = { flexDirection: "column", alignItems: "center", marginBottom: nativeDefault.space.PX_16 };
obj6 = { marginTop: nativeDefault.space.PX_8 };
obj7 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_13 = createStyles(obj);
let result = size.fileFinishedImporting("modules/emoji_picker/native/components/EmojiPickerActionSheet.tsx");

export default function EmojiPickerActionSheet(onClose) {
  let analyticsObject;
  let c5;
  let channel;
  let closure_4;
  let guildId;
  let items6;
  let items7;
  let items8;
  let messageId;
  let onPressEmoji;
  let str;
  let tmp30;
  let tmp36;
  let tmp5;
  onClose = onClose.onClose;
  ({ channel, guildId, onPressEmoji } = onClose);
  const pickerIntention = onClose.pickerIntention;
  let flag = onClose.autoFocus;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = onClose.startExpanded;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const source = onClose.source;
  const bypassPremiumEmojiEntitlement = onClose.bypassPremiumEmojiEntitlement;
  c5 = undefined;
  let handleTextChange;
  let ref2;
  let memo1;
  ({ analyticsObject, messageId } = onClose);
  let tmp = closure_13();
  react = tmp;
  let obj = react;
  let tmp2 = onClose;
  let tmp4 = source(react.useState(onClose(pickerIntention[10]).ReactionTypes.NORMAL), 2);
  [tmp5, c5] = tmp4;
  let tmp6 = tmp5 === onClose(pickerIntention[10]).ReactionTypes.BURST;
  let closure_6 = tmp6;
  let ref = react.useRef(null);
  let obj2 = onClose(pickerIntention[11]);
  const sharedValue = obj2.useSharedValue(0);
  const ref1 = react.useRef(flag2);
  let obj3 = onClose(pickerIntention[12]);
  const emojiCategories = obj3.useEmojiCategories(pickerIntention, channel, { guildId, bypassPremiumEmojiEntitlement });
  let bottom = onPressEmoji(pickerIntention[13])().insets.bottom;
  const bottom2 = onPressEmoji(pickerIntention[14])().bottom;
  let obj4 = onClose(pickerIntention[15]);
  if (obj4.isAndroid()) {
    bottom = bottom2;
  }
  const sum = bottom + bottom2;
  const sum1 = sum + tmp11(tmp3[9]).space.PX_16;
  const tmp11Result = onPressEmoji(pickerIntention[16]);
  const analyticsLocations = tmp11Result(tmp11(tmp3[17]).EMOJI_PICKER).analyticsLocations;
  const tmp15 = onPressEmoji(pickerIntention[18])(channel, sharedValue, pickerIntention, bypassPremiumEmojiEntitlement);
  handleTextChange = tmp15.handleTextChange;
  let items = [onClose];
  const searchQueryRef = tmp15.searchQueryRef;
  let items1 = [onPressEmoji, tmp6, pickerIntention, source];
  const callback = obj.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
  }, items);
  let items2 = [tmp6, bottom2];
  const callback1 = obj.useCallback((name) => {
    if (onPressEmoji != null) {
      tmp(name, closure_6);
    }
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(openEmojiPickerActionSheet.EMOJI_PICKER_ACTION_SHEET_KEY);
    let tmp7 = pickerIntention !== EmojiIntention.REACTION;
    if (!tmp7) {
      tmp7 = source === EmojiPickerSource.NOTIFICATION;
    }
    if (!tmp7) {
      tmp7 = closure_6;
    }
    if (!tmp7) {
      const tmp5Result = DoubleTapReminderToast;
      const result = tmp5Result.maybeShowDoubleTapReminderToast(name);
    }
  }, items1);
  const memo = obj.useMemo(() => {
    let num2;
    let num3;
    let num4;
    let num = 0;
    if (closure_6) {
      num = 2;
    }
    const obj = { marginLeft: num, marginRight: num2, paddingLeft: num4, paddingRight: num3, paddingBottom: bottom2 };
    num2 = 0;
    if (closure_6) {
      num2 = 2;
    }
    num3 = 2;
    num4 = 2;
    if (closure_6) {
      num4 = 0;
    }
    if (closure_6) {
      num3 = 0;
    }
    return obj;
  }, items2);
  ref = obj.useRef(null);
  obj.useRef(flag);
  const callback2 = obj.useCallback(() => {
    ref1.current = true;
    if (ref2.current) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
      tmp.current = false;
    }
  }, []);
  const items3 = [pickerIntention, tmp];
  const callback3 = obj.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.setText("");
    }
  }, []);
  memo1 = obj.useMemo(() => {
    let intl;
    let intl2;
    let items;
    let tmp = null;
    if (pickerIntention === EmojiIntention.DEFAULT_REACT_EMOJI) {
      const obj = { style: closure_4.headerText, children: items };
      const obj2 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: intl.string(intl3.t.wHTk2C) };
      const Text = Text_Text.Text;
      intl = intl3.intl;
      items = [authStore(Text, obj2), ];
      const obj3 = { variant: "body-sm/medium", color: "text-muted", children: intl2.string(intl3.t.VrWSNn) };
      const Text2 = Text_Text.Text;
      intl2 = intl3.intl;
      items[1] = authStore(Text2, obj3);
      tmp = unpackModuleId(View, obj);
    }
    return tmp;
  }, items3);
  const items4 = [tmp, handleTextChange, tmp6, pickerIntention, memo1, source];
  const items5 = [tmp6, tmp.burstReaction.borderColor];
  const memo2 = obj.useMemo(() => {
    let items;
    let items2;
    let obj4;
    const tmp = unpackModuleId;
    const tmp2 = View;
    let obj = { style: closure_4.header, children: items };
    items = [memo1, ];
    const items1 = [closure_4.searchContainer, ];
    let headerSpacer = null;
    if (null === memo1) {
      headerSpacer = closure_4.headerSpacer;
    }
    let obj2 = { style: items1, children: items2 };
    items1[1] = headerSpacer;
    const obj3 = { ref, size: "md", round: true, onChange: handleTextChange, placeholder: obj4.getSearchPlaceholder(pickerIntention, currentUser) };
    const SearchBar = SearchBar2.SearchBar;
    obj4 = EmojiPickerUtils;
    items2 = [authStore(SearchBar, obj3), ];
    let tmp4Result = pickerIntention === EmojiIntention.REACTION && source !== EmojiPickerSource.NOTIFICATION;
    const tmp4 = authStore;
    const tmp6 = currentUser;
    if (tmp4Result) {
      const obj5 = {
        onPress() {
            const obj = onClose(pickerIntention[26]);
            if (obj.isPremium(currentUser.getCurrentUser())) {
              const tmpResult = onClose(pickerIntention[29]);
              const result = tmpResult.triggerHapticFeedback(onPressEmoji(tmp2[30]).IMPACT_LIGHT);
              const ReactionTypes = tmp(tmp2[10]).ReactionTypes;
              closure_1_5(closure_1_6 ? ReactionTypes.NORMAL : ReactionTypes.BURST);
            } else {
              const obj2 = onPressEmoji(pickerIntention[19]);
              return obj2.openLazy(onClose(pickerIntention[28])(pickerIntention[27], pickerIntention.paths), "SuperReactionUpsellActionSheet");
            }
          },
        isActive: tmp6
      };
      tmp4Result = tmp4(BurstReactionToggleDefault, obj5);
    }
    items2[1] = tmp4Result;
    items[1] = tmp(tmp2, obj2);
    return tmp(tmp2, obj);
  }, items4);
  const memo3 = obj.useMemo(() => {
    let items1;
    const tmp = closure_6;
    if (tmp) {
      const items = [closure_4.burstReaction.borderColor, nativeDefault.unsafe_rawColors.TRANSPARENT];
      items1 = items;
    } else {
      items1 = [nativeDefault.unsafe_rawColors.TRANSPARENT, nativeDefault.unsafe_rawColors.TRANSPARENT];
    }
    return items1;
  }, items5);
  const tmp2Result = tmp2(pickerIntention[11]);
  const sharedValue1 = tmp2Result.useSharedValue(-1);
  ref2 = obj.useRef(null);
  let obj5 = { value: analyticsLocations, children: items6 };
  const AnalyticsLocationProvider = tmp2(tmp3[16]).AnalyticsLocationProvider;
  const tmp2Result5 = tmp2(pickerIntention[15]);
  let isIOSResult = tmp2Result5.isIOS();
  if (isIOSResult) {
    const obj6 = { portalHostName: memo1, animatedSheetIndex: sharedValue1, followSystemKeyboard: true, constrainToActionSheet: true };
    isIOSResult = ref(tmp11(tmp3[31]), obj6);
  }
  items6 = [isIOSResult, ];
  const obj7 = { backgroundStyles: tmp.background, ref: ref2, scrollable: true, header: memo2, footer: tmp30, startExpanded: flag2, onDismiss: callback, animatedIndex: sharedValue1, onExpand: callback2, borderGradient: memo3, contentStyles: items7, children: items8 };
  const BottomSheet = tmp2(tmp3[32]).BottomSheet;
  tmp30 = undefined;
  const tmp2Result6 = tmp2(pickerIntention[15]);
  if (tmp2Result6.isAndroid()) {
    const obj8 = { name: memo1 };
    tmp30 = ref(tmp2(tmp3[33]).PortalHost, obj8);
  }
  items7 = [tmp.content, { marginBottom: sum }];
  const obj9 = { bottomSheetIndex: sharedValue1, onPressEmoji: callback1, onLongPressEmoji: tmp2(pickerIntention[35]).openEmojiActionSheet, emojiPickerListRef: ref, categories: emojiCategories, categoryIndexActive: sharedValue, emojis: tmp15.searchResults, emojiPickerIntention: pickerIntention, channel, guildId, searchQueryRef, insetBottom: sum1, analyticsObject, messageId, bypassPremiumEmojiEntitlement };
  const tmp11Result3 = onPressEmoji(pickerIntention[34]);
  items8 = [ref(tmp11Result3, obj9), ];
  const obj10 = { bottomSheetRef: ref2, bottomSheetIndex: sharedValue1, isSheetExpandedRef: tmp36, style: memo, categories: emojiCategories, categoryIndexActive: sharedValue, emojiPickerListRef: ref, portalHostName: memo1, renderAhead: str, isSearching: null != tmp15.searchResults, onClearSearch: callback3 };
  tmp36 = undefined;
  const tmp11Result4 = onPressEmoji(pickerIntention[36]);
  const tmp2Result7 = tmp2(pickerIntention[15]);
  const tmp33 = ref;
  if (tmp2Result7.isIOS()) {
    tmp36 = ref1;
  }
  str = undefined;
  const tmp2Result8 = tmp2(pickerIntention[15]);
  if (tmp2Result8.isIOS()) {
    if (pickerIntention === handleTextChange.STATUS) {
      str = "full";
    }
  }
  items8[1] = tmp33(tmp11Result4, obj10);
  items6[1] = ref2(BottomSheet, obj7);
  return ref2(AnalyticsLocationProvider, obj5);
};
