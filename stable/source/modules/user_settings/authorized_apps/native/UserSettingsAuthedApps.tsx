// Module ID: 16883
// Function ID: 16884
// Name: UserSettingsAuthedApps
// Dependencies: [19, 17, 7554, 1071, 21, 5188, 575, 7841, 9151, 15065, 5923, 504, 1506, 7620, 5710, 1113, 1505, 6802, 9142, 7306, 7310, 2]
// Exports: AuthorizedAppRow, AuthorizedAppsEmpty, AuthorizedAppsHeader, DisclosureIcon, useAuthorizedApps

// Module 16883 (UserSettingsAuthedApps)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5710 */;
import CircleInformationIcon from "CircleInformationIcon" /* 5923 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7306 */;
import UserSettingsUtils from "UserSettingsUtils" /* 7310 */;
import AuthorizedAppsStore2 from "AuthorizedAppsStore" /* 7554 */;
import AuthorizedAppsActionCreatorsDefault from "AuthorizedAppsActionCreators" /* 7620 */;
import applications from "applications" /* 7841 */;
import TableRowApplicationIconDefault from "TableRowApplicationIcon" /* 9142 */;
import GlobeEarthIcon from "GlobeEarthIcon" /* 9151 */;
import EmbedIcon from "EmbedIcon" /* 15065 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

const AuthorizedAppsStore = AuthorizedAppsStore2;
let importDefault;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let unpackModuleId;
({ View: closure_4, ActivityIndicator: hasOwnProperty } = react_native);
const FetchState = AuthorizedAppsStore2.FetchState;
({ AnalyticsPages: metroImportAll, UserSettingsSections: c9 } = Constants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { spinner: obj2, emptyText: obj3, headerDescription: obj4, appListHeader: obj5 };
obj2 = { padding: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { marginTop: nativeDefault.space.PX_16 };
obj4 = { marginTop: nativeDefault.space.PX_8 };
obj5 = { marginBottom: nativeDefault.space.PX_16 };
let closure_12 = createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/authorized_apps/native/UserSettingsAuthedApps.tsx");

export function DisclosureIcon(disclosure) {
  disclosure = disclosure.disclosure;
  const style = disclosure.style;
  const items = [disclosure, style];
  return react.useMemo(() => {
    const tmp = disclosure;
    if (applications.ApplicationDisclosureType.IP_LOCATION === disclosure) {
      const obj2 = { style, size: "xs" };
      return authStore(GlobeEarthIcon.GlobeEarthIcon, obj2);
    } else if (applications.ApplicationDisclosureType.DISPLAYS_ADVERTISEMENTS === tmp) {
      const obj3 = { style, size: "xs" };
      return authStore(EmbedIcon.EmbedIcon, obj3);
    } else {
      const obj = { style, size: "xs" };
      return authStore(CircleInformationIcon.CircleInformationIcon, obj);
    }
  }, items);
}
export function useAuthorizedApps() {
  let appAuthTokens;
  let items1;
  let obj = appAuthTokens(504);
  let items = [AuthorizedAppsStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { fetchState: authStore.getFetchState(), appAuthTokens: authStore.getNewestTokensForNonChildrenApplications() };
    return obj;
  });
  appAuthTokens = stateFromStoresObject.appAuthTokens;
  const fetchState = stateFromStoresObject.fetchState;
  const obj2 = appAuthTokens(1506);
  const focusEffect = obj2.useFocusEffect(react.useCallback(() => {
    const obj = AuthorizedAppsActionCreatorsDefault;
    return obj.fetch();
  }, []));
  let tmp3 = 0 === appAuthTokens.length;
  const obj3 = react;
  if (tmp3) {
    tmp3 = fetchState !== FetchState.FETCHED;
  }
  const obj4 = {
    loading: tmp3,
    apps: obj3.useMemo(() => {
      const items = [...appAuthTokens];
      return items.sort((id, id2) => {
        const NumberResult = Number(id2.id);
        return NumberResult - Number(id.id);
      });
    }, items1)
  };
  items1 = [appAuthTokens];
  return obj4;
}
export function AuthorizedAppsHeader() {
  let intl;
  let intl2;
  let items;
  const tmp = closure_12();
  const obj = { style: tmp.appListHeader, children: items };
  const obj2 = { color: "text-strong", variant: "heading-sm/semibold", children: intl.string(intl3.t["f6kk+r"]) };
  const Heading = Text_Text.Heading;
  intl = intl3.intl;
  items = [authStore(Heading, obj2), ];
  const obj3 = { style: tmp.headerDescription, color: "text-default", variant: "body-sm/normal", children: intl2.string(intl3.t.G9JfLg) };
  const Text = Text_Text.Text;
  intl2 = intl3.intl;
  items[1] = authStore(Text, obj3);
  return unpackModuleId(React3, obj);
}
export function AuthorizedAppsEmpty(loading) {
  let intl;
  let tmp2Result;
  loading = loading.loading;
  const tmp = closure_12();
  if (loading) {
    const obj2 = { style: tmp.spinner, animating: true, size: "large" };
    tmp2Result = tmp2(hasOwnProperty, obj2);
  } else {
    const obj = { color: "text-default", style: tmp.emptyText, variant: "body-sm/normal", children: intl.string(intl3.t["E+SM6T"]) };
    const Text = Text_Text.Text;
    intl = intl3.intl;
    tmp2Result = tmp2(Text, obj);
  }
  return tmp2Result;
}
export function AuthorizedAppRow(app) {
  let closure_1;
  let end;
  let obj3;
  let start;
  app = app.app;
  ({ start, end } = app);
  let obj = app(1505);
  importDefault = obj.useNavigation();
  let obj2 = {
    icon: closure_10(TableRowApplicationIconDefault, obj3),
    label: app.application.name,
    onPress: function handleAppPress() {
      let obj4;
      const obj = UserSettingsModalActionCreatorsDefault;
      obj.setSection(constants.AUTHORIZED_APP);
      const obj3 = { destinationPane: constants.AUTHORIZED_APP, source: obj4, applicationId: app.application.id };
      obj4 = { page: metroImportAll.USER_SETTINGS };
      const obj2 = UserSettingsUtils;
      const result = obj2.trackUserSettingsPaneViewed(obj3);
      const obj5 = { oauth2Token: app };
      closure_1.push(constants.AUTHORIZED_APP, obj5);
    },
    arrow: true,
    start,
    end
  };
  const TableRow = app(6802).TableRow;
  obj3 = { application: app.application };
  return closure_10(TableRow, obj2);
}
