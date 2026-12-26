// Module ID: 13807
// Function ID: 13808
// Name: AutocompleteWrapper
// Dependencies: [32, 19, 17, 8479, 6283, 5980, 6324, 1071, 6895, 11529, 6896, 11701, 1395, 21, 6999, 7573, 11702, 5398, 1383, 575, 13808, 1503, 7518, 7108, 504, 5916, 5963, 13814, 13815, 5226, 7112, 11700, 13816, 11528, 6796, 11602, 13817, 8485, 12931, 2126, 8831, 1635, 11902, 13818, 5785, 9235, 9815, 9236, 13819, 13820, 10193, 6915, 13689, 8487, 1662, 13821, 13828, 5925, 1114, 7792, 8428, 13829, 13830, 2]

// Module 13807 (AutocompleteWrapper)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import EmojiConstants from "EmojiConstants" /* 1395 */;
import KeyboardTypes from "KeyboardTypes" /* 1635 */;
import Server from "Server" /* 2126 */;
import AppAnalyticsUtils from "AppAnalyticsUtils" /* 5785 */;
import utils_AutocompleteUtilsDefault from "utils/AutocompleteUtils" /* 6796 */;
import ApplicationCommandConstants from "ApplicationCommandConstants" /* 6895 */;
import GameAutocompleteUtils from "GameAutocompleteUtils" /* 6999 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7573 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8487 */;
import GameSearchSession from "GameSearchSession" /* 9235 */;
import PremiumUpsellUtilsDefault from "PremiumUpsellUtils" /* 10193 */;
import autocompleter_AutocompleteUtils from "autocompleter/AutocompleteUtils" /* 11528 */;
import AutocompleteOptions from "AutocompleteOptions" /* 11700 */;
import channel_text_area_ChannelAutocompleteConstants from "channel_text_area/ChannelAutocompleteConstants" /* 11701 */;
import TimestampSuggestionUtils from "TimestampSuggestionUtils" /* 11702 */;
import Autocomplete from "Autocomplete" /* 13808 */;
import ChannelAutocompleteAnalytics from "ChannelAutocompleteAnalytics" /* 13819 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationCommandStore from "ApplicationCommandStore" /* 8479 */;
import EmojiStore from "EmojiStore" /* 6283 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5980 */;
import StickersStore from "StickersStore" /* 6324 */;
import Constants from "Constants" /* 1071 */;
import ApplicationCommandsConstants from "ApplicationCommandsConstants" /* 11529 */;
import ChannelAutocompleteConstants from "ChannelAutocompleteConstants" /* 6896 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let keyExtractor;

let StyleSheet;
let closure_12;
let closure_14;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_23;
let closure_26;
let closure_27;
let closure_28;
let hasOwnProperty;
let map1;
let metroRequire;
let tmp;
let unpackModuleId;
const application_commands_ApplicationCommandUtils = tmp(13689);
function getItemKey(type, arg1) {
  type = type.type;
  if (unpackModuleId.USER === type) {
    const _HermesInternal12 = HermesInternal;
    return "" + type.type + ":" + type.user.id;
  } else if (unpackModuleId.ROLE === type) {
    const _HermesInternal11 = HermesInternal;
    return "" + type.type + ":" + type.id;
  } else if (unpackModuleId.GLOBAL === type) {
    const _HermesInternal10 = HermesInternal;
    return "" + type.type + ":" + type.test;
  } else if (unpackModuleId.CHANNEL === type) {
    const _HermesInternal9 = HermesInternal;
    return "" + type.type + ":" + type.channel.id;
  } else if (unpackModuleId.EMOJI === type) {
    const _HermesInternal8 = HermesInternal;
    return "" + type.type + ":" + type.url + ":" + type.name;
  } else if (unpackModuleId.STICKER === type) {
    const _HermesInternal7 = HermesInternal;
    return "" + type.type + ":" + type.sticker.id;
  } else if (unpackModuleId.SLASH === type) {
    const _HermesInternal6 = HermesInternal;
    return "" + type.type + ":" + type.section.id + ":" + type.command.id;
  } else if (unpackModuleId.CHOICE === type) {
    const _HermesInternal5 = HermesInternal;
    return "" + type.type + ":" + type.choice.name + ":" + type.choice.value;
  } else if (unpackModuleId.CHOICE_LOADING === type) {
    const _HermesInternal4 = HermesInternal;
    return "" + type.type + ":" + arg1;
  } else if (unpackModuleId.LABEL === type) {
    const _HermesInternal3 = HermesInternal;
    return "" + type.type + ":" + type.label;
  } else if (unpackModuleId.GAME_MENTION === type) {
    const _HermesInternal2 = HermesInternal;
    return "" + type.type + ":" + type.game.id;
  } else if (unpackModuleId.TIMESTAMP_MENTION === type) {
    const _HermesInternal = HermesInternal;
    return "" + type.type + ":" + type.mention.timestamp + ":" + type.mention.format;
  } else {
    return unpackModuleId.EMOJI_PREMIUM_UPSELL === type ? type.type : undefined;
  }
}
({ PixelRatio: hasOwnProperty, View: metroRequire, StyleSheet } = react_native);
({ AutoCompleteResultTypes: unpackModuleId, WHITESPACE_RE: closure_12, AnalyticEvents: map1, UpsellTypes: closure_14 } = Constants);
const BOOLEAN_CHOICES = ApplicationCommandConstants.BOOLEAN_CHOICES;
({ AUTOCOMPLETE_EMOJI_ROW_HEIGHT: closure_16, AUTOCOMPLETE_ROW_HEIGHT: closure_17 } = ApplicationCommandsConstants);
({ MENTION_SENTINEL: closure_18, CHANNEL_SENTINEL: closure_19, EMOJI_SENTINEL: closure_20, COMMAND_SENTINEL: closure_21, GAME_MENTION_INPUT_PREFIX: closure_22, TIMESTAMP_MENTION_INPUT_PREFIX: closure_23 } = ChannelAutocompleteConstants);
const AutocompleteTypes = channel_text_area_ChannelAutocompleteConstants.AutocompleteTypes;
const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
({ jsx: closure_26, Fragment: closure_27, jsxs: closure_28 } = Fragment);
let c29 = "body-sm/semibold";
const hairlineWidth = StyleSheet.hairlineWidth;
let c31 = 200;
let closure_32 = { allowSpaces: true, maxQueryLength: 64 };
let obj = { allowSpaces: true, maxQueryLength: GameAutocompleteUtils.GAME_AUTOCOMPLETE_MAX_QUERY_LENGTH };
let closure_34 = createStyles.createStyles((borderRadius, borderWidth, borderTopWidth, marginHorizontal, marginBottom) => {
  let str;
  obj = { autocompletePositionRelative: { position: "relative" }, autocompleteWrapper: { position: str, marginHorizontal, marginBottom }, autocompleteContainer: { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, borderRadius, borderWidth, borderTopWidth, borderColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BORDER, overflow: "hidden" }, autocomplete: { flexGrow: 0, flexShrink: 1, backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND }, applicationCommands: { flexGrow: 1 }, resultsList: { flexGrow: 1 }, sectionDivider: { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BORDER, marginLeft: -16 }, sectionTitle: { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, paddingLeft: 12, marginVertical: 12, justifyContent: "center" }, stickersAutocompleteList: { marginBottom: 12, height: Autocomplete.AUTOCOMPLETE_STICKER_NODE_SIZE, flexShrink: 0 }, stickersAutocompleteContent: { paddingLeft: 12 - Autocomplete.AUTOCOMPLETE_STICKER_NODE_MARGIN } };
  str = "absolute";
  const obj2 = PlatformUtils;
  if (obj2.isAndroid()) {
    str = "relative";
  }
  ({ backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, borderRadius, borderWidth, borderTopWidth, borderColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BORDER, overflow: "hidden" });
  ({ flexGrow: 0, flexShrink: 1, backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND });
  ({ backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BORDER, marginLeft: -16 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, paddingLeft: 12, marginVertical: 12, justifyContent: "center" });
  ({ marginBottom: 12, height: Autocomplete.AUTOCOMPLETE_STICKER_NODE_SIZE, flexShrink: 0 });
  ({ paddingLeft: 12 - Autocomplete.AUTOCOMPLETE_STICKER_NODE_MARGIN });
  return obj;
});
let closure_36 = { resultsType: null, resultsQuery: null, resultCount: 0, stickerResults: [], nonStickerResults: [], hasStickerResults: false, hasNonStickerResults: false };
class ACWrapper {
  constructor(analyticsLocations) {
    let Text;
    let Text2;
    let _undefined;
    let _undefined2;
    let _undefined3;
    let activeSection;
    let c25;
    let c42;
    let c43;
    let canOnlyUseTextCommands;
    let closure_35;
    let format;
    let intl;
    let items30;
    let items31;
    let items33;
    let items34;
    let items35;
    let items36;
    let items38;
    let items39;
    let items40;
    let ksAVYt;
    let mentionInputErrorLocations;
    let num3;
    let obj15;
    let obj16;
    let obj21;
    let obj22;
    let obj25;
    let obj27;
    let obj31;
    let ref;
    let resultsQuery;
    let resultsType;
    let screenIndex;
    let str;
    let tmp103Result4;
    let tmp22;
    let tmp38;
    let tmp46;
    let tmp4Result3;
    let tmp4Result4;
    const f108505 = (arg0) => {
      closure_0 = arg0;
      if (arg0 > 0) {
        let tmp = commandsDisabled;
        let closure_1 = 1.5 / commandsDisabled.get();
        closure_0((arg0) => {
          let tmp = arg0;
          if (null == arg0) {
            tmp = closure_0;
          } else {
            const _Math = Math;
          }
          return tmp;
        });
      }
    };
    analyticsLocations = analyticsLocations.analyticsLocations;
    const channel = analyticsLocations.channel;
    let canMentionEveryone = analyticsLocations.canMentionEveryone;
    const keyboardType = analyticsLocations.keyboardType;
    const onChangeAutoCompleteVisibility = analyticsLocations.onChangeAutoCompleteVisibility;
    const commandsDisabled = analyticsLocations.commandsDisabled;
    const chatInputRef = analyticsLocations.chatInputRef;
    let optionStates;
    c25 = undefined;
    let setting1;
    let anchor2;
    let setData;
    c42 = undefined;
    c43 = undefined;
    let first5;
    let closure_45;
    let closure_46;
    let callback1;
    let callback2;
    let memo2;
    let ref3;
    let ref4;
    let current;
    let diff1;
    let memo4;
    let first6;
    let closure_57;
    let closure_58;
    let token5;
    let callback3;
    let callback5;
    let first7;
    let closure_63;
    let ref1;
    let closure_66;
    let tmp = analyticsLocations;
    let tmp2 = canMentionEveryone;
    ({ canOnlyUseTextCommands, screenIndex, ref } = analyticsLocations);
    obj = analyticsLocations(canMentionEveryone[24]);
    let items = [optionStates];
    const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
      obj = { optionStates: ApplicationCommandStore.getOptionStates(channel.id), activeOption: ApplicationCommandStore.getActiveOption(channel.id), activeCommand: ApplicationCommandStore.getActiveCommand(channel.id), activeSection: ApplicationCommandStore.getActiveCommandSection(channel.id), mentionInputErrorLocations: ApplicationCommandStore.getMentionInputErrorLocations(channel.id) };
      return obj;
    });
    optionStates = stateFromStoresObject.optionStates;
    const activeOption = stateFromStoresObject.activeOption;
    const activeCommand = stateFromStoresObject.activeCommand;
    ({ mentionInputErrorLocations, activeSection } = stateFromStoresObject);
    let obj2 = analyticsLocations(canMentionEveryone[25]);
    let tmp4 = channel;
    const token = obj2.useToken(channel(canMentionEveryone[19]).modules.mobile.TABLE_ROW_HEIGHT);
    let obj3 = analyticsLocations(canMentionEveryone[26]);
    let tmp6 = setting1;
    const scaledTextLineHeight = obj3.useScaledTextLineHeight(setting1);
    let tmp8 = channel(canMentionEveryone[27])();
    let obj4 = analyticsLocations(canMentionEveryone[28]);
    let timestampSearchHeaderHeight = obj4.useTimestampSearchHeaderHeight();
    const IncludeStickersInAutocomplete = analyticsLocations(canMentionEveryone[29]).IncludeStickersInAutocomplete;
    const setting = IncludeStickersInAutocomplete.getSetting();
    let obj5 = onChangeAutoCompleteVisibility;
    const tmp12 = keyboardType(onChangeAutoCompleteVisibility.useState(setData), 2);
    const first = tmp12[0];
    const resultCount = first.resultCount;
    const stickerResults = first.stickerResults;
    const nonStickerResults = first.nonStickerResults;
    let hasStickerResults = first.hasStickerResults;
    let hasNonStickerResults = first.hasNonStickerResults;
    let closure_18 = tmp12[1];
    ({ resultsType, resultsQuery } = first);
    let obj6 = analyticsLocations(canMentionEveryone[24]);
    let items1 = [activeOption];
    const stateFromStores = obj6.useStateFromStores(items1, () => activeOption.loadState);
    let obj7 = analyticsLocations(canMentionEveryone[24]);
    const items2 = [token];
    const stateFromStores1 = obj7.useStateFromStores(items2, () => token.loadState);
    const context = onChangeAutoCompleteVisibility.useContext(analyticsLocations(canMentionEveryone[30]).RedesignCompatContext);
    const items3 = [channel, setting];
    const memo = onChangeAutoCompleteVisibility.useMemo(() => {
      obj = AutocompleteOptions;
      return obj.getAutocompleteOptions(channel, true, setting);
    }, items3);
    let tmp18 = keyboardType(onChangeAutoCompleteVisibility.useState({ focused: false, text: "", selectionStart: 0, selectionEnd: 0 }), 2);
    const first1 = tmp18[0];
    let focused = first1.focused;
    let text = first1.text;
    let c22 = text;
    const selectionStart = first1.selectionStart;
    let selectionEnd = first1.selectionEnd;
    const tmp20 = tmp18[1];
    [tmp22, c25] = keyboardType(onChangeAutoCompleteVisibility.useState(0), 2);
    const tmp21 = keyboardType(onChangeAutoCompleteVisibility.useState(0), 2);
    ref = onChangeAutoCompleteVisibility.useRef(0);
    let ref2 = onChangeAutoCompleteVisibility.useRef(false);
    const setChatInputHeight = onChangeAutoCompleteVisibility.useCallback((current) => {
      ref.current = current;
      if (ref2.current) {
        _undefined(current);
      }
    }, []);
    const IncludeGameMentionsInAutocomplete = analyticsLocations(canMentionEveryone[29]).IncludeGameMentionsInAutocomplete;
    setting1 = IncludeGameMentionsInAutocomplete.getSetting();
    const tmp25 = channel(canMentionEveryone[32])(text, selectionEnd, setting1, c22, anchor2);
    const anchor = tmp25.anchor;
    const beginSearch = tmp25.beginSearch;
    let tmp26 = channel(canMentionEveryone[32])(text, selectionEnd, true, selectionStart, beginSearch);
    anchor2 = tmp26.anchor;
    const beginSearch2 = tmp26.beginSearch;
    keyExtractor = onChangeAutoCompleteVisibility.useRef({ text: "", selectionEnd: 0 });
    const items4 = [activeOption, beginSearch, beginSearch2, chatInputRef, setting1, anchor, anchor2, selectionEnd, selectionStart, text];
    const effect = onChangeAutoCompleteVisibility.useEffect(() => {
      text = closure_35.current.text;
      selectionEnd = closure_35.current.selectionEnd;
      closure_35.current.text = text;
      closure_35.current.selectionEnd = selectionEnd;
      if (text.length >= 6) {
        if (null == activeOption) {
          if (selectionStart === selectionEnd) {
            if (" " === text[selectionEnd - 1]) {
              const obj3 = autocompleter_AutocompleteUtils;
              const result = obj3.findAutoInsertOnSpaceToken(tmp, tmp2, closure_18);
              if (null != result) {
                const obj4 = utils_AutocompleteUtilsDefault;
                const result1 = obj4.findAutoInsertOnSpaceMentionInlineAutocompleteType(result.trigger);
                if ("gameMentionInput" === result1) {
                  const tmp15 = setting1;
                  if (tmp15) {
                    if (null == anchor) {
                      const tmp32Result = autocompleter_AutocompleteUtils;
                      if (tmp32Result.isSpaceJustTypedAtCaret(text, selectionEnd, text, selectionEnd)) {
                        const current2 = chatInputRef.current;
                        current2.insertText(authStore5, result.tokenStart, false, undefined, selectionEnd);
                        beginSearch(result.tokenStart);
                      }
                    }
                  }
                } else if ("timestampMentionInput" === result1) {
                  if (null == anchor2) {
                    const tmp32Result2 = autocompleter_AutocompleteUtils;
                    if (tmp32Result2.isSpaceJustTypedAtCaret(text, selectionEnd, text, selectionEnd)) {
                      current = chatInputRef.current;
                      current.insertText(sidebars, result.tokenStart, false, undefined, selectionEnd);
                      beginSearch2(result.tokenStart);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }, items4);
    const effect1 = onChangeAutoCompleteVisibility.useEffect(() => {
      let c0 = false;
      let result = activeCommand.addConditionalChangeListener(() => {
        let tmp = !c0;
        if (tmp) {
          let flag;
          if (activeCommand.isConnected()) {
            obj = analyticsLocations(canMentionEveryone[35]);
            const result = obj.initiateEmojiInteraction(c25.AutocompleteWrapperShown);
            flag = false;
          }
          tmp = flag;
        }
        return tmp;
      });
      return () => {
        c0 = true;
      };
    }, []);
    setData = channel(canMentionEveryone[36])(tmp20, 16).setData;
    const items5 = [setData, setChatInputHeight];
    const imperativeHandle = onChangeAutoCompleteVisibility.useImperativeHandle(ref, () => ({ setChatInputHeight, setData }), items5);
    const items6 = [selectionStart, selectionEnd, text, activeCommand, optionStates, activeOption, canMentionEveryone, commandsDisabled, memo, stateFromStores, stateFromStores1, setting1, anchor, anchor2];
    const memo1 = onChangeAutoCompleteVisibility.useMemo(() => {
      let obj10;
      let obj12;
      let obj14;
      let obj8;
      let str6;
      let tmp50;
      let tmp51;
      let tmp52;
      let tmp = selectionStart;
      canMentionEveryone = selectionStart;
      if (null != text) {
        if (0 !== text.trim().length) {
          let applicationCommandOptionQueryOptions;
          let prefix;
          let tmp8;
          let tmp9;
          if (null != activeOption) {
            let tmp4 = canMentionEveryone;
            const obj2 = analyticsLocations(canMentionEveryone[37]);
            applicationCommandOptionQueryOptions = obj2.getApplicationCommandOptionQueryOptions(tmp82);
          } else {
            applicationCommandOptionQueryOptions = { canMentionEveryone, canMentionHere: canMentionEveryone, canMentionChannels: true, canMentionUsers: true, canMentionRoles: true, canMentionAnyGuildUser: false, canMentionNonMentionableRoles: false, canMentionOtherGlobals: true };
            const tmp2 = canMentionEveryone;
          }
          let tmp5;
          if (null != activeOption) {
            let tmp6 = optionStates;
            tmp5 = optionStates[tmp82.name];
          }
          if (null != activeCommand) {
            if (null != activeOption) {
              if (null != tmp5) {
                let num = tmp5.location;
                if (num == null) {
                  num = 0;
                }
                let num2 = tmp5.length;
                if (num2 == null) {
                  num2 = 0;
                }
                const sum = num + num2;
                let substr;
                if (tmp >= sum) {
                  const substring = str.substring;
                  const obj3 = analyticsLocations(canMentionEveryone[38]);
                  substr = substring(sum, obj3.getCommandOptionValueEnd(str, sum, tmp7));
                }
                query = substr;
                if (null == activeOption.choices) {
                  let CHOICES;
                  let choices;
                  let flag;
                  let str2;
                  let channelTypes;
                  if (!activeOption.autocomplete) {
                    const type = tmp82.type;
                    if (analyticsLocations(canMentionEveryone[39]).ApplicationCommandOptionType.BOOLEAN === type) {
                      prefix = "";
                      CHOICES = selectionEnd.CHOICES;
                      choices = nonStickerResults;
                      flag = true;
                      str2 = "";
                    } else if (analyticsLocations(canMentionEveryone[39]).ApplicationCommandOptionType.CHANNEL === type) {
                      prefix = context;
                      CHOICES = selectionEnd.CHANNELS;
                      channelTypes = tmp82.channelTypes;
                      flag = true;
                      str2 = context;
                    } else {
                      if (analyticsLocations(canMentionEveryone[39]).ApplicationCommandOptionType.ROLE !== type) {
                        if (analyticsLocations(canMentionEveryone[39]).ApplicationCommandOptionType.USER !== type) {
                          flag = false;
                        }
                      }
                      prefix = closure_18;
                      CHOICES = selectionEnd.MENTIONS;
                      flag = true;
                      str2 = closure_18;
                    }
                  }
                  tmp8 = substr;
                  tmp9 = CHOICES;
                  if (flag) {
                    let tmp75 = substr;
                    const startsWithResult = null != str2 && "" !== str2 && null != substr && substr.startsWith(str2);
                    if (startsWithResult) {
                      let str8 = "";
                      if (substr.length > str2.length) {
                        str8 = substr.substring(str2.length);
                      }
                      query = str8;
                      tmp75 = str8;
                    }
                    const optionValues = {};
                    const _Object2 = Object;
                    const entries = Object.entries(optionStates);
                    const item = entries.forEach((item) => {
                      let tmp;
                      let tmp2;
                      [tmp, tmp2] = item;
                      if (null != tmp2.optionValue) {
                        obj[tmp] = tmp2.optionValue;
                      }
                    });
                    const obj7 = { query: tmp75, autocompleteType: CHOICES, autocompleteSelectionStart: num + num2, queryOptions: obj8, showOptionValuesPicker: flag };
                    obj8 = { activeCommand, optionValues, isActiveApplicationCommand: flag, option: activeOption, choices, channelTypes };
                    const merged = Object.assign(applicationCommandOptionQueryOptions);
                    return obj7;
                  }
                }
                prefix = "";
                CHOICES = selectionEnd.CHOICES;
                choices = tmp82.choices;
                flag = true;
                str2 = "";
              }
            }
          }
          const tmp26 = setting1;
          if (tmp26) {
            if (null != anchor) {
              const obj9 = { query: str6.toLowerCase(), autocompleteType: selectionEnd.GAME_MENTIONS, autocompleteSelectionStart: anchor, queryOptions: obj10 };
              obj10 = {};
              str6 = text.slice(anchor + text.length, selectionEnd);
              const merged1 = Object.assign(applicationCommandOptionQueryOptions);
              return obj9;
            }
          }
          if (null != anchor2) {
            if (null == activeCommand) {
              const obj11 = { query: text.slice(anchor2 + selectionStart.length, selectionEnd), autocompleteType: selectionEnd.TIMESTAMPS, autocompleteSelectionStart: anchor2, queryOptions: obj12 };
              obj12 = {};
              const merged2 = Object.assign(applicationCommandOptionQueryOptions);
              return obj11;
            }
          }
          let sum1 = null;
          if (null != tmp5) {
            let num3 = tmp5.location;
            if (num3 == null) {
              num3 = 0;
            }
            let num4 = tmp5.length;
            if (num4 == null) {
              num4 = 0;
            }
            sum1 = num3 + num4;
          }
          while (true) {
            let found;
            let obj4 = analyticsLocations(canMentionEveryone[40]);
            let arr = text;
            let tmp36 = tmp8;
            let num5 = sum1;
            let result = obj4.isAutocompleteSeparatingBoundary(text, tmp);
            if (tmp31) {
              num5 = 0;
            }
            if (tmp === num5) {
              let substr1 = arr.slice(tmp, selectionEnd);
              let obj5 = analyticsLocations(canMentionEveryone[33]);
              prefix = obj5.getPrefix(substr1);
              let obj6 = analyticsLocations(canMentionEveryone[33]);
              query = obj6.getQuery(substr1);
              if (null != query) {
                if (prefix !== focused) {
                  tmp36 = query;
                  found = tmp9;
                }
              }
              let _Object = Object;
              let keys = Object.keys(memo);
              found = keys.find((item) => {
                let tmp = item !== AutocompleteTypes.SLASHES && item !== AutocompleteTypes.SLASHES_DISCOVERY;
                obj = memo[item];
                if (!tmp) {
                  tmp = null == activeCommand && !commandsDisabled;
                  const tmp4 = null == activeCommand && !commandsDisabled;
                }
                if (tmp) {
                  let matchesResult = undefined !== prefix;
                  const tmp6 = prefix;
                  if (matchesResult) {
                    matchesResult = undefined !== query;
                  }
                  if (matchesResult) {
                    matchesResult = obj.matches(tmp6, query, canMentionEveryone);
                  }
                  tmp = matchesResult;
                }
                return tmp;
              });
              tmp36 = query;
              tmp50 = tmp;
              tmp51 = query;
              tmp52 = found;
              if (null != found) {
                break;
              }
            } else {
              found = tmp9;
            }
            let diff = tmp - 1;
            canMentionEveryone = diff;
            let num6 = sum1;
            if (tmp31) {
              num6 = 0;
            }
            tmp = diff;
            tmp8 = tmp36;
            tmp9 = found;
            tmp51 = tmp36;
            tmp52 = found;
            tmp50 = diff;
            if (diff < num6) {
              break;
            }
          }
          let tmp55 = tmp51;
          if (tmp52 === selectionEnd.SLASHES) {
            let str5 = tmp51;
            const getTextBeforeFirstOption = analyticsLocations(canMentionEveryone[38]).getTextBeforeFirstOption;
            analyticsLocations(canMentionEveryone[38]);
            if (tmp51 == null) {
              str5 = "";
            }
            text = getTextBeforeFirstOption(str5).text;
            query = text;
            tmp55 = text;
          }
          const obj13 = { query: tmp55, autocompleteType: tmp52, autocompleteSelectionStart: tmp50, queryOptions: obj14 };
          obj14 = {};
          const merged3 = Object.assign(applicationCommandOptionQueryOptions);
          return obj13;
        }
      }
      return { query: null, autocompleteType: null, autocompleteSelectionStart: null };
    }, items6);
    const autocompleteType = memo1.autocompleteType;
    let query = memo1.query;
    const queryOptions = memo1.queryOptions;
    const autocompleteSelectionStart = memo1.autocompleteSelectionStart;
    const showOptionValuesPicker = memo1.showOptionValuesPicker;
    const tmp31 = keyboardType(onChangeAutoCompleteVisibility.useState(null), 2);
    let tmp33 = tmp31[1];
    let closure_0 = tmp33;
    const first2 = tmp31[0];
    const tmp34 = keyboardType(onChangeAutoCompleteVisibility.useState(autocompleteType), 2);
    if (tmp34[0] !== autocompleteType) {
      let tmp35 = tmp34[1](autocompleteType);
      tmp33(null);
    }
    const items7 = [first2, obj5.useCallback(f108505, [])];
    [tmp38, c42] = keyboardType(items7, 2);
    keyboardType(items7, 2);
    const tmp11Result9 = keyboardType(obj5.useState(null), 2);
    let tmp41 = tmp11Result9[1];
    closure_0 = tmp41;
    const first3 = tmp11Result9[0];
    const tmp11Result10 = keyboardType(obj5.useState(autocompleteType), 2);
    if (tmp11Result10[0] !== autocompleteType) {
      tmp11Result10[1](autocompleteType);
      tmp41(null);
    }
    const items8 = [first3, obj5.useCallback(f108505, [])];
    [tmp46, c43] = keyboardType(items8, 2);
    keyboardType(items8, 2);
    const tmp11Result12 = keyboardType(obj5.useState(null), 2);
    let tmp49 = tmp11Result12[1];
    closure_0 = tmp49;
    const first4 = tmp11Result12[0];
    const tmp11Result13 = keyboardType(obj5.useState(autocompleteType), 2);
    if (tmp11Result13[0] !== autocompleteType) {
      let tmp51 = tmp11Result13[1](autocompleteType);
      tmp49(null);
    }
    const items9 = [first4, obj5.useCallback(f108505, [])];
    const tmp11Result14 = keyboardType(items9, 2);
    first5 = tmp11Result14[0];
    closure_45 = tmp11Result14[1];
    closure_46 = tmp38;
    timestampSearchHeaderHeight = tmp46;
    const items10 = [anchor2];
    const effect2 = obj5.useEffect(() => {
      if (null != anchor2) {
        obj = RunAfterInteractionsUtils;
        obj.runAfterInteractions(TimestampSuggestionUtils.preloadTimestampParser);
      }
    }, items10);
    const items11 = [autocompleteType, query, queryOptions, memo];
    callback1 = obj5.useCallback((arg0) => {
      if (null != autocompleteType) {
        if (null != query) {
          obj = memo[autocompleteType];
          const queryResultsResult = obj.queryResults(query, queryOptions, arg0);
          const items = [];
          const items1 = [];
          const item = queryResultsResult.forEach((type) => {
            if (type.type === constants.STICKER) {
              items.push(type);
            } else {
              items1.push(type);
            }
          });
          const obj2 = { resultsType: autocompleteType, resultsQuery: query, resultCount: queryResultsResult.length, stickerResults: items, nonStickerResults: items1, hasStickerResults: items.length > 0, hasNonStickerResults: items1.length > 0 };
          closure_18(obj2);
        }
      }
      closure_18(closure_36);
    }, items11);
    const items12 = [autocompleteType, callback1, memo];
    const effect3 = obj5.useEffect(function() {
      let tmp2 = null;
      if (null != autocompleteType) {
        let stores;
        if (memo != null) {
          stores = memo[tmp].stores;
        }
        tmp2 = stores;
      }
      if (null != tmp2) {
        const self = this;
        const self2 = this;
        const batchedStoreListener = new analyticsLocations(canMentionEveryone[24]).BatchedStoreListener(tmp2, () => callback1(false));
        batchedStoreListener.attach("AutocompleteWrapper");
        return () => batchedStoreListener.detach();
      }
    }, items12);
    const items13 = [callback1];
    const effect4 = obj5.useEffect(() => {
      callback1(true);
    }, items13);
    const items14 = [stickerResults, nonStickerResults];
    callback2 = obj5.useCallback(() => {
      obj = { numStickerResults: stickerResults.length, numEmojiResults: nonStickerResults.filter((type) => type.type === constants.EMOJI).length };
      return obj;
    }, items14);
    const items15 = [autocompleteType, focused, keyboardType, resultCount];
    memo2 = obj5.useMemo(() => {
      let tmp = resultCount > 0;
      if (!tmp) {
        tmp = autocompleteType === AutocompleteTypes.SLASHES || tmp2 === AutocompleteTypes.SLASHES_DISCOVERY;
      }
      if (!tmp) {
        tmp = autocompleteType === AutocompleteTypes.GAME_MENTIONS;
      }
      if (!tmp) {
        tmp = autocompleteType === AutocompleteTypes.TIMESTAMPS;
      }
      let tmp9 = focused;
      const SYSTEM = KeyboardTypes.KeyboardTypes.SYSTEM;
      const tmp8 = keyboardType;
      if (focused) {
        tmp9 = tmp;
      }
      if (tmp9) {
        tmp9 = tmp8 === SYSTEM;
      }
      return tmp9;
    }, items15);
    const items16 = [autocompleteType, memo2, nonStickerResults];
    const memo3 = obj5.useMemo(() => {
      let flatMapResult = null;
      if (memo2) {
        flatMapResult = null;
        if (autocompleteType === AutocompleteTypes.MENTIONS) {
          flatMapResult = nonStickerResults.flatMap((type) => {
            let items1;
            if (type.type === constants.USER) {
              const items = [type.user.id];
              items1 = items;
            } else {
              items1 = [];
            }
            return items1;
          });
        }
      }
      return flatMapResult;
    }, items16);
    tmp4(tmp2[42])(channel.guild_id, memo3);
    if (focused) {
      focused = keyboardType === tmp(tmp2[41]).KeyboardTypes.SYSTEM;
    }
    if (focused) {
      focused = autocompleteType === selectionEnd.MENTIONS;
    }
    let tmp65 = null;
    if (resultsType === selectionEnd.MENTIONS) {
      tmp65 = null;
      if (resultsQuery === query) {
        let tmp66 = query;
        if (query == null) {
          tmp66 = null;
        }
        tmp65 = tmp66;
      }
    }
    tmp4(tmp2[43])(focused, tmp65, resultCount);
    ref3 = obj5.useRef(false);
    const items17 = [autocompleteType, activeCommand];
    const effect5 = obj5.useEffect(() => {
      let tmp4 = autocompleteType === AutocompleteTypes.SLASHES;
      if (ref3.current) {
        if (!tmp4) {
          tmp4 = tmp2 === tmp3.SLASHES_DISCOVERY;
        }
        if (!tmp4) {
          tmp4 = null != activeCommand;
        }
        ref3.current = tmp4;
      } else {
        const tmp5 = tmp4 || tmp2 === tmp3.SLASHES_DISCOVERY || null != activeCommand;
        ref3.current = tmp5;
        if (ref3.current) {
          obj = AppAnalyticsUtils;
          obj.trackWithMetadata(map1.APPLICATION_COMMAND_TOP_OF_FUNNEL, { location: "slash_ui" });
        }
      }
    }, items17);
    const items18 = [autocompleteType];
    const effect6 = obj5.useEffect(() => autocompleteType === AutocompleteTypes.GAME_MENTIONS ? (() => {
      const getGameSearchSession = analyticsLocations(canMentionEveryone[45]).getGameSearchSession;
      analyticsLocations(canMentionEveryone[45]);
      const gameSearchSession = getGameSearchSession(analyticsLocations(canMentionEveryone[46]).GameSearchSurface.CHAT_MENTION, analyticsLocations(canMentionEveryone[47]).GameSearchFilterGroup.DEFAULT);
      return gameSearchSession.end();
    }) : undefined, items18);
    ref4 = obj5.useRef(null);
    const items19 = [onChangeAutoCompleteVisibility, activeCommand, memo2, autocompleteType, channel, callback2, setting1];
    const effect7 = obj5.useEffect(() => {
      let tmp18;
      if (onChangeAutoCompleteVisibility != null) {
        tmp4(memo2 || null != activeCommand);
      }
      if (memo2 || null != activeCommand) {
        let str = autocompleteType;
        const id = channel.id;
        const tmp7 = channel;
        if (autocompleteType == null) {
          str = "";
        }
        const _HermesInternal = HermesInternal;
        const combined = "" + id + ":" + str;
        if (ref4.current !== combined) {
          ref4.current = combined;
          obj = { gameMentionsAvailable: tmp18 };
          const iOSTrackAutocompleteOpen = ChannelAutocompleteAnalytics.iOSTrackAutocompleteOpen;
          ChannelAutocompleteAnalytics;
          const merged = Object.assign(callback2());
          tmp18 = undefined;
          if (autocompleteType === AutocompleteTypes.MENTIONS) {
            tmp18 = setting1;
          }
          const result = iOSTrackAutocompleteOpen(tmp8, tmp7, obj);
        }
      } else {
        ref4.current = null;
      }
    }, items19);
    current = tmp71;
    const items20 = [tmp71];
    const layoutEffect = obj5.useLayoutEffect(() => {
      ref2.current = current;
      if (current) {
        _undefined(ref.current);
      }
    }, items20);
    const tmp73 = tmp4(tmp2[21])({ ignoreKeyboard: true });
    const insets = tmp4(tmp2[22])({ includeKeyboardHeight: true }).insets;
    let diff = tmp73.height - insets.top - insets.bottom;
    diff1 = diff - tmp(tmp2[23]).NAV_BAR_HEIGHT - tmp22;
    const items21 = [autocompleteType, stickerResults.length, diff1, scaledTextLineHeight, tmp38, tmp46];
    memo4 = obj5.useMemo(() => {
      let sum2;
      const sum = scaledTextLineHeight + 24;
      const sum1 = c31 + sum;
      if (stickerResults.length > 0) {
        sum2 = sum1 + sum + Autocomplete.AUTOCOMPLETE_STICKER_NODE_SIZE + 12 + hairlineWidth;
      } else {
        sum2 = sum1;
        if (autocompleteType !== AutocompleteTypes.EMOJIS_AND_STICKERS) {
          let sum3;
          if (autocompleteType === AutocompleteTypes.GAME_MENTIONS) {
            sum3 = tmp2 + closure_46;
          } else if (autocompleteType === AutocompleteTypes.TIMESTAMPS) {
            sum3 = tmp2 + timestampSearchHeaderHeight;
          } else {
            sum3 = tmp2;
          }
          sum2 = sum3;
        }
      }
      return Math.min(diff1, sum2);
    }, items21);
    const tmp11Result15 = keyboardType(obj5.useState(null), 2);
    first6 = tmp11Result15[0];
    closure_57 = tmp79;
    const items22 = [resultCount, autocompleteType, memo2, hasStickerResults, hasNonStickerResults, nonStickerResults.length, memo4, first6, tmp46, context, token, scaledTextLineHeight, tmp38, first5];
    const memo5 = obj5.useMemo(() => {
      let num2;
      if (autocompleteType === AutocompleteTypes.EMOJIS_AND_STICKERS) {
        let tmp13 = token;
        let num7 = 0;
        if (0 !== nonStickerResults.length) {
          if (!context) {
            tmp13 = tmp === tmp2.EMOJIS_AND_STICKERS ? authStore3 : authStore4;
          }
          num7 = length * tmp13 + (length - 1) * hairlineWidth;
        }
        let sum = num7;
        if (hasNonStickerResults) {
          sum = num7 + (scaledTextLineHeight + 24);
        }
        let tmp18 = hasStickerResults;
        let sum2 = sum;
        if (hasStickerResults) {
          const sum1 = scaledTextLineHeight + 24;
          sum2 = sum + (sum1 + Autocomplete.AUTOCOMPLETE_STICKER_NODE_SIZE + 12);
        }
        if (tmp18) {
          tmp18 = tmp15;
        }
        let sum3 = sum2;
        if (tmp18) {
          sum3 = sum2 + hairlineWidth;
        }
        num2 = sum3;
      } else {
        const tmp3 = autocompleteType === AutocompleteTypes.SLASHES || autocompleteType === AutocompleteTypes.SLASHES_DISCOVERY;
        if (tmp3) {
          let num6 = first6;
          if (first6 == null) {
            num6 = 0;
          }
          num2 = num6;
        } else {
          num2 = 0;
          if (null != autocompleteType) {
            let sum4;
            let num3 = 0;
            if (resultCount > 0) {
              let tmp6 = first5;
              if (first5 == null) {
                let tmp7 = token;
                let num4 = 0;
                if (0 !== resultCount) {
                  if (!context) {
                    tmp7 = tmp === tmp2.EMOJIS_AND_STICKERS ? authStore3 : authStore4;
                  }
                  num4 = tmp5 * tmp7 + (tmp5 - 1) * hairlineWidth;
                }
                tmp6 = num4;
              }
              num3 = tmp6;
            }
            if (autocompleteType === AutocompleteTypes.GAME_MENTIONS) {
              sum4 = num3 + closure_46;
            } else {
              sum4 = num3;
              if (autocompleteType === AutocompleteTypes.TIMESTAMPS) {
                sum4 = num3 + timestampSearchHeaderHeight;
              }
            }
            num2 = sum4;
          }
        }
      }
      let num12 = 0;
      const _Math = Math;
      if (memo2) {
        num12 = num2;
      }
      return min(num12, memo4);
    }, items22);
    closure_58 = tmp81;
    let tmpResult = tmp(tmp2[25]);
    const token1 = tmpResult.useToken(tmp4(tmp2[19]).modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS);
    const tmpResult6 = tmp(tmp2[25]);
    const token2 = tmpResult6.useToken(tmp4(tmp2[19]).modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH);
    const tmpResult7 = tmp(tmp2[25]);
    const token3 = tmpResult7.useToken(tmp4(tmp2[19]).modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_TOP_BORDER_WIDTH);
    const tmpResult8 = tmp(tmp2[25]);
    const token4 = tmpResult8.useToken(tmp4(tmp2[19]).modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_MARGIN_HORIZONTAL);
    const tmpResult9 = tmp(tmp2[25]);
    token5 = tmpResult9.useToken(tmp4(tmp2[19]).modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_MARGIN_BOTTOM);
    let num = 0;
    const tmp87 = beginSearch2;
    if (memo5 > 0) {
      num = token2;
    }
    let num2 = 0;
    if (memo5 > 0) {
      num2 = token3;
    }
    if (memo5 > 0) {
      num3 = token5;
    } else {
      num3 = 0;
      if (null != activeCommand) {
        num3 = 0;
      }
    }
    const tmp87Result = tmp87(token1, num, num2, token4, num3);
    let prop = null;
    const tmpResult10 = tmp(tmp2[18]);
    if (tmpResult10.isIOS()) {
      prop = tmp87Result.autocompletePositionRelative;
    }
    const items23 = [memo5 > 0, token5];
    const memo6 = obj5.useMemo(() => {
      let tmp;
      if (closure_58) {
        tmp = { marginTop: token5 };
        obj = { marginTop: token5 };
      }
      return tmp;
    }, items23);
    const items24 = [analyticsLocations, beginSearch, beginSearch2, channel, chatInputRef];
    const tmp91 = tmp4(tmp2[49])(memo5, screenIndex);
    callback3 = obj5.useCallback((type, tokenStart, arg2) => {
      if (type.type !== unpackModuleId.EMOJI_PREMIUM_UPSELL) {
        if (type.type === unpackModuleId.GLOBAL) {
          if ("gameMentionInput" === type.inlineAutocompleteType) {
            const current5 = chatInputRef.current;
            current5.insertText(authStore5, tokenStart, false);
            beginSearch(tokenStart);
          }
        }
        if (type.type === unpackModuleId.GLOBAL) {
          if ("timestampMentionInput" === type.inlineAutocompleteType) {
            const current4 = chatInputRef.current;
            current4.insertText(sidebars, tokenStart, false);
            beginSearch2(tokenStart);
          }
        }
        const obj3 = autocompleter_AutocompleteUtils;
        const autocompleteResultText = obj3.getAutocompleteResultText(type, channel);
        current = chatInputRef.current;
        const applicationCommandManager = current.getApplicationCommandManager();
        let tmp13;
        const tmp10 = channel;
        const tmp8 = require;
        if (type.type === unpackModuleId.GAME_MENTION) {
          if (applicationCommandManager != null) {
            applicationCommandManager.addGameMention(type.game);
          }
          let gameMentionNode;
          if (applicationCommandManager != null) {
            gameMentionNode = applicationCommandManager.buildGameMentionNode(type.game);
          }
          let tmp17;
          if (null != gameMentionNode) {
            const items = [gameMentionNode];
            tmp17 = items;
          }
          tmp13 = tmp17;
        }
        let tmp18 = autocompleteResultText;
        let tmp19 = tmp13;
        if (type.type === unpackModuleId.TIMESTAMP_MENTION) {
          tmp18 = autocompleteResultText;
          tmp19 = tmp13;
          if (null != applicationCommandManager) {
            const tmp8Result = tmp8(6915);
            const result = tmp8Result.formatTimestampMention(type.mention);
            tmp18 = autocompleteResultText;
            tmp19 = tmp13;
            if (null != result) {
              const addTimestampMentionResult = applicationCommandManager.addTimestampMention(result.formatted, type.mention);
              const items1 = [applicationCommandManager.buildTimestampMentionNode(addTimestampMentionResult)];
              tmp18 = addTimestampMentionResult;
              tmp19 = items1;
            }
          }
        }
        let result1;
        if (applicationCommandManager != null) {
          result1 = applicationCommandManager.setAutoCompleteResult(tmp10.id, tmp18, arg2, type);
        }
        if (!result1) {
          const current2 = tmp12.current;
          current2.insertText(tmp18, tokenStart, type.type !== unpackModuleId.STICKER, tmp19);
          if (type.type === unpackModuleId.STICKER) {
            const current3 = tmp12.current;
            current3.handleSelectSticker(type.sticker, tokenStart);
          }
        }
      } else {
        const obj2 = { initialUpsellKey: stickerResults.EMOJI_AUTOCOMPLETE, analyticsLocations };
        obj = PremiumUpsellUtilsDefault;
        const result2 = obj.handleShowUpsellAlert(obj2);
      }
    }, items24);
    const items25 = [chatInputRef, optionStates, channel];
    const items26 = [autocompleteSelectionStart, autocompleteType, callback2, channel, callback3, showOptionValuesPicker];
    const callback4 = obj5.useCallback((type) => {
      current = chatInputRef.current;
      const applicationCommandManager = current.getApplicationCommandManager();
      if (type.type === Server.ApplicationCommandOptionType.ATTACHMENT) {
        let success;
        const id = channel.id;
        if (optionStates[type.name].lastValidationResult != null) {
          success = lastValidationResult.success;
        }
        if (success) {
          const tmpResult = application_commands_ApplicationCommandUtils;
          const result = tmpResult.openCommandAttachmentPreview(applicationCommandManager, id, type.name);
        } else if (applicationCommandManager != null) {
          const result1 = applicationCommandManager.insertOrJumpCommandOption(type);
        }
      } else {
        let length;
        if (applicationCommandManager != null) {
          length = applicationCommandManager.props.text.length;
        }
        if (applicationCommandManager != null) {
          const result2 = applicationCommandManager.insertOrJumpCommandOption(type, length);
        }
      }
    }, items25);
    callback5 = obj5.useCallback((type) => {
      let id;
      let id1;
      if (type.type === unpackModuleId.GLOBAL) {
        if ("gameMentionInput" === type.inlineAutocompleteType) {
          type = tmp.GAME_MENTION;
        }
        obj = { selectionType: type, stickerId: id, gameId: id1 };
        id = null;
        const iOSTrackAutocompleteSelect = ChannelAutocompleteAnalytics.iOSTrackAutocompleteSelect;
        ChannelAutocompleteAnalytics;
        const tmp5 = autocompleteType;
        const tmp6 = channel;
        if (type.type === unpackModuleId.STICKER) {
          id = type.sticker.id;
        }
        id1 = null;
        if (type.type === unpackModuleId.GAME_MENTION) {
          id1 = type.game.id;
        }
        const merged = Object.assign(callback2());
        const result = iOSTrackAutocompleteSelect(tmp5, tmp6, obj);
        if (type.type === unpackModuleId.GAME_MENTION) {
          const getGameSearchSession = GameSearchSession.getGameSearchSession;
          GameSearchSession;
          const gameSearchSession = getGameSearchSession(tmp2(9815).GameSearchSurface.CHAT_MENTION, tmp2(9236).GameSearchFilterGroup.DEFAULT);
          gameSearchSession.select(type.game.id);
        }
        let num = autocompleteSelectionStart;
        const tmp16 = callback3;
        if (autocompleteSelectionStart == null) {
          num = 0;
        }
        tmp16(type, num, showOptionValuesPicker);
      }
      if (type.type === unpackModuleId.GLOBAL) {
        if ("timestampMentionInput" === type.inlineAutocompleteType) {
          type = tmp.TIMESTAMP_MENTION;
        }
      }
      type = type.type;
    }, items26);
    const tmp11Result16 = keyboardType(obj5.useState(null), 2);
    first7 = tmp11Result16[0];
    closure_63 = tmp11Result16[1];
    ref1 = obj5.useRef(null);
    ref2 = obj5.useRef(null);
    const items27 = [query, autocompleteType, ];
    let name;
    const useEffect = obj5.useEffect;
    if (activeOption != null) {
      name = activeOption.name;
    }
    items27[2] = name;
    const effect8 = useEffect(() => {
      current = ref1.current;
      if (current != null) {
        current.scrollToOffset({ offset: 0, animated: false });
      }
      const current2 = ref2.current;
      if (current2 != null) {
        current2.scrollToOffset({ offset: 0, animated: false });
      }
    }, items27);
    const tmp101 = null == activeCommand || activeCommand.inputType === tmp(tmp2[53]).ApplicationCommandInputType.BUILT_IN_TEXT;
    closure_66 = tmp101;
    const items28 = [autocompleteType, callback5, first7, channel, tmp101];
    const callback6 = obj5.useCallback((item) => {
      item = item.item;
      const type = item.type;
      if (scaledTextLineHeight.USER === type) {
        const obj2 = {
          guildId: channel.guild_id,
          onPress() {
              return callback5(item);
            }
        };
        const User = channel(canMentionEveryone[20]).User;
        const merged = Object.assign(item);
        return ref(User, obj2);
      } else if (scaledTextLineHeight.GLOBAL === type) {
        const obj3 = {
          onPress() {
              return callback5(item);
            },
          showDescription: closure_66 || !item.notifiesChannel
        };
        const Global = channel(canMentionEveryone[20]).Global;
        const merged1 = Object.assign(item);
        return ref(Global, obj3);
      } else if (scaledTextLineHeight.ROLE === type) {
        const obj4 = {
          onPress() {
              return callback5(item);
            },
          showDescription: autocompleteType === selectionEnd.MENTIONS && closure_66
        };
        const Role = channel(canMentionEveryone[20]).Role;
        const merged2 = Object.assign(item);
        return ref(Role, obj4);
      } else if (scaledTextLineHeight.CHANNEL === type) {
        const obj5 = {
          onPress() {
              return callback5(item);
            }
        };
        const Channel = channel(canMentionEveryone[20]).Channel;
        const merged3 = Object.assign(item);
        return ref(Channel, obj5);
      } else if (scaledTextLineHeight.EMOJI === type) {
        const obj6 = {
          onPress() {
              return callback5(item);
            }
        };
        const Emoji = channel(canMentionEveryone[20]).Emoji;
        const merged4 = Object.assign(item);
        return ref(Emoji, obj6);
      } else if (scaledTextLineHeight.EMOJI_PREMIUM_UPSELL === type) {
        const obj7 = {
          onPress() {
              return callback5(item);
            }
        };
        const EmojiPremiumUpsell = channel(canMentionEveryone[20]).EmojiPremiumUpsell;
        const merged5 = Object.assign(item);
        return ref(EmojiPremiumUpsell, obj7);
      } else if (scaledTextLineHeight.CHOICE === type) {
        const obj8 = {
          onPress() {
              return callback5(item);
            }
        };
        const Choice = channel(canMentionEveryone[20]).Choice;
        const merged6 = Object.assign(item);
        return ref(Choice, obj8);
      } else if (scaledTextLineHeight.CHOICE_LOADING === type) {
        return ref(channel(canMentionEveryone[20]).ChoiceLoading, {});
      } else if (scaledTextLineHeight.STICKER === type) {
        const obj9 = {
          onPress() {
              return callback5(item);
            },
          onLongPress() {
              return closure_63(item.sticker.id);
            },
          isInteracting: first7 === item.sticker.id
        };
        const Sticker = channel(canMentionEveryone[20]).Sticker;
        const merged7 = Object.assign(item);
        const _HermesInternal = HermesInternal;
        return ref(Sticker, obj9, "" + item.sticker.id + "-" + first7 === item.sticker.id);
      } else if (scaledTextLineHeight.GAME_MENTION === type) {
        const obj10 = {
          onPress() {
              return callback5(item);
            }
        };
        const Game = channel(canMentionEveryone[20]).Game;
        const merged8 = Object.assign(item);
        return ref(Game, obj10);
      } else if (scaledTextLineHeight.TIMESTAMP_MENTION === type) {
        const obj11 = {
          onPress() {
              return callback5(item);
            }
        };
        const Timestamp = channel(canMentionEveryone[20]).Timestamp;
        const merged9 = Object.assign(item);
        return ref(Timestamp, obj11);
      } else if (scaledTextLineHeight.LABEL === type) {
        obj = {};
        const Label = channel(canMentionEveryone[20]).Label;
        const merged10 = Object.assign(item);
        return ref(Label, obj);
      } else {
        return null;
      }
    }, items28);
    const items29 = [tmp87Result.autocomplete, { maxHeight: memo4 }];
    let obj8 = { style: items30, children: items40 };
    items30 = [tmp87Result.autocompleteWrapper, prop];
    let obj9 = { style: items31, children: tmp103Result4 };
    items31 = [tmp87Result.autocompleteContainer, tmp91];
    tmp103Result4 = null != autocompleteType;
    const View = tmp4(tmp2[54]).View;
    if (tmp103Result4) {
      let tmp105Result = autocompleteType === tmp64.SLASHES_DISCOVERY;
      if (tmp105Result) {
        let obj10 = {
          channel,
          onPressSlashItem(command, section, visualSection) {
                let num = autocompleteSelectionStart;
                obj = { command, section, type: unpackModuleId.SLASH, visualSection, location: ApplicationCommandTypes.ApplicationCommandTriggerLocations.DISCOVERY };
                const tmp = callback3;
                if (autocompleteSelectionStart == null) {
                  num = 0;
                }
                tmp(obj, num);
              },
          onHeightChange: tmp79,
          canOnlyUseTextCommands
        };
        tmp105Result = tmp105(tmp4(tmp2[55]), obj10);
      }
      const items32 = [tmp105Result, , , , , ];
      let tmp105Result6 = autocompleteType === tmp64.SLASHES;
      if (tmp105Result6) {
        let obj11 = {
          channel,
          query: str,
          onPressCommandItem(commands, found) {
                let num = autocompleteSelectionStart;
                obj = { command: commands, section: found, type: unpackModuleId.SLASH, location: ApplicationCommandTypes.ApplicationCommandTriggerLocations.DISCOVERY, query };
                const tmp = callback3;
                if (autocompleteSelectionStart == null) {
                  num = 0;
                }
                tmp(obj, num);
              },
          style: items33,
          ItemSeparatorComponent: tmp(tmp2[33]).getItemSeparator,
          onCommandsChange(commands) {
                let tmp3 = token;
                let num = 0;
                const tmp = closure_57;
                if (0 !== commands) {
                  if (!context) {
                    tmp3 = tmp2 === AutocompleteTypes.EMOJIS_AND_STICKERS ? authStore3 : authStore4;
                  }
                  num = commands * tmp3 + (commands - 1) * hairlineWidth;
                }
                tmp(num);
              }
        };
        str = query;
        const tmp4Result = tmp4(tmp2[56]);
        if (query == null) {
          str = "";
        }
        items33 = [];
        let num4 = 0;
        items33[HermesBuiltin.arraySpread(items33, items29, 0)] = tmp87Result.applicationCommands;
        tmp105Result6 = tmp105(tmp4Result, obj11);
      }
      items32[1] = tmp105Result6;
      let tmp103Result3 = autocompleteType === tmp64.EMOJIS_AND_STICKERS;
      if (tmp103Result3) {
        let tmp103Result = hasStickerResults;
        if (tmp103Result) {
          let obj12 = { children: items35 };
          let obj13 = { style: items34, children: ref(Text, obj15) };
          items34 = [tmp87Result.sectionTitle, ];
          let obj14 = { height: scaledTextLineHeight };
          items34[1] = obj14;
          obj15 = { variant: tmp6, children: intl.format(tmp(tmp2[58]).t.uferGG, obj16) };
          Text = tmp(tmp2[57]).Text;
          intl = tmp(tmp2[58]).intl;
          obj16 = { prefix: query };
          items35 = [ref(chatInputRef, obj13), ];
          const obj17 = { ref: ref2, maintainVisibleContentPosition: { disabled: true }, horizontal: true, style: items36, contentContainerStyle: tmp87Result.stickersAutocompleteContent, keyExtractor, data: stickerResults, extraData: first7, renderItem: callback6, showsHorizontalScrollIndicator: false, contentInset: { right: 12 } };
          items36 = [items29, tmp87Result.stickersAutocompleteList];
          items35[1] = ref(tmp(tmp2[59]).FlashList, obj17);
          tmp103Result = tmp103(tmp107, obj12);
        }
        const items37 = [tmp103Result, , ];
        if (hasStickerResults) {
          hasStickerResults = hasNonStickerResults;
        }
        if (hasStickerResults) {
          const obj18 = { style: tmp87Result.sectionDivider };
          hasStickerResults = tmp105(tmp4(tmp2[60]), obj18);
        }
        items37[1] = hasStickerResults;
        let tmp105Result7 = hasNonStickerResults;
        if (tmp105Result7) {
          const obj19 = { style: items38, children: ref(Text2, obj21) };
          items38 = [tmp87Result.sectionTitle, ];
          const obj20 = { height: scaledTextLineHeight };
          items38[1] = obj20;
          obj21 = { variant: tmp6, children: format(ksAVYt, obj22) };
          Text2 = tmp(tmp2[57]).Text;
          const intl2 = tmp(tmp2[58]).intl;
          format = intl2.format;
          let _HermesInternal = HermesInternal;
          let str2 = "";
          obj22 = { prefix: "" + memo + query };
          ksAVYt = tmp(tmp2[58]).t.ksAVYt;
          tmp105Result7 = tmp105(tmp104, obj19);
        }
        const obj23 = { children: items37 };
        items37[2] = tmp105Result7;
        tmp103Result3 = tmp103(tmp107, obj23);
      }
      items32[2] = tmp103Result3;
      let tmp105Result8 = autocompleteType === tmp64.GAME_MENTIONS;
      if (tmp105Result8) {
        let hasItem = null != anchor;
        const obj24 = {
          onLayout(nativeEvent) {
                return _undefined2(nativeEvent.nativeEvent.layout.height);
              },
          children: ref(tmp4Result3, obj25)
        };
        tmp4Result3 = tmp4(tmp2[61]);
        if (hasItem) {
          hasItem = mentionInputErrorLocations.includes(anchor);
        }
        obj25 = { error: hasItem };
        tmp105Result8 = tmp105(tmp104, obj24);
      }
      items32[3] = tmp105Result8;
      let tmp105Result9 = autocompleteType === tmp64.TIMESTAMPS;
      if (tmp105Result9) {
        let hasItem1 = null != anchor2;
        const obj26 = {
          onLayout(nativeEvent) {
                return _undefined3(nativeEvent.nativeEvent.layout.height);
              },
          children: ref(tmp4Result4, obj27)
        };
        tmp4Result4 = tmp4(tmp2[28]);
        if (hasItem1) {
          hasItem1 = mentionInputErrorLocations.includes(anchor2);
        }
        obj27 = { error: hasItem1 };
        tmp105Result9 = tmp105(tmp104, obj26);
      }
      items32[4] = tmp105Result9;
      if (hasNonStickerResults) {
        const obj28 = {
          ref: ref1,
          maintainVisibleContentPosition: { disabled: true },
          style: items39,
          keyExtractor,
          getItemType(type) {
                return type.type;
              },
          data: nonStickerResults,
          renderItem: callback6,
          ItemSeparatorComponent: tmp(tmp2[33]).getItemSeparator,
          onContentSizeChange(arg0, arg1) {
                return closure_45(arg1);
              }
        };
        items39 = [items29, tmp87Result.resultsList];
        const FlashList = tmp(tmp2[59]).FlashList;
        hasNonStickerResults = tmp105(FlashList, obj28);
      }
      const obj29 = { children: items32 };
      items32[5] = hasNonStickerResults;
      tmp103Result4 = tmp103(tmp107, obj29);
    }
    items40 = [ref(View, obj9), ];
    let tmp105Result10 = null != activeCommand && !commandsDisabled;
    if (tmp105Result10) {
      const obj30 = { style: memo6, children: ref(tmp4(tmp2[62]), obj31) };
      obj31 = { command: activeCommand, section: activeSection, guildId: channel.guild_id, onPressOption: callback4, currentOption: activeOption, optionStates };
      tmp105Result10 = tmp105(tmp104, obj30);
    }
    items40[1] = tmp105Result10;
    const obj32 = { style: tmp87Result.autocompletePositionRelative, children: setChatInputHeight(chatInputRef, obj8) };
    return ref(chatInputRef, obj32);
  }
}
ACWrapper.displayName = "AutocompleteWrapper";
const memoResult = react.memo(ACWrapper);
let result = size.fileFinishedImporting("modules/autocompleter/native/AutocompleteWrapper.tsx");

export default memoResult;
