// Module ID: 18259
// Function ID: 18260
// Name: RedesignCategory
// Dependencies: [19, 17, 9724, 7562, 6046, 5745, 21, 5186, 575, 1381, 5708, 13726, 6809, 12842, 11845, 10606, 504, 5804, 13764, 18260, 18261, 7558, 1113, 7649, 11846, 6923, 2]
// Exports: CategoryChannel, RecentlyActiveCategory, SuggestedCategory, useCategoryPressEvents

// Module 18259 (RedesignCategory)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useChannelNameDefault from "useChannelName" /* 5804 */;
import CircleXIcon from "CircleXIcon" /* 6923 */;
import OptInChannelsActionCreators from "OptInChannelsActionCreators" /* 7558 */;
import Sheet_showSimpleActionSheet from "Sheet/showSimpleActionSheet" /* 7649 */;
import useFavoritesGuildCategoryAddActionDefault from "useFavoritesGuildCategoryAddAction" /* 13764 */;
import useFavoritesGuildCategoryFullNoticeDefault from "useFavoritesGuildCategoryFullNotice" /* 18260 */;
import useFavoritesGuildCategoryLongPressDefault from "useFavoritesGuildCategoryLongPress" /* 18261 */;
import react from "react" /* 19 */;
import RecentlyActiveCollapseStore from "RecentlyActiveCollapseStore" /* 9724 */;
import CategoryCollapseStore from "CategoryCollapseStore" /* 7562 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6046 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5745 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_12;
let closure_14;
let items;
let map1;
let metroImportAll;
let unpackModuleId;
function renderCategoryItem(muted) {
  let PressableOpacity;
  let handleAccessibilityAction;
  let icon;
  let items4;
  let note;
  let noteAlignment;
  let num;
  let obj6;
  let obj7;
  let onLongPress;
  let onPress;
  let tmp30;
  let trailingAction;
  let withMarginTop;
  ({ name, icon, note, noteAlignment } = muted);
  if (noteAlignment === undefined) {
    noteAlignment = "inline";
  }
  let flag = muted.muted;
  if (flag === undefined) {
    flag = false;
  }
  ({ onPress, onLongPress, withMarginTop, styles, trailingAction } = muted);
  const longPressAction = muted.longPressAction;
  let items = [styles.categoryWrapper, ];
  let obj = { paddingLeft: longPressAction(575).space.PX_16, marginTop: num, marginBottom };
  const accessibilityState = muted.accessibilityState;
  num = 0;
  const tmp = longPressAction;
  if (withMarginTop) {
    num = closure_9;
  }
  items[1] = obj;
  let tmp33Result = name;
  const tmp3 = marginBottom;
  if (typeof name === "string") {
    let str = "text-subtle";
    const Text = trailingAction(5708).Text;
    const tmp33 = closure_12;
    if (flag) {
      str = "text-muted";
    }
    obj2 = { experimental_useNativeText: true, variant: "body-sm/semibold", color: str, lineClamp: 1, style: styles.categoryText, children: name };
    tmp33Result = tmp33(Text, obj2);
  }
  let tmp5 = null;
  if (null != icon) {
    obj3 = { style: styles.iconWrapperStyles, children: icon };
    tmp5 = closure_12(View, obj3);
  }
  let Icon;
  if (trailingAction != null) {
    Icon = trailingAction.Icon;
  }
  if (Icon == null) {
    Icon = trailingAction(13726).PlusMediumIcon;
  }
  let tmp11Result = null;
  if (null != trailingAction) {
    const obj4 = { style: styles.endAlignedWrapper, children: closure_12(PressableOpacity, obj6) };
    ({ label: obj5.accessibilityLabel, perform: obj5.onPress } = trailingAction);
    obj6 = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, hitSlop, androidRippleConfig, children: closure_12(Icon, obj7) };
    PressableOpacity = trailingAction(6809).PressableOpacity;
    const colors = tmp(575).colors;
    obj7 = { accessible: false, size: "xxs", color: flag ? colors.ICON_MUTED : colors.TEXT_SUBTLE };
    tmp11Result = tmp11(View, obj4);
  }
  const items1 = [tmp33Result, , ];
  let tmp18 = null;
  const tmp17 = closure_13;
  if (null != note) {
    const obj8 = { style: "end" === noteAlignment ? styles.endAlignedWrapper : styles.noteWrapper, children: note };
    tmp18 = closure_12(View, obj8);
  }
  items1[1] = tmp18;
  items1[2] = tmp5;
  const tmp16Result = closure_14(tmp17, { children: items1 });
  const items2 = [];
  if (null != trailingAction) {
    const obj9 = { name, label: trailingAction.label };
    items2.push(obj9);
  }
  if (null != longPressAction) {
    const obj10 = { name: name2, label: longPressAction.label };
    items2.push(obj10);
  }
  if (null == onPress) {
    let tmp29Result;
    if (null == onLongPress) {
      let categoryMain = items;
      const tmp26 = closure_12;
      const tmp27 = View;
      if (null != tmp11Result) {
        categoryMain = styles.categoryMain;
      }
      const obj11 = { accessibilityRole: "header", style: categoryMain, children: tmp16Result };
      tmp29Result = tmp26(tmp27, obj11);
    }
    let tmp16Result2 = tmp29Result;
    if (null != tmp11Result) {
      const items3 = [styles.categoryRow, ];
      let num2 = 0;
      const tmp32 = View;
      if (withMarginTop) {
        num2 = closure_9;
      }
      const obj12 = { style: items3, children: items4 };
      const obj13 = { marginTop: num2, marginBottom: tmp3 };
      items3[1] = obj13;
      items4 = [tmp29Result, tmp11Result];
      tmp16Result2 = tmp16(tmp32, obj12);
    }
    return tmp16Result2;
  }
  const obj25 = { accessibilityRole: "header", accessibilityState, accessibilityActions: tmp30, onAccessibilityAction: handleAccessibilityAction, onPress, onLongPress, style: items, children: tmp16Result };
  tmp30 = undefined;
  const PressableHighlight = trailingAction(6809).PressableHighlight;
  const tmp29 = closure_12;
  if (items2.length > 0) {
    tmp30 = items2;
  }
  handleAccessibilityAction = undefined;
  if (items2.length > 0) {
    handleAccessibilityAction = function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if (c18 === actionName) {
        obj2 = trailingAction;
        if (trailingAction != null) {
          obj2.perform();
        }
      } else if (c19 === actionName) {
        const obj = longPressAction;
        if (longPressAction != null) {
          obj.perform();
        }
      }
    };
  }
  if (null != tmp11Result) {
    items = styles.categoryMain;
  }
  tmp29Result = tmp29(PressableHighlight, obj25);
}
const View = react_native.View;
({ CATEGORY_MARGIN_BOTTOM: metroImportAll, CATEGORY_MARGIN_TOP: c9, CATEGORY_NAME_LINE_HEIGHT: c10, CATEGORY_VERTICAL_PADDING: unpackModuleId } = RedesignChannelListConstants);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = Fragment);
const styles = createStyles.createStyles(() => {
  let obj4;
  const obj = { categoryWrapper: { display: "flex", flexDirection: "row", alignItems: "center", paddingVertical: unpackModuleId, paddingRight: nativeDefault.space.PX_16 }, categoryText: obj4, noteWrapper: { marginLeft: 4 }, iconWrapperStyles: { marginLeft: 4 }, endAlignedWrapper: { paddingLeft: nativeDefault.space.PX_8, marginLeft: "auto", alignSelf: "center" }, categoryRow: { flexDirection: "row", alignItems: "stretch", paddingRight: nativeDefault.space.PX_16 }, categoryMain: { flex: 1, flexDirection: "row", alignItems: "center", alignSelf: "stretch", paddingLeft: nativeDefault.space.PX_16, paddingVertical: tmp } };
  ({ display: "flex", flexDirection: "row", alignItems: "center", paddingVertical: unpackModuleId, paddingRight: nativeDefault.space.PX_16 });
  let num = 0;
  obj3 = PlatformUtils;
  if (obj3.isAndroid()) {
    num = -1;
  }
  obj4 = { flexShrink: 1, marginTop: num, lineHeight };
  ({ paddingLeft: nativeDefault.space.PX_8, marginLeft: "auto", alignSelf: "center" });
  ({ flexDirection: "row", alignItems: "stretch", paddingRight: nativeDefault.space.PX_16 });
  ({ flex: 1, flexDirection: "row", alignItems: "center", alignSelf: "stretch", paddingLeft: nativeDefault.space.PX_16, paddingVertical: unpackModuleId });
  return obj;
});
const hitSlop = { top: 16, bottom: 16, left: 16, right: 16 };
const androidRippleConfig = { borderless: true, radius: 16 };
let c18 = "add-to-category";
let c19 = "category-actions";
let obj = { flexShrink: 0, flexGrow: 0 };
let obj2 = { transform: items };
let merged = Object.assign(obj);
items = [{ rotate: "-90deg" }];
let obj3 = {};
let merged1 = Object.assign(obj);
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/RedesignCategory.tsx");

export const useCategoryStyles = styles;
export { renderCategoryItem };
export function useCategoryPressEvents(arg0, arg1) {
  let items;
  let items1;
  let closure_0 = arg0;
  let closure_1 = arg1;
  const obj = {
    onPress: react.useCallback(() => {
      const obj = channel(dependencyMap[14]);
      if (collapsed) {
        obj.categoryExpand(id);
      } else {
        obj.categoryCollapse(id);
      }
    }, items),
    onLongPress: react.useCallback(() => {
      const obj = channel(dependencyMap[15]);
      return obj.openChannelLongPressActionSheet(id);
    }, items1)
  };
  items = [arg0, arg1];
  items1 = [arg0];
  return obj;
}
export function CategoryChannel(channel) {
  let perform;
  let tmp13;
  let tmp16;
  let tmp17;
  channel = channel.channel;
  const withMarginTop = channel.withMarginTop;
  const tmp = styles();
  let obj = channel(504);
  const items = [CategoryCollapseStore, UserGuildSettingsStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { collapsed: CategoryCollapseStore.isCollapsed(channel.id), muted: UserGuildSettingsStore.isChannelMuted(channel.getGuildId(), channel.id) };
    return obj;
  });
  const collapsed = stateFromStoresObject.collapsed;
  const id = channel.id;
  const items1 = [id, collapsed];
  const muted = stateFromStoresObject.muted;
  const items2 = [id];
  const callback = react.useCallback(() => {
    const obj = channel(dependencyMap[14]);
    if (collapsed) {
      obj.categoryExpand(id);
    } else {
      obj.categoryCollapse(id);
    }
  }, items1);
  const callback1 = react.useCallback(() => {
    const obj = channel(dependencyMap[15]);
    return obj.openChannelLongPressActionSheet(id);
  }, items2);
  const tmp8 = useChannelNameDefault(channel);
  const tmp9 = useFavoritesGuildCategoryAddActionDefault(channel);
  const tmp10 = useFavoritesGuildCategoryFullNoticeDefault(channel, tmp8);
  const tmp11 = useFavoritesGuildCategoryLongPressDefault(channel);
  obj2 = { name: tmp8, muted, collapsed, onPress: callback, onLongPress: perform, withMarginTop, styles: tmp, note: tmp13, trailingAction: tmp9, longPressAction: tmp11 };
  perform = undefined;
  if (tmp11 != null) {
    perform = tmp11.perform;
  }
  if (perform == null) {
    perform = callback1;
  }
  tmp13 = null;
  if (null != tmp10) {
    const obj4 = { variant: "body-xs/medium", color: "text-muted", accessibilityLabel: null, children: null };
    ({ tooltip: obj3.accessibilityLabel, label: obj3.children } = tmp10);
    tmp13 = closure_12(tmp2(5708).Text, obj4);
  }
  const collapsed2 = obj2.collapsed;
  const merged = Object.assign(obj2, Object.assign({ collapsed: 0 }));
  const muted2 = merged.muted;
  const colors = nativeDefault.colors;
  const obj7 = { icon: closure_12(channel(12842).ChevronSmallDownIcon, { size: "xxs", color: tmp16, style: tmp17 }), accessibilityState: { expanded: !collapsed2 } };
  tmp16 = muted2 ? colors.ICON_MUTED : colors.TEXT_SUBTLE;
  tmp17 = collapsed2 ? obj2 : obj3;
  const merged1 = Object.assign(merged);
  return renderCategoryItem(obj7);
}
export function RecentlyActiveCategory(guildId) {
  let callback;
  let intl;
  let tmp7;
  let tmp8;
  guildId = guildId.guildId;
  const withMarginTop = guildId.withMarginTop;
  const tmp = styles();
  let obj = guildId(504);
  const items = [RecentlyActiveCollapseStore];
  const stateFromStores = obj.useStateFromStores(items, () => RecentlyActiveCollapseStore.isCollapsed(guildId));
  const items1 = [guildId, stateFromStores];
  obj2 = { name: intl.string(guildId(1113).t.uZyspD), collapsed: stateFromStores, onPress: callback, withMarginTop, styles: tmp };
  callback = react.useCallback(() => {
    const obj = OptInChannelsActionCreators;
    return obj.setRecentlyActiveCollapsed(guildId, !stateFromStores);
  }, items1);
  intl = guildId(1113).intl;
  const collapsed = obj2.collapsed;
  const merged = Object.assign(obj2, Object.assign({ collapsed: 0 }));
  const muted = merged.muted;
  const colors = stateFromStores(575).colors;
  obj3 = { icon: closure_12(guildId(12842).ChevronSmallDownIcon, { size: "xxs", color: tmp7, style: tmp8 }), accessibilityState: { expanded: !collapsed } };
  tmp7 = muted ? colors.ICON_MUTED : colors.TEXT_SUBTLE;
  tmp8 = collapsed ? obj2 : obj3;
  const merged1 = Object.assign(merged);
  return renderCategoryItem(obj3);
}
export function SuggestedCategory(guildId) {
  let callback;
  let intl;
  guildId = guildId.guildId;
  const channelIds = guildId.channelIds;
  const withMarginTop = guildId.withMarginTop;
  let items = [guildId, channelIds];
  const tmp = styles();
  let obj = { name: intl.string(guildId(1113).t.HbJ7eD), onPress: callback, withMarginTop, styles: tmp };
  callback = react.useCallback(() => {
    let intl;
    let items;
    let obj = { key: "REDESIGN_SUGGESTED_CHANNELS_CLEAR", options: items, hasIcons: true };
    obj2 = {
      label: intl.string(intl2.t.VkKicb),
      onPress() {
        const obj = guildId(dependencyMap[24]);
        obj.clearRecentChannels(closure_1_0, channelIds);
      },
      IconComponent: CircleXIcon.CircleXIcon
    };
    const showSimpleActionSheet = Sheet_showSimpleActionSheet.showSimpleActionSheet;
    Sheet_showSimpleActionSheet;
    intl = intl2.intl;
    items = [obj2];
    const result = showSimpleActionSheet(obj);
  }, items);
  intl = guildId(1113).intl;
  return renderCategoryItem(obj);
}
