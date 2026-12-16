// Module ID: 12663
// Function ID: 12664
// Name: GuildEnableCommunicationAlert
// Dependencies: [5, 32, 19, 17, 1390, 5225, 1071, 21, 5310, 8563, 5840, 1259, 12662, 6022, 1114, 5863, 5831, 5926, 10786, 2]
// Exports: default

// Module 12663 (GuildEnableCommunicationAlert)
import react_native from "react-native" /* 17 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import CountDownDefault from "CountDown" /* 10786 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import GuildDisableCommunicationConstants from "GuildDisableCommunicationConstants" /* 5225 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let Fonts;
let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
const View = react_native.View;
({ CLEAR_COMMUNICATION_DISABLED_MODAL_NAME: metroImportDefault, GUILD_COMMUNICATION_DISABLED_RESOURCE_LINK: metroImportAll } = GuildDisableCommunicationConstants);
({ AnalyticEvents: c9, Fonts } = Constants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let obj = { wrapper: { padding: 16 }, body: { paddingTop: 16 }, description: { lineHeight: 18 }, cta: { paddingTop: 8 }, countdown: { fontFamily: Fonts.PRIMARY_SEMIBOLD } };
let closure_12 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_communication_disabled/native/GuildEnableCommunicationAlert.tsx");

export default function GuildEnableCommunicationAlert(guildId) {
  let countdown;
  let format;
  let intl;
  let intl2;
  let intl3;
  let intl5;
  let items;
  let items1;
  let obj2;
  let obj4;
  let obj6;
  let onClose;
  let prop;
  let tmp11;
  let tmp12;
  guildId = guildId.guildId;
  const userId = guildId.userId;
  const onCancel = guildId.onCancel;
  const merged = Object.assign(guildId, Object.assign({ guildId: 0, userId: 0, onCancel: 0 }));
  let obj = function _handleConfirmRemoveTimeout() {
    obj = _asyncToGenerator(async () => {
      let c3;
      let closure_0;
      let intl;
      let intl2;
      let v1;
      const obj4 = c1(c2[12]);
      await obj4.setCommunicationDisabledDuration(guildId, userId);
      const obj8 = { text: intl2.string(tmp(c2[14]).t["/Mmbfv"]), variant: "success" };
      const open2 = c1(c2[13]).open;
      const tmp26 = c1(c2[13]);
      intl2 = tmp(c2[14]).intl;
      open2("GUILD_ENABLE_COMMUNICATION_SUCCESS", obj8);
      await "IconComponent";
      const obj6 = { text: intl.string(tmp(c2[14]).t.fEptJP), variant: "critical" };
      const open = c1(c2[13]).open;
      const tmp8 = c1(c2[13]);
      intl = tmp(c2[14]).intl;
      open("GUILD_ENABLE_COMMUNICATION_ERROR", obj6);
    });
    return obj(...arguments);
  };
  const tmp2 = closure_12();
  dependencyMap = tmp2;
  const tmp3 = userId;
  let closure_3 = obj(userId(8563)(userId, guildId), 1)[0];
  userId(5840)(() => {
    obj = AnalyticsUtilsDefault;
    const obj2 = { type: metroImportDefault, guild_id: guildId, other_user_id: userId };
    obj.track(constants.OPEN_MODAL, obj2);
  });
  obj = {
    title: intl.string(guildId(1114).t["+ZD3ou"]),
    style: tmp2.wrapper,
    cancelText: intl2.string(guildId(1114).t["ETE/oC"]),
    onClose,
    onCancel,
    confirmText: intl3.string(tmp9(1114).t.qXtNtS),
    onConfirm: function handleConfirmRemoveTimeout() {
      return obj(...arguments);
    },
    children: tmp11(tmp12, obj2)
  };
  const tmp7 = userId(5863);
  const merged1 = Object.assign(merged);
  intl = guildId(1114).intl;
  intl2 = guildId(1114).intl;
  onClose = undefined;
  if (merged != null) {
    onClose = merged.onClose;
  }
  intl3 = tmp9(1114).intl;
  obj2 = { style: tmp2.body, children: items };
  const obj3 = { style: tmp2.description, variant: "body-sm/medium", children: format(prop, obj4) };
  const Text = tmp9(5831).Text;
  const intl4 = tmp9(1114).intl;
  format = intl4.format;
  prop = tmp9(1114).t["t+abNU"];
  const user = UserStore.getUser(userId);
  const tmp3Result = tmp3(5926);
  let str = tmp3Result.getName(guildId, null, user);
  tmp11 = closure_11;
  tmp12 = View;
  if (str == null) {
    str = "";
  }
  obj4 = {
    username: str,
    countdown(arg0) {
      let num = 0;
      if (null != closure_3) {
        const _Date = Date;
        const self = this;
        const self2 = this;
        num = new Date(tmp);
      }
      obj = { style: countdown.countdown, deadline: num, withUnits: true };
      return authStore(CountDownDefault, obj);
    }
  };
  items = [tmp6(Text, obj3), ];
  const obj5 = { style: items1, variant: "body-sm/medium", children: intl5.format(tmp9(1114).t.KtENkK, obj6) };
  items1 = [, ];
  ({ cta: arr2[0], description: arr2[1] } = tmp2);
  const Text2 = tmp9(5831).Text;
  intl5 = tmp9(1114).intl;
  obj6 = { link };
  items[1] = closure_10(Text2, obj5);
  return closure_10(tmp7, obj);
};
