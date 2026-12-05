// Module ID: 14957
// Function ID: 14958
// Name: InAppReportsChannelPreview
// Dependencies: [19, 17, 5057, 21, 5186, 575, 5803, 504, 5183, 5707, 1113, 6650, 6768, 2]
// Exports: default

// Module 14957 (InAppReportsChannelPreview)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { alignSelf: "stretch", marginHorizontal: 16, marginBottom: 16 }, borderColor: obj2, title: { lineHeight: 16, marginBottom: 8 }, itemContainer: obj3, guildInfo: { display: "flex", flexDirection: "row", alignItems: "center" }, guildName: { lineHeight: 18, marginStart: 8 }, channelContainer: obj4, channelItem: obj5, channelText: obj6, channelName: obj7, channelNameText: { flexShrink: 1 }, topic: { lineHeight: 20, marginTop: 8 } };
obj2 = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
createStyles = createStyles.createStyles;
obj3 = { minHeight: 40, borderRadius: nativeDefault.radii.sm, borderWidth: 1, padding: 8 };
obj4 = { gap: nativeDefault.space.PX_8 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, padding: nativeDefault.space.PX_16 };
obj6 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsChannelPreview.tsx");

export default function ChannelPreview(stageInstance) {
  let intl;
  let intl2;
  let items1;
  let items10;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  stageInstance = stageInstance.stageInstance;
  const channel = stageInstance.channel;
  const tmp = closure_7();
  const items = [GuildStore];
  const tmp4 = channel(5803)(channel);
  const obj = stageInstance(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let guild_id;
    const getGuild = GuildStore.getGuild;
    if (null != channel) {
      guild_id = channel.guild_id;
    } else {
      guild_id = stageInstance.guild_id;
    }
    return getGuild(guild_id);
  });
  if (null == stateFromStores) {
    return null;
  } else {
    let obj12;
    const tmp5Result = stageInstance(5183);
    const hexWithOpacityResult = tmp5Result.hexWithOpacity(tmp.borderColor.color, 0.08);
    if (null != channel) {
      const obj2 = { style: items1, children: items2 };
      items1 = [, ];
      ({ container: arr2[0], channelContainer: arr2[1] } = tmp);
      const obj3 = { accessibilityRole: "header", variant: "body-sm/medium", color: "text-default", children: intl.string(stageInstance(1113).t["EkdZ+M"]) };
      const Text = tmp5(5707).Text;
      intl = tmp5(1113).intl;
      items2 = [closure_5(Text, obj3), ];
      const obj4 = { style: items3, children: items4 };
      items3 = [, , ];
      ({ itemContainer: arr4[0], channelItem: arr4[1] } = tmp);
      const obj5 = { borderColor: hexWithOpacityResult };
      items3[2] = obj5;
      const obj6 = { guild: stateFromStores, size: stageInstance(6650).GuildIconSizes.NORMAL, selected: false };
      const tmp2Result = channel(6650);
      items4 = [closure_5(tmp2Result, obj6), ];
      const obj7 = { style: tmp.channelText, children: items6 };
      const obj8 = { style: tmp.channelName, children: items5 };
      const obj9 = { size: "sm", color: channel(575).colors.ICON_DEFAULT };
      const VoiceNormalIcon = tmp5(6768).VoiceNormalIcon;
      items5 = [closure_5(VoiceNormalIcon, obj9), ];
      const obj10 = { style: tmp.channelNameText, variant: "body-md/semibold", color: "mobile-text-heading-primary", lineClamp: 1, children: tmp4 };
      items5[1] = closure_5(stageInstance(5707).Text, obj10);
      items6 = [closure_6(View, obj8), ];
      const obj11 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, children: stateFromStores.name };
      items6[1] = closure_5(stageInstance(5707).Text, obj11);
      items4[1] = closure_6(View, obj7);
      items2[1] = closure_6(View, obj4);
      obj12 = obj2;
    } else {
      obj12 = { style: tmp.container, children: items7 };
      const obj13 = { style: tmp.title, accessibilityRole: "header", variant: "body-xs/semibold", children: intl2.string(stageInstance(1113).t.InbJ8x) };
      const Text2 = tmp5(5707).Text;
      intl2 = tmp5(1113).intl;
      items7 = [closure_5(Text2, obj13), ];
      const obj14 = { style: items8, children: items10 };
      items8 = [tmp.itemContainer, ];
      const obj15 = { borderColor: hexWithOpacityResult };
      items8[1] = obj15;
      const obj16 = { style: tmp.guildInfo, children: items9 };
      const obj17 = { guild: stateFromStores, size: stageInstance(6650).GuildIconSizes.XXSMALL, selected: false };
      const tmp2Result2 = channel(6650);
      items9 = [closure_5(tmp2Result2, obj17), ];
      const obj18 = { style: tmp.guildName, variant: "body-sm/medium", color: "text-default", children: stateFromStores.name };
      items9[1] = closure_5(stageInstance(5707).Text, obj18);
      items10 = [closure_6(View, obj16), ];
      const obj19 = { style: tmp.topic, variant: "body-md/semibold", color: "mobile-text-heading-primary", children: stageInstance.topic };
      items10[1] = closure_5(stageInstance(5707).Text, obj19);
      items7[1] = closure_6(View, obj14);
    }
    return closure_6(View, obj12);
  }
};
