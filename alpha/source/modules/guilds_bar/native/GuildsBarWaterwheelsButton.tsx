// Module ID: 19259
// Function ID: 19260
// Name: GuildsBarWaterwheelsButton
// Dependencies: [19, 17, 5768, 1071, 21, 5398, 19213, 5926, 1114, 2773, 19216, 7862, 15879, 5917, 575, 19201, 504, 19252, 11385, 2]

// Module 19259 (GuildsBarWaterwheelsButton)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef2773 from "module_2773" /* 2773 */;
import useToken from "useToken" /* 5917 */;
import Text_Text from "Text/Text" /* 5926 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import CompassIcon2 from "CompassIcon" /* 11385 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 15879 */;
import GuildsBarAnimatedItemWrapper from "GuildsBarAnimatedItemWrapper" /* 19201 */;
import HomeDrawerShared from "HomeDrawerShared" /* 19213 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19216 */;
import GuildsBarSeparatorDefault from "GuildsBarSeparator" /* 19252 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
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
  obj2 = { variant: "body-md/medium", color: "text-default", children: intl.string(_modDef2773.zFl2A4) };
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
  const obj5 = { selected: stateFromStores, circle: false, unread: false, styles: guildsBarAnimatedWrapperStyles, overState: "Array", config: memo, label: intl.string(_modDef2773.zFl2A4), expandedChildren: metroImportDefault(GuildsBarWaterwheelsExpandedChildren, {}), children: metroImportDefault(CompassIcon, obj6) };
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
