// Module ID: 16485
// Function ID: 16486
// Name: UserPrimaryGuildListBottomSheet
// Dependencies: [32, 19, 17, 8377, 21, 5188, 1381, 575, 8647, 5250, 6802, 5619, 1113, 6653, 11662, 9308, 6895, 14555, 12, 5197, 14558, 14559, 7639, 7653, 7597, 5724, 7366, 7598, 5710, 7572, 8185, 2]
// Exports: default

// Module 16485 (UserPrimaryGuildListBottomSheet)
import _modDef12 from "module_12" /* 12 */;
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5197 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import GuildIconDefault from "GuildIcon" /* 6653 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7639 */;
import _mod8185 from "module_8185" /* 8185 */;
import GuildTagConstants from "GuildTagConstants" /* 8377 */;
import GuildTagAnalytics from "GuildTagAnalytics" /* 14558 */;
import openGuildTagCreateFlowDefault from "openGuildTagCreateFlow" /* 14559 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let num;
let obj2;
let react = react_mod;
const View = react_native.View;
const GuildTagBadgeSize = GuildTagConstants.GuildTagBadgeSize;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { titleContainer: { paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "center" }, guildIcon: { marginLeft: 4 }, tag: { padding: 2 }, tagStyles: { lineHeight: num }, divider: obj2, itemTrailingStyle: { flexDirection: "row", alignItems: "center", gap: 8, height: 20 }, searchContainer: { paddingHorizontal: 16, paddingTop: 16 }, searchRow: { flexDirection: "row", alignItems: "center", gap: 8 }, searchField: { flex: 1 }, emptyState: { alignItems: "center" }, noResults: { padding: 16, textAlign: "center" } };
createStyles = createStyles.createStyles;
num = 18;
if (PlatformUtils.isAndroid()) {
  num = 16;
}
obj2 = { backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_10 = createStyles(obj);
let closure_11 = react.memo(function Item(item) {
  let accessibilityRole;
  let accessibilityState;
  let end;
  let items;
  let name;
  let obj5;
  let profile;
  let selected;
  let showNoneIcon;
  let start;
  let tag;
  let tmp11Result;
  let tmp15;
  let tmp16;
  item = item.item;
  ({ selected, onSelectGuild: importDefault } = item);
  ({ start, end, showNoneIcon } = item);
  let tmp = closure_10();
  if (item != null) {
    profile = item.profile;
  }
  let guildTagBadgeUrl = null != item;
  if (guildTagBadgeUrl) {
    let badge;
    const getGuildTagBadgeUrl = item(8647).getGuildTagBadgeUrl;
    let id = item.id;
    item(8647);
    if (profile != null) {
      badge = profile.badge;
    }
    guildTagBadgeUrl = getGuildTagBadgeUrl(id, badge, GuildTagBadgeSize.SIZE_24);
  }
  let obj = item(5250);
  const radioA11yNative = obj.useRadioA11yNative({ selected });
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  const obj2 = {
    start,
    end,
    onPress() {
      let id;
      const tmp = importDefault;
      if (item != null) {
        id = item.id;
      }
      if (id == null) {
        id = null;
      }
      tmp(id);
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    },
    label: name,
    icon: tmp11Result,
    accessibilityRole,
    accessibilityState,
    trailing: tmp15(tmp16, obj5)
  };
  const TableRow = item(6802).TableRow;
  if (null != item) {
    name = item.name;
  } else {
    const intl = tmp8(1113).intl;
    name = intl.string(tmp8(1113).t.PoWNfe);
  }
  if (null != item) {
    const obj3 = { style: tmp.guildIcon, guild: item, size: item(6653).GuildIconSizes.SMALL_32 };
    const tmp14 = GuildIconDefault;
    tmp11Result = tmp11(tmp14, obj3);
  } else {
    tmp11Result = null;
    if (showNoneIcon) {
      const obj4 = { IconComponent: item(11662).DenyIcon };
      const Icon = tmp8(6802).TableRow.Icon;
      tmp11Result = tmp11(Icon, obj4);
    }
  }
  let tmp11Result2 = null != item;
  obj5 = { style: tmp.itemTrailingStyle, children: items };
  tmp15 = closure_8;
  tmp16 = View;
  if (tmp11Result2) {
    tmp11Result2 = null != profile;
  }
  if (tmp11Result2) {
    const obj11 = { containerStyles: null, textStyle: null, guildTag: tag, guildBadge: guildTagBadgeUrl, badgeSize: GuildTagBadgeSize.SIZE_16, textVariant: "heading-sm/semibold", textColor: "text-strong" };
    ({ tag: obj6.containerStyles, tagStyles: obj6.textStyle } = tmp);
    tag = profile.tag;
    const BaseGuildTagChiplet = tmp8(9308).BaseGuildTagChiplet;
    tmp11Result2 = tmp11(BaseGuildTagChiplet, obj11);
  }
  items = [tmp11Result2, closure_7(item(6895).FormRadio, { selected })];
  return closure_7(TableRow, obj2);
});
const UserPrimaryGuildListBottomSheet_str = "UserPrimaryGuildListBottomSheet";
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/UserPrimaryGuildListBottomSheet.tsx");

export default function UserPrimaryGuildListBottomSheet(availableGuilds) {
  let BottomSheetFlashList;
  let Button2;
  let Text;
  let c7;
  let divider;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let isUpsellVisible;
  let isUserProfileEditingRefresh;
  let items4;
  let items6;
  let obj12;
  let obj13;
  let obj14;
  let obj4;
  let onSelectGuild;
  let stringResult;
  let tmp18Result;
  let tmp19;
  let tmp6;
  availableGuilds = availableGuilds.availableGuilds;
  const selectedGuildId = availableGuilds.selectedGuildId;
  ({ onSelectGuild: dependencyMap, isUserProfileEditingRefresh } = availableGuilds);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  let first;
  let ref;
  c7 = undefined;
  let memo;
  let memo1;
  let tmp = closure_10();
  react = tmp;
  let tmp2 = availableGuilds;
  let tmp3 = dependencyMap;
  let intl = availableGuilds(1113).intl;
  const string = intl.string;
  const t = availableGuilds(1113).t;
  if (isUserProfileEditingRefresh) {
    stringResult = string(t["DUD+5n"]);
    tmp6 = tmp2;
  } else {
    stringResult = string(t.Fo0g9x);
    tmp6 = tmp2;
  }
  function handleCreateGuildTag() {
    const obj = GuildTagAnalytics;
    const result = obj.trackServerTagCreateClicked(UserPrimaryGuildListBottomSheet_str, false);
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideActionSheet();
    const tmp3 = openGuildTagCreateFlowDefault;
    tmp3(c7, AnalyticsLocationDefault.USER_SETTINGS_GUILD_TAG_CREATE_UPSELL);
  }
  const tmp7 = isUserProfileEditingRefresh(react.useState(""), 2);
  first = tmp7[0];
  const tmp9 = tmp7[1];
  ref = react.useRef(null);
  const tmp6Result = tmp6(14555);
  const guildTagCreationUpsell = tmp6Result.useGuildTagCreationUpsell(UserPrimaryGuildListBottomSheet_str);
  ({ creatableGuilds: c7, isUpsellVisible } = guildTagCreationUpsell);
  let items = [availableGuilds];
  memo = react.useMemo(() => {
    const obj = _modDef12;
    return obj.sortBy(availableGuilds, (name) => {
      const str = name.name;
      return str.toLowerCase();
    });
  }, items);
  const items1 = [memo, first];
  memo1 = react.useMemo(() => {
    let found;
    let str = first.trim();
    let formatted = str.toLowerCase();
    if ("" === formatted) {
      const items = [null];
      HermesBuiltin.arraySpread(items, memo, 1);
      found = items;
    } else {
      found = memo.filter((name) => {
        const str = name.name;
        formatted = str.toLowerCase();
        let hasItem = formatted.includes(formatted);
        const tmp = formatted;
        if (!hasItem) {
          const profile = name.profile;
          let flag;
          if (profile != null) {
            if (profile.tag != null) {
              const formatted1 = str2.toLowerCase();
              flag = formatted1.includes(tmp);
            }
          }
          if (flag == null) {
            flag = false;
          }
          hasItem = flag;
        }
        return hasItem;
      });
    }
    return found;
  }, items1);
  const items2 = [first];
  const effect = react.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.scrollToOffset({ offset: 0, animated: false });
    }
  }, items2);
  const items3 = [memo1, first];
  const effect1 = react.useEffect(() => {
    if ("" !== first.trim()) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl9.intl;
      const obj = { count: memo1.length };
      announce(intl.formatToPlainString(intl9.t.ZGVL3g, obj), "polite");
    }
  }, items3);
  if (0 === availableGuilds.length) {
    if (null == selectedGuildId) {
      if (isUpsellVisible) {
        let obj = { children: items4 };
        const ActionSheet = tmp6(7653).ActionSheet;
        let obj2 = { title: stringResult, subtitle: intl7.string(tmp6(1113).t["NV+MBV"]) };
        const BottomSheetTitleHeader = tmp6(7597).BottomSheetTitleHeader;
        intl7 = tmp6(1113).intl;
        items4 = [c7(BottomSheetTitleHeader, obj2), ];
        const obj3 = { style: tmp.emptyState, children: c7(Button2, obj4) };
        obj4 = { text: intl8.string(tmp6(1113).t["65zBhE"]), onPress: handleCreateGuildTag };
        Button2 = tmp6(5724).Button;
        intl8 = tmp6(1113).intl;
        items4[1] = c7(first, obj3);
        return memo(ActionSheet, obj);
      }
    }
  }
  const obj5 = { placeholder: intl2.string(tmp6(1113).t.uohsSv), accessibilityLabel: intl3.string(tmp6(1113).t.uohsSv), onChange: tmp9 };
  const SearchBar = tmp6(7366).SearchBar;
  intl2 = tmp6(1113).intl;
  intl3 = tmp6(1113).intl;
  const tmp17 = c7(SearchBar, obj5);
  const obj6 = { scrollable: true, startExpanded: !isUserProfileEditingRefresh, header: memo(tmp19, obj12), children: c7(BottomSheetFlashList, obj13) };
  const obj7 = { style: tmp.titleContainer, children: c7(tmp6(5710).Text, { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", accessibilityRole: "header", children: stringResult }) };
  const BottomSheet = tmp6(7598).BottomSheet;
  const items5 = [c7(first, obj7), ];
  const obj8 = { style: tmp.searchContainer, children: tmp18Result };
  tmp18Result = tmp17;
  tmp19 = memo1;
  if (isUpsellVisible) {
    const obj10 = { style: tmp.searchField, children: tmp17 };
    const obj9 = { style: tmp.searchRow, children: items6 };
    items6 = [c7(first, obj10), ];
    const obj11 = { text: intl4.string(tmp6(1113).t.CumH4u), accessibilityLabel: intl5.string(tmp6(1113).t.xO5QzM), variant: "secondary", size: "lg", onPress: handleCreateGuildTag };
    const Button = tmp6(5724).Button;
    intl4 = tmp6(1113).intl;
    intl5 = tmp6(1113).intl;
    items6[1] = c7(Button, obj11);
    tmp18Result = tmp18(tmp20, obj9);
  }
  obj12 = { children: items5 };
  items5[1] = c7(first, obj8);
  obj13 = {
    ref,
    maintainVisibleContentPosition: { disabled: true },
    accessibilityRole: "radiogroup",
    accessibilityLabel: stringResult,
    keyboardShouldPersistTaps: "handled",
    ListEmptyComponent: c7(Text, obj14),
    ItemSeparatorComponent() {
      const obj = { iconPush: true, style: divider.divider };
      return metroImportDefault(_mod8185.FormDivider, obj);
    },
    data: memo1,
    contentContainerStyle: { padding: 16 },
    keyExtractor(id) {
      let str = "none-guild-type";
      if (null != id) {
        str = id.id;
      }
      return str;
    },
    renderItem(arg0) {
      let id;
      let index;
      let item;
      let tmp3;
      ({ item, index } = arg0);
      const obj = { start: 0 === index, end: index === memo1.length - 1, item, selected: tmp3 === id, onSelectGuild: dependencyMap, showNoneIcon: isUserProfileEditingRefresh };
      tmp3 = selectedGuildId;
      const tmp = metroImportDefault;
      const tmp2 = closure_11;
      if (selectedGuildId == null) {
        tmp3 = null;
      }
      id = undefined;
      if (item != null) {
        id = item.id;
      }
      if (id == null) {
        id = null;
      }
      return tmp(tmp2, obj);
    }
  };
  BottomSheetFlashList = tmp6(7572).BottomSheetFlashList;
  obj14 = { variant: "body-md/normal", color: "text-muted", style: tmp.noResults, children: intl6.formatToPlainString(tmp6(1113).t.ZGVL3g, { count: 0 }) };
  Text = tmp6(5710).Text;
  intl6 = tmp6(1113).intl;
  return c7(BottomSheet, obj6);
};
