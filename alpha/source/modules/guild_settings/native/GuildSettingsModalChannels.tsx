// Module ID: 18439
// Function ID: 18440
// Name: GuildSettingsModalChannels
// Dependencies: [19, 17, 5093, 5115, 5176, 5186, 1389, 18437, 1071, 21, 5244, 5846, 575, 5118, 5304, 18440, 1113, 5251, 1089, 8252, 1188, 18442, 504, 6755, 5858, 6866, 1634, 5776, 7706, 9208, 9571, 5755, 5253, 5745, 13893, 4991, 7919, 5181, 18443, 7410, 8276, 18444, 18438, 12340, 17480, 13892, 10802, 12200, 6635, 5953, 1381, 5669, 1506, 38, 5783, 2]
// Exports: default

// Module 18439 (GuildSettingsModalChannels)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import intl5 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useNavigation from "useNavigation" /* 1506 */;
import _modDef4991 from "module_4991" /* 4991 */;
import FavoritesUtils from "FavoritesUtils" /* 5118 */;
import PermissionUtilsAll from "PermissionUtils" /* 5181 */;
import shared from "shared" /* 5251 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5253 */;
import native2 from "native" /* 5304 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5669 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5745 */;
import react_native from "react-native" /* 5755 */;
import useFontScale from "useFontScale" /* 5783 */;
import useChannelName from "useChannelName" /* 5858 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6635 */;
import Pressables from "Pressables" /* 6866 */;
import showSimpleActionSheet2 from "showSimpleActionSheet" /* 7706 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7919 */;
import ChannelSettingsActionCreators from "ChannelSettingsActionCreators" /* 8276 */;
import AppChannelPermissionUtils from "AppChannelPermissionUtils" /* 12200 */;
import AssetRegistryDefault from "AssetRegistry" /* 12340 */;
import canManageChannelListDefault from "canManageChannelList" /* 13892 */;
import ChannelSortingUtils from "ChannelSortingUtils" /* 13893 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 17480 */;
import GuildSettingsModalChannelsActionCreatorsDefault from "GuildSettingsModalChannelsActionCreators" /* 18438 */;
import ChannelReorderActions from "ChannelReorderActions" /* 18440 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 18444 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import GuildStore from "GuildStore" /* 5115 */;
import PermissionStore from "PermissionStore" /* 5176 */;
import RelationshipStore from "RelationshipStore" /* 5186 */;
import UserStore from "UserStore" /* 1389 */;
import GuildSettingsModalChannelsStore from "GuildSettingsModalChannelsStore" /* 18437 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import TextStyles_mod from "TextStyles" /* 5846 */;
import size from "module_2" /* 2 */;

let _require, currentUser, dependencyMap, navigation;

