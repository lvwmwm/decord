// Module ID: 19339
// Function ID: 19340
// Name: GuildHomeResources
// Dependencies: [19, 17, 5151, 5230, 6235, 5231, 1071, 21, 19340, 19341, 5299, 575, 504, 9083, 12776, 19342, 6130, 13565, 1418, 6933, 5827, 6791, 6023, 1114, 19333, 1100, 7024, 5841, 2]
// Exports: default

// Module 19339 (GuildHomeResources)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import router_utils from "router_utils" /* 1100 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6130 */;
import GuildOnboardingHomeActionCreators from "GuildOnboardingHomeActionCreators" /* 13565 */;
import useResourceChannelsDefault from "useResourceChannels" /* 19333 */;
import _modDef19340 from "module_19340" /* 19340 */;
import _modDef19341 from "module_19341" /* 19341 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import MessageStore from "MessageStore" /* 6235 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
let closure_12;
let obj6;
let tmp2;
let unpackModuleId;
const FastImageDefault = tmp2(6023);
function ResourceChannelRow(channelId) {
  let closure_2;
  let description;
  let getEmbedColor;
  let icon;
  let id;
  let intl;
  let items4;
  let items5;
  let obj11;
  let obj13;
  let obj16;
  let obj17;
  let title;
  let tmp10Result4;
  let tmp10Result5;
  channelId = channelId.channelId;
  ({ title, icon, description } = channelId);
  dependencyMap = undefined;
  let tmp = closure_14();
  obj = channelId(504);
  const items = [ChannelStore];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  let obj2 = channelId(504);
  const items1 = [PermissionStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => PermissionStore.can(constants.VIEW_CHANNEL, stateFromStores));
  const items2 = [MessageStore];
  const obj3 = channelId(504);
  const stateFromStores2 = obj3.useStateFromStores(items2, () => MessageStore.getMessages(channelId));
  const firstResult = stateFromStores2.first();
  const obj5 = channelId(9083);
  const forumPostMediaProperties = obj5.useForumPostMediaProperties(firstResult, false);
  let length;
  const obj6 = channelId(9083);
  const firstMediaIsEmbed = obj6.useFirstMediaIsEmbed(firstResult, false);
  if (forumPostMediaProperties != null) {
    length = forumPostMediaProperties.length;
  }
  let first = null;
  if (length > 0) {
    first = forumPostMediaProperties[0];
  }
  const tmp2Result = channelId(12776);
  let flag = tmp2Result.useSharedMediaProps({ channel: stateFromStores, media: first }).shouldObscure;
  const tmp11 = stateFromStores(19342)(firstResult);
  const tmp12 = null != stateFromStores && null == stateFromStores2.first() && !stateFromStores2.loadingMore && !stateFromStores2.ready && !stateFromStores2.hasFetched;
  dependencyMap = tmp12;
  const items3 = [channelId, tmp12];
  const effect = react.useEffect(() => {
    const tmp = closure_2;
    if (tmp) {
      const obj2 = { channelId, after: channelId, limit: 5 };
      obj = MessageActionCreatorsDefault;
      const messages = obj.fetchMessages(obj2);
    }
  }, items3);
  [][0] = stateFromStores;
  if (null != stateFromStores) {
    if (stateFromStores1) {
      const obj4 = { channelId: stateFromStores.id, icon };
      const tmp10Result = stateFromStores(1418);
      const resourceChannelIconURL = tmp10Result.getResourceChannelIconURL(obj4);
      const obj7 = { onPress: tmp14, style: tmp.channelContainer, children: items5 };
      const obj8 = { style: tmp.textContent, children: items4 };
      const PressableOpacity = tmp2(6933).PressableOpacity;
      const obj9 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: title };
      items4 = [closure_11(tmp2(5827).Text, obj9), , ];
      let tmp19Result = tmp16 && null != tmp11;
      const tmp18 = View;
      if (tmp19Result) {
        const obj10 = { variant: "body-sm/normal", color: "text-default", style: tmp.messageContent, lineClamp: 3, ellipsizeMode: "tail", children: tmp10Result4.parse(tmp11, true, obj11) };
        const Text = tmp2(5827).Text;
        obj11 = { guildId: null, channelId: null };
        ({ guild_id: obj15.guildId, id: obj15.channelId } = stateFromStores);
        tmp10Result4 = stateFromStores(6791);
        tmp19Result = tmp19(Text, obj10);
      }
      items4[1] = tmp19Result;
      let tmp19Result4 = !tmp16;
      if (tmp19Result4) {
        const obj12 = { variant: "body-sm/normal", color: "text-default", style: tmp.messageContent, lineClamp: 3, ellipsizeMode: "tail", children: tmp10Result5.parse(description, true, obj13) };
        const Text2 = tmp2(5827).Text;
        obj13 = { guildId: null, channelId: null };
        ({ guild_id: obj18.guildId, id: obj18.channelId } = stateFromStores);
        tmp10Result5 = stateFromStores(6791);
        tmp19Result4 = tmp19(Text2, obj12);
      }
      items4[2] = tmp19Result4;
      items5 = [closure_12(tmp18, obj8), , ];
      let tmp19Result5 = null;
      if (null != icon) {
        tmp19Result5 = null;
        if (null != resourceChannelIconURL) {
          const obj14 = { accessible: false, accessibilityLabel: intl.formatToPlainString(channelId(1114).t.j0PnmZ, obj16), source: obj17, style: tmp.icon };
          const tmp10Result6 = stateFromStores(6023);
          intl = tmp2(1114).intl;
          obj16 = { name: title };
          obj17 = { uri: resourceChannelIconURL };
          tmp19Result5 = tmp19(tmp10Result6, obj14);
        }
      }
      items5[1] = tmp19Result5;
      let tmp19Result6 = null;
      if (null == resourceChannelIconURL) {
        tmp19Result6 = null;
        if (null != firstResult) {
          let blocked;
          if (firstResult != null) {
            blocked = firstResult.blocked;
          }
          tmp19Result6 = null;
          if (!blocked) {
            tmp19Result6 = null;
            if (null != first) {
              const obj19 = { channel: stateFromStores, media: first, isEmbed: firstMediaIsEmbed, embedLeftBorderColor: getEmbedColor(firstResult, flag), firstMessageId: id, containerStyle: tmp.thumbnail };
              const ForumPostMediaThumbnail = tmp2(12776).ForumPostMediaThumbnail;
              getEmbedColor = tmp2(9083).getEmbedColor;
              channelId(9083);
              if (flag == null) {
                flag = false;
              }
              id = undefined;
              if (firstResult != null) {
                id = firstResult.id;
              }
              tmp19Result6 = tmp19(ForumPostMediaThumbnail, obj19);
            }
          }
        }
      }
      items5[2] = tmp19Result6;
      return closure_12(PressableOpacity, obj7);
    }
  }
  return null;
}
const View = react_native.View;
({ Permissions: c9, Routes: c10 } = Constants);
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19340 };
obj[1] = obj2;
let obj3 = { uri: _modDef19340 };
obj[2] = obj3;
let obj4 = { uri: _modDef19341 };
obj[3] = obj4;
let obj5 = { container: { paddingHorizontal: 12, display: "flex", flexDirection: "column", alignItems: "center" }, emptyStateContainer: { padding: 20, display: "flex", flexDirection: "column", alignItems: "center" }, channelContainer: obj6, messageContent: { marginTop: 8 }, textContent: { flex: 1 }, thumbnail: { marginLeft: 8 }, emptyStateImage: { marginTop: 12, marginBottom: 20, width: 223, aspectRatio: 1.5308924485125859 }, icon: { width: 72, height: 72 } };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, marginBottom: 8, padding: 12, borderRadius: nativeDefault.radii.sm, display: "flex", flexDirection: "row", alignItems: "flex-start" };
let closure_14 = createStyles.createStyles(obj5);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/GuildHomeResources.tsx");

export default function GuildHomeResources(guildId) {
  let intl;
  let intl2;
  let items;
  let obj5;
  let tmp6;
  guildId = guildId.guildId;
  let tmp = closure_14();
  const arr = useResourceChannelsDefault(guildId);
  if (0 === arr.length) {
    const obj2 = { style: tmp.emptyStateContainer, children: items };
    const obj3 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: intl.string(guildId(1114).t.owvC9U) };
    const Heading = guildId(5827).Heading;
    intl = guildId(1114).intl;
    items = [closure_11(Heading, obj3), , ];
    const obj4 = { style: tmp.emptyStateImage, source: obj5.getAssetSource(obj) };
    const tmp2Result = FastImageDefault;
    obj5 = guildId(7024);
    items[1] = closure_11(tmp2Result, obj4);
    const obj6 = {
      onPress() {
          const defaultChannel = GuildChannelStore.getDefaultChannel(guildId);
          const tmp = guildId;
          if (null != defaultChannel) {
            obj = router_utils;
            obj.transitionTo(authStore.CHANNEL(tmp, defaultChannel.id));
          }
        },
      text: intl2.string(guildId(1114).t["3iCBUn"])
    };
    const Button = guildId(5841).Button;
    intl2 = guildId(1114).intl;
    items[2] = closure_11(Button, obj6);
    tmp6 = closure_12(View, obj2);
  } else {
    obj = {
      style: tmp.container,
      children: arr.map((channelId) => {
          obj = { channelId: channelId.channelId, title: channelId.title, icon: channelId.icon, description: channelId.description };
          return closure_1_11(ResourceChannelRow, obj, "resource-" + channelId.channelId);
        })
    };
    tmp6 = closure_11(View, obj);
  }
  return tmp6;
};
