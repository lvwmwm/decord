// Module ID: 19016
// Function ID: 19017
// Name: GuildsBarWaterwheelsButton
// Dependencies: [19, 17, 5669, 1071, 21, 5299, 18972, 5827, 1114, 2710, 18975, 7761, 15580, 5818, 575, 18960, 504, 19009, 18103, 2]

// Module 19016 (GuildsBarWaterwheelsButton)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef2710 from "module_2710" /* 2710 */;
import useToken from "useToken" /* 5818 */;
import Text_Text from "Text/Text" /* 5827 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 15580 */;
import CompassIcon2 from "CompassIcon" /* 18103 */;
import GuildsBarAnimatedItemWrapper from "GuildsBarAnimatedItemWrapper" /* 18960 */;
import HomeDrawerShared from "HomeDrawerShared" /* 18972 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18975 */;
import GuildsBarSeparatorDefault from "GuildsBarSeparator" /* 19009 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const GuildsBarAnimatedItemWrapperDefault = GuildsBarAnimatedItemWrapper;

let metroImportAll;
let metroImportDefault;
function GuildsBarWaterwheelsExpandedChildren() {
  let Text;
  let intl;
  let obj2;
  const obj = { title: metroImportDefault(Text, obj2), subtitle: null };
  const HomeDrawerSharedItem = HomeDrawerShared.HomeDrawerSharedItem;
  obj2 = { variant: "body-md/medium", color: "text-default", children: intl.string(_modDef2710.zFl2A4) };
  Text = Text_Text.Text;
  intl = intl2.intl;
  return metroImportDefault(HomeDrawerSharedItem, obj);
}
function handleWaterwheelsPress() {
  const obj = { location: AnalyticsLocationDefault.GUILDS_LIST, button: "discover" };
  const tmp = trackNavButtonClickedDefault;
  tmp(obj);
  const obj2 = WaterwheelsDiscoverNavigation;
  const waterwheelsDiscoverFromGuildsBar = obj2.selectWaterwheelsDiscoverFromGuildsBar();
}
const View = react_native.View;
const WATERWHEELS = Constants.WATERWHEELS;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((marginBottom) => {
  const obj = { stretch: obj2 };
  return obj;
});
const memoResult = react.memo(function GuildsBarWaterwheelsButton() {
  let CompassIcon;
  let guildId;
  let intl;
  let items1;
  let obj6;
  let onPress;
  const obj = useToken;
  const tmp = closure_9(obj.useToken(nativeDefault.modules.mobile.GUILD_BAR_ITEM_PADDING));
  const obj2 = GuildsBarAnimatedItemWrapper;
  const items = [SelectedGuildStore];
  const guildsBarAnimatedWrapperStyles = obj2.useGuildsBarAnimatedWrapperStyles();
  const obj3 = get_initialized;
  const stateFromStores = obj3.useStateFromStores(items, () => guildId.getGuildId() === WATERWHEELS);
  const obj4 = { style: tmp.stretch, children: items1 };
  const memo = react.useMemo(() => ({ onPress }), []);
  items1 = [metroImportDefault(GuildsBarSeparatorDefault, {}), ];
  const obj5 = { selected: stateFromStores, circle: false, unread: false, styles: guildsBarAnimatedWrapperStyles, overState: "y", config: memo, label: intl.string(_modDef2710.zFl2A4), expandedChildren: metroImportDefault(GuildsBarWaterwheelsExpandedChildren, {}), children: metroImportDefault(CompassIcon, obj6) };
  const tmp8 = GuildsBarAnimatedItemWrapperDefault;
  intl = intl2.intl;
  CompassIcon = CompassIcon2.CompassIcon;
  const colors = nativeDefault.colors;
  obj6 = { size: "md", color: stateFromStores ? colors.WHITE : colors.MOBILE_GUILDBAR_ICON_DEFAULT };
  items1[1] = metroImportDefault(tmp8, obj5);
  return metroImportAll(View, obj4);
});
const result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarWaterwheelsButton.tsx");

export default memoResult;
