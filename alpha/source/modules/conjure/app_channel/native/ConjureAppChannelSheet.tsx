// Module ID: 15167
// Function ID: 15168
// Name: ConjureAppChannelSheet
// Dependencies: [19, 17, 15163, 5250, 5330, 1071, 21, 5398, 575, 7113, 5925, 1114, 4499, 5598, 15168, 15165, 5977, 6022, 5924, 12251, 15132, 7906, 14321, 9927, 14316, 504, 5834, 11022, 11270, 8447, 10927, 7022, 7034, 12849, 15141, 11147, 7035, 11020, 6138, 10949, 11355, 11336, 6979, 11338, 11629, 7818, 7161, 7790, 2]

// Module 15167 (ConjureAppChannelSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import useChannelNameDefault from "useChannelName" /* 6022 */;
import TableRowGroup from "TableRowGroup" /* 7113 */;
import ChannelSettingsActionCreatorsDefault from "ChannelSettingsActionCreators" /* 8447 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10927 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11270 */;
import openConjureAppChannelSheet from "openConjureAppChannelSheet" /* 15165 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15168 */;
import react_mod from "react" /* 19 */;
import ChannelMemberCountStore from "ChannelMemberCountStore" /* 15163 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;

let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let size;
let unpackModuleId;
function AppMenuGroup(children) {
  children = children.children;
  const obj = { style: closure_14().group, children: unpackModuleId(TableRowGroup.TableRowGroup, { hasIcons: true, children }) };
  return unpackModuleId(View, obj);
}
function CreatorByline(creator) {
  let intl;
  let obj3;
  let obj5;
  creator = creator.creator;
  const tmp = closure_14();
  if (null == creator) {
    let obj = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl.string(_modDef4499.BUJbp3) };
    const Text = creator(5925).Text;
    intl = creator(1114).intl;
    return closure_11(Text, obj);
  } else {
    const intl2 = creator(1114).intl;
    const formatToPlainString = intl2.formatToPlainString;
    let obj2 = { name: obj3.getName(creator) };
    const ThorDA = _modDef4499.ThorDA;
    obj3 = creator(5598);
    const formatToPlainStringResult = formatToPlainString(ThorDA, obj2);
    const obj4 = {
      style: tmp.text,
      hitSlop: nativeDefault.space.PX_12,
      accessibilityRole: "button",
      accessibilityLabel: formatToPlainStringResult,
      onPress() {
          const obj = openConjureAppChannelSheet;
          const result = obj.closeConjureAppChannelSheet();
          const obj2 = { userId: creator.id };
          showUserProfileActionSheetDefault(obj2);
        },
      children: closure_11(creator(5925).Text, obj5)
    };
    obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: formatToPlainStringResult };
    const tmp11 = AnimatedPressableOpacityDefault;
    return closure_11(tmp11, obj4);
  }
}
function ConjureAppChannelSheetHeader(application) {
  let channel;
  let creator;
  let items;
  let items1;
  let items2;
  let items3;
  application = application.application;
  ({ channel, creator } = application);
  const tmp = closure_14();
  const obj = { spacing: nativeDefault.space.PX_16, align: "flex-start", children: items };
  const tmp4 = useChannelNameDefault(channel);
  const Stack = Stack_Stack.Stack;
  let tmp7 = null;
  if (null != application) {
    const obj2 = { application, variant: "sheet" };
    tmp7 = unpackModuleId(tmp2(12251), obj2);
  }
  items = [tmp7, ];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp6(5924).Stack;
  items1 = [unpackModuleId(Text_Text.Heading, { variant: "heading-lg/semibold", color: "text-default", lineClamp: 1, children: tmp4 }), ];
  const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: items3 };
  const Stack3 = tmp6(5924).Stack;
  let tmp5Result = null;
  if (null != application) {
    const obj5 = { children: items2 };
    const obj6 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: application.name };
    items2 = [unpackModuleId(Text_Text.Text, obj6), ];
    const obj7 = { style: tmp.dot };
    items2[1] = unpackModuleId(View, obj7);
    tmp5Result = tmp5(authStore2, obj5);
  }
  items3 = [tmp5Result, unpackModuleId(CreatorByline, { creator })];
  items1[1] = map1(Stack3, obj4);
  items[1] = map1(Stack2, obj3);
  return map1(Stack, obj);
}
function ConjureAppChannelSheetContent(channel) {
  let TableRow10;
  let TableRowIcon;
  let TableRowIcon10;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let TableRowIcon6;
  let TableRowIcon7;
  let TableRowIcon8;
  let TableRowIcon9;
  let closure_3;
  let formatToPlainStringResult;
  let intl;
  let intl10;
  let intl11;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl7;
  let obj11;
  let obj14;
  let obj17;
  let obj18;
  let obj21;
  let obj23;
  let obj25;
  let obj27;
  let obj4;
  let obj6;
  let obj8;
  let string;
  let t;
  const f111418 = () => {
    let fn = null;
    if (null != report) {
      fn = () => {
        const obj = report(remixProject[15]);
        const result = obj.closeConjureAppChannelSheet();
        closure_1_0();
      };
    }
    return fn;
  };
  channel = channel.channel;
  let remixProject;
  react = undefined;
  let canManageChannel;
  let guild_id = channel.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp2 = channel;
  const tmp3 = remixProject;
  let obj = channel(remixProject[20]);
  const appChannelAppActions = obj.useAppChannelAppActions(channel);
  let obj2 = channel(remixProject[21]);
  const appChannelApplication = obj2.useAppChannelApplication(channel);
  let conjureProjectId;
  const tmp7 = guild_id(remixProject[22]);
  if (appChannelApplication != null) {
    conjureProjectId = appChannelApplication.conjureProjectId;
  }
  const tmp7Result = tmp7(appChannelApplication, guild_id, null != conjureProjectId);
  remixProject = tmp7Result.remixProject;
  const creator = tmp7Result.creator;
  const tmp2Result = tmp2(tmp3[23]);
  const isConjureMobileEnabled = tmp2Result.useIsConjureMobileEnabled(null != remixProject, "ConjureAppChannelSheet");
  const tmp11 = guild_id(tmp3[24])(channel);
  react = tmp11;
  const tmp2Result4 = tmp2(tmp3[23]);
  const isConjureMobileEnabled1 = tmp2Result4.useIsConjureMobileEnabled(null != tmp11, "ConjureAppChannelSheet");
  const items = [PermissionStore];
  const items1 = [channel];
  const tmp2Result5 = tmp2(tmp3[25]);
  const stateFromStoresObject = tmp2Result5.useStateFromStoresObject(items, () => {
    const obj = { canManageChannel: PermissionStore.can(constants2.MANAGE_CHANNELS, channel), canInvite: PermissionStore.can(constants2.CREATE_INSTANT_INVITE, channel) };
    return obj;
  }, items1);
  canManageChannel = stateFromStoresObject.canManageChannel;
  const canInvite = stateFromStoresObject.canInvite;
  const items2 = [ChannelMemberCountStore];
  const items3 = [channel.id];
  const tmp2Result6 = tmp2(tmp3[25]);
  const stateFromStores = tmp2Result6.useStateFromStores(items2, () => ChannelMemberCountStore.getMemberCount(channel.id).total, items3);
  const items4 = [guild_id, channel.id];
  const effect = react.useEffect(() => {
    if (null != guild_id) {
      const count = ChannelMemberCountStore.requestCount(tmp, channel.id);
    }
  }, items4);
  const reload = appChannelAppActions.reload;
  const items5 = [reload];
  const memo = react.useMemo(f111418, items5);
  const stop = appChannelAppActions.stop;
  const items6 = [stop];
  const memo1 = react.useMemo(f111418, items6);
  const appInfo = appChannelAppActions.appInfo;
  const items7 = [appInfo];
  const memo2 = react.useMemo(f111418, items7);
  const devicePermissions = appChannelAppActions.devicePermissions;
  const items8 = [devicePermissions];
  const memo3 = react.useMemo(f111418, items8);
  const report = appChannelAppActions.report;
  const items9 = [report];
  const memo4 = react.useMemo(f111418, items9);
  const items10 = [guild_id, remixProject];
  const items11 = [tmp11];
  const callback = react.useCallback(() => {
    let obj3;
    let tmp2 = null != remixProject;
    const tmp = remixProject;
    if (tmp2) {
      tmp2 = null != guild_id;
    }
    if (tmp2) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: unpackModuleId(ConjureRemixSheetDefault, obj3) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj3 = {
        project: tmp,
        currentGuildId: guild_id,
        onRemixed(arg0) {
            return guild_id(remixProject[28])(arg0, { entryPoint: "remix" });
          }
      };
      showActionSheet(obj2);
    }
  }, items10);
  const items12 = [canManageChannel, channel.id];
  const callback1 = react.useCallback(() => {
    if (null != closure_3) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      openConjureHomeScreenDefault(tmp.id, { entryPoint: "app_channel" });
    }
  }, items11);
  const items13 = [channel.id];
  const callback2 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = ChannelSettingsActionCreatorsDefault;
    obj2.setSection(canManageChannel ? metroImportAll.OVERVIEW : metroImportAll.NOTIFICATIONS);
    const tmp3Result = ChannelSettingsActionCreatorsDefault;
    tmp3Result.open(channel.id);
  }, items12);
  const items14 = [channel];
  const callback3 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = openConjureAppChannelSheet;
    const result1 = obj2.openConjureAppChannelMembersSheet(channel.id);
  }, items13);
  let tmp26 = isConjureMobileEnabled;
  const callback4 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = instant_invite_InstantInviteUtils;
    const obj3 = { source: constants.CONTEXT_MENU };
    const result1 = obj2.showInstantInviteActionSheet(channel, obj3);
  }, items14);
  if (isConjureMobileEnabled) {
    tmp26 = null != remixProject;
  }
  if (tmp26) {
    tmp26 = null != guild_id;
  }
  const items15 = [closure_11(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator }), , , , ];
  const tmp29 = closure_12;
  if (null == memo) {
    if (null == memo1) {
      let tmp28Result;
      let ChannelNotificationIcon;
      if (!(isConjureMobileEnabled1 && null != tmp11 && null != guild_id)) {
        tmp28Result = null;
      }
      items15[1] = tmp28Result;
      let tmp30Result = null;
      if (null != memo2) {
        let obj3 = { onPress: memo2, icon: closure_11(TableRowIcon5, obj4), label: intl5.string(tmp2(tmp3[11]).t.Sh2z9g) };
        const TableRow5 = tmp2(tmp3[31]).TableRow;
        obj4 = { IconComponent: tmp2(tmp3[38]).CircleInformationIcon };
        TableRowIcon5 = tmp2(tmp3[32]).TableRowIcon;
        intl5 = tmp2(tmp3[11]).intl;
        tmp30Result = tmp30(TableRow5, obj3);
      }
      const items16 = [tmp30Result, , ];
      const obj5 = { onPress: callback2, icon: closure_11(TableRowIcon6, obj6), label: string(canManageChannel ? t.XPDhcc : t.h850Ss), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
      const TableRow6 = tmp2(tmp3[31]).TableRow;
      TableRowIcon6 = tmp2(tmp3[32]).TableRowIcon;
      if (canManageChannel) {
        ChannelNotificationIcon = tmp2(tmp3[39]).SettingsIcon;
      } else {
        ChannelNotificationIcon = tmp2(tmp3[40]).ChannelNotificationIcon;
      }
      obj6 = { IconComponent: ChannelNotificationIcon };
      const intl6 = tmp2(tmp3[11]).intl;
      string = intl6.string;
      t = tmp2(tmp3[11]).t;
      items16[1] = closure_11(TableRow6, obj5);
      let tmp30Result8 = null;
      if (null != memo3) {
        const obj7 = { onPress: memo3, icon: closure_11(TableRowIcon7, obj8), label: intl7.string(guild_id(tmp3[12]).wum6n2), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
        const TableRow7 = tmp2(tmp3[31]).TableRow;
        obj8 = { IconComponent: tmp2(tmp3[41]).ShieldIcon };
        TableRowIcon7 = tmp2(tmp3[32]).TableRowIcon;
        intl7 = tmp2(tmp3[11]).intl;
        tmp30Result8 = tmp30(TableRow7, obj7);
      }
      const obj9 = { children: items16 };
      items16[2] = tmp30Result8;
      items15[2] = closure_13(AppMenuGroup, obj9);
      const obj10 = { onPress: callback3, icon: closure_11(TableRowIcon8, obj11), label: formatToPlainStringResult, trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
      const TableRow8 = tmp2(tmp3[31]).TableRow;
      obj11 = { IconComponent: tmp2(tmp3[42]).GroupIcon };
      TableRowIcon8 = tmp2(tmp3[32]).TableRowIcon;
      if (null != stateFromStores) {
        const intl9 = tmp2(tmp3[11]).intl;
        const obj12 = { count: stateFromStores };
        formatToPlainStringResult = intl9.formatToPlainString(tmp2(tmp3[11]).t.AWmdd9, obj12);
      } else {
        const intl8 = tmp2(tmp3[11]).intl;
        formatToPlainStringResult = intl8.string(tmp2(tmp3[11]).t.x87QCk);
      }
      const items17 = [closure_11(TableRow8, obj10), ];
      let tmp30Result9 = null;
      if (canInvite) {
        const obj13 = { onPress: callback4, icon: closure_11(TableRowIcon9, obj14), label: intl10.string(tmp2(tmp3[11]).t["f1+QIK"]), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
        const TableRow9 = tmp2(tmp3[31]).TableRow;
        obj14 = { IconComponent: tmp2(tmp3[43]).GroupPlusIcon };
        TableRowIcon9 = tmp2(tmp3[32]).TableRowIcon;
        intl10 = tmp2(tmp3[11]).intl;
        tmp30Result9 = tmp30(TableRow9, obj13);
      }
      const obj15 = { children: items17 };
      items17[1] = tmp30Result9;
      items15[3] = closure_13(AppMenuGroup, obj15);
      let tmp30Result10 = null;
      if (null != memo4) {
        const obj16 = { children: closure_11(TableRow10, obj17) };
        obj17 = { onPress: memo4, variant: "danger", icon: closure_11(TableRowIcon10, obj18), label: intl11.string(tmp2(tmp3[11]).t.NgA5vp) };
        TableRow10 = tmp2(tmp3[31]).TableRow;
        obj18 = { IconComponent: tmp2(tmp3[44]).FlagIcon, variant: "danger" };
        TableRowIcon10 = tmp2(tmp3[32]).TableRowIcon;
        intl11 = tmp2(tmp3[11]).intl;
        tmp30Result10 = tmp30(tmp37, obj16);
      }
      const obj19 = { children: items15 };
      items15[4] = tmp30Result10;
      return closure_13(tmp29, obj19);
    }
  }
  let tmp30Result11 = null;
  const tmp32 = AppMenuGroup;
  if (null != memo) {
    const obj20 = { onPress: memo, icon: closure_11(TableRowIcon, obj21), label: intl.string(tmp2(tmp3[11]).t.kHie4V) };
    const TableRow = tmp2(tmp3[31]).TableRow;
    obj21 = { IconComponent: tmp2(tmp3[33]).RefreshIcon };
    TableRowIcon = tmp2(tmp3[32]).TableRowIcon;
    intl = tmp2(tmp3[11]).intl;
    tmp30Result11 = tmp30(TableRow, obj20);
  }
  const items18 = [tmp30Result11, , , ];
  let tmp30Result12 = null;
  if (null != memo1) {
    const obj22 = { onPress: memo1, icon: closure_11(TableRowIcon2, obj23), label: intl2.string(tmp2(tmp3[11]).t.wP5B4S) };
    const TableRow2 = tmp2(tmp3[31]).TableRow;
    obj23 = { IconComponent: tmp2(tmp3[34]).StopIcon };
    TableRowIcon2 = tmp2(tmp3[32]).TableRowIcon;
    intl2 = tmp2(tmp3[11]).intl;
    tmp30Result12 = tmp30(TableRow2, obj22);
  }
  items18[1] = tmp30Result12;
  let tmp30Result13 = null;
  if (isConjureMobileEnabled1 && null != tmp11 && null != guild_id) {
    const obj24 = { onPress: callback1, icon: closure_11(TableRowIcon3, obj25), label: intl3.string(guild_id(tmp3[12]).jMMrDM), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
    const TableRow3 = tmp2(tmp3[31]).TableRow;
    obj25 = { IconComponent: tmp2(tmp3[35]).MagicWandIcon };
    TableRowIcon3 = tmp2(tmp3[32]).TableRowIcon;
    intl3 = tmp2(tmp3[11]).intl;
    tmp30Result13 = tmp30(TableRow3, obj24);
  }
  items18[2] = tmp30Result13;
  let tmp30Result14 = null;
  if (tmp26) {
    const obj26 = { onPress: callback, icon: closure_11(TableRowIcon4, obj27), label: intl4.string(guild_id(tmp3[12]).XWgAfc) };
    const TableRow4 = tmp2(tmp3[31]).TableRow;
    obj27 = { IconComponent: tmp2(tmp3[37]).PaperPlusIcon };
    TableRowIcon4 = tmp2(tmp3[32]).TableRowIcon;
    intl4 = tmp2(tmp3[11]).intl;
    tmp30Result14 = tmp30(TableRow4, obj26);
  }
  items18[3] = tmp30Result14;
  tmp28Result = tmp28(tmp32, { children: items18 });
}
let react = react_mod;
const View = react_native.View;
({ ChannelSettingsSections: metroImportAll, InstantInviteSources: c9, Permissions: c10 } = Constants);
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { sheet: obj2, content: obj3, group: obj4, text: { flexShrink: 1 }, dot: size };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24 };
obj4 = { borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
size = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.TEXT_SUBTLE };
let closure_14 = createStyles(obj);
const memoResult = react.memo(function ConjureAppChannelSheet(channelId) {
  let BottomSheetScrollView;
  let SafeAreaPaddingView;
  let Stack;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  channelId = channelId.channelId;
  const tmp = closure_14();
  let obj = channelId(504);
  const items = [ChannelStore];
  const items1 = [channelId];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  const items2 = [stateFromStores];
  const effect = react.useEffect(() => {
    if (null == stateFromStores) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
    }
  }, items2);
  let tmp6 = null;
  if (null != stateFromStores) {
    const obj2 = { startExpanded: true, scrollable: true, backgroundStyles: tmp.sheet, children: closure_11(BottomSheetScrollView, obj3) };
    const BottomSheet = tmp2(7818).BottomSheet;
    obj3 = { children: closure_11(SafeAreaPaddingView, obj4) };
    BottomSheetScrollView = tmp2(7161).BottomSheetScrollView;
    obj4 = { bottom: true, style: tmp.content, children: closure_11(Stack, obj5) };
    SafeAreaPaddingView = tmp2(7790).SafeAreaPaddingView;
    obj5 = { spacing: stateFromStores(575).space.PX_24, children: closure_11(ConjureAppChannelSheetContent, obj6) };
    Stack = tmp2(5924).Stack;
    obj6 = { channel: stateFromStores };
    tmp6 = closure_11(BottomSheet, obj2);
  }
  return tmp6;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default memoResult;
