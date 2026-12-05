// Module ID: 9542
// Function ID: 9543
// Name: GameProfileDetails
// Dependencies: [19, 17, 8946, 21, 8767, 9543, 7310, 9386, 9545, 9547, 9376, 5218, 575, 5922, 9549, 9550, 9397, 1113, 2122, 5040, 9551, 5736, 2]
// Exports: default

// Module 9542 (GameProfileDetails)
import nativeDefault from "native" /* 575 */;
import intl13 from "intl" /* 1113 */;
import Server from "Server" /* 2122 */;
import DateUtilsAll from "DateUtils" /* 5040 */;
import Text_Text from "Text/Text" /* 5736 */;
import LinkingDefault from "Linking" /* 5922 */;
import MobilePhoneIcon from "MobilePhoneIcon" /* 7310 */;
import PlatformType from "PlatformType" /* 8767 */;
import ContentInventoryConstants from "ContentInventoryConstants" /* 8946 */;
import RobloxNeutralIcon from "RobloxNeutralIcon" /* 9376 */;
import XboxNeutralIcon from "XboxNeutralIcon" /* 9386 */;
import SKUUtils from "SKUUtils" /* 9397 */;
import ScreenIcon from "ScreenIcon" /* 9543 */;
import PlaystationNeutralIcon from "PlaystationNeutralIcon" /* 9545 */;
import NintendoSwitchNeutralIcon from "NintendoSwitchNeutralIcon" /* 9547 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj10;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
function GameProfileWebsiteLink(action) {
  let icon;
  let title;
  action = action.action;
  const trackAction = action.trackAction;
  const url = action.url;
  const items = [trackAction, action, url];
  ({ icon, title } = action);
  obj = {
    accessibilityRole: "link",
    accessibilityLabel: title,
    onPress: react.useCallback(() => {
      obj = LinkingDefault;
      obj.openURL(url);
      trackAction(action);
    }, items),
    hitSlop: trackAction(575).space.PX_4,
    children: icon
  };
  return closure_8(closure_6, obj);
}
({ View: hasOwnProperty, Pressable: metroRequire } = react_native);
const IGDB_ATTRIBUTION_LINK = ContentInventoryConstants.IGDB_ATTRIBUTION_LINK;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { mobile: MobilePhoneIcon.MobilePhoneIcon };
obj[PlatformType.PlatformType.DESKTOP] = ScreenIcon.ScreenIcon;
obj[PlatformType.PlatformType.XBOX] = XboxNeutralIcon.XboxNeutralIcon;
obj[PlatformType.PlatformType.PLAYSTATION] = PlaystationNeutralIcon.PlaystationNeutralIcon;
obj[PlatformType.PlatformType.NINTENDO] = NintendoSwitchNeutralIcon.NintendoSwitchNeutralIcon;
obj[PlatformType.PlatformType.ROBLOX] = RobloxNeutralIcon.RobloxNeutralIcon;
let createStyles = createStyles_mod;
let obj2 = { container: obj3, headerText: obj4, detailsContainer: obj5, detailsRow: obj6, detailsRowValue: obj7, detailsRowBottomBorder: obj8, platformsContainer: obj9, linksContainer: obj10 };
obj3 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj4 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj5 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj6 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: nativeDefault.space.PX_12 };
obj7 = { flexDirection: "column", flexShrink: 1, paddingLeft: nativeDefault.space.PX_32 };
obj8 = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let closure_11 = createStyles(obj2);
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileDetails.tsx");

export default function GameProfileDetails(game) {
  let closure_3;
  let intl;
  let items1;
  game = game.game;
  const trackAction = game.trackAction;
  const hideLinks = game.hideLinks;
  let tmp = closure_11();
  dependencyMap = tmp;
  let tmp2 = game;
  const tmp3 = dependencyMap;
  obj = game(9549);
  const gameProfileLinks = obj.useGameProfileLinks(game);
  const tmp5 = trackAction(9550)(game);
  const length = tmp5;
  let items = [, , , , , , ];
  ({ linksContainer: arr[0], platformsContainer: arr[1] } = tmp);
  items[2] = game;
  items[3] = gameProfileLinks;
  items[4] = tmp5;
  items[5] = trackAction;
  items[6] = hideLinks;
  const memo = gameProfileLinks.useMemo(function() {
    let date;
    let dateFormat;
    let intl10;
    let intl11;
    let intl12;
    let intl7;
    let obj11;
    let obj7;
    let obj9;
    obj = game;
    if (null == game) {
      return [];
    } else {
      let joined;
      if (obj != null) {
        const genres = obj.genres;
        let tmp = require;
        const mapped = genres.map(SKUUtils.getGenreText);
        joined = mapped.join(", ");
      }
      const items = [];
      const tmp4 = null != joined && "" !== joined;
      if (tmp4) {
        let stringResult;
        const push = items.push;
        if (1 !== obj.genres.length) {
          const intl2 = intl13.intl;
          stringResult = intl2.string(intl13.t.pDgwYB);
        } else {
          const intl = intl13.intl;
          stringResult = intl.string(intl13.t.mjFKqn);
        }
        let obj2 = { label: stringResult, value: joined };
        push(obj2);
      }
      let companyByRole;
      if (obj != null) {
        companyByRole = obj.getCompanyByRole(Server.GameCompanyRole.PUBLISHER);
      }
      const mapped1 = companyByRole.map((name) => name.name);
      const joined1 = mapped1.join(", ");
      const tmp19 = null != joined1 && "" !== joined1;
      if (tmp19) {
        let stringResult1;
        const push2 = items.push;
        if (1 !== companyByRole.length) {
          const intl4 = intl13.intl;
          stringResult1 = intl4.string(intl13.t.Hc7Enk);
        } else {
          const intl3 = intl13.intl;
          stringResult1 = intl3.string(intl13.t["4Byy/G"]);
        }
        const obj3 = { label: stringResult1, value: joined1 };
        push2(obj3);
      }
      let companyByRole1;
      if (obj != null) {
        companyByRole1 = obj.getCompanyByRole(Server.GameCompanyRole.DEVELOPER);
      }
      const mapped2 = companyByRole1.map((name) => name.name);
      const joined2 = mapped2.join(", ");
      const tmp34 = null != joined2 && "" !== joined2;
      if (tmp34) {
        let stringResult2;
        const push3 = items.push;
        if (1 !== companyByRole1.length) {
          const intl6 = intl13.intl;
          stringResult2 = intl6.string(intl13.t.KATEJB);
        } else {
          const intl5 = intl13.intl;
          stringResult2 = intl5.string(intl13.t.na3PT0);
        }
        const obj4 = { label: stringResult2, value: joined2 };
        push3(obj4);
      }
      let firstReleaseDate;
      if (obj != null) {
        firstReleaseDate = obj.firstReleaseDate;
      }
      const tmp46 = null != firstReleaseDate && "" !== firstReleaseDate;
      if (tmp46) {
        const push4 = items.push;
        const obj5 = { label: intl7.string(intl13.t.H3mPDT), value: dateFormat(date, "LL") };
        intl7 = intl13.intl;
        const _Date = Date;
        const self = this;
        const self2 = this;
        dateFormat = DateUtilsAll.dateFormat;
        DateUtilsAll;
        date = new Date(firstReleaseDate);
        push4(obj5);
      }
      if (length.length > 0) {
        let stringResult3;
        const push6 = items.push;
        if (1 !== length.length) {
          const intl9 = intl13.intl;
          stringResult3 = intl9.string(intl13.t.PNqxNe);
        } else {
          const intl8 = intl13.intl;
          stringResult3 = intl8.string(intl13.t["UxAag+"]);
        }
        const obj6 = { label: stringResult3, value: metroImportAll(hasOwnProperty, obj7) };
        obj7 = {
          style: closure_3.platformsContainer,
          children: length.map((item) => {
                let obj2;
                obj = { size: "md", color: trackAction(closure_1_3[12]).colors.ICON_SUBTLE, accessibilityLabel: obj2.getGameProfilePlatformText(item) };
                const tmp = closure_1_10[item];
                obj2 = game(closure_1_3[15]);
                return closure_1_8(tmp, obj, item);
              })
        };
        push6(obj6);
      }
      const mapped3 = gameProfileLinks.map((item) => {
        const tmp = trackAction(closure_1_3[20]);
        return tmp(item, trackAction(closure_1_3[12]).colors.ICON_SUBTLE);
      });
      const found = mapped3.filter((item) => null != item);
      const tmp74 = !hideLinks && found.length > 0;
      if (tmp74) {
        const push5 = items.push;
        const obj8 = { label: intl10.string(intl13.t["Oj3o1/"]), value: metroImportAll(hasOwnProperty, obj9) };
        intl10 = intl13.intl;
        obj9 = {
          style: closure_3.linksContainer,
          children: found.map((icon) => {
                const url = icon.url;
                obj = { icon: icon.icon, action: icon.action, title: icon.title, url, trackAction };
                return closure_2_8(GameProfileWebsiteLink, obj, url);
              })
        };
        push5(obj8);
      }
      if (items.length > 0) {
        const push7 = items.push;
        const obj10 = { label: intl11.string(intl13.t["BwQ+9e"]), value: intl12.format(intl13.t.XPFZVl, obj11) };
        intl11 = intl13.intl;
        intl12 = intl13.intl;
        obj11 = { igdbLink: IGDB_ATTRIBUTION_LINK };
        push7(obj10);
      }
      return items;
    }
  }, items);
  let tmp6 = null;
  if (0 !== memo.length) {
    let tmp7 = closure_9;
    let obj2 = { style: tmp.container, children: items1 };
    let obj3 = { variant: "heading-xs/semibold", color: "mobile-text-heading-primary", style: tmp.headerText, children: intl.string(tmp2(1113).t["7OjmmH"]) };
    const Heading = tmp2(5736).Heading;
    intl = tmp2(1113).intl;
    items1 = [closure_8(Heading, obj3), ];
    let obj4 = {
      style: tmp.detailsContainer,
      children: memo.map((children, index) => {
          let items1;
          let value;
          const items = [closure_3.detailsRow, ];
          let prop = null;
          const tmp = React4;
          const tmp2 = hasOwnProperty;
          if (memo.length > 1) {
            prop = null;
            if (index < arr2.length - 1) {
              prop = tmp3.detailsRowBottomBorder;
            }
          }
          obj = { style: items, children: items1 };
          items[1] = prop;
          items1 = [, ];
          const obj2 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, children: children.label };
          items1[0] = metroImportAll(Text_Text.Text, obj2);
          const tmp6 = metroImportAll;
          if (typeof children.value === "string") {
            const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: closure_3.detailsRowValue, children: children.value };
            value = tmp6(Text_Text.Text, obj3);
          } else {
            value = children.value;
          }
          items1[1] = value;
          return tmp(tmp2, obj, children.label);
        })
    };
    items1[1] = closure_8(length, obj4);
    tmp6 = closure_9(length, obj2);
  }
  return tmp6;
};