let Fonts;
let StyleSheet;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function ChannelItem(isFavoritesGuild) {
  let FormRow;
  let actionIconStyle;
  let channel;
  let channelIconStyle;
  let fn;
  let fn2;
  let hex2rgbResult;
  let num3;
  let obj5;
  let obj6;
  let obj9;
  let onReorderLayout;
  let reorderAccessibilityProps;
  let reorderActions;
  let sortHandlers;
  let sortingEnabled;
  let str;
  let style;
  let tmp10Result;
  let tmp10Result2;
  let tmp16;
  let tmp19;
  let tmpResult12;
  ({ channelIconStyle, channel } = isFavoritesGuild);
  isFavoritesGuild = isFavoritesGuild.isFavoritesGuild;
  ({ sortingEnabled, onPress: importAll, sortHandlers, reorderActions } = isFavoritesGuild);
  const reorderRef = isFavoritesGuild.reorderRef;
  const onReorderMenuClose = isFavoritesGuild.onReorderMenuClose;
  let tmp = channel;
  ({ style, actionIconStyle, onReorderLayout } = isFavoritesGuild);
  let obj = channel(reorderActions[10]);
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_18);
  let obj2 = channel(reorderActions[17]);
  const theme = obj2.useThemeContext().theme;
  const items = [PermissionStore];
  const items1 = [channel, isFavoritesGuild];
  const obj3 = channel(reorderActions[22]);
  const stateFromStores = obj3.useStateFromStores(items, () => {
    let tmp = isFavoritesGuild;
    if (!tmp) {
      let result;
      if (null == channel.parent_id) {
        const obj2 = { guildId: channel.guild_id };
        result = PermissionStore.canWithPartialContext(constants.MANAGE_CHANNELS, obj2);
      } else {
        const obj = { channelId: channel.parent_id };
        result = PermissionStore.canWithPartialContext(constants.MANAGE_CHANNELS, obj);
      }
      tmp = result;
    }
    return tmp;
  }, items1);
  const tmpResult = tmp(reorderActions[23]);
  const channelIcon = tmpResult.getChannelIcon(channel);
  const tmpResult7 = tmp(reorderActions[23]);
  const channelIconComponent = tmpResult7.getChannelIconComponent(channel);
  const tmpResult8 = tmp(reorderActions[24]);
  const channelName = tmpResult8.computeChannelName(channel, UserStore, RelationshipStore);
  const obj4 = { ref: reorderRef, onLayout: onReorderLayout, onPress: fn, accessibilityLabel: channelName, accessibilityRole: "button", underlayColor: hex2rgbResult, style, children: closure_16(tmp19, obj5) };
  fn = undefined;
  const tmp11 = channelName;
  const tmp7 = UserStore;
  const tmp8 = RelationshipStore;
  if (null != reorderActions) {
    fn = () => {
      let obj2;
      const obj = { name: channelName, options: obj2.getReorderOptions(reorderActions), returnRef: reorderRef, onClose: onReorderMenuClose };
      const openChannelReorderActionSheet = ChannelReorderActions.openChannelReorderActionSheet;
      ChannelReorderActions;
      obj2 = ChannelReorderActions;
      return openChannelReorderActionSheet(obj);
    };
  }
  const tmpResult9 = tmp(reorderActions[17]);
  const isThemeDarkResult = tmpResult9.isThemeDark(theme);
  const hex2rgb = tmp(tmp2[18]).hex2rgb;
  tmp(reorderActions[18]);
  const unsafe_rawColors = isFavoritesGuild(tmp2[12]).unsafe_rawColors;
  if (isThemeDarkResult) {
    hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_700, 0.6);
    tmp16 = tmp14;
  } else {
    hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_200, 0.6);
    tmp16 = tmp14;
  }
  const merged = Object.assign(sortHandlers);
  if (null != reorderActions) {
    const tmpResult11 = tmp(reorderActions[15]);
    reorderAccessibilityProps = tmpResult11.getReorderAccessibilityProps(reorderActions);
  } else {
    reorderAccessibilityProps = {};
  }
  const merged1 = Object.assign(reorderAccessibilityProps);
  obj5 = { accessible: null == reorderActions, accessibilityElementsHidden: null != reorderActions, importantForAccessibility: str, style: obj6, children: closure_16(FormRow, obj9) };
  str = "auto";
  tmp19 = onReorderMenuClose;
  if (null != reorderActions) {
    str = "no-hide-descendants";
  }
  obj6 = null;
  if (sortingEnabled) {
    obj6 = null;
    if (!stateFromStores) {
      obj6 = { opacity: 0.3 };
    }
  }
  FormRow = tmp(tmp2[19]).FormRow;
  if (null != channelIconComponent) {
    const obj7 = { style: channelIconStyle, size: "sm" };
    tmp10Result = tmp10(channelIconComponent, obj7);
  } else {
    const obj8 = { size: tmp(reorderActions[20]).Icon.Sizes.SMALL_20, source: channelIcon, style: channelIconStyle };
    const Icon = tmp(tmp2[19]).FormRow.Icon;
    tmp10Result = tmp10(Icon, obj8);
  }
  obj9 = { leading: tmp10Result, style: legacyClassComponentStyles.formRowStyle, label: tmpResult12.computeChannelName(channel, tmp7, tmp8), onPress: fn2, trailing: tmp10Result2, numberOfLines: num3 };
  fn2 = undefined;
  tmpResult12 = tmp(reorderActions[24]);
  if (!sortingEnabled) {
    fn2 = () => importAll(channel.id);
  }
  tmp10Result2 = null;
  if (stateFromStores) {
    tmp10Result2 = null;
    if (sortingEnabled) {
      const obj10 = { source: tmp16(reorderActions[21]), style: actionIconStyle };
      const Icon2 = tmp(tmp2[19]).FormRow.Icon;
      tmp10Result2 = tmp10(Icon2, obj10);
    }
  }
  num3 = undefined;
  if (sortingEnabled) {
    num3 = 1;
  }
  return closure_16(tmp11, obj4);
}
function CreateButton(guild) {
  let Button;
  let intl;
  let items1;
  let obj3;
  guild = guild.guild;
  let bottom;
  const tmp = guild;
  let obj = guild(5244);
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_18);
  bottom = bottom(1634)().bottom;
  let items = [bottom];
  const memo = react.useMemo(() => ({ bottom: 16 + bottom }), items);
  let tmp5 = null;
  if (PermissionStore.can(constants2.MANAGE_CHANNELS, guild)) {
    let obj2 = { style: items1, children: closure_16(Button, obj3) };
    items1 = [legacyClassComponentStyles.floatingActionButtonContainer, memo];
    obj3 = {
      text: intl.string(tmp(1113).t.CumH4u),
      onPress: function handlePressButton() {
          let intl;
          let intl2;
          let intl3;
          let items;
          let obj2;
          let user;
          let obj = { key: "GuildSettingsChannelsCreate", header: obj2, options: items, hasIcons: false };
          obj2 = { title: intl.string(intl5.t.CumH4u) };
          const showSimpleActionSheet = showSimpleActionSheet2.showSimpleActionSheet;
          showSimpleActionSheet2;
          intl = intl5.intl;
          const obj3 = {
            label: intl2.string(intl5.t.vHCZwr),
            onPress() {
              const obj = bottom(dependencyMap[29]);
              obj.open(constants.GUILD_CATEGORY, user.id, null, null);
            }
          };
          intl2 = intl5.intl;
          items = [obj3, ];
          const obj4 = {
            label: intl3.string(intl5.t.GK18KJ),
            onPress() {
              const obj = bottom(dependencyMap[29]);
              obj.open(null, user.id, null, null);
            }
          };
          intl3 = intl5.intl;
          items[1] = obj4;
          const result = showSimpleActionSheet(obj);
        },
      icon: closure_16(tmp(9571).PlusSmallIcon, { color: "white" })
    };
    Button = tmp(5776).Button;
    intl = tmp(1113).intl;
    tmp5 = closure_16(closure_5, obj2);
  }
  return tmp5;
}
({ View: hasOwnProperty, TouchableHighlight: metroRequire, StyleSheet } = react_native2);
({ ChannelTypes: map1, Permissions: closure_14, Fonts, NULL_STRING_CHANNEL_ID: closure_15 } = Constants);
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let obj = { headerRight: obj2, containerView: obj3, categoryText: obj4, categoryView: { paddingTop: 36, paddingBottom: 8 }, sortingCategoryView: { paddingTop: 16 }, edit: obj5, row: { marginTop: -StyleSheet.hairlineWidth }, formRowStyle: { paddingVertical: 12 }, dropHighlight: obj6, floatingActionButtonContainer: { position: "absolute", bottom: 16, right: 0, left: 0, flexDirection: "row", justifyContent: "center" } };
obj2 = { textTransform: "capitalize" };
const createLegacyClassComponentStyles = createStyles.createLegacyClassComponentStyles;
let TextStyles = TextStyles_mod;
let merged = Object.assign(TextStyles(Fonts.PRIMARY_SEMIBOLD, nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, 16));
obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj4 = {};
const DISPLAY_EXTRABOLD = Fonts.DISPLAY_EXTRABOLD;
TextStyles = TextStyles_mod;
let merged1 = Object.assign(TextStyles(DISPLAY_EXTRABOLD, nativeDefault.colors.TEXT_SUBTLE, 12, { uppercase: true }));
obj5 = {};
TextStyles = TextStyles_mod;
const merged2 = Object.assign(TextStyles(Fonts.PRIMARY_SEMIBOLD, nativeDefault.colors.TEXT_SUBTLE, 14));
obj6 = { backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360, opacity: 0.3 };
let closure_18 = createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class Category extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const require = applyArgumentsResult;
    applyArgumentsResult.handlePress = function handlePress() {
      let obj2;
      const reorderActions = require.props.reorderActions;
      if (null != reorderActions) {
        const obj = { name: tmp2.name, options: obj2.getReorderOptions(reorderActions), returnRef: tmp3, onClose: tmp.props.onReorderMenuClose };
        const openChannelReorderActionSheet = ChannelReorderActions.openChannelReorderActionSheet;
        ChannelReorderActions;
        obj2 = ChannelReorderActions;
        const result = openChannelReorderActionSheet(obj);
      }
    };
    return applyArgumentsResult;
  }
  render() {
    let FormTitle;
    let actionIconStyle;
    let editStyle;
    let hex2rgbResult;
    let intl;
    let items;
    let items1;
    let obj4;
    let obj5;
    let reorderAccessibilityProps;
    let str;
    let tmp12;
    let tmp15;
    let tmp3Result;
    const self = this;
    let tmp = closure_18(this.context);
    const props = this.props;
    const category = props.category;
    const onPress = props.onPress;
    const sortingEnabled = props.sortingEnabled;
    let sortHandlers = null;
    ({ editStyle, actionIconStyle } = props);
    if (sortingEnabled) {
      sortHandlers = self.props.sortHandlers;
    }
    let handlePress;
    const tmp4 = metroRequire;
    if (null != self.props.reorderActions) {
      handlePress = self.handlePress;
    }
    const obj = {
      onPress: handlePress,
      ref: self.props.reorderRef,
      onLayout: self.props.onReorderLayout,
      accessibilityLabel: category.name,
      accessibilityRole: "button",
      accessibilityActions: items,
      onAccessibilityAction(nativeEvent) {
        let tmp;
        if ("activate" === nativeEvent.nativeEvent.actionName) {
          let tmp2Result;
          if (onPress != null) {
            tmp2Result = tmp2(category.id);
          }
          tmp = tmp2Result;
        }
        return tmp;
      },
      underlayColor: hex2rgbResult,
      children: authStore3(tmp15, obj4)
    };
    const obj2 = { name: "activate", label: intl.string(intl5.t.bt75uw) };
    intl = intl5.intl;
    items = [obj2];
    const obj3 = shared;
    const isThemeDarkResult = obj3.isThemeDark(self.context.theme);
    const hex2rgb = utils_ColorUtils.hex2rgb;
    utils_ColorUtils;
    const unsafe_rawColors = nativeDefault.unsafe_rawColors;
    if (isThemeDarkResult) {
      hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_700, 0.6);
      tmp12 = tmp10;
    } else {
      hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_200, 0.6);
      tmp12 = tmp10;
    }
    const merged = Object.assign(sortHandlers);
    if (null != self.props.reorderActions) {
      const tmp6Result = ChannelReorderActions;
      reorderAccessibilityProps = tmp6Result.getReorderAccessibilityProps(self.props.reorderActions);
    } else {
      reorderAccessibilityProps = {};
    }
    const merged1 = Object.assign(reorderAccessibilityProps);
    obj4 = { accessible: null == self.props.reorderActions, accessibilityElementsHidden: null != self.props.reorderActions, importantForAccessibility: str, children: authStore3(FormTitle, obj5) };
    str = "auto";
    tmp15 = hasOwnProperty;
    if (null != self.props.reorderActions) {
      str = "no-hide-descendants";
    }
    obj5 = { title: category.name, numberOfLines: 1, textStyle: tmp.categoryText, viewStyle: items1, icon: tmp3Result };
    items1 = [tmp.categoryView, ];
    let sortingCategoryView = null;
    FormTitle = tmp6(8252).FormTitle;
    if (sortingEnabled) {
      sortingCategoryView = tmp.sortingCategoryView;
    }
    items1[1] = sortingCategoryView;
    if (null != onPress) {
      const obj6 = {
        style: editStyle,
        onPress() {
            return onPress(category.id);
          }
      };
      tmp3Result = tmp3(SectionEditAction, obj6);
    } else {
      tmp3Result = null;
      if (null != sortHandlers) {
        const obj7 = { source: tmp12(18442), style: actionIconStyle };
        const Icon = tmp6(1188).Icon;
        tmp3Result = tmp3(Icon, obj7);
      }
    }
    return authStore3(tmp4, obj);
  }
}
const prototype = Category.prototype;
Category.contextType = native2.ThemeContext;
const PureComponent2 = react.PureComponent;
class SectionEditAction extends PureComponent2 {
  render() {
    let LegacyText;
    let intl;
    let obj2;
    let onPress;
    let style;
    ({ style, onPress } = this.props);
    const obj = { accessibilityRole: "button", onPress, children: authStore3(LegacyText, obj2) };
    const PressableOpacity = Pressables.PressableOpacity;
    obj2 = { style, children: intl.string(intl5.t.bt75uw) };
    LegacyText = native.LegacyText;
    intl = intl5.intl;
    return authStore3(PressableOpacity, obj);
  }
}
const prototype2 = SectionEditAction.prototype;
SectionEditAction.contextType = native2.ThemeContext;
const PureComponent3 = react.PureComponent;
class GuildSettingsModalChannels extends PureComponent3 {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    let require = applyArgumentsResult;
    applyArgumentsResult.state = { hovering: null };
    applyArgumentsResult.listRef = react.createRef();
    applyArgumentsResult.unmounted = false;
    applyArgumentsResult.permissionSyncPending = false;
    applyArgumentsResult.focusPendingRow = function focusPendingRow(pendingFocusId) {
      if (require.pendingFocusId === pendingFocusId) {
        if (require.props.channels === GuildSettingsModalChannelsStore.channels) {
          const reorderRef = obj.getReorderRef(pendingFocusId);
          if (null != reorderRef.current) {
            const _clearTimeout = clearTimeout;
            clearTimeout(require.focusTimer);
            require.pendingFocusId = undefined;
            const obj3 = { ref: reorderRef };
            const obj2 = react_native;
            const result = obj2.setAccessibilityFocus(obj3);
          }
        }
      }
    };
    applyArgumentsResult.handleViewableItemsChanged = function handleViewableItemsChanged(viewableItems) {
      viewableItems = viewableItems.viewableItems;
      const pendingFocusId = require.pendingFocusId;
      const obj = require;
      const tmp = null != pendingFocusId && viewableItems.some((key) => key.key === pendingFocusId && key.isViewable);
      if (tmp) {
        obj.focusPendingRow(pendingFocusId);
      }
    };
    applyArgumentsResult.revealPendingRow = function revealPendingRow() {
      let pendingFocusId;
      let obj = pendingFocusId;
      if (null != pendingFocusId.pendingFocusId) {
        if (obj.props.channels === GuildSettingsModalChannelsStore.channels) {
          let innerViewRef;
          pendingFocusId = obj.pendingFocusId;
          const channels = obj.props.channels;
          const current = obj.listRef.current;
          const current2 = obj.getReorderRef(pendingFocusId).current;
          let scrollResponder;
          if (current != null) {
            scrollResponder = current.getScrollResponder();
          }
          if (scrollResponder != null) {
            innerViewRef = scrollResponder.getInnerViewRef();
          }
          if (null != current2) {
            if (null != innerViewRef) {
              current2.measureLayout(innerViewRef, (arg0, y) => {
                let tmp = require.pendingFocusId === pendingFocusId;
                if (tmp) {
                  tmp = require.props.channels === channels;
                }
                if (tmp) {
                  let obj = current;
                  if (current != null) {
                    const obj2 = { y, animated: false };
                    obj.scrollTo(obj2);
                  }
                  const obj3 = scrollResponder;
                  if (scrollResponder != null) {
                    const nativeScrollRef = obj3.getNativeScrollRef();
                    if (nativeScrollRef != null) {
                      nativeScrollRef.measureInWindow((arg0, arg1, arg2, arg3) => {
                        let closure_0 = arg1;
                        let closure_1 = arg3;
                        closure_3.measureInWindow((arg0, arg1, arg2, arg3) => {
                          let tmp = pendingFocusId.props.channels === channels;
                          const obj = pendingFocusId;
                          if (tmp) {
                            tmp = closure_1 > 0;
                          }
                          if (tmp) {
                            tmp = arg3 > 0;
                          }
                          if (tmp) {
                            tmp = arg1 >= closure_0;
                          }
                          if (tmp) {
                            tmp = arg1 + arg3 <= closure_0 + closure_1;
                          }
                          if (tmp) {
                            obj.focusPendingRow(closure_2_0);
                          }
                        });
                      });
                    }
                  }
                }
              });
            }
          }
          if (current != null) {
            current.scrollToChannel(pendingFocusId);
          }
        }
      }
    };
    applyArgumentsResult.handleReorderLayout = function handleReorderLayout(id) {
      const obj = require;
      if (require.pendingFocusId === id) {
        obj.revealPendingRow();
      }
    };
    applyArgumentsResult.scheduleFeedback = function scheduleFeedback(id, intl) {
      const obj = require;
      if (!require.unmounted) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(intl, "polite");
        obj.scheduleReorderFocus(id);
      }
    };
    applyArgumentsResult.scheduleReorderFocus = function scheduleReorderFocus(id) {
      let pendingFocusId;
      let tmp = applyArgumentsResult;
      const tmp2 = applyArgumentsResult.unmounted || tmp.permissionSyncPending;
      if (!tmp2) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp.focusTimer);
        tmp.pendingFocusId = undefined;
        let _setTimeout = setTimeout;
        tmp.focusTimer = setTimeout(() => {
          let retry;
          const f146308 = () => {
            if (typeof retry === "function") {
              const diff = tmp - 1;
              if (retry.pendingFocusId === retry) {
                if (0 < diff) {
                  const _setTimeout = setTimeout;
                  retry.focusTimer = setTimeout(f146308, 100);
                }
                retry.revealPendingRow();
              }
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          };
          const obj = useIsScreenReaderEnabled;
          if (obj.getIsScreenReaderEnabled()) {
            const tmp = retry;
            pendingFocusId.pendingFocusId = retry;
            retry = function retry() {

            };
            let c0 = 10;
            if (pendingFocusId.pendingFocusId === retry) {
              let _setTimeout = setTimeout;
              pendingFocusId.focusTimer = setTimeout(f146308, 100);
              obj2.revealPendingRow();
            }
          }
        }, 300);
      }
    };
    applyArgumentsResult.announceMove = function announceMove(order) {
      let channelName;
      let count;
      let position;
      let tmp11Result;
      const channels = GuildSettingsModalChannelsStore.channels;
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
      if (null != localChannel) {
        if (null != channels) {
          const obj5 = ChannelSortingUtils;
          const channelMovePosition = obj5.getChannelMovePosition(localChannel, channels);
          const parentId = channelMovePosition.parentId;
          const _categories = channels._categories;
          ({ position, count } = channelMovePosition);
          const found = _categories.find((channel) => {
            let tmp = parentId;
            const id = channel.channel.id;
            if (parentId == null) {
              tmp = closure_2_15;
            }
            return id === tmp;
          });
          channel = undefined;
          if (found != null) {
            channel = found.channel;
          }
          const scheduleFeedback = require.scheduleFeedback;
          const intl = tmp11(1113).intl;
          const formatToPlainString = intl.formatToPlainString;
          const isCategoryResult = localChannel.isCategory();
          const tmp5 = _modDef4991;
          const obj = { name: tmp11Result.computeChannelName(localChannel, UserStore, RelationshipStore), category: channelName, position, count };
          const tmp6 = isCategoryResult ? tmp5.pFQlDd : tmp5["4nn94X"];
          tmp11Result = useChannelName;
          const tmp7 = UserStore;
          const tmp8 = RelationshipStore;
          if (null != channel) {
            const tmp11Result2 = useChannelName;
            channelName = tmp11Result2.computeChannelName(channel, tmp7, tmp8);
          } else {
            const intl2 = tmp11(1113).intl;
            channelName = intl2.string(tmp11(1113).t.GSfOoo);
          }
          scheduleFeedback(order, formatToPlainString(tmp6, obj));
        }
      }
    };
    applyArgumentsResult.renderActiveDivider = function renderActiveDivider(height, order, order2) {
      let channelList;
      let guild;
      let items;
      const props = require.props;
      ({ order, channelList, guild } = props);
      if (null != props.sortingType) {
        if (null != order) {
          if (null != channelList) {
            const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
            let localChannel1 = null;
            const obj5 = GuildSettingsModalChannelsStore;
            if (null != order) {
              localChannel1 = obj5.getLocalChannel(order);
            }
            let num = -1;
            if (null != order) {
              num = order.indexOf(order);
            }
            const index = order.indexOf(order);
            const obj = ChannelSortingUtils;
            const dropData = obj.getDropData(localChannel1, num, localChannel, index, channelList);
            let tmp12 = null != dropData;
            const tmp4 = require;
            if (tmp12) {
              const tmp4Result = tmp4(5118);
              let isFavoritesGuildIdResult = tmp4Result.isFavoritesGuildId(guild.id);
              if (!isFavoritesGuildIdResult) {
                let canResult;
                if (null == dropData.parentId) {
                  canResult = PermissionStore.can(constants.MANAGE_CHANNELS, guild);
                } else {
                  canResult = PermissionStore.can(constants.MANAGE_CHANNELS, ChannelStore.getChannel(dropData.parentId));
                }
                isFavoritesGuildIdResult = canResult;
              }
              tmp12 = isFavoritesGuildIdResult;
            }
            let tmp20 = null;
            if (tmp12) {
              const obj2 = { style: items };
              items = [tmp.dropHighlight, ];
              const obj3 = { height };
              items[1] = obj3;
              tmp20 = authStore3(hasOwnProperty, obj2);
            }
            return tmp20;
          }
        }
      }
      return null;
    };
    applyArgumentsResult.renderSectionHeader = function renderSectionHeader(section) {
      let fn;
      let handleChannelPress;
      let hasItem1;
      let reorderActions;
      let reorderRef;
      let tmp4Result;
      const id = section.section.category.id;
      let flag = arg1;
      if (arg1 === undefined) {
        flag = false;
      }
      let localChannel;
      const props = localChannel.props;
      const sortingType = props.sortingType;
      localChannel = null;
      const channels = props.channels;
      const tmp = closure_1_18(localChannel.context);
      if ("null" !== id) {
        localChannel = GuildSettingsModalChannelsStore.getLocalChannel(id);
      }
      if (null != localChannel) {
        const obj2 = {
          category: localChannel,
          reorderRef,
          onReorderLayout: fn,
          onReorderMenuClose() {
              return require.scheduleReorderFocus(localChannel.id);
            },
          reorderActions,
          sortingEnabled: hasItem1,
          editStyle: tmp.edit,
          onPress: handleChannelPress
        };
        reorderRef = undefined;
        const tmp7 = closure_1_16;
        const tmp8 = Category;
        if (!flag) {
          reorderRef = obj.getReorderRef(localChannel.id);
        }
        fn = undefined;
        if (!flag) {
          fn = () => require.handleReorderLayout(localChannel.id);
        }
        let hasItem;
        if (sortingType != null) {
          hasItem = sortingType.has(constants.GUILD_CATEGORY);
        }
        reorderActions = undefined;
        if (hasItem) {
          reorderActions = obj.getReorderActions(localChannel);
        }
        hasItem1 = null != sortingType && sortingType.has(constants.GUILD_CATEGORY);
        handleChannelPress = undefined;
        if (null == sortingType) {
          handleChannelPress = obj.handleChannelPress;
        }
        tmp4Result = tmp7(tmp8, obj2);
      } else {
        let obj3 = null;
        const tmp4 = closure_1_16;
        const tmp5 = closure_1_5;
        if (null == sortingType) {
          obj3 = null;
          if (channels.null.length > 0) {
            obj3 = { marginTop: 36 };
          }
        }
        const obj4 = { style: obj3 };
        tmp4Result = tmp4(tmp5, obj4);
      }
      return tmp4Result;
    };
    applyArgumentsResult.renderItem = function renderItem(item) {
      let fn;
      let obj3;
      let reorderActions;
      let reorderRef;
      let tmp5Result;
      item = item.item;
      channel = item.channel;
      const sortingType = item.sortingType;
      let flag = arg1;
      if (arg1 === undefined) {
        flag = false;
      }
      if (null != channel) {
        const obj2 = {
          channel,
          reorderRef,
          onReorderLayout: fn,
          onReorderMenuClose() {
              return require.scheduleReorderFocus(channel.id);
            },
          reorderActions,
          isFavoritesGuild: obj3.isFavoritesGuildId(channel.props.guild.id),
          sortingEnabled: null != sortingType,
          onPress: channel.handleChannelPress,
          style: tmp.row
        };
        reorderRef = undefined;
        const tmp5 = closure_1_16;
        const tmp6 = ChannelItem;
        if (!flag) {
          reorderRef = obj.getReorderRef(channel.id);
        }
        fn = undefined;
        if (!flag) {
          fn = () => require.handleReorderLayout(channel.id);
        }
        reorderActions = undefined;
        if (null != sortingType) {
          reorderActions = obj.getReorderActions(channel);
        }
        obj3 = FavoritesUtils;
        tmp5Result = tmp5(tmp6, obj2);
      } else {
        tmp5Result = closure_1_16(closure_1_5, {});
      }
      return tmp5Result;
    };
    applyArgumentsResult.handleHoverChange = function handleHoverChange(hovering) {
      const obj = { hovering };
      require.setState(obj);
    };
    applyArgumentsResult.handleSortStart = function handleSortStart() {
      let intl;
      let intl2;
      let intl3;
      let intl4;
      let obj5;
      const items = [];
      if (PermissionStore.can(constants.MANAGE_CHANNELS, require.props.guild)) {
        let obj = {
          label: intl.string(intl5.t.ffgJrs),
          icon: AssetRegistryDefault3,
          onPress() {
              const obj = closure_1_1(closure_1_3[42]);
              obj.startReordering(constants.GUILD_CATEGORY);
            }
        };
        const push = items.push;
        intl = intl5.intl;
        push(obj);
      }
      const push2 = items.push;
      const obj2 = {
        label: intl2.string(intl5.t.nIfr0Y),
        icon: AssetRegistryDefault,
        onPress() {
          const obj = closure_1_1(closure_1_3[42]);
          obj.startReordering(constants.GUILD_TEXT, constants.GUILD_ANNOUNCEMENT, constants.GUILD_FORUM, constants.GUILD_MEDIA, constants.GUILD_APP);
        }
      };
      intl2 = intl5.intl;
      push2(obj2);
      const push3 = items.push;
      const obj3 = {
        label: intl3.string(intl5.t.CYnO4s),
        icon: AssetRegistryDefault2,
        onPress() {
          const obj = closure_1_1(closure_1_3[42]);
          obj.startReordering(constants.GUILD_VOICE, constants.GUILD_STAGE_VOICE);
        }
      };
      intl3 = intl5.intl;
      push3(obj3);
      const obj4 = { key: "GuildSettingsChannelsSort", header: obj5, options: items, hasIcons: true };
      obj5 = { title: intl4.string(intl5.t["0dOFq+"]) };
      const showSimpleActionSheet = showSimpleActionSheet2.showSimpleActionSheet;
      showSimpleActionSheet2;
      intl4 = intl5.intl;
      const result = showSimpleActionSheet(obj4);
    };
    applyArgumentsResult.handleDrop = function handleDrop(arg0) {
      let guild;
      let order;
      const props = require.props;
      ({ order, guild } = props);
      const channelList = props.channelList;
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order[arg0.from]);
      const localChannel1 = GuildSettingsModalChannelsStore.getLocalChannel(order[arg0.to]);
      const obj2 = ChannelSortingUtils;
      const dropData = obj2.getDropData(localChannel, arg0.from, localChannel1, arg0.to, channelList);
      if (null != dropData) {
        if (localChannel1 !== localChannel) {
          if (null != localChannel) {
            if (null != localChannel1) {
              let tmp14 = null != dropData;
              if (tmp14) {
                const tmp4Result = FavoritesUtils;
                let isFavoritesGuildIdResult = tmp4Result.isFavoritesGuildId(guild.id);
                if (!isFavoritesGuildIdResult) {
                  let canResult;
                  if (null == dropData.parentId) {
                    canResult = PermissionStore.can(constants.MANAGE_CHANNELS, guild);
                  } else {
                    canResult = PermissionStore.can(constants.MANAGE_CHANNELS, ChannelStore.getChannel(dropData.parentId));
                  }
                  isFavoritesGuildIdResult = canResult;
                }
                tmp14 = isFavoritesGuildIdResult;
              }
              if (tmp14) {
                const channels = obj.channels;
                if (null != channels) {
                  let localChannel2 = null;
                  if (null != dropData.referenceId) {
                    localChannel2 = obj.getLocalChannel(dropData.referenceId);
                  }
                  let parentId = dropData.parentId;
                  const applyMove = tmp.applyMove;
                  if (parentId == null) {
                    parentId = null;
                  }
                  const tmp4Result2 = ChannelSortingUtils;
                  return applyMove(localChannel, parentId, tmp4Result2.getChannelMoveUpdates(localChannel, localChannel2, dropData.parentId, channels), channels);
                }
              }
            }
          }
        }
      }
    };
    applyArgumentsResult.reorderRefs = new Map();
    applyArgumentsResult.getReorderRef = function getReorderRef(id) {
      const reorderRefs = require.reorderRefs;
      let value = reorderRefs.get(id);
      const tmp = require;
      if (null == value) {
        const ref = react.createRef();
        const reorderRefs2 = tmp.reorderRefs;
        const result = reorderRefs2.set(id, ref);
        value = ref;
      }
      return value;
    };
    applyArgumentsResult.canMove = function canMove(parent_id, channels) {
      let closure_0 = parent_id;
      if (channels === undefined) {
        channels = GuildSettingsModalChannelsStore.channels;
      }
      const guild = require.props.guild;
      if (null == channels) {
        return false;
      } else {
        const obj2 = FavoritesUtils;
        const tmp8 = require;
        if (obj2.isFavoritesGuildId(guild.id)) {
          return true;
        } else {
          let tmp2 = null;
          if (null != parent_id) {
            const _categories = channels._categories;
            const found = _categories.find((channel) => channel.channel.id === closure_0);
            channel = undefined;
            if (found != null) {
              channel = found.channel;
            }
            tmp2 = channel;
          }
          let tmp5 = null == parent_id || null != tmp2;
          if (tmp5) {
            const tmp8Result = tmp8(13892);
            tmp5 = tmp8Result.canViewChannelList(tmp2) && canManageChannelListDefault(tmp2, guild);
            const canViewChannelListResult = tmp8Result.canViewChannelList(tmp2) && canManageChannelListDefault(tmp2, guild);
          }
          return tmp5;
        }
      }
    };
    applyArgumentsResult.getDestinations = function getDestinations(localChannel, channels) {
      let closure_1 = channels;
      const _categories = channels._categories;
      return _categories.filter((channel) => {
        channel = channel.channel;
        let id = null;
        if (channel.id !== closure_15) {
          id = channel.id;
        }
        parent_id = localChannel.parent_id;
        if (parent_id == null) {
          parent_id = null;
        }
        const canMoveResult = id !== parent_id && require.canMove(id, channels);
        return canMoveResult;
      });
    };
    applyArgumentsResult.getReorderActions = function getReorderActions(channel) {
      let fn2;
      let fn3;
      const require = channel;
      const canMove = require.canMove;
      let tmp = null;
      if (!channel.isCategory()) {
        parent_id = channel.parent_id;
        if (parent_id == null) {
          parent_id = null;
        }
        tmp = parent_id;
      }
      if (canMove(tmp)) {
        const obj2 = ChannelSortingUtils;
        const reorderSiblings = obj2.getReorderSiblings(channel, obj.props.channels);
        const findIndexResult = reorderSiblings.findIndex((channel) => channel.channel.id === channel.id);
        let fn;
        if (findIndexResult > 0) {
          fn = () => require.handleStep(channel.id, -1);
        }
        const obj3 = { moveUp: fn, moveDown: fn2, moveToCategory: fn3 };
        fn2 = undefined;
        if (findIndexResult >= 0) {
          if (findIndexResult < reorderSiblings.length - 1) {
            fn2 = () => require.handleStep(channel.id, 1);
          }
        }
        fn3 = undefined;
        if (!channel.isCategory()) {
          if (require.getDestinations(channel, require.props.channels).length > 0) {
            fn3 = () => require.handleChooseCategory(channel.id);
          }
        }
        return obj3;
      } else {
        return {};
      }
    };
    applyArgumentsResult.handleStep = function handleStep(order, arg1) {
      const channels = GuildSettingsModalChannelsStore.channels;
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
      if (null != localChannel) {
        if (null != channels) {
          parent_id = localChannel.parent_id;
          const applyMove = require.applyMove;
          if (parent_id == null) {
            parent_id = null;
          }
          const obj = ChannelSortingUtils;
          return applyMove(localChannel, parent_id, obj.getChannelStepUpdates(localChannel, channels, arg1), channels);
        }
      }
    };
    applyArgumentsResult.handleChooseCategory = function handleChooseCategory(id) {
      let destinations;
      let intl;
      let obj2;
      const require = id;
      let channels = GuildSettingsModalChannelsStore.channels;
      let localChannel = GuildSettingsModalChannelsStore.getLocalChannel(id);
      const tmp2 = null != localChannel && null != channels;
      if (tmp2) {
        const tmp3 = require;
        let obj = {
          key: "ChannelReorderCategory-" + id,
          name: obj2.computeChannelName(localChannel, UserStore, RelationshipStore),
          title: intl.string(_modDef4991.FINzph),
          returnRef: require.getReorderRef(id),
          onClose() {
              return require.scheduleReorderFocus(id);
            },
          options: destinations.map((channel) => {
              let obj2;
              channel = channel.channel;
              let obj = {
                name: channel.id,
                label: obj2.computeChannelName(channel, UserStore, RelationshipStore),
                action() {
                  const channels = GuildSettingsModalChannelsStore.channels;
                  const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(closure_0);
                  if (null != localChannel) {
                    if (null != channels) {
                      id = null;
                      const applyMove = require.applyMove;
                      if (channel.id !== closure_15) {
                        id = tmp3.id;
                      }
                      const obj = ChannelSortingUtils;
                      return applyMove(localChannel, id, obj.getChannelPlacementUpdates(localChannel, channels, channel.id, "last"), channels);
                    }
                  }
                }
              };
              obj2 = useChannelName;
              return obj;
            })
        };
        const _HermesInternal = HermesInternal;
        const openChannelReorderActionSheet = ChannelReorderActions.openChannelReorderActionSheet;
        ChannelReorderActions;
        obj2 = useChannelName;
        intl = intl5.intl;
        destinations = require.getDestinations(localChannel, channels);
        const result = openChannelReorderActionSheet(obj);
      }
    };
    applyArgumentsResult.applyMove = function applyMove(localChannel, id, channelMoveUpdates, channels) {
      let format;
      let intl;
      let intl2;
      let intl3;
      let obj7;
      let prop;
      let str;
      let tmp5Result3;
      const require = localChannel;
      let obj = require;
      const guild = require.props.guild;
      if (0 !== channelMoveUpdates.length) {
        const canMove = obj.canMove;
        let tmp2 = null;
        if (!localChannel.isCategory()) {
          parent_id = localChannel.parent_id;
          if (parent_id == null) {
            parent_id = null;
          }
          tmp2 = parent_id;
        }
        let tmp3 = channels;
        if (canMove(tmp2, channels)) {
          if (obj.canMove(id, channels)) {
            const tmp5 = require;
            let obj2 = FavoritesUtils;
            if (obj2.isFavoritesGuildId(guild.id)) {
              const obj6 = GuildSettingsModalChannelsActionCreatorsDefault;
              obj6.localChannelUpdate(channelMoveUpdates);
              obj.announceMove(localChannel.id);
              const tmp5Result = tmp5(dependencyMap[46]);
              const result = tmp5Result.updateFavoriteChannels(channelMoveUpdates);
            } else {
              const found = channelMoveUpdates.filter((id) => {
                channel = ChannelStore.getChannel(id.id);
                const obj = ChannelStore;
                if (null == channel) {
                  return false;
                } else {
                  const channel1 = obj.getChannel(channel.parent_id);
                  if (channel.type !== map1.GUILD_CATEGORY) {
                    let canResult;
                    if (null != channel1) {
                      canResult = PermissionStore.can(constants.MANAGE_CHANNELS, channel1);
                    }
                    return canResult;
                  }
                  canResult = PermissionStore.can(constants.MANAGE_CHANNELS, guild);
                }
              });
              if (localChannel.parent_id !== id) {
                const found1 = found.find((id) => {
                  if (id.id !== localChannel.id) {
                    return false;
                  } else {
                    channel = ChannelStore.getChannel(id.parent_id);
                    const obj5 = ChannelStore;
                    if (null != channel) {
                      const obj = PermissionStore;
                      const tmp2 = constants;
                      if (PermissionStore.can(constants.MANAGE_ROLES, localChannel)) {
                        if (obj.can(tmp2.MANAGE_ROLES, channel)) {
                          const obj2 = AppChannelPermissionUtils;
                          const appChannelBotUserId = obj2.getAppChannelBotUserId(tmp);
                          const obj3 = PermissionUtilsAll;
                          const areChannelsLockedResult = obj3.areChannelsLocked(localChannel, channel, appChannelBotUserId);
                          const obj4 = PermissionUtilsAll;
                          let areChannelsLockedResult1 = obj4.areChannelsLocked(tmp, obj5.getChannel(tmp.parent_id), appChannelBotUserId);
                          let tmp9 = null == tmp.parent_id && !areChannelsLockedResult;
                          if (!tmp9) {
                            if (areChannelsLockedResult1) {
                              areChannelsLockedResult1 = !areChannelsLockedResult;
                            }
                            tmp9 = areChannelsLockedResult1;
                          }
                          if (tmp9) {
                            let closure_1_2 = id;
                          }
                          return true;
                        }
                      }
                    }
                    return true;
                  }
                });
              }
              function save() {

              }
              if (null == parent_id) {
                let obj4 = require("GuildSettingsModalChannelsActionCreators");
                obj4.localChannelUpdate(found);
                obj.announceMove(localChannel.id);
                let obj5 = require("GuildActionCreators");
                let batchChannelUpdateResult = obj5.batchChannelUpdate(guild.id, found);
                batchChannelUpdateResult.catch(() => {
                  let formatToPlainString;
                  let obj3;
                  let prop;
                  let tmp2Result2;
                  const tmp = unmounted;
                  if (!unmounted.unmounted) {
                    let obj = PlatformUtils;
                    if (obj.isAndroid()) {
                      const tmp2Result = useIsScreenReaderEnabled;
                      if (tmp2Result.getIsScreenReaderEnabled()) {
                        const _clearTimeout = clearTimeout;
                        function showToast() {
                          let formatToPlainString;
                          let obj2;
                          let obj3;
                          let prop;
                          const obj = { text: formatToPlainString(prop, obj2), variant: "critical" };
                          const open = guild(found[49]).open;
                          guild(found[49]);
                          const intl = localChannel(found[16]).intl;
                          formatToPlainString = intl.formatToPlainString;
                          obj2 = { name: obj3.computeChannelName(unmounted, closure_3_11, closure_3_10) };
                          prop = guild(found[35])["bH+Fhl"];
                          obj3 = localChannel(found[24]);
                          return open("CHANNEL_REORDER_FAILED", obj);
                        }
                        clearTimeout(tmp.failureToastTimer);
                        const _setTimeout = setTimeout;
                        tmp.failureToastTimer = setTimeout(showToast, 1500);
                      }
                    }
                    let obj2 = { text: formatToPlainString(prop, obj3), variant: "critical" };
                    let open = ToastActionCreatorsDefault.open;
                    ToastActionCreatorsDefault;
                    let intl = tmp2(tmp3[16]).intl;
                    formatToPlainString = intl.formatToPlainString;
                    obj3 = { name: tmp2Result2.computeChannelName(closure_1_0, UserStore, RelationshipStore) };
                    prop = require("module_4991")["bH+Fhl"];
                    tmp2Result2 = useChannelName;
                    open("CHANNEL_REORDER_FAILED", obj2);
                  }
                });
              } else {
                channel = channel.getChannel(parent_id.parent_id);
                obj.permissionSyncPending = true;
                let _clearTimeout = clearTimeout;
                clearTimeout(obj.focusTimer);
                obj.pendingFocusId = undefined;
                function finish() {
                  require.permissionSyncPending = false;
                  const obj = require;
                  if (typeof save === "function") {
                    const obj2 = GuildSettingsModalChannelsActionCreatorsDefault;
                    obj2.localChannelUpdate(found);
                    obj.announceMove(localChannel.id);
                    const obj3 = GuildActionCreatorsDefault;
                    const batchChannelUpdateResult = obj3.batchChannelUpdate(guild.id, found);
                    batchChannelUpdateResult.catch(() => {
                      let formatToPlainString;
                      let obj3;
                      let prop;
                      let tmp2Result2;
                      const tmp = unmounted;
                      if (!unmounted.unmounted) {
                        let obj = PlatformUtils;
                        if (obj.isAndroid()) {
                          const tmp2Result = useIsScreenReaderEnabled;
                          if (tmp2Result.getIsScreenReaderEnabled()) {
                            const _clearTimeout = clearTimeout;
                            function showToast() {
                              let formatToPlainString;
                              let obj2;
                              let obj3;
                              let prop;
                              const obj = { text: formatToPlainString(prop, obj2), variant: "critical" };
                              const open = guild(found[49]).open;
                              guild(found[49]);
                              const intl = localChannel(found[16]).intl;
                              formatToPlainString = intl.formatToPlainString;
                              obj2 = { name: obj3.computeChannelName(unmounted, closure_3_11, closure_3_10) };
                              prop = guild(found[35])["bH+Fhl"];
                              obj3 = localChannel(found[24]);
                              return open("CHANNEL_REORDER_FAILED", obj);
                            }
                            clearTimeout(tmp.failureToastTimer);
                            const _setTimeout = setTimeout;
                            tmp.failureToastTimer = setTimeout(showToast, 1500);
                          }
                        }
                        let obj2 = { text: formatToPlainString(prop, obj3), variant: "critical" };
                        let open = ToastActionCreatorsDefault.open;
                        ToastActionCreatorsDefault;
                        let intl = tmp2(tmp3[16]).intl;
                        formatToPlainString = intl.formatToPlainString;
                        obj3 = { name: tmp2Result2.computeChannelName(closure_1_0, UserStore, RelationshipStore) };
                        prop = require("module_4991")["bH+Fhl"];
                        tmp2Result2 = useChannelName;
                        open("CHANNEL_REORDER_FAILED", obj2);
                      }
                    });
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                }
                let obj3 = {
                  title: intl3.string(tmp5(tmp6[16]).t.YWMtRe),
                  body: format(prop, obj7),
                  confirmText: intl.string(tmp5(tmp6[16]).t.eW8Gy4),
                  cancelText: intl2.string(tmp5(tmp6[16]).t.s4uM3b),
                  onConfirm() {
                              let unmounted;
                              parent_id.lock_permissions = true;
                              if (typeof finish === "function") {
                                let obj = require;
                                require.permissionSyncPending = false;
                                let tmp = save;
                                if (typeof save === "function") {
                                  const tmp2 = importDefault;
                                  const tmp3 = dependencyMap;
                                  let obj2 = GuildSettingsModalChannelsActionCreatorsDefault;
                                  obj2.localChannelUpdate(found);
                                  obj.announceMove(localChannel.id);
                                  let obj3 = GuildActionCreatorsDefault;
                                  const batchChannelUpdateResult = obj3.batchChannelUpdate(guild.id, found);
                                  batchChannelUpdateResult.catch(() => {
                                    let formatToPlainString;
                                    let obj3;
                                    let prop;
                                    let tmp2Result2;
                                    const tmp = unmounted;
                                    if (!unmounted.unmounted) {
                                      let obj = PlatformUtils;
                                      if (obj.isAndroid()) {
                                        const tmp2Result = useIsScreenReaderEnabled;
                                        if (tmp2Result.getIsScreenReaderEnabled()) {
                                          const _clearTimeout = clearTimeout;
                                          function showToast() {
                                            let formatToPlainString;
                                            let obj2;
                                            let obj3;
                                            let prop;
                                            const obj = { text: formatToPlainString(prop, obj2), variant: "critical" };
                                            const open = guild(found[49]).open;
                                            guild(found[49]);
                                            const intl = localChannel(found[16]).intl;
                                            formatToPlainString = intl.formatToPlainString;
                                            obj2 = { name: obj3.computeChannelName(unmounted, closure_3_11, closure_3_10) };
                                            prop = guild(found[35])["bH+Fhl"];
                                            obj3 = localChannel(found[24]);
                                            return open("CHANNEL_REORDER_FAILED", obj);
                                          }
                                          clearTimeout(tmp.failureToastTimer);
                                          const _setTimeout = setTimeout;
                                          tmp.failureToastTimer = setTimeout(showToast, 1500);
                                        }
                                      }
                                      let obj2 = { text: formatToPlainString(prop, obj3), variant: "critical" };
                                      let open = ToastActionCreatorsDefault.open;
                                      ToastActionCreatorsDefault;
                                      let intl = tmp2(tmp3[16]).intl;
                                      formatToPlainString = intl.formatToPlainString;
                                      obj3 = { name: tmp2Result2.computeChannelName(closure_1_0, UserStore, RelationshipStore) };
                                      prop = require("module_4991")["bH+Fhl"];
                                      tmp2Result2 = useChannelName;
                                      open("CHANNEL_REORDER_FAILED", obj2);
                                    }
                                  });
                                } else {
                                  throw new TypeError("Trying to call a non-function");
                                }
                              } else {
                                throw new TypeError("Trying to call a non-function");
                              }
                            },
                  onCancel: finish,
                  isDismissable: false
                };
                const show = require("AlertActionCreators").show;
                AlertActionCreatorsDefault;
                intl3 = tmp5(tmp6[16]).intl;
                const intl4 = tmp5(tmp6[16]).intl;
                format = intl4.format;
                obj7 = { channelName: tmp5Result3.computeChannelName(localChannel, UserStore, RelationshipStore, true), categoryName: str };
                prop = tmp5(tmp6[16]).t["iKW+jY"];
                str = "";
                const tmp27 = UserStore;
                const tmp28 = RelationshipStore;
                tmp5Result3 = tmp5(dependencyMap[24]);
                if (null != channel) {
                  const tmp5Result4 = tmp5(dependencyMap[24]);
                  str = tmp5Result4.computeChannelName(channel, tmp27, tmp28);
                }
                intl = tmp5(tmp6[16]).intl;
                intl2 = tmp5(tmp6[16]).intl;
                show(obj3);
              }
            }
          }
        }
      }
    };
    new Map();
    return applyArgumentsResult;
  }
  componentWillUnmount() {
    this.unmounted = true;
    clearTimeout(this.failureToastTimer);
    clearTimeout(this.focusTimer);
    this.pendingFocusId = undefined;
  }
  componentDidMount() {
    this.updateNavigation();
  }
  componentDidUpdate(arg0) {
    this.updateNavigation(arg0);
    this.revealPendingRow();
  }
  updateNavigation(sortingType) {
    let channels;
    let closure_0;
    let fn2;
    let guild;
    let order;
    let stringResult;
    let user;
    const self = this;
    _require = closure_18(this.context);
    const props = this.props;
    ({ sortingType, navigation, guild, channels } = props);
    let tmp = null != sortingType;
    ({ order, user } = props);
    if (tmp) {
      tmp = sortingType === sortingType.sortingType;
    }
    if (tmp) {
      let tmp2 = null != sortingType;
      if (!tmp2) {
        tmp2 = order === sortingType.order && guild === sortingType.guild && channels === sortingType.channels;
      }
      tmp = tmp2;
    }
    if (!tmp) {
      let fn;
      const setOptions = navigation.setOptions;
      if (null != sortingType) {
        fn = () => null;
      }
      let obj = { headerLeft: fn, headerRight: fn2, headerTitle: stringResult };
      if (null != sortingType) {
        fn2 = () => {
          let intl;
          const obj = { textStyle: closure_0.headerRight, text: intl.string(intl5.t.i4jeWR), onPress: self.props.onDone };
          const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
          intl = intl5.intl;
          return authStore3(HeaderActionButton, obj);
        };
      } else {
        const obj2 = PermissionUtilsAll;
        if (obj2.canManageACategory(user, guild, channels._categories)) {
          fn2 = () => {
            let intl;
            const obj = { textStyle: closure_0.headerRight, text: intl.string(intl5.t["0dOFq+"]), onPress: self.handleSortStart };
            const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
            intl = intl5.intl;
            return authStore3(HeaderActionButton, obj);
          };
        }
      }
      stringResult = undefined;
      if (null != sortingType) {
        let intl = require("intl").intl;
        stringResult = intl.string(require("intl").t.OGiMXJ);
      }
      setOptions(obj);
    }
  }
  render() {
    let channels;
    let items1;
    let items2;
    let order;
    let sortingType;
    const self = this;
    const props = this.props;
    ({ channels, order, sortingType } = props);
    const hovering = this.state.hovering;
    let index;
    const items = [];
    const tmp2 = closure_18(this.context);
    const guild = props.guild;
    if (null != channels) {
      index = -1;
      const _categories = channels._categories;
      let item = _categories.forEach((channel) => {
        channel = channel.channel;
        let obj2;
        if ("null" !== channel.id) {
          let tmp = channels;
          const obj = channels(items[13]);
        }
        index = index + 1;
        obj2 = { data: [], category: channel, key: channel.id, index };
        const arr = obj2[channel.id];
        const item = arr.forEach((channel) => {
          channel = channel.channel;
          const tmp = null == sortingType || sortingType.has(channel.type);
          if (tmp) {
            index = index + 1;
            const data = obj2.data;
            obj2 = { key: channel.id, channel, sortingType, isHovered: hovering === channel.id, index };
            data.push(obj2);
          }
        });
        items.push(obj2);
      });
    }
    let obj = { style: tmp2.containerView, children: items2 };
    const tmp4 = closure_17;
    const obj3 = { ref: self.listRef, onContentSizeChange: self.revealPendingRow, onViewableItemsChanged: self.handleViewableItemsChanged, sections: items, sortingEnabled: null != sortingType, renderSectionHeader: self.renderSectionHeader, renderItem: self.renderItem, onRowMoved: self.handleDrop, order: items1, onHoverChange: null, renderActiveDivider: null, contentContainerStyle: self.props.contentContainerStyle, fontScale: self.props.fontScale };
    items1 = [closure_15];
    const tmp8 = sortingType(items[38]);
    HermesBuiltin.arraySpread(items1, order, 1);
    ({ handleHoverChange: obj2.onHoverChange, renderActiveDivider: obj2.renderActiveDivider } = self);
    items2 = [closure_16(tmp8, obj3), , ];
    let tmp6Result = null == sortingType;
    const tmp5 = closure_5;
    const tmp7 = items;
    if (tmp6Result) {
      const obj5 = { guild };
      tmp6Result = tmp6(CreateButton, obj5);
    }
    items2[1] = tmp6Result;
    items2[2] = closure_16(channels(tmp7[39]).NavScrim, {});
    return tmp4(tmp5, obj);
  }
  handleChannelPress(arg0) {
    const obj = ChannelSettingsActionCreators;
    obj.open(arg0);
  }
}
const prototype3 = GuildSettingsModalChannels.prototype;
GuildSettingsModalChannels.contextType = native2.ThemeContext;
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalChannels.tsx");

