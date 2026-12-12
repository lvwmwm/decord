// Module ID: 19034
// Function ID: 19035
// Name: GuildFeedBanner
// Dependencies: [19, 17, 15457, 5115, 19035, 1071, 21, 5244, 575, 1659, 1500, 6050, 15458, 1381, 1416, 6712, 504, 19036, 5958, 5251, 19037, 19038, 5788, 6696, 6708, 5762, 1188, 6866, 5953, 1113, 11807, 9395, 2]

// Module 19034 (GuildFeedBanner)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import timing_timing from "timing/timing" /* 5788 */;
import timingPresets from "timingPresets" /* 6696 */;
import GuildPopoutActionCreators from "GuildPopoutActionCreators" /* 15458 */;
import react from "react" /* 19 */;
import GuildPopoutStore from "GuildPopoutStore" /* 15457 */;
import GuildStore from "GuildStore" /* 5115 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19035 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let set;

let GUILD_FEED_CARD_MARGIN_HORIZONTAL;
let c10;
let c9;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
function GuildFeedBanner(guild) {
  let hideDescription;
  let hideMemberCount;
  let intl;
  let intl2;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj21;
  let obj5;
  let obj7;
  let obj9;
  let tmp5;
  let tmp6;
  let tmp8Result;
  let tmp8Result4;
  guild = guild.guild;
  let description = guild.description;
  ({ hideDescription, hideMemberCount } = guild);
  const tmp = closure_11();
  let obj = guild(1659);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = guild(1659);
  const items = [closure_12, sharedValue];
  let c0;
  [tmp5, tmp6] = items;
  class GuildFeedBannerTsx1 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items1 = [tmp6];
  GuildFeedBannerTsx1.__closure = items1;
  GuildFeedBannerTsx1.__workletHash = 17188862726401;
  GuildFeedBannerTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(GuildFeedBannerTsx1);
  const bound = Math.max(0.22 * sharedValue(1500)().height, closure_7);
  const items2 = [guild];
  const tmp10 = sharedValue(6050)();
  const effect = react.useEffect(() => {
    const obj = GuildPopoutActionCreators;
    const guildForPopout = obj.fetchGuildForPopout(guild.id);
  }, items2);
  const items3 = [guild];
  let memo = react.useMemo(() => {
    const features = guild.features;
    let hasItem = features.has(GuildFeatures.ANIMATED_BANNER);
    if (hasItem) {
      const obj = PlatformUtils;
      hasItem = !obj.isAndroid();
    }
    let guildBannerSource = null;
    if (null != guild.banner) {
      const obj7 = { id: null, banner: null };
      ({ id: obj3.id, banner: obj3.banner } = guild);
      const obj2 = AvatarUtilsDefault;
      guildBannerSource = obj2.getGuildBannerSource(obj7, hasItem);
    }
    let guildHomeHeaderSource = guildBannerSource;
    if (null != guild) {
      guildHomeHeaderSource = guildBannerSource;
      if (null != guild.homeHeader) {
        const obj8 = { id: null, homeHeader: null };
        ({ id: obj5.id, homeHeader: obj5.homeHeader } = guild);
        const obj4 = AvatarUtilsDefault;
        guildHomeHeaderSource = obj4.getGuildHomeHeaderSource(obj8);
      }
    }
    return guildHomeHeaderSource;
  }, items3);
  const name = guild.name;
  const tmp11 = react;
  if (description == null) {
    description = guild.description;
  }
  const tmp2Result = guild(6712);
  const guildBadgeSource = tmp2Result.getGuildBadgeSource(guild);
  const items4 = [GuildPopoutStore];
  const items5 = [guild];
  const tmp2Result3 = guild(504);
  const discoverableGuild = tmp2Result3.useStateFromStoresObject(items4, () => {
    const obj = { discoverableGuild: GuildPopoutStore.getGuild(guild.id) };
    return obj;
  }, items5).discoverableGuild;
  const obj3 = { style: tmp.container, children: items7 };
  let obj4 = { style: items6, children: closure_9(tmp8Result, obj5) };
  items6 = [{ height: bound, width: "100%" }, animatedStyle];
  const tmp15 = sharedValue(19036)();
  View = tmp8(1659).View;
  obj5 = {
    style: tmp.bannerImage,
    source: memo,
    onLoad: function handleLoad() {
      set = sharedValue.set;
      const obj = timing_timing;
      const result = set(obj.withTiming(1, timingPresets.timingSlow));
    }
  };
  tmp8Result = sharedValue(5958);
  if (memo == null) {
    let tmp8Result3;
    const tmp2Result4 = guild(5251);
    if (tmp2Result4.isThemeDark(tmp10)) {
      tmp8Result3 = tmp8(19037);
    } else {
      tmp8Result3 = tmp8(19038);
    }
    memo = tmp8Result3;
  }
  items7 = [closure_9(View, obj4), ];
  const obj6 = { style: items8, children: closure_10(View, obj7) };
  items8 = [, ];
  ({ headerContainer: arr9[0], headerBorder: arr9[1] } = tmp);
  obj7 = { style: items9, children: items10 };
  items9 = [tmp.content, { width: tmp15, marginTop: -32 }];
  let obj8 = { style: tmp.guildIconContainer, children: closure_9(tmp8Result4, obj9) };
  obj9 = { style: tmp.avatar, guild, size: guild(6708).GuildIconSizes.XLARGE, animate: true };
  tmp8Result4 = sharedValue(6708);
  items10 = [closure_9(View, obj8), , , ];
  const obj10 = { style: tmp.textContainer, children: items11 };
  items11 = [, ];
  const obj11 = { lineClamp: 1, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp.title, children: name };
  items11[0] = closure_9(guild(5762).Heading, obj11);
  let tmp18Result = null;
  if (null != guildBadgeSource) {
    const obj12 = { style: tmp.icon, source: guildBadgeSource, disableColor: true };
    tmp18Result = tmp18(tmp2(1188).Icon, obj12);
  }
  items11[1] = tmp18Result;
  items10[1] = closure_10(View, obj10);
  let tmp18Result2 = null;
  if (null != description) {
    const obj13 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", children: description };
    tmp18Result2 = tmp18(tmp2(5762).Text, obj13);
  }
  items10[2] = tmp18Result2;
  let tmp16Result4 = null != discoverableGuild && !hideMemberCount;
  if (tmp16Result4) {
    let features = discoverableGuild.features;
    let tmp16Result = null;
    const obj14 = { style: tmp.memberInfo, children: items13 };
    if (features.has(GuildFeatures.DISCOVERABLE)) {
      const obj15 = {
        style: tmp.publicInfo,
        accessibilityRole: "button",
        onPress() {
              let intl;
              const obj = { text: intl.string(guild(dependencyMap[29]).t.O8lDI2), icon: guild(dependencyMap[30]).ExperimentalWebIcon };
              const open = sharedValue(dependencyMap[28]).open;
              sharedValue(dependencyMap[28]);
              intl = guild(dependencyMap[29]).intl;
              open("DISCOVERABLE_GUILD_HEADER_PUBLIC_INFO", obj);
            },
        children: items12
      };
      const PressableOpacity = tmp2(6866).PressableOpacity;
      const obj16 = { size: "custom", color: sharedValue(575).colors.BADGE_INVERTED_BACKGROUND, secondaryColor: sharedValue(575).colors.BADGE_INVERTED_TEXT, style: tmp.publicIcon };
      const ExperimentalWebBadgeIcon = tmp2(9395).ExperimentalWebBadgeIcon;
      items12 = [closure_9(ExperimentalWebBadgeIcon, obj16), ];
      const obj17 = { variant: "body-xs/medium", color: "text-default", children: intl.string(guild(1113).t["B/vjCu"]) };
      const Text = tmp2(5762).Text;
      intl = tmp2(1113).intl;
      items12[1] = closure_9(Text, obj17);
      tmp16Result = tmp16(PressableOpacity, obj15);
    }
    items13 = [tmp16Result, ];
    let tmp16Result3 = null;
    if (null != discoverableGuild.presenceCount) {
      tmp16Result3 = null;
      if (null != discoverableGuild.memberCount) {
        const Fragment = tmp11.Fragment;
        const obj18 = { children: items14 };
        const obj19 = { style: tmp.dotOnline };
        items14 = [closure_9(View, obj19), ];
        const obj20 = { variant: "body-xs/medium", color: "text-default", children: intl2.format(guild(1113).t.QCNv6P, obj21) };
        const Text2 = tmp2(5762).Text;
        intl2 = tmp2(1113).intl;
        obj21 = { online: null, offline: null };
        ({ presenceCount: obj24.online, memberCount: obj24.offline } = discoverableGuild);
        items14[1] = closure_9(Text2, obj20);
        tmp16Result3 = tmp16(Fragment, obj18);
      }
    }
    items13[1] = tmp16Result3;
    tmp16Result4 = tmp16(tmp17, obj14);
  }
  items10[3] = tmp16Result4;
  items7[1] = closure_9(View, obj6);
  return closure_10(View, obj3);
}
let View = react_native.View;
({ GUILD_FEED_MIN_BANNER_HEIGHT: metroImportDefault, GUILD_FEED_CARD_MARGIN_HORIZONTAL } = GuildFeedConstants);
const GuildFeatures = Constants.GuildFeatures;
let Fragment = Fragment_mod;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { avatar: size, container: obj2, bannerImage: { width: "100%", height: "100%" }, description: { marginTop: 4 }, textContainer: { marginTop: GUILD_FEED_CARD_MARGIN_HORIZONTAL, alignItems: "center", flexDirection: "row" }, content: { width: "100%" }, icon: { marginLeft: 8 }, headerContainer: obj3, headerBorder: obj4, guildIconContainer: obj5, dotOnline: size1, publicInfo: { flexDirection: "row", alignItems: "center", marginRight: 12 }, publicIcon: { marginRight: 4, width: 14, height: 14 }, memberInfo: { marginTop: 4, flexDirection: "row", alignItems: "center" }, title: { maxWidth: "90%" } };
size = { borderRadius: nativeDefault.radii.lg, height: 64, width: 64 };
createStyles = createStyles.createStyles;
obj2 = { paddingBottom: 24, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj3 = { alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj4 = { borderTopRightRadius: nativeDefault.radii.lg, borderTopLeftRadius: nativeDefault.radii.lg, marginTop: -16 };
obj5 = { padding: 4, borderRadius: nativeDefault.radii.lg, alignSelf: "flex-start", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
size1 = { width: 4, height: 4, borderRadius: nativeDefault.radii.xs, marginRight: 4, backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360 };
let closure_11 = createStyles(obj);
let closure_12 = { code: "(function GuildFeedBannerTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
const memoResult = react.memo(function GuildFeedBannerContainer(guildId) {
  let description;
  let hideDescription;
  let hideMemberCount;
  guildId = guildId.guildId;
  ({ description, hideDescription, hideMemberCount } = guildId);
  const items = [GuildStore];
  const obj = guildId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { guild: stateFromStores, description, hideDescription, hideMemberCount };
    tmp2 = closure_9(GuildFeedBanner, obj2);
  }
  return tmp2;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/guild_home/native/components/GuildFeedBanner.tsx");

export default memoResult;
