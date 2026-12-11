// Module ID: 7625
// Function ID: 7626
// Name: GuildOnboardingPrompt
// Dependencies: [32, 19, 17, 6118, 6688, 5113, 7468, 7465, 1392, 21, 5242, 6942, 575, 1506, 504, 1634, 5753, 671, 7624, 7626, 6722, 5762, 1113, 5776, 6659, 5789, 1091, 7474, 7627, 7628, 7632, 1416, 5671, 7637, 2125, 6865, 5958, 7662, 2]
// Exports: DropdownPrompt, MultipleChoicePrompt, RulesPrompt

// Module 7625 (GuildOnboardingPrompt)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import EmojiConstants from "EmojiConstants" /* 1392 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Text_Text from "Text/Text" /* 5762 */;
import MemberVerificationActionCreatorsDefault from "MemberVerificationActionCreators" /* 6659 */;
import TermsFieldListDefault from "TermsFieldList" /* 6722 */;
import NavigatorConstants from "NavigatorConstants" /* 6942 */;
import GuildOnboardingConstants from "GuildOnboardingConstants" /* 7465 */;
import GuildOnboardingUtils from "GuildOnboardingUtils" /* 7474 */;
import EmojiDefault from "Emoji" /* 7632 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import EmojiStore from "EmojiStore" /* 6118 */;
import MemberVerificationFormStore from "MemberVerificationFormStore" /* 6688 */;
import GuildStore from "GuildStore" /* 5113 */;
import GuildOnboardingPromptsStore from "GuildOnboardingPromptsStore" /* 7468 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault, rulesChannelId;

let closure_14;
let closure_15;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let tmp8;
const AvatarUtilsDefault = tmp8(1416);
function PromptHeader(currentPrompt) {
  let currentPromptIndex;
  let intl;
  let intl2;
  let items;
  let items1;
  let items2;
  let numberOfPrompts;
  let obj3;
  currentPrompt = currentPrompt.currentPrompt;
  ({ numberOfPrompts, currentPromptIndex } = currentPrompt);
  const tmp = closure_16();
  const obj = { style: tmp.promptHeader, children: items };
  const obj2 = { style: tmp.countText, variant: "body-sm/medium", color: "text-muted", children: intl.format(intl3.t.isV0NW, obj3) };
  const Text = Text_Text.Text;
  intl = intl3.intl;
  obj3 = { currentQuestion: currentPromptIndex + 1, questionCount: numberOfPrompts };
  items = [map1(Text, obj2), ];
  let required;
  if (currentPrompt != null) {
    required = currentPrompt.required;
  }
  let tmp2Result = null;
  if (required) {
    const obj4 = { children: items1 };
    const obj5 = { style: tmp.requiredSeparator };
    items1 = [map1(hasOwnProperty, obj5), ];
    const obj6 = { variant: "body-sm/medium", color: "text-brand", children: intl2.string(intl3.t.Ur8Vrt) };
    const Text2 = tmp6(5762).Text;
    intl2 = tmp6(1113).intl;
    items1[1] = map1(Text2, obj6);
    tmp2Result = tmp2(tmp3, obj4);
  }
  const obj7 = { children: items2 };
  items[1] = tmp2Result;
  items2 = [gesture(hasOwnProperty, obj), ];
  const obj8 = { style: tmp.title, accessibilityRole: "header", variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: currentPrompt.title };
  items2[1] = map1(Text_Text.Text, obj8);
  return gesture(closure_15, obj7);
}
function PromptFooter(lastPrompt) {
  let combined;
  let currentPrompt;
  let helpText;
  let helpTextAdditional;
  let intl2;
  let items4;
  let items5;
  let items6;
  let selectedOptionIds;
  let tmp18Result;
  ({ guildId: require, currentPrompt, selectedOptionIds } = lastPrompt);
  lastPrompt = lastPrompt.lastPrompt;
  let found;
  const handleOnPress = lastPrompt.handleOnPress;
  const tmp = closure_16();
  let obj = require("get initialized");
  const items = [GuildStore];
  let tmp5 = 0 === selectedOptionIds.length;
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(require));
  if (tmp5) {
    let required;
    if (currentPrompt != null) {
      required = currentPrompt.required;
    }
    tmp5 = !required;
  }
  const intl = tmp2(tmp3[22]).intl;
  const string = intl.string;
  const t = tmp2(tmp3[22]).t;
  if (lastPrompt) {
    const _HermesInternal = HermesInternal;
    combined = "" + string(t["8SuVoE"]) + " \u{1F389}";
  } else if (tmp5) {
    combined = string(t["5Wxrcd"]);
  } else {
    combined = string(t.PDTjLN);
  }
  let tmp10 = 0 === selectedOptionIds.length;
  if (tmp10) {
    let required1;
    if (currentPrompt != null) {
      required1 = currentPrompt.required;
    }
    tmp10 = required1;
  }
  found = undefined;
  if (currentPrompt != null) {
    const options = currentPrompt.options;
    if (options != null) {
      found = options.filter((id) => selectedOptionIds.includes(id.id));
    }
  }
  const items1 = [found];
  const items2 = [found];
  const memo = react.useMemo(function() {
    let selectedRoleIds;
    if (null != found) {
      const obj = GuildOnboardingUtils;
      selectedRoleIds = obj.getSelectedRoleIds(tmp);
    } else {
      const _Set = Set;
      const self = this;
      const self2 = this;
      selectedRoleIds = new Set();
    }
    return selectedRoleIds;
  }, items1);
  const memo1 = react.useMemo(function() {
    let selectedChannelIds;
    if (null != found) {
      const obj = GuildOnboardingUtils;
      selectedChannelIds = obj.getSelectedChannelIds(tmp);
    } else {
      const _Set = Set;
      const self = this;
      const self2 = this;
      selectedChannelIds = new Set();
    }
    return selectedChannelIds;
  }, items2);
  const obj2 = { guild: stateFromStores, prompt: currentPrompt, selectedRoleIds: memo, selectedChannelIds: memo1, itemHook: formattedNameHighlight };
  ({ helpText, helpTextAdditional } = selectedOptionIds(found[28])(obj2));
  selectedOptionIds(found[28])(obj2);
  const tmp2Result = require("useToken");
  const token = tmp2Result.useToken(selectedOptionIds(tmp3[12]).colors.BACKGROUND_BASE_LOWER);
  const items3 = [, ];
  const obj4 = selectedOptionIds(found[17])(token);
  const alphaResult = obj4.alpha(0);
  items3[0] = alphaResult.hex();
  const obj6 = selectedOptionIds(found[17])(token);
  const alphaResult1 = obj6.alpha(1);
  items3[1] = alphaResult1.hex();
  const obj3 = { style: tmp.footer, children: items4 };
  const obj5 = { style: tmp.scrollContainerGradient, start: require("ConstantsIOS").VerticalGradient.START, end: require("ConstantsIOS").VerticalGradient.END, colors: items3, pointerEvents: "none" };
  const tmp21 = selectedOptionIds(found[25]);
  items4 = [closure_13(tmp21, obj5), ];
  let tmp20Result = null;
  const obj7 = { style: tmp.footerContent, children: items5 };
  if (tmp10) {
    const obj8 = { style: tmp.helpText, variant: "body-xs/medium", color: "text-default", children: intl2.string(require("intl").t.dA1dSf) };
    const Text = tmp2(tmp3[21]).Text;
    intl2 = tmp2(tmp3[22]).intl;
    tmp20Result = tmp20(Text, obj8);
  }
  items5 = [tmp20Result, , ];
  if ("" !== helpText) {
    const obj9 = { style: tmp.helpText, variant: "body-xs/medium", color: "text-default", children: items6 };
    items6 = [helpText, " ", helpTextAdditional];
    tmp18Result = tmp18(tmp2(tmp3[21]).Text, obj9);
  } else {
    tmp18Result = null;
  }
  items5[1] = tmp18Result;
  let str4 = "primary";
  const Button = tmp2(tmp3[23]).Button;
  if (tmp5) {
    str4 = "primary";
    if (!lastPrompt) {
      str4 = "secondary";
    }
  }
  items5[2] = closure_13(Button, { variant: str4, size: "md", grow: true, text: combined, onPress: handleOnPress, disabled: tmp10 });
  items4[1] = closure_14(closure_5, obj7);
  return closure_14(closure_5, obj3);
}
function formattedNameHighlight(children, arg1) {
  const obj = { variant: "body-xs/medium", color: "mobile-text-heading-primary", children };
  return map1(Text_Text.Text, obj, arg1);
}
function DropdownOption(option) {
  let emojiURL;
  let items1;
  let obj4;
  let str;
  let tmp9;
  option = option.option;
  let tmp = closure_16();
  const items = [EmojiStore];
  const obj = option(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    const emoji = option.emoji;
    let id;
    const tmp = option;
    if (emoji != null) {
      id = emoji.id;
    }
    let usableCustomEmojiById = null;
    if (null != id) {
      const emoji2 = tmp.emoji;
      let id1;
      const getUsableCustomEmojiById = EmojiStore.getUsableCustomEmojiById;
      if (emoji2 != null) {
        id1 = emoji2.id;
      }
      usableCustomEmojiById = getUsableCustomEmojiById(id1);
    }
    return usableCustomEmojiById;
  });
  const obj2 = { style: tmp.dropdownPill, children: items1 };
  const obj3 = { style: tmp.emojiContainer, children: closure_13(tmp9, obj4) };
  obj4 = { textEmojiStyle: tmp.optionTextEmoji, fastImageStyle: tmp.optionImageEmoji, src: emojiURL, name: str };
  emojiURL = undefined;
  const tmp2 = option;
  const tmp5 = closure_14;
  tmp9 = EmojiDefault;
  if (null != stateFromStores) {
    const obj5 = { id: null, animated: null, size: EMOJI_URL_BASE_SIZE };
    ({ id: obj6.id, animated: obj6.animated } = stateFromStores);
    const tmp8Result = AvatarUtilsDefault;
    emojiURL = tmp8Result.getEmojiURL(obj5);
  }
  let emoji = option.emoji;
  str = undefined;
  if (emoji != null) {
    str = emoji.name;
  }
  if (str == null) {
    str = "";
  }
  items1 = [closure_13(closure_5, obj3), ];
  const obj7 = { variant: "body-md/semibold", children: option.title };
  items1[1] = closure_13(tmp2(5762).Text, obj7);
  return tmp5(closure_5, obj2);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ View: hasOwnProperty, ScrollView: metroRequire } = react_native);
let closure_11 = GuildOnboardingConstants.GuildOnboardingModalStates;
const EMOJI_URL_BASE_SIZE = EmojiConstants.EMOJI_URL_BASE_SIZE;
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = Fragment);
let createStyles = createStyles_mod;
let obj = { flex: { flex: 1 }, container: obj2, scrollContainer: obj3, scrollContainerGradient: { position: "absolute", height: 48, width: "100%", left: 0, top: -48 }, promptHeader: { display: "flex", flexDirection: "row", alignItems: "center", marginBottom: 8 }, requiredSeparator: size, countText: {}, title: { marginBottom: 32 }, helpText: { marginTop: 8, marginBottom: 8, textAlign: "center" }, footer: obj4, footerText: { paddingHorizontal: 16, paddingBottom: 8, paddingTop: 8 }, footerContent: { width: "100%", paddingHorizontal: 16 }, optionTextEmoji: { fontSize: 18, lineHeight: 22, marginRight: 6 }, optionImageEmoji: { height: 22, width: 22, marginRight: 6 }, emojiContainer: { display: "flex", alignItems: "center" }, dropdownContainer: obj5, emptyDropdownText: { marginTop: 16 }, dropdownPill: obj6, dropdownIconContainer: { position: "absolute", right: 4, top: 8 }, dropdownIcon: { height: 32, width: 32 } };
obj2 = { display: "flex", flex: 1, flexGrow: 1, marginTop: NavigatorConstants.NAV_BAR_HEIGHT, marginBottom: 16, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
obj3 = { display: "flex", flexGrow: 1, justifyContent: "center", paddingHorizontal: 16, paddingTop: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
size = { flexShrink: 0, marginHorizontal: 8, color: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BORDER_SUBTLE, width: 4, height: 4, borderRadius: nativeDefault.radii.xs };
obj4 = { display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", bottom: 0, paddingBottom: 8, position: "absolute", width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
obj5 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, padding: 8, paddingRight: 32, minHeight: 48, display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", position: "relative" };
obj6 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, padding: 6, marginRight: 8, marginTop: 8, display: "flex", flexDirection: "row", alignItems: "center" };
let closure_16 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/guild_onboarding/native/GuildOnboardingPrompt.tsx");

export function RulesPrompt(guildId) {
  let _undefined;
  let c6;
  let closure_1;
  let constants;
  let intl2;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let paddingBottom;
  let stringResult;
  let tmp8;
  guildId = guildId.guildId;
  let stateFromStores;
  c6 = undefined;
  const tmp = closure_16();
  let tmp2 = guildId;
  let obj = guildId(stateFromStores[13]);
  importDefault = obj.useNavigation();
  let obj2 = guildId(stateFromStores[14]);
  let items = [MemberVerificationFormStore];
  stateFromStores = obj2.useStateFromStores(items, () => MemberVerificationFormStore.getRulesPrompt(guildId));
  let obj3 = guildId(stateFromStores[14]);
  const items1 = [GuildStore];
  _slicedToArray = obj3.useStateFromStores(items1, () => {
    const guild = GuildStore.getGuild(guildId);
    rulesChannelId = undefined;
    if (guild != null) {
      rulesChannelId = guild.rulesChannelId;
    }
    return rulesChannelId;
  });
  const bottom = require("useSafeAreaInsets")().bottom;
  const sum = 64 + bottom + 8;
  react = sum;
  const items2 = [MemberVerificationFormStore];
  const obj4 = guildId(stateFromStores[14]);
  let closure_5 = obj4.useStateFromStores(items2, () => MemberVerificationFormStore.get(guildId));
  [tmp8, c6] = _slicedToArray(react.useState(false), 2);
  const tmp7 = _slicedToArray(react.useState(false), 2);
  const ref = react.useRef(null);
  const obj5 = guildId(stateFromStores[16]);
  const token = obj5.useToken(require("native").colors.BACKGROUND_BASE_LOWER);
  const items3 = [, ];
  const obj6 = require("module_671")(token);
  const alphaResult = obj6.alpha(0);
  items3[0] = alphaResult.hex();
  const obj8 = require("module_671")(token);
  const alphaResult1 = obj8.alpha(1);
  items3[1] = alphaResult1.hex();
  let tmp12Result = null;
  const tmp5 = importDefault;
  if (null != stateFromStores) {
    const obj7 = { top: true, style: items4, children: items8 };
    items4 = [, ];
    ({ flex: arr5[0], container: arr5[1] } = tmp);
    const obj9 = { style: tmp.flex, children: items5 };
    const SafeAreaPaddingView = tmp2(tmp3[18]).SafeAreaPaddingView;
    const obj10 = {
      ref,
      contentContainerStyle: tmp.scrollContainer,
      data: [0],
      renderItem() {
          let obj2;
          let obj3;
          const obj = { style: obj2, children: map1(TermsFieldListDefault, obj3) };
          obj2 = { paddingBottom };
          obj3 = { rules: stateFromStores.values, rulesChannelId };
          return map1(hasOwnProperty, obj);
        },
      onEndReachedThreshold: 0,
      onEndReached() {
          return _undefined(true);
        },
      onLoad: function handleListLoad() {
          let layout;
          const current = ref.current;
          if (current != null) {
            layout = current.getLayout(0);
          }
          if (null != current) {
            if (null != layout) {
              const height = layout.height;
              const height2 = current.getWindowSize().height;
              const tmp2 = height > 0 && height2 > 0 && height <= height2;
              if (tmp2) {
                _undefined(true);
              }
            }
          }
        }
    };
    items5 = [closure_13(tmp2(tmp3[19]).FlashList, obj10), ];
    const obj11 = { style: items6, children: items7 };
    items6 = [, , ];
    ({ footer: arr7[0], footerContent: arr7[1] } = tmp);
    const obj12 = { paddingBottom: bottom };
    items6[2] = obj12;
    const obj13 = { style: tmp.footerText, variant: "body-xs/medium", children: stringResult };
    const Text = tmp2(tmp3[21]).Text;
    const intl = tmp2(tmp3[22]).intl;
    const string = intl.string;
    const t = tmp2(tmp3[22]).t;
    if (tmp8) {
      stringResult = string(t.arAe3I);
    } else {
      stringResult = string(t.D0CVAc);
    }
    items7 = [closure_13(Text, obj13), ];
    const obj14 = {
      variant: "primary",
      size: "md",
      grow: true,
      disabled: !tmp8,
      text: intl2.string(tmp2(stateFromStores[22]).t["0KL0ot"]),
      onPress: function handleOnPress() {
          let items;
          const tmp2 = null != stateFromStores && null != closure_5;
          if (tmp2) {
            const obj = { formFields: items };
            const submitVerificationForm = MemberVerificationActionCreatorsDefault.submitVerificationForm;
            MemberVerificationActionCreatorsDefault;
            const merged = Object.assign(closure_5);
            const obj2 = { response: true };
            const merged1 = Object.assign(tmp);
            items = [obj2];
            const result = submitVerificationForm(guildId, obj);
            closure_1.push(constants.COMPLETED);
          }
        }
    };
    const Button = tmp2(tmp3[23]).Button;
    intl2 = tmp2(tmp3[22]).intl;
    items7[1] = closure_13(Button, obj14);
    items5[1] = closure_14(closure_5, obj11);
    items8 = [tmp12(closure_5, obj9), ];
    const obj15 = { style: items9, start: tmp2(stateFromStores[26]).VerticalGradient.START, end: tmp2(stateFromStores[26]).VerticalGradient.END, colors: items3, pointerEvents: "none" };
    items9 = [tmp.scrollContainerGradient, ];
    const obj16 = { bottom: sum };
    items9[1] = obj16;
    const tmp5Result = tmp5(stateFromStores[25]);
    items8[1] = closure_13(tmp5Result, obj15);
    tmp12Result = tmp12(SafeAreaPaddingView, obj7);
  }
  return tmp12Result;
}
export function MultipleChoicePrompt(guildId) {
  let currentPromptIndex;
  let handleOnPress;
  let items2;
  let items3;
  let items4;
  let lastPrompt;
  let numberOfPrompts;
  let options;
  guildId = guildId.guildId;
  const currentPrompt = guildId.currentPrompt;
  const selectOption = guildId.selectOption;
  ({ lastPrompt, currentPromptIndex, numberOfPrompts, handleOnPress } = guildId);
  let tmp = closure_16();
  const bottom = currentPrompt(selectOption[15])().bottom;
  let obj = guildId(selectOption[14]);
  const items = [GuildOnboardingPromptsStore];
  const items1 = [guildId, currentPrompt];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    let onboardingResponsesForPrompt;
    if (null != currentPrompt) {
      onboardingResponsesForPrompt = GuildOnboardingPromptsStore.getOnboardingResponsesForPrompt(guildId, tmp.id);
    } else {
      onboardingResponsesForPrompt = [];
    }
    return onboardingResponsesForPrompt;
  }, items1);
  const obj3 = { contentContainerStyle: items2, children: items3 };
  items2 = [tmp.scrollContainer, ];
  const obj2 = { children: items4 };
  const obj4 = { paddingBottom: 64 + bottom + 48 + 48, position: "relative" };
  items2[1] = obj4;
  items3 = [closure_13(PromptHeader, { currentPrompt, numberOfPrompts, currentPromptIndex }), ];
  const obj5 = {
    children: options.map((option) => {
      let flag;
      guildId = option;
      let tmp = closure_1_13;
      const obj = {
        option,
        guildId,
        onSelect(arg0) {
          let flag = arg0;
          const id = currentPrompt.id;
          const id2 = option.id;
          const tmp = selectOption;
          if (arg0 == null) {
            flag = false;
          }
          return tmp(id, id2, flag);
        },
        selected: flag
      };
      const tmp2 = currentPrompt(selectOption[29]);
      flag = stateFromStoresArray.includes(option.id);
      if (flag == null) {
        flag = false;
      }
      return tmp(tmp2, obj, option.id);
    })
  };
  options = currentPrompt.options;
  items3[1] = closure_13(closure_5, obj5);
  items4 = [closure_14(closure_6, obj3), closure_13(PromptFooter, { guildId, currentPrompt, selectedOptionIds: stateFromStoresArray, handleOnPress, lastPrompt })];
  return closure_14(closure_15, obj2);
}
export function DropdownPrompt(guildId) {
  let currentPromptIndex;
  let handleOnPress;
  let items3;
  let items4;
  let items5;
  let items6;
  let lastPrompt;
  let numberOfPrompts;
  let obj9;
  let tmp2Result;
  guildId = guildId.guildId;
  const currentPrompt = guildId.currentPrompt;
  const selectOption = guildId.selectOption;
  ({ lastPrompt, currentPromptIndex, numberOfPrompts, handleOnPress } = guildId);
  let tmp = closure_16();
  const bottom = currentPrompt(selectOption[15])().bottom;
  let obj = guildId(selectOption[14]);
  const items = [GuildOnboardingPromptsStore];
  const items1 = [guildId, currentPrompt];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    let onboardingResponsesForPrompt;
    if (null != currentPrompt) {
      onboardingResponsesForPrompt = GuildOnboardingPromptsStore.getOnboardingResponsesForPrompt(guildId, tmp.id);
    } else {
      onboardingResponsesForPrompt = [];
    }
    return onboardingResponsesForPrompt;
  }, items1);
  let found;
  if (currentPrompt != null) {
    const options = currentPrompt.options;
    if (options != null) {
      found = options.filter((id) => stateFromStoresArray.includes(id.id));
    }
  }
  const items2 = [guildId, currentPrompt.id, selectOption];
  let obj2 = { contentContainerStyle: items3, children: items4 };
  items3 = [tmp.scrollContainer, ];
  const obj3 = { paddingBottom: 64 + bottom + 48 + 48, position: "relative" };
  items3[1] = obj3;
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = {
      guildId,
      promptId: currentPrompt.id,
      onSelect(id, arg1) {
        let flag = arg1;
        id = id.id;
        const id2 = id.id;
        const tmp = selectOption;
        if (arg1 == null) {
          flag = false;
        }
        return tmp(id, id2, flag);
      }
    };
    obj.openLazy(asyncRequire(7637, dependencyMap.paths), "DropdownOptions", obj2);
  }, items2);
  items4 = [closure_13(PromptHeader, { currentPrompt, numberOfPrompts, currentPromptIndex }), ];
  let tmp11Result = 0 === found.length;
  const obj4 = { style: tmp.dropdownContainer, onPress: callback, children: items5 };
  const PressableHighlight = tmp4(tmp3[35]).PressableHighlight;
  const tmp10 = closure_6;
  const tmp9 = closure_15;
  if (tmp11Result) {
    const obj5 = { style: tmp.emptyDropdownText, variant: "body-sm/normal", color: "text-muted", children: "No answers selected." };
    tmp11Result = tmp11(tmp4(tmp3[21]).Text, obj5);
  }
  const obj6 = { children: items6 };
  const obj7 = { children: closure_14(PressableHighlight, obj4) };
  items5 = [
    tmp11Result,
    found.map((option) => {
      const obj = { option };
      return closure_1_13(DropdownOption, obj, option.id);
    }),

  ];
  const obj8 = { style: tmp.dropdownIconContainer, children: closure_13(tmp2Result, obj9) };
  obj9 = { style: tmp.dropdownIcon, source: currentPrompt(selectOption[37]) };
  tmp2Result = currentPrompt(selectOption[36]);
  items5[2] = closure_13(closure_5, obj8);
  items4[1] = closure_13(closure_5, obj7);
  items6 = [closure_14(tmp10, obj2), closure_13(PromptFooter, { guildId, currentPrompt, selectedOptionIds: stateFromStoresArray, handleOnPress, lastPrompt })];
  return closure_14(tmp9, obj6);
}