export default function GuildSettingsModalChannelsConnected(onDone) {
  let bottom;
  let contentContainerStyle;
  let require;
  ({ guildId: require, contentContainerStyle } = onDone);
  onDone = onDone.onDone;
  let obj = useNavigation;
  navigation = obj.useNavigation();
  let items = [GuildStore];
  const obj2 = get_initialized;
  const stateFromStores = obj2.useStateFromStores(items, () => GuildStore.getGuild(_require));
  const items1 = [GuildSettingsModalChannelsStore];
  const obj3 = get_initialized;
  const stateFromStores1 = obj3.useStateFromStores(items1, () => GuildSettingsModalChannelsStore.channels);
  const items2 = [UserStore];
  const obj4 = get_initialized;
  const stateFromStores2 = obj4.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    contentContainerStyle(bottom[53])(null != currentUser, "GuildSettingsModalChannelsConnected: currentUser cannot be undefined");
    return currentUser;
  });
  const items3 = [GuildSettingsModalChannelsStore];
  const obj5 = get_initialized;
  const stateFromStores3 = obj5.useStateFromStores(items3, () => GuildSettingsModalChannelsStore.channelList);
  const items4 = [GuildSettingsModalChannelsStore];
  const obj6 = get_initialized;
  const stateFromStores4 = obj6.useStateFromStores(items4, () => GuildSettingsModalChannelsStore.order);
  const items5 = [GuildSettingsModalChannelsStore];
  const obj7 = get_initialized;
  const stateFromStores5 = obj7.useStateFromStores(items5, () => GuildSettingsModalChannelsStore.sortingType);
  const tmp8 = contentContainerStyle(1634)();
  dependencyMap = tmp8;
  const items6 = [contentContainerStyle, tmp8.bottom, stateFromStores5];
  const memo = react.useMemo(() => {
    let tmp;
    if (null == stateFromStores5) {
      const items = [contentContainerStyle, ];
      const obj = { paddingBottom: bottom.bottom + 32 + 44 };
      items[1] = obj;
      tmp = items;
    } else {
      tmp = contentContainerStyle;
    }
    return tmp;
  }, items6);
  useFontScale;
  let tmp12 = null;
  if (null != stateFromStores4) {
    tmp12 = null;
    if (null != stateFromStores3) {
      tmp12 = null;
      if (null != stateFromStores1) {
        tmp12 = null;
        if (null != stateFromStores) {
          tmp12 = null;
          if (null != stateFromStores2) {
            const obj8 = { navigation, guild: stateFromStores, channels: stateFromStores1, user: stateFromStores2, channelList: stateFromStores3, order: stateFromStores4, sortingType: stateFromStores5, contentContainerStyle: memo, fontScale: tmp11, onDone };
            tmp12 = closure_16(GuildSettingsModalChannels, obj8);
          }
        }
      }
    }
  }
  return tmp12;
};
export { GuildSettingsModalChannels };
