// Module ID: 11852
// Function ID: 11853
// Name: ChannelBrowser
// Dependencies: [32, 19, 17, 9732, 7559, 5119, 5060, 6049, 1071, 5035, 21, 1381, 6670, 10891, 6796, 5189, 575, 5711, 7299, 11853, 504, 11855, 5221, 5021, 11851, 7367, 7573, 6805, 6812, 1113, 6926, 5907, 11857, 5807, 5251, 6894, 6822, 5702, 6701, 6802, 6815, 1188, 2]
// Exports: default

// Module 11852 (ChannelBrowser)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import Text_Text from "Text/Text" /* 5711 */;
import MarkupRulesUtils from "MarkupRulesUtils" /* 6796 */;
import MarkupInlineChannelMentionRules from "MarkupInlineChannelMentionRules" /* 10891 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import NewChannelsStore from "NewChannelsStore" /* 9732 */;
import GuildCategoryStore from "GuildCategoryStore" /* 7559 */;
import GuildChannelStore from "GuildChannelStore" /* 5119 */;
import GuildStore from "GuildStore" /* 5060 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6049 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1381 */;
import MarkupUtils from "MarkupUtils" /* 6670 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let closure_12;
let closure_14;
let items;
let map1;
let obj10;
let obj11;
let obj2;
let obj3;
let obj4;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
function ChannelTopicMention(children) {
  children = children.children;
  const obj = { variant, color: "mention-foreground", style: closure_17().channelMention, children };
  return authStore2(Text_Text.Text, obj);
}
function keyExtractor(section) {
  return "" + section.section + "-" + section.row;
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
const Fonts = Constants.Fonts;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let c15 = "body-xs/medium";
let PlatformUtils = PlatformUtils_mod;
PlatformUtils = PlatformUtils.isAndroid();
if (PlatformUtils) {
  let obj = { channelMention: obj2, guild: obj3, channel: obj4 };
  const reactParserFor = MarkupUtils.reactParserFor;
  let tmp5 = obj;
  let merged = Object.assign(MarkupUtils.topicRules);
  obj2 = {
    react(inContent, fn, key) {
        let inlineChannelMentionReact;
        let obj2;
        const obj = { children: inlineChannelMentionReact(inContent, fn, obj2) };
        obj2 = { textColor: "mention-foreground" };
        inlineChannelMentionReact = MarkupInlineChannelMentionRules.inlineChannelMentionReact;
        MarkupInlineChannelMentionRules;
        const merged = Object.assign(key);
        return authStore2(ChannelTopicMention, obj, key.key);
      }
  };
  const merged1 = Object.assign(MarkupUtils.topicRules.channelMention);
  obj3 = { react: MarkupRulesUtils.smartOutput };
  obj4 = { react: MarkupInlineChannelMentionRules.inlineChannelReact };
  let parseTopic = reactParserFor(obj);
} else {
  parseTopic = MarkupUtils.parseTopic;
}
let createStyles = createStyles_mod;
let obj5 = { channelMention: obj6, container: { flex: 1 }, header: obj7, categoryContainer: obj8, categoryTitle: { marginBottom: 0 }, channelTitle: { flexDirection: "row", alignItems: "center" }, selectAllContainer: { display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", flexShrink: 0 }, selectAllCheckbox: obj9, newBadge: { fontFamily: Fonts.DISPLAY_EXTRABOLD }, nuxCard: obj10, nuxCloseContainer: rect, nuxHeader: obj11, nuxHeaderText: { display: "flex", flexDirection: "row", alignItems: "center", marginBottom: 8 }, nuxBody: { textAlign: "center", marginBottom: 4 } };
obj6 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND };
createStyles = createStyles.createStyles;
obj7 = { marginTop: nativeDefault.space.PX_12, marginHorizontal: nativeDefault.space.PX_16 };
obj8 = { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
obj9 = { marginRight: nativeDefault.space.PX_4, transform: items };
items = [{ scale: 0.75 }];
obj10 = { position: "relative", padding: 0, marginTop: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, marginBottom: 0, borderRadius: nativeDefault.radii.md, alignItems: "center" };
rect = { position: "absolute", color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, top: 16, right: 16 };
obj11 = { width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", padding: 16, borderBottomLeftRadius: nativeDefault.radii.lg, borderBottomRightRadius: nativeDefault.radii.lg };
let closure_17 = createStyles(obj5);
let closure_20 = react.memo(function CategoryRow(channel) {
  let accessibilityState;
  let intl;
  let items1;
  let items2;
  let obj7;
  let str;
  let tmp11;
  channel = channel.channel;
  const onChannelClick = channel.onChannelClick;
  const tmp = closure_17();
  const items = [UserGuildSettingsStore];
  const tmp3 = onChannelClick(5807)(channel);
  const obj = channel(504);
  const stateFromStores = obj.useStateFromStores(items, () => UserGuildSettingsStore.isChannelOptedIn(channel.guild_id, channel.id));
  const obj2 = channel(5251);
  const checkboxA11yNative = obj2.useCheckboxA11yNative({ checked: stateFromStores });
  const obj3 = {
    style: tmp.categoryContainer,
    onPress() {
      return onChannelClick(channel.guild_id, channel.id, channel.id);
    },
    accessibilityRole: str,
    accessibilityState,
    children: closure_13(tmp11, { children: items1 })
  };
  str = "text";
  const PressableOpacity = channel(6812).PressableOpacity;
  if ("null" !== channel.id) {
    str = checkboxA11yNative.accessibilityRole;
  }
  accessibilityState = undefined;
  if ("null" !== channel.id) {
    accessibilityState = checkboxA11yNative.accessibilityState;
  }
  items1 = [, ];
  const obj4 = { style: tmp.categoryTitle, title: tmp3, lineClamp: 1 };
  items1[0] = closure_12(channel(6894).TableRowGroupTitle, obj4);
  let tmp10Result = null;
  tmp11 = closure_14;
  if ("null" !== channel.id) {
    const obj5 = { style: tmp.selectAllContainer, children: items2 };
    const obj6 = { style: tmp.selectAllCheckbox, children: closure_12(channel(6822).FormCheckbox, obj7) };
    obj7 = { checked: stateFromStores };
    items2 = [closure_12(View, obj6), ];
    const obj8 = { variant: "body-xs/semibold", color: "interactive-text-default", children: intl.string(channel(1113).t.mSQwnW) };
    const Text = tmp4(5711).Text;
    intl = tmp4(1113).intl;
    items2[1] = closure_12(Text, obj8);
    tmp10Result = tmp10(View, obj5);
  }
  items1[1] = tmp10Result;
  return closure_12(PressableOpacity, obj3);
});
let closure_21 = react.memo(function ChannelRow(channel) {
  let TextBadge;
  let _undefined;
  let c3;
  let forceChecked;
  let intl;
  let isFirst;
  let isLast;
  let items4;
  let obj12;
  let obj13;
  let obj15;
  let obj7;
  let obj8;
  let tmp18Result;
  let tmp19;
  let tmp3;
  channel = channel.channel;
  const guild = channel.guild;
  const onChannelClick = channel.onChannelClick;
  _slicedToArray = undefined;
  ({ isFirst, isLast, forceChecked } = channel);
  const tmp = closure_17();
  [tmp3, c3] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  const items = [UserGuildSettingsStore];
  const obj2 = channel(onChannelClick[20]);
  let stateFromStores = obj2.useStateFromStores(items, () => UserGuildSettingsStore.isChannelOptedIn(channel.guild_id, channel.id));
  const items1 = [NewChannelsStore];
  const items2 = [channel.id, guild];
  const obj3 = channel(onChannelClick[20]);
  let stateFromStores1 = obj3.useStateFromStores(items1, () => {
    let id;
    const shouldIndicateNewChannel = NewChannelsStore.shouldIndicateNewChannel;
    if (guild != null) {
      id = guild.id;
    }
    return shouldIndicateNewChannel(id, channel.id);
  }, items2);
  const items3 = [UserGuildSettingsStore];
  const obj4 = channel(onChannelClick[20]);
  const stateFromStores2 = obj4.useStateFromStores(items3, () => {
    const isChannelOptedInResult = null != channel.parent_id && UserGuildSettingsStore.isChannelOptedIn(tmp.guild_id, tmp.parent_id);
    return isChannelOptedInResult;
  });
  let topic = channel.topic;
  let isGuildVocalResult = null != topic;
  const obj = react;
  const tmp10 = guild(onChannelClick[33])(channel);
  const tmp9 = guild;
  if (isGuildVocalResult) {
    isGuildVocalResult = 0 !== topic.length;
  }
  if (!isGuildVocalResult) {
    isGuildVocalResult = channel.isGuildVocal();
  }
  if (!isGuildVocalResult) {
    const tmp4Result = channel(onChannelClick[21]);
    topic = tmp4Result.getActiveAgoTimestamp(channel.id);
  }
  const callback = obj.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.width);
  }, []);
  const tmp4Result5 = channel(onChannelClick[37]);
  const token = tmp4Result5.useToken(tmp9(tmp5[16]).modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  channel(onChannelClick[37]);
  if (null == guild) {
    return null;
  } else {
    const tmp4Result7 = channel(onChannelClick[38]);
    const channelIconWithGuild = tmp4Result7.getChannelIconWithGuild(channel, guild);
    let rulesChannelId;
    const getChannelIconComponent = channel(onChannelClick[38]).getChannelIconComponent;
    channel(onChannelClick[38]);
    if (guild != null) {
      rulesChannelId = guild.rulesChannelId;
    }
    const obj5 = { isRulesChannel: rulesChannelId === channel.id };
    const channelIconComponent = getChannelIconComponent(channel, obj5);
    const obj6 = {
      start: isFirst,
      end: isLast,
      disabled: stateFromStores2,
      icon: closure_12(channel(onChannelClick[40]).TableRowIcon, obj7),
      label: tmp19(View, obj8),
      subLabel: tmp18Result,
      onPress() {
          return onChannelClick(guild.id, channel.id, channel.parent_id);
        },
      checked: stateFromStores
    };
    const TableCheckboxRow = tmp4(tmp5[39]).TableCheckboxRow;
    let tmp21;
    obj7 = { source: channelIconWithGuild, IconComponent: channelIconComponent };
    obj8 = { style: tmp.channelTitle, children: items4 };
    const Text = tmp4(tmp5[17]).Text;
    tmp19 = closure_13;
    if (stateFromStores1) {
      tmp21 = { marginRight: tmp3 + 8 };
      const obj9 = { marginRight: tmp3 + 8 };
    }
    const obj10 = { lineClamp: 1, style: tmp21, variant: token, color: tmp15, children: tmp10 };
    items4 = [closure_12(Text, obj10), ];
    if (stateFromStores1) {
      const obj11 = { style: obj12, onLayout: callback, children: closure_12(TextBadge, obj13) };
      obj12 = { marginLeft: -tmp3 };
      obj13 = { color: channel(onChannelClick[41]).BadgeColors.BRAND, text: intl.string(channel(onChannelClick[29]).t.y2b7CA), textStyle: tmp.newBadge };
      TextBadge = tmp4(tmp5[41]).TextBadge;
      intl = tmp4(tmp5[29]).intl;
      stateFromStores1 = tmp18(tmp20, obj11);
    }
    items4[1] = stateFromStores1;
    tmp18Result = null;
    if (null != topic) {
      tmp18Result = null;
      if (topic.length > 0) {
        const obj14 = { variant: bodyxsmedium, color: "text-subtle", lineClamp: 1, includeFontPadding: true, children: parseTopic(topic, true, obj15) };
        obj15 = { allowLinks: true, allowGameMentions: true, channelId: channel.id, shouldCloseModal: true, textVariant: bodyxsmedium, linkVariant: bodyxsmedium, textColor: "text-subtle" };
        const Text2 = tmp4(tmp5[17]).Text;
        tmp18Result = tmp18(Text2, obj14);
      }
    }
    if (!stateFromStores) {
      stateFromStores = stateFromStores2;
    }
    if (!stateFromStores) {
      stateFromStores = forceChecked;
    }
    return closure_12(TableCheckboxRow, obj6);
  }
});
let result = size.fileFinishedImporting("modules/opt_in_channels/native/ChannelBrowser.tsx");

export default function ChannelBrowser(guildId) {
  let Text;
  let closure_1;
  let constants;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items5;
  let items6;
  let items7;
  let obj10;
  let obj16;
  guildId = guildId.guildId;
  let onChannelClick;
  let stateFromStores;
  let filterCategoriesByQuery;
  let tmp = closure_17();
  let tmp2 = stateFromStores(filterCategoriesByQuery.useState(""), 2);
  importDefault = tmp2[1];
  let tmp4 = importDefault;
  const tmp5 = onChannelClick;
  const first = tmp2[0];
  const insets = require("useSafeAreaInsetsKeyboardAware")({ includeKeyboardHeight: true }).insets;
  onChannelClick = require("useBatchUpdateChannelSettings")(guildId).onChannelClick;
  let obj = guildId(onChannelClick[20]);
  let items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  let obj2 = guildId(onChannelClick[20]);
  const items1 = [GuildCategoryStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => GuildCategoryStore.getCategories(guildId));
  const items2 = [GuildChannelStore];
  const obj3 = guildId(onChannelClick[20]);
  const stateFromStores2 = obj3.useStateFromStores(items2, () => GuildChannelStore.getChannels(guildId));
  const obj4 = guildId(onChannelClick[21]);
  filterCategoriesByQuery = obj4.useFilterCategoriesByQuery(guildId, stateFromStores1, stateFromStores2, first);
  const obj5 = guildId(onChannelClick[22]);
  let result = obj5.useIsDismissibleContentDismissed_UNSAFE(guildId(onChannelClick[23]).DismissibleContent.CHANNEL_BROWSER_NUX);
  const obj6 = guildId(onChannelClick[21]);
  const channelBrowserSections = obj6.useChannelBrowserSections(guildId, filterCategoriesByQuery, 64);
  const items3 = [filterCategoriesByQuery, channelBrowserSections];
  const memo = filterCategoriesByQuery.useMemo(() => {
    const items = [];
    const item = channelBrowserSections.forEach((rowCount, section) => {
      let channel1;
      let tmp2;
      if (rowCount.rowCount > 0) {
        let num;
        const channel = filterCategoriesByQuery._categories[section].channel;
        const obj2 = { isSection: true, section, row: -1, channel, isLast: false };
        items.push(obj2);
        for (let num = 0; num < rowCount.rowCount; num = num + 1) {
          let obj = { isSection: false, section, row: num, channel: channel1, isLast: num >= tmp2[channel.id].length - 1 };
          let tmp3 = filterCategoriesByQuery[channel.id][num];
          channel1 = undefined;
          let push = items.push;
          tmp2 = filterCategoriesByQuery;
          if (tmp3 != null) {
            channel1 = tmp3.channel;
          }
          let arr2 = push(obj);
        }
      }
    });
    return items;
  }, items3);
  const obj7 = guildId(onChannelClick[24]);
  const result1 = obj7.hasNotSetUpChannelOptIn(guildId);
  const effect = filterCategoriesByQuery.useEffect(() => {
    const obj = guildId(onChannelClick[22]);
    const obj2 = { dismissAction: constants.DISMISS };
    const result = obj.UNSAFE_markDismissibleContentAsDismissed(guildId(onChannelClick[23]).DismissibleContent.CHANNEL_BROWSER_NEW_BADGE_NUX, obj2);
  });
  const items4 = [stateFromStores, result1, onChannelClick];
  const obj8 = { style: tmp.container, children: items5 };
  const obj9 = { style: tmp.header, children: closure_12(guildId(onChannelClick[25]).SearchBar, obj10) };
  const callback = filterCategoriesByQuery.useCallback((item) => {
    const channel = item.item.channel;
    let tmp4 = null;
    if (null != channel) {
      let tmp5Result;
      if (tmp) {
        const obj2 = { channel, onChannelClick };
        tmp5Result = tmp5(closure_20, obj2, channel.id);
      } else {
        const obj = { channel, guild: stateFromStores, isFirst: 0 === tmp2, isLast: tmp3, forceChecked: result1, onChannelClick };
        tmp5Result = tmp5(closure_21, obj, channel.id);
      }
      tmp4 = tmp5Result;
    }
    return tmp4;
  }, items4);
  obj10 = {
    size: "md",
    onChange(arg0) {
      return closure_1(arg0);
    }
  };
  items5 = [closure_12(channelBrowserSections, obj9), ];
  let tmp17Result = null;
  const FlashList = guildId(onChannelClick[26]).FlashList;
  if (!result) {
    const obj11 = { style: tmp.nuxCard, children: items6 };
    const Card = tmp6(tmp5[27]).Card;
    const obj12 = {
      onPress: function handleDismissNux() {
          const obj = guildId(onChannelClick[22]);
          const obj2 = { dismissAction: constants.DISMISS };
          const result = obj.UNSAFE_markDismissibleContentAsDismissed(guildId(onChannelClick[23]).DismissibleContent.CHANNEL_BROWSER_NUX, obj2);
        },
      accessibilityRole: "button",
      accessibilityLabel: intl.string(guildId(tmp5[29]).t.cpT0Cq),
      style: tmp.nuxCloseContainer,
      children: closure_12(guildId(tmp5[30]).CircleXIcon, {})
    };
    const PressableOpacity = tmp6(tmp5[28]).PressableOpacity;
    intl = tmp6(tmp5[29]).intl;
    items6 = [closure_12(PressableOpacity, obj12), , ];
    const obj13 = { source: tmp4(tmp5[32]) };
    const tmp4Result = tmp4(tmp5[31]);
    items6[1] = closure_12(tmp4Result, obj13);
    const obj14 = { style: tmp.nuxHeader, children: items7 };
    const obj15 = { style: tmp.nuxHeaderText, children: closure_12(Text, obj16) };
    obj16 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: intl2.string(guildId(tmp5[29]).t.utqWEC) };
    Text = tmp6(tmp5[17]).Text;
    intl2 = tmp6(tmp5[29]).intl;
    items7 = [closure_12(channelBrowserSections, obj15), , ];
    const obj17 = { variant: "body-sm/normal", color: "text-default", style: tmp.nuxBody, children: intl3.string(guildId(tmp5[29]).t["+9etcM"]) };
    const Text2 = tmp6(tmp5[17]).Text;
    intl3 = tmp6(tmp5[29]).intl;
    items7[1] = closure_12(Text2, obj17);
    const obj18 = { variant: "body-sm/normal", color: "text-default", style: tmp.nuxBody, children: intl4.format(guildId(tmp5[29]).t.Z0axjk, {}) };
    const Text3 = tmp6(tmp5[17]).Text;
    intl4 = tmp6(tmp5[29]).intl;
    items7[2] = closure_12(Text3, obj18);
    items6[2] = closure_13(channelBrowserSections, obj14);
    tmp17Result = tmp17(Card, obj11);
  }
  const obj19 = { ListHeaderComponent: tmp17Result, accessibilityLabel: intl5.string(guildId(tmp5[29]).t.et6wav), renderItem: callback, data: memo, contentContainerStyle: { paddingBottom: insets.bottom + tmp4(tmp5[16]).space.PX_16, paddingHorizontal: tmp4(tmp5[16]).space.PX_16 }, keyExtractor };
  intl5 = tmp6(tmp5[29]).intl;
  ({ paddingBottom: insets.bottom + tmp4(tmp5[16]).space.PX_16, paddingHorizontal: tmp4(tmp5[16]).space.PX_16 });
  items5[1] = closure_12(FlashList, obj19);
  return closure_13(channelBrowserSections, obj8);
};
