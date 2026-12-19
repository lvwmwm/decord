// Module ID: 19013
// Function ID: 19014
// Name: GuildsBarWaterwheelsButton
// Dependencies: [19, 17, 5669, 1071, 21, 5299, 18969, 5827, 1114, 2710, 18972, 7761, 15577, 5818, 575, 18957, 504, 19006, 18100, 2]

// Module 19013 (GuildsBarWaterwheelsButton)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef2710 from "module_2710" /* 2710 */;
import useToken from "useToken" /* 5818 */;
import Text_Text from "Text/Text" /* 5827 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 15577 */;
import CompassIcon2 from "CompassIcon" /* 18100 */;
import GuildsBarAnimatedItemWrapper from "GuildsBarAnimatedItemWrapper" /* 18957 */;
import HomeDrawerShared from "HomeDrawerShared" /* 18969 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18972 */;
import GuildsBarSeparatorDefault from "GuildsBarSeparator" /* 19006 */;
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
