// Module ID: 20198
// Function ID: 20199
// Name: IntegrationsSettingsEditLinkedLobby
// Dependencies: [19, 17, 1392, 21, 5398, 575, 5925, 5916, 1509, 7834, 7861, 7840, 6022, 20199, 504, 10911, 5977, 1114, 8422, 5924, 1189, 1419, 7113, 7022, 2]
// Exports: default

// Module 20198 (IntegrationsSettingsEditLinkedLobby)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5925 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let navigation;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let size;
function renderStrong(children, arg1) {
  const obj = { variant: "body-sm/semibold", color: "text-default", children };
  return metroRequire(Text_Text.Text, obj, arg1);
}
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { screenContainer: obj2, header: { alignItems: "center", marginTop: 8, marginBottom: 32, gap: 12 }, divider: size };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
size = { height: 1, width: 48, backgroundColor: nativeDefault.colors.BORDER_STRONG };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/integration_settings/native/IntegrationsSettingsEditLinkedLobby.tsx");

export default function EditLinkedLobby(channel) {
  let Stack;
  let TableRow;
  let intl3;
  let items4;
  let items5;
  let items6;
  let lobby_name;
  let obj20;
  let obj5;
  let obj6;
  let obj9;
  let tmp3Result2;
  channel = channel.channel;
  const numScreensToPop = channel.numScreensToPop;
  navigation = undefined;
  let linked_at;
  let stateFromStores;
  let callback1;
  const tmp = channel;
  let obj = channel(navigation[7]);
  const token = obj.useToken(numScreensToPop(navigation[5]).modules.mobile.TABLE_ROW_PADDING);
  const tmp5 = closure_9();
  let obj2 = channel(navigation[8]);
  navigation = obj2.useNavigation();
  const tmp7 = numScreensToPop(navigation[9]);
  const analyticsLocations = tmp7(numScreensToPop(navigation[10]).EDIT_CHANNEL_SYNCING).analyticsLocations;
  let linkedLobby = channel.linkedLobby;
  let application_id;
  const useGetOrFetchApplication = channel(navigation[11]).useGetOrFetchApplication;
  const tmp8 = channel(navigation[11]);
  if (linkedLobby != null) {
    application_id = linkedLobby.application_id;
  }
  const getOrFetchApplication = useGetOrFetchApplication(application_id);
  const tmp11 = numScreensToPop(navigation[12])(channel, true);
  const linkedLobby2 = channel.linkedLobby;
  if (linkedLobby2 != null) {
    lobby_name = linkedLobby2.lobby_name;
  }
  const linkedLobby3 = channel.linkedLobby;
  linked_at = undefined;
  const tmp12 = numScreensToPop(navigation[13])(channel);
  if (linkedLobby3 != null) {
    linked_at = linkedLobby3.linked_at;
  }
  const items = [stateFromStores];
  const tmpResult = tmp(navigation[14]);
  stateFromStores = tmpResult.useStateFromStores(items, () => {
    const linkedLobby = channel.linkedLobby;
    let linked_by;
    const getUser = UserStore.getUser;
    if (linkedLobby != null) {
      linked_by = linkedLobby.linked_by;
    }
    return getUser(linked_by);
  });
  const items1 = [navigation, numScreensToPop];
  const callback = analyticsLocations.useCallback(() => {
    navigation.pop(numScreensToPop);
  }, items1);
  let str;
  const id = channel.id;
  const tmp3Result = numScreensToPop(navigation[15]);
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  const items2 = [stateFromStores, analyticsLocations, channel.id];
  const tmp3ResultResult = tmp3Result(id, str, callback);
  callback1 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      const obj = { userId: tmp.id, channelId: channel.id, sourceAnalyticsLocations: analyticsLocations };
      showUserProfileActionSheetDefault(obj);
    }
  }, items2);
  const items3 = [linked_at, stateFromStores, callback1];
  const memo = obj4.useMemo(function() {
    let onPress;
    if (null == linked_at) {
      return null;
    } else {
      let formatResult;
      const _Date = Date;
      const self = this;
      const self2 = this;
      const date = new Date(linked_at);
      if (null != stateFromStores) {
        const intl2 = intl4.intl;
        const obj2 = {
          username: tmp15.username,
          usernameHook(children, arg1) {
                const obj = { onPress, variant: "body-sm/semibold", color: "text-strong", children };
                return callback1(channel(navigation[6]).Text, obj, arg1);
              },
          linkedAtDate: date
        };
        formatResult = intl2.format(intl4.t.uV2AkA, obj2);
      } else {
        const intl = intl4.intl;
        let obj = { linkedAtDate: date };
        formatResult = intl.formatToPlainString(intl4.t.EyygeM, obj);
      }
      return formatResult;
    }
  }, items3);
  let tmp21Result = null;
  if (null != getOrFetchApplication) {
    let formatResult;
    const obj3 = { style: tmp5.screenContainer, contentContainerStyle: { paddingTop: 16 }, children: closure_8(Stack, obj5) };
    const Form = tmp(tmp2[18]).Form;
    obj5 = { spacing: numScreensToPop(navigation[5]).space.PX_24, style: obj6, children: items6 };
    Stack = tmp(tmp2[19]).Stack;
    obj6 = { paddingHorizontal: token };
    const obj7 = { style: tmp5.header, children: items4 };
    const obj8 = { source: tmp3Result2.getApplicationIconSource(obj9), size: tmp(navigation[20]).AvatarSizes.XXLARGE };
    const Avatar = tmp(tmp2[20]).Avatar;
    obj9 = { id: null, icon: null };
    ({ id: obj11.id, icon: obj11.icon } = getOrFetchApplication);
    tmp3Result2 = numScreensToPop(navigation[21]);
    items4 = [callback1(Avatar, obj8), , ];
    const obj10 = { variant: "body-md/medium", color: "mobile-text-heading-primary", children: getOrFetchApplication.name };
    items4[1] = callback1(tmp(navigation[6]).Text, obj10);
    let tmp22Result = null != memo;
    if (tmp22Result) {
      const obj12 = { children: items5 };
      const obj13 = { style: tmp5.divider };
      items5 = [callback1(linked_at, obj13), ];
      const obj14 = { variant: "body-sm/medium", color: "text-subtle", children: memo };
      items5[1] = callback1(tmp(navigation[6]).Text, obj14);
      tmp22Result = tmp22(closure_7, obj12);
    }
    items4[2] = tmp22Result;
    items6 = [closure_8(linked_at, obj7), , , ];
    const Text = tmp(tmp2[6]).Text;
    if (null != lobby_name) {
      let intl2 = tmp(tmp2[17]).intl;
      const obj15 = { channelName: tmp11, chatName: lobby_name, channelHook: renderStrong, chatHook: renderStrong };
      formatResult = intl2.format(tmp(tmp2[17]).t.enMskr, obj15);
    } else {
      let intl = tmp(tmp2[17]).intl;
      const obj16 = { channelName: tmp11 };
      formatResult = intl.format(tmp(tmp2[17]).t.DA9v5F, obj16);
    }
    const obj17 = { variant: "body-sm/normal", color: "text-default", children: formatResult };
    items6[1] = callback1(Text, obj17);
    const obj18 = { variant: "body-sm/normal", color: "text-default", children: tmp12 };
    items6[2] = callback1(tmp(navigation[6]).Text, obj18);
    const obj19 = { hasIcons: false, children: callback1(TableRow, obj20) };
    const TableRowGroup = tmp(tmp2[22]).TableRowGroup;
    obj20 = { label: intl3.string(tmp(navigation[17]).t["W+b0pu"]), variant: "danger", onPress: tmp3ResultResult };
    TableRow = tmp(tmp2[23]).TableRow;
    intl3 = tmp(tmp2[17]).intl;
    items6[3] = callback1(TableRowGroup, obj19);
    tmp21Result = tmp21(Form, obj3);
  }
  return tmp21Result;
};
