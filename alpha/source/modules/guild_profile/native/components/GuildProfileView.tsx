// Module ID: 9464
// Function ID: 9465
// Name: GuildProfileView
// Dependencies: [19, 17, 5163, 1071, 21, 5321, 5332, 5299, 575, 504, 5172, 1502, 1418, 9465, 6023, 6116, 5818, 9466, 5854, 9467, 5827, 9480, 14894, 2]
// Exports: default, getBackgroundForProfile

// Module 9464 (GuildProfileView)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1418 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5172 */;
import themes from "themes" /* 5321 */;
import native from "native" /* 5332 */;
import useToken from "useToken" /* 5818 */;
import LinearGradientDefault from "LinearGradient" /* 5854 */;
import FastImageDefault from "FastImage" /* 6023 */;
import useThemeDefault from "useTheme" /* 6116 */;
import getDevicePixelRatioDefault from "getDevicePixelRatio" /* 9465 */;
import guild_profile_GuildProfileUtils from "guild_profile/GuildProfileUtils" /* 9466 */;
import GuildProfileHeaderDefault from "GuildProfileHeader" /* 9467 */;
import GuildProfileGamesDefault from "GuildProfileGames" /* 9480 */;
import GuildProfileTraitsDefault from "GuildProfileTraits" /* 14894 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5163 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let size;
function GuildProfileBackground(guildProfile) {
  guildProfile = guildProfile.guildProfile;
  let tmp = dependencyMap;
  let obj = guildProfile(504);
  const items = [GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let guild = GuildStore.getGuild(guildProfile.id);
    const tmp = guildProfile;
    if (guild == null) {
      const obj = GuildRecordUtils;
      guild = obj.fromGuildProfile(tmp);
    }
    const features = guild.features;
    return features.has(GuildFeatures.DISCOVERABLE);
  });
  const width = useWindowDimensionsDefault().width;
  if (stateFromStores) {
    if (null != guildProfile.customBanner) {
      ({ id: obj2.id, customBanner: obj2.splash } = guildProfile);
      const obj3 = { id: null, splash: null, size: getDevicePixelRatioDefault() * width };
      const getGuildDiscoverySplashSource = tmp3(1418).getGuildDiscoverySplashSource;
      AvatarUtilsDefault;
      const guildDiscoverySplashSource = getGuildDiscoverySplashSource(obj3);
      const obj5 = { style: tmp4.imageBanner, source: guildDiscoverySplashSource };
      return closure_7(FastImageDefault, obj5);
    }
  }
  return closure_7(GuildProfileGradient, { guildProfile });
}
function GuildProfileGradient(guildProfile) {
  let brightenColorResult;
  let items;
  guildProfile = guildProfile.guildProfile;
  const tmp = styles();
  const tmp2 = useThemeDefault();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj2 = guild_profile_GuildProfileUtils;
  const profilePrimaryColor = obj2.useProfilePrimaryColor(guildProfile, token);
  const obj3 = { style: tmp.colorBanner, start: frozen.START, end: frozen.END, colors: items };
  items = [profilePrimaryColor, ];
  const tmp6 = LinearGradientDefault;
  const obj4 = themes;
  const isThemeDarkResult = obj4.isThemeDark(tmp2);
  const obj5 = native;
  const tmp5 = metroImportDefault;
  if (isThemeDarkResult) {
    brightenColorResult = obj5.brightenColor(profilePrimaryColor, 0.8);
  } else {
    brightenColorResult = obj5.darkenColor(profilePrimaryColor, 0.8);
  }
  items[1] = brightenColorResult;
  return tmp5(tmp6, obj3);
}
const View = react_native.View;
const GuildFeatures = Constants.GuildFeatures;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, colorBanner: { height: 140, width: "100%" }, imageBanner: { height: 140, width: "100%", resizeMode: "cover" }, body: { marginTop: 12, paddingHorizontal: 16, gap: 16 }, error: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }, buttonContainer: { marginTop: 160 }, header: { paddingHorizontal: 16, marginTop: -32, display: "flex", flexDirection: "column", gap: 0 }, avatarBackground: size, restrictedAcronym: { fontSize: 24 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
size = { width: 86, height: 86, borderRadius: 28.666666666666668, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden" };
const styles = createStyles(obj);
const frozen = Object.freeze({ START: { x: 0, y: 1 }, END: { x: 1.5, y: 0 } });
size = size_mod;
const result = size.fileFinishedImporting("modules/guild_profile/native/components/GuildProfileView.tsx");

export default function GuildProfileView(guildProfile) {
  let items1;
  let items2;
  guildProfile = guildProfile.guildProfile;
  let banner = guildProfile.banner;
  const disableNameNavigation = guildProfile.disableNameNavigation;
  let tmp = styles();
  const items = [guildProfile];
  let obj = { style: tmp.container, children: items1 };
  const memo = react.useMemo(() => {
    const tmp = guildProfile;
    if (null == guildProfile) {
      return null;
    } else {
      const obj3 = { id: null, icon: null, size: 96, canAnimate: true };
      ({ id: obj2.id, icon: obj2.icon } = tmp);
      const obj = AvatarUtilsDefault;
      const guildIconSource = obj.getGuildIconSource(obj3);
      let uri = null;
      if (typeof guildIconSource !== "number") {
        uri = guildIconSource.uri;
      }
      return uri;
    }
  }, items);
  if (banner == null) {
    const obj2 = { guildProfile };
    banner = closure_7(GuildProfileBackground, obj2);
  }
  items1 = [banner, closure_7(GuildProfileHeaderDefault, { profile: guildProfile, guildIconSource: memo, disableNameNavigation }), ];
  let obj3 = { style: tmp.body, children: items2 };
  let tmp7Result = null != guildProfile.description && guildProfile.description.length > 0;
  if (tmp7Result) {
    const obj4 = { variant: "body-md/medium", color: "text-subtle", children: guildProfile.description };
    tmp7Result = tmp7(guildProfile(5827).Text, obj4);
  }
  items2 = [tmp7Result, closure_7(GuildProfileGamesDefault, { profile: guildProfile }), closure_7(GuildProfileTraitsDefault, { profile: guildProfile })];
  items1[2] = closure_8(View, obj3);
  return closure_8(View, obj);
};
export function getBackgroundForProfile(theme, profilePrimaryColor) {
  let brightenColorResult;
  const items = [profilePrimaryColor, ];
  const obj = themes;
  const isThemeDarkResult = obj.isThemeDark(theme);
  const obj2 = native;
  if (isThemeDarkResult) {
    brightenColorResult = obj2.brightenColor(profilePrimaryColor, 0.8);
  } else {
    brightenColorResult = obj2.darkenColor(profilePrimaryColor, 0.8);
  }
  items[1] = brightenColorResult;
  return items;
}
export const useStyles = styles;
export const DiagonalGradient = frozen;
