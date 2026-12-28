// Module ID: 15169
// Function ID: 15170
// Name: AppDMOptionsBottomSheet
// Dependencies: [19, 17, 7774, 1071, 21, 5398, 575, 504, 15170, 5977, 5834, 8444, 7842, 7818, 7113, 7022, 1114, 2]
// Exports: default

// Module 15169 (AppDMOptionsBottomSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import openUserSettings from "openUserSettings" /* 8444 */;
import react from "react" /* 19 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7774 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
const View = react_native.View;
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { sheet: obj2, content: { paddingLeft: 16, paddingRight: 16, paddingBottom: 24 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/app_dms/native/AppDMOptionsBottomSheet.tsx");

export default function AppDMOptionsBottomSheet(userId) {
  let TableRowGroup;
  let conjureProjectId;
  let intl;
  let intl2;
  let items3;
  let obj4;
  let obj7;
  let tmp13;
  let tmp14;
  userId = userId.userId;
  const channel = userId.channel;
  const application = userId.application;
  let tmp = closure_9();
  let obj = userId(application[7]);
  const items = [AuthorizedAppsStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let id;
    const getNewestTokenForApplication = AuthorizedAppsStore.getNewestTokenForApplication;
    if (application != null) {
      id = application.id;
    }
    return getNewestTokenForApplication(id);
  });
  let id;
  const tmp5 = channel(application[8]);
  if (application != null) {
    id = application.id;
  }
  let obj2 = { applicationId: id, projectId: conjureProjectId, shouldFetch: true, entryPoint: "bot_dm", location: "AppDMOptionsBottomSheet" };
  conjureProjectId = undefined;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  const tmp5Result = tmp5(obj2);
  const items1 = [channel.id, userId];
  const items2 = [application, stateFromStores];
  const callback = stateFromStores.useCallback(() => {
    const obj = { userId, channelId: channel.id };
    showUserProfileActionSheetDefault(obj);
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideActionSheet();
  }, items1);
  const callback1 = stateFromStores.useCallback(() => {
    let obj3;
    const tmp = null != application && null != stateFromStores;
    if (tmp) {
      const obj2 = { screen: UserSettingsSections.AUTHORIZED_APP, params: obj3 };
      obj3 = { oauth2Token: stateFromStores };
      const obj = openUserSettings;
      obj.openUserSettings(obj2);
      const obj4 = ActionSheetActionCreatorsDefault;
      obj4.hideActionSheet();
    }
  }, items2);
  const effect = stateFromStores.useEffect(() => {
    const obj = channel(application[12]);
    const response = obj.fetch();
  }, []);
  let obj3 = { startExpanded: true, backgroundStyles: tmp.sheet, children: closure_7(tmp13, obj4) };
  obj4 = { style: tmp.content, children: tmp14(TableRowGroup, obj7) };
  const BottomSheet = tmp2(tmp3[13]).BottomSheet;
  let tmp12Result = null;
  TableRowGroup = tmp2(tmp3[14]).TableRowGroup;
  tmp13 = View;
  tmp14 = closure_8;
  if (null != tmp5Result) {
    const obj6 = { label: null, onPress: null };
    ({ label: obj5.label, onEdit: obj5.onPress } = tmp5Result);
    tmp12Result = tmp12(tmp2(tmp3[15]).TableRow, obj6);
  }
  obj7 = { hasIcons: false, children: items3 };
  items3 = [tmp12Result, , ];
  const obj8 = { label: intl.string(userId(application[16]).t.iXAna6), onPress: callback };
  const TableRow = tmp2(tmp3[15]).TableRow;
  intl = tmp2(tmp3[16]).intl;
  items3[1] = closure_7(TableRow, obj8);
  const obj15 = { label: intl2.string(userId(application[16]).t.KUsDNI), onPress: callback1, disabled: null == stateFromStores };
  const TableRow2 = tmp2(tmp3[15]).TableRow;
  intl2 = tmp2(tmp3[16]).intl;
  items3[2] = closure_7(TableRow2, obj15);
  return closure_7(BottomSheet, obj3);
};
