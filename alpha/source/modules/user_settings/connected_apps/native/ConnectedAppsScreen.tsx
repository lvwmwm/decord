// Module ID: 16988
// Function ID: 16989
// Name: ConnectedAppsScreen
// Dependencies: [19, 17, 7608, 502, 7475, 2196, 1071, 21, 5242, 575, 6050, 9780, 504, 15921, 1507, 7689, 5762, 1113, 6865, 4797, 5761, 16989, 16990, 6858, 7910, 16998, 5958, 1416, 5249, 5776, 1634, 16999, 1506, 5671, 17000, 2125, 7626, 2]
// Exports: default

// Module 16988 (ConnectedAppsScreen)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl6 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import shared from "shared" /* 5249 */;
import FastImageDefault from "FastImage" /* 5958 */;
import useThemeDefault from "useTheme" /* 6050 */;
import Card_Card from "Card/Card" /* 6858 */;
import useConnectionFilteredAppIdentitiesDefault from "useConnectionFilteredAppIdentities" /* 15921 */;
import ConnectedApplicationIdentityDefault from "ConnectedApplicationIdentity" /* 16989 */;
import ConnectedAccountDefault from "ConnectedAccount" /* 16990 */;
import UserSettingsAuthedApps from "UserSettingsAuthedApps" /* 16999 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7608 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7475 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

let closure_12;
let closure_4;
let hasOwnProperty;
let map1;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
let tmp2;
let unpackModuleId;
const _modDef4797 = tmp2(4797);
function ConnectionsSection(onAdd) {
  let Button;
  let Text;
  let accounts;
  let fetching;
  let id;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let locale;
  let locale2;
  let newestTokensForNonChildrenApplications;
  let obj11;
  let obj16;
  let theme;
  let tile;
  let tmp12Result;
  onAdd = onAdd.onAdd;
  importDefault = undefined;
  dependencyMap = undefined;
  let tmp = closure_14();
  _require = tmp;
  let tmp3 = dependencyMap;
  importDefault = useThemeDefault();
  const tmp4 = _require;
  let obj = require("ConnectionsHooks");
  const emptyStatePlatforms = obj.useEmptyStatePlatforms();
  let obj2 = require("get initialized");
  const items = [LocaleStore];
  dependencyMap = obj2.useStateFromStores(items, () => locale2.locale);
  let obj3 = require("get initialized");
  const items1 = [AuthenticationStore];
  const stateFromStores = obj3.useStateFromStores(items1, () => id.getId());
  const items2 = [ConnectedAccountsStore];
  const obj4 = require("get initialized");
  const stateFromStoresObject = obj4.useStateFromStoresObject(items2, () => {
    const obj = { fetching: ConnectedAccountsStore.isFetching(), accounts: ConnectedAccountsStore.getAccounts() };
    return obj;
  });
  ({ accounts, fetching } = stateFromStoresObject);
  const items3 = [AuthorizedAppsStore];
  const obj5 = require("get initialized");
  const authorizedApps = obj5.useStateFromStoresObject(items3, () => {
    const obj = { authorizedApps: newestTokensForNonChildrenApplications.getNewestTokensForNonChildrenApplications() };
    return obj;
  }).authorizedApps;
  const tmp7 = useConnectionFilteredAppIdentitiesDefault(stateFromStores, { includeHidden: true });
  const prop = tmp7.filteredAppIdentities;
  let tmp8 = accounts.length > 0;
  const isLoading = tmp7.isLoading;
  if (!tmp8) {
    tmp8 = prop.length > 0;
  }
  const tmp4Result = tmp4(1507);
  const focusEffect = tmp4Result.useFocusEffect(authorizedApps.useCallback(() => {
    const obj = theme(locale[15]);
    const response = obj.fetch();
  }, []));
  const obj6 = { style: tmp.section, children: items6 };
  const obj7 = { children: items5 };
  const obj8 = { style: tmp.header, children: items4 };
  const obj9 = { style: tmp.title, variant: "heading-sm/semibold", color: "text-strong", children: intl.string(tmp4(1113).t["3fe7U5"]) };
  const Heading = tmp4(5762).Heading;
  intl = tmp4(1113).intl;
  items4 = [closure_11(Heading, obj9), ];
  const obj10 = { style: tmp.addAction, accessibilityRole: "button", accessibilityLabel: intl2.string(tmp4(1113).t.Zhcj9X), onPress: onAdd, children: closure_11(Text, obj11) };
  const PressableOpacity = tmp4(6865).PressableOpacity;
  intl2 = tmp4(1113).intl;
  obj11 = { variant: "body-sm/medium", color: "text-link", children: intl3.string(tmp4(1113).t.OYkgVk) };
  Text = tmp4(5762).Text;
  intl3 = tmp4(1113).intl;
  items4[1] = closure_11(PressableOpacity, obj10);
  items5 = [closure_12(closure_5, obj8), ];
  const obj12 = { variant: "body-sm/normal", color: "text-default", children: intl4.string(_modDef4797["0y44+Q"]) };
  const Text2 = tmp4(5762).Text;
  intl4 = tmp4(1113).intl;
  items5[1] = closure_11(Text2, obj12);
  items6 = [closure_12(closure_5, obj7), ];
  if (tmp8) {
    const obj13 = { spacing: 16, children: items7 };
    const Stack = tmp4(5761).Stack;
    items7 = [
      prop.map((identity) => {
          let closure_0 = identity;
          const obj = { identity, token: authorizedApps.find((application) => application.application.id === application_id.application_id) };
          const tmp = ConnectedApplicationIdentityDefault;
          return unpackModuleId(tmp, obj, "" + identity.application_id + "-" + identity.provider_issued_user_id);
        }),
      accounts.map((account) => {
          const obj = { theme, locale, account };
          return unpackModuleId(ConnectedAccountDefault, obj, account.id);
        })
    ];
    tmp12Result = tmp10(Stack, obj13);
  } else {
    if (!fetching) {
      if (!isLoading) {
        const obj14 = { style: tmp.tiles, children: items8 };
        const substr = emptyStatePlatforms.slice(0, 4);
        items8 = [
          substr.map((accessibilityLabel) => {
                  let constants;
                  let obj3;
                  let tmp3;
                  const type = accessibilityLabel.type;
                  const icon = accessibilityLabel.icon;
                  let obj = {
                    variant: "secondary",
                    border: "none",
                    radius: 12,
                    style: tile.tile,
                    accessibilityLabel: accessibilityLabel.name,
                    onPress() {
                      const obj = { platformType: type, location: constants.CONNECTIONS_EMPTY_STATE };
                      theme(locale[24])(obj);
                      const obj2 = tile(locale[25]);
                      const obj3 = { platformType: type };
                      const result = obj2.trackEmptyStateCardClicked(obj3);
                    },
                    children: tmp(tmp3, obj3)
                  };
                  const Card = Card_Card.Card;
                  tmp3 = FastImageDefault;
                  const makeSource = AvatarUtils.makeSource;
                  AvatarUtils;
                  let obj2 = shared;
                  obj3 = { source: makeSource(obj2.isThemeDark(theme) ? icon.darkPNG : icon.lightPNG), style: tile.icon, resizeMode: "contain", accessible: false };
                  return unpackModuleId(Card, obj, type);
                }),

        ];
        const obj15 = { style: tmp.moreButton, children: closure_11(Button, obj16) };
        obj16 = { variant: "secondary", size: "lg", grow: true, text: intl5.string(tmp4(1113).t["UKOtz+"]), onPress: onAdd };
        Button = tmp4(5776).Button;
        intl5 = tmp4(1113).intl;
        items8[1] = closure_11(closure_5, obj15);
        tmp12Result = tmp10(tmp11, obj14);
      }
    }
    tmp12Result = tmp12(closure_4, {});
  }
  items6[1] = tmp12Result;
  return closure_12(closure_5, obj6);
}
({ ActivityIndicator: closure_4, View: hasOwnProperty } = react_native);
const AnalyticsLocations = Constants.AnalyticsLocations;
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, section: obj3, header: obj4, title: { flex: 1 }, tiles: obj5, tile: obj6, moreButton: { flex: 2 }, addAction: obj7, icon: size };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_16 };
obj4 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj5 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
obj6 = { flex: 1, minHeight: nativeDefault.space.PX_48, padding: nativeDefault.space.PX_12, alignItems: "center", justifyContent: "center" };
obj7 = { paddingVertical: nativeDefault.space.PX_12 + 1, paddingLeft: nativeDefault.space.PX_24 };
size = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24 };
let closure_14 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/connected_apps/native/ConnectedAppsScreen.tsx");

export default function ConnectedAppsScreen() {
  let apps;
  let items1;
  let items2;
  let obj5;
  let paths;
  let stackNavigation;
  const tmp = closure_14();
  const bottom = stackNavigation(1634)().bottom;
  let obj = apps(16999);
  const authorizedApps = obj.useAuthorizedApps();
  apps = authorizedApps.apps;
  const loading = authorizedApps.loading;
  const obj2 = apps(1506);
  stackNavigation = obj2.useStackNavigation();
  const items = [stackNavigation];
  const callback = react.useCallback(() => {
    const obj = stackNavigation(paths[33]);
    obj.openLazy(apps(paths[35])(paths[34], paths.paths), "AddConnection");
  }, []);
  const layoutEffect = react.useLayoutEffect(() => {
    let intl;
    const setOptions = stackNavigation.setOptions;
    const obj = { title: intl.string(intl6.t.lrVuZO) };
    intl = intl6.intl;
    setOptions(obj);
  }, items);
  const obj3 = {
    contentContainerStyle: items1,
    ListHeaderComponent: closure_12(closure_13, obj5),
    ListEmptyComponent: closure_11(apps(16999).AuthorizedAppsEmpty, { loading }),
    data: apps,
    renderItem(app) {
      const index = app.index;
      const obj = { app: app.item, start: 0 === index, end: index === apps.length - 1 };
      return unpackModuleId(UserSettingsAuthedApps.AuthorizedAppRow, obj);
    },
    keyExtractor(id) {
      return id.id;
    }
  };
  items1 = [tmp.container, ];
  const obj4 = { paddingBottom: bottom + stackNavigation(575).space.PX_24 };
  const FlashList = apps(7626).FlashList;
  items1[1] = obj4;
  obj5 = { children: items2 };
  items2 = [closure_11(ConnectionsSection, { onAdd: callback }), closure_11(apps(16999).AuthorizedAppsHeader, {})];
  return closure_11(FlashList, obj3);
};
