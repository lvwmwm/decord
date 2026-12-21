// Module ID: 15031
// Function ID: 15032
// Name: ConjureAppChannelSheet
// Dependencies: [19, 17, 15027, 5151, 5231, 1071, 21, 5299, 575, 7015, 5827, 1114, 4434, 5499, 15032, 15029, 5879, 5924, 5826, 12127, 14998, 7805, 14190, 9807, 14185, 504, 5736, 10903, 11150, 8344, 10808, 6924, 6936, 12722, 14155, 11027, 6937, 10901, 6040, 10830, 11235, 11216, 6881, 11218, 11509, 7720, 7063, 7692, 2]

// Module 15031 (ConjureAppChannelSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5736 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import Text_Text from "Text/Text" /* 5827 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5879 */;
import useChannelNameDefault from "useChannelName" /* 5924 */;
import TableRowGroup from "TableRowGroup" /* 7015 */;
import ChannelSettingsActionCreatorsDefault from "ChannelSettingsActionCreators" /* 8344 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10808 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10903 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11150 */;
import openConjureAppChannelSheet from "openConjureAppChannelSheet" /* 15029 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15032 */;
import react_mod from "react" /* 19 */;
import ChannelMemberCountStore from "ChannelMemberCountStore" /* 15027 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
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
    let obj = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl.string(_modDef4434.BUJbp3) };
    const Text = creator(5827).Text;
    intl = creator(1114).intl;
    return closure_11(Text, obj);
  } else {
    const intl2 = creator(1114).intl;
    const formatToPlainString = intl2.formatToPlainString;
    let obj2 = { name: obj3.getName(creator) };
    const ThorDA = _modDef4434.ThorDA;
    obj3 = creator(5499);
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
      children: closure_11(creator(5827).Text, obj5)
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
    tmp7 = unpackModuleId(tmp2(12127), obj2);
  }
  items = [tmp7, ];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp6(5826).Stack;
  items1 = [unpackModuleId(Text_Text.Heading, { variant: "heading-lg/semibold", color: "text-default", lineClamp: 1, children: tmp4 }), ];
  const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: items3 };
  const Stack3 = tmp6(5826).Stack;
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
  let ChannelNotificationIcon;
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
  let obj13;
  let obj16;
  let obj18;
  let obj21;
  let obj23;
  let obj24;
  let obj4;
  let obj6;
  let obj9;
  let string;
  let t;
  let tmp26Result;
  const f110616 = () => {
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
  const memo = react.useMemo(f110616, items5);
  const close = appChannelAppActions.close;
  const items6 = [close];
  const memo1 = react.useMemo(f110616, items6);
  const appInfo = appChannelAppActions.appInfo;
  const items7 = [appInfo];
  const memo2 = react.useMemo(f110616, items7);
  const devicePermissions = appChannelAppActions.devicePermissions;
  const items8 = [devicePermissions];
  const memo3 = react.useMemo(f110616, items8);
  const report = appChannelAppActions.report;
  const items9 = [report];
  const memo4 = react.useMemo(f110616, items9);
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
  const callback4 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = instant_invite_InstantInviteUtils;
    const obj3 = { source: constants.CONTEXT_MENU };
    const result1 = obj2.showInstantInviteActionSheet(channel, obj3);
  }, items14);
  const children = [closure_11(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator }), , , , ];
  const tmp27 = closure_12;
  if (null != memo) {
    let tmp28Result = null;
    const tmp30 = AppMenuGroup;
    if (null != memo) {
      let obj3 = { onPress: memo, icon: closure_11(TableRowIcon, obj4), label: intl.string(tmp2(tmp3[11]).t.kHie4V) };
      const TableRow = tmp2(tmp3[31]).TableRow;
      obj4 = { IconComponent: tmp2(tmp3[33]).RefreshIcon };
      TableRowIcon = tmp2(tmp3[32]).TableRowIcon;
      intl = tmp2(tmp3[11]).intl;
      tmp28Result = tmp28(TableRow, obj3);
    }
    const items16 = [tmp28Result, ];
    let tmp28Result8 = null;
    if (null != memo1) {
      const obj5 = { onPress: memo1, icon: closure_11(TableRowIcon2, obj6), label: intl2.string(tmp2(tmp3[11]).t.VkMnR2) };
      const TableRow2 = tmp2(tmp3[31]).TableRow;
      obj6 = { IconComponent: tmp2(tmp3[34]).DoorExitIcon };
      TableRowIcon2 = tmp2(tmp3[32]).TableRowIcon;
      intl2 = tmp2(tmp3[11]).intl;
      tmp28Result8 = tmp28(TableRow2, obj5);
    }
    const obj7 = { children: items16 };
    items16[1] = tmp28Result8;
    tmp26Result = tmp26(tmp30, obj7);
  } else {
    tmp26Result = null;
  }
  children[1] = tmp26Result;
  let tmp28Result9 = null;
  if (isConjureMobileEnabled1) {
    tmp28Result9 = null;
    if (null != tmp11) {
      tmp28Result9 = null;
      if (null != guild_id) {
        const obj8 = { onPress: callback1, icon: closure_11(TableRowIcon3, obj9), label: intl3.string(guild_id(tmp3[12]).jMMrDM), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
        const TableRow3 = tmp2(tmp3[31]).TableRow;
        obj9 = { IconComponent: tmp2(tmp3[35]).MagicWandIcon };
        TableRowIcon3 = tmp2(tmp3[32]).TableRowIcon;
        intl3 = tmp2(tmp3[11]).intl;
        tmp28Result9 = tmp28(TableRow3, obj8);
      }
    }
  }
  const items17 = [tmp28Result9, , , , ];
  let tmp28Result10 = null;
  if (isConjureMobileEnabled) {
    tmp28Result10 = null;
    if (null != remixProject) {
      tmp28Result10 = null;
      if (null != guild_id) {
        const obj10 = { onPress: callback, icon: closure_11(TableRowIcon4, obj11), label: intl4.string(guild_id(tmp3[12]).XWgAfc) };
        const TableRow4 = tmp2(tmp3[31]).TableRow;
        obj11 = { IconComponent: tmp2(tmp3[37]).PaperPlusIcon };
        TableRowIcon4 = tmp2(tmp3[32]).TableRowIcon;
        intl4 = tmp2(tmp3[11]).intl;
        tmp28Result10 = tmp28(TableRow4, obj10);
      }
    }
  }
  items17[1] = tmp28Result10;
  let tmp28Result11 = null;
  if (null != memo2) {
    const obj12 = { onPress: memo2, icon: closure_11(TableRowIcon5, obj13), label: intl5.string(tmp2(tmp3[11]).t.Sh2z9g) };
    const TableRow5 = tmp2(tmp3[31]).TableRow;
    obj13 = { IconComponent: tmp2(tmp3[38]).CircleInformationIcon };
    TableRowIcon5 = tmp2(tmp3[32]).TableRowIcon;
    intl5 = tmp2(tmp3[11]).intl;
    tmp28Result11 = tmp28(TableRow5, obj12);
  }
  items17[2] = tmp28Result11;
  const obj14 = { onPress: callback2, icon: closure_11(TableRowIcon6, { IconComponent: ChannelNotificationIcon }), label: string(canManageChannel ? t.XPDhcc : t.h850Ss), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
  const TableRow6 = tmp2(tmp3[31]).TableRow;
  TableRowIcon6 = tmp2(tmp3[32]).TableRowIcon;
  if (canManageChannel) {
    ChannelNotificationIcon = tmp2(tmp3[39]).SettingsIcon;
  } else {
    ChannelNotificationIcon = tmp2(tmp3[40]).ChannelNotificationIcon;
  }
  const intl6 = tmp2(tmp3[11]).intl;
  string = intl6.string;
  t = tmp2(tmp3[11]).t;
  items17[3] = closure_11(TableRow6, obj14);
  let tmp28Result12 = null;
  if (null != memo3) {
    const obj15 = { onPress: memo3, icon: closure_11(TableRowIcon7, obj16), label: intl7.string(guild_id(tmp3[12]).wum6n2), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
    const TableRow7 = tmp2(tmp3[31]).TableRow;
    obj16 = { IconComponent: tmp2(tmp3[41]).ShieldIcon };
    TableRowIcon7 = tmp2(tmp3[32]).TableRowIcon;
    intl7 = tmp2(tmp3[11]).intl;
    tmp28Result12 = tmp28(TableRow7, obj15);
  }
  items17[4] = tmp28Result12;
  children[2] = closure_13(AppMenuGroup, { children: items17 });
  const obj17 = { onPress: callback3, icon: closure_11(TableRowIcon8, obj18), label: formatToPlainStringResult, trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
  const TableRow8 = tmp2(tmp3[31]).TableRow;
  obj18 = { IconComponent: tmp2(tmp3[42]).GroupIcon };
  TableRowIcon8 = tmp2(tmp3[32]).TableRowIcon;
  if (null != stateFromStores) {
    const intl9 = tmp2(tmp3[11]).intl;
    const obj19 = { count: stateFromStores };
    formatToPlainStringResult = intl9.formatToPlainString(tmp2(tmp3[11]).t.AWmdd9, obj19);
  } else {
    const intl8 = tmp2(tmp3[11]).intl;
    formatToPlainStringResult = intl8.string(tmp2(tmp3[11]).t.x87QCk);
  }
  const items18 = [closure_11(TableRow8, obj17), ];
  let tmp28Result13 = null;
  if (canInvite) {
    const obj20 = { onPress: callback4, icon: closure_11(TableRowIcon9, obj21), label: intl10.string(tmp2(tmp3[11]).t["f1+QIK"]), trailing: closure_11(tmp2(tmp3[36]).TableRowArrow, {}) };
    const TableRow9 = tmp2(tmp3[31]).TableRow;
    obj21 = { IconComponent: tmp2(tmp3[43]).GroupPlusIcon };
    TableRowIcon9 = tmp2(tmp3[32]).TableRowIcon;
    intl10 = tmp2(tmp3[11]).intl;
    tmp28Result13 = tmp28(TableRow9, obj20);
  }
  items18[1] = tmp28Result13;
  children[3] = closure_13(AppMenuGroup, { children: items18 });
  let tmp28Result14 = null;
  if (null != memo4) {
    const obj22 = { children: closure_11(TableRow10, obj23) };
    obj23 = { onPress: memo4, variant: "danger", icon: closure_11(TableRowIcon10, obj24), label: intl11.string(tmp2(tmp3[11]).t.NgA5vp) };
    TableRow10 = tmp2(tmp3[31]).TableRow;
    obj24 = { IconComponent: tmp2(tmp3[44]).FlagIcon, variant: "danger" };
    TableRowIcon10 = tmp2(tmp3[32]).TableRowIcon;
    intl11 = tmp2(tmp3[11]).intl;
    tmp28Result14 = tmp28(tmp33, obj22);
  }
  children[4] = tmp28Result14;
  return closure_13(tmp27, { children });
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
    const BottomSheet = tmp2(7720).BottomSheet;
    obj3 = { children: closure_11(SafeAreaPaddingView, obj4) };
    BottomSheetScrollView = tmp2(7063).BottomSheetScrollView;
    obj4 = { bottom: true, style: tmp.content, children: closure_11(Stack, obj5) };
    SafeAreaPaddingView = tmp2(7692).SafeAreaPaddingView;
    obj5 = { spacing: stateFromStores(575).space.PX_24, children: closure_11(ConjureAppChannelSheetContent, obj6) };
    Stack = tmp2(5826).Stack;
    obj6 = { channel: stateFromStores };
    tmp6 = closure_11(BottomSheet, obj2);
  }
  return tmp6;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default memoResult;
