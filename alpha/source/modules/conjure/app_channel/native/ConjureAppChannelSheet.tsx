// Module ID: 15221
// Function ID: 15222
// Name: ConjureAppChannelSheet
// Dependencies: [19, 17, 15217, 5250, 5330, 1071, 21, 5398, 575, 7114, 15222, 15219, 5978, 5926, 1114, 4499, 5925, 5599, 6023, 12329, 15186, 7907, 14385, 9927, 14380, 504, 5835, 11022, 11269, 8447, 10927, 7023, 7035, 8143, 12926, 15195, 11147, 7036, 11020, 6139, 10949, 11354, 11335, 6980, 11337, 11628, 7819, 7162, 7791, 2]

// Module 15221 (ConjureAppChannelSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl13 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import UserUtils from "UserUtils" /* 5599 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import Stack_Stack from "Stack/Stack" /* 5925 */;
import Text_Text from "Text/Text" /* 5926 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import useChannelNameDefault from "useChannelName" /* 6023 */;
import TableRowGroup from "TableRowGroup" /* 7114 */;
import ChannelSettingsActionCreatorsDefault from "ChannelSettingsActionCreators" /* 8447 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10927 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import openConjureAppChannelSheet from "openConjureAppChannelSheet" /* 15219 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15222 */;
import react_mod from "react" /* 19 */;
import ChannelMemberCountStore from "ChannelMemberCountStore" /* 15217 */;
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
function CreatorBylineLink(arg0) {
  let label;
  let userId;
  ({ userId: require, label } = arg0);
  let obj = {
    style: closure_14().text,
    hitSlop: nativeDefault.space.PX_12,
    accessibilityRole: "button",
    accessibilityLabel: label,
    onPress() {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = { userId: require };
      showUserProfileActionSheetDefault(obj2);
    },
    children: closure_11(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: label })
  };
  closure_14();
  const tmp2 = AnimatedPressableOpacityDefault;
  return closure_11(tmp2, obj);
}
function CreatorByline(arg0) {
  let Lx1r08;
  let O3UUmm;
  let ThorDA;
  let creator;
  let formatToPlainString;
  let formatToPlainString2;
  let formatToPlainString3;
  let intl4;
  let items;
  let obj10;
  let obj11;
  let obj12;
  let obj3;
  let obj6;
  let obj7;
  let originalCreator;
  let tmp7;
  ({ creator, originalCreator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_14();
  if (null == creator) {
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl4.string(_modDef4499.BUJbp3) };
    const Text = Text_Text.Text;
    intl4 = intl13.intl;
    tmp7 = unpackModuleId(Text, obj2);
  } else if (null != originalCreator) {
    const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, style: tmp.text, children: items };
    const Stack = Stack_Stack.Stack;
    const obj5 = { userId: creator.id, label: formatToPlainString2(O3UUmm, obj6) };
    const intl2 = intl13.intl;
    formatToPlainString2 = intl2.formatToPlainString;
    obj6 = { name: obj7.getName(creator) };
    O3UUmm = _modDef4499.O3UUmm;
    obj7 = UserUtils;
    items = [unpackModuleId(CreatorBylineLink, obj5), , ];
    const obj8 = { style: tmp.dot };
    items[1] = unpackModuleId(View, obj8);
    const obj9 = { userId: originalCreator.id, label: formatToPlainString3(Lx1r08, obj10) };
    const intl3 = intl13.intl;
    formatToPlainString3 = intl3.formatToPlainString;
    obj10 = { name: obj11.getName(originalCreator) };
    Lx1r08 = _modDef4499.Lx1r08;
    obj11 = UserUtils;
    items[2] = unpackModuleId(CreatorBylineLink, obj9);
    tmp7 = authStore2(Stack, obj4);
  } else {
    const obj = { userId: creator.id, label: formatToPlainString(ThorDA, obj12) };
    const intl = intl13.intl;
    formatToPlainString = intl.formatToPlainString;
    obj12 = { name: obj3.getName(creator) };
    ThorDA = _modDef4499.ThorDA;
    obj3 = UserUtils;
    tmp7 = unpackModuleId(CreatorBylineLink, obj);
  }
  return tmp7;
}
function ConjureAppChannelSheetHeader(arg0) {
  let application;
  let channel;
  let creator;
  let items;
  let items1;
  let items2;
  let items3;
  let originalCreator;
  ({ application, originalCreator } = arg0);
  ({ channel, creator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_14();
  const obj = { spacing: nativeDefault.space.PX_16, align: "flex-start", children: items };
  const tmp4 = useChannelNameDefault(channel);
  const Stack = Stack_Stack.Stack;
  let tmp7 = null;
  if (null != application) {
    const obj2 = { application, variant: "sheet" };
    tmp7 = unpackModuleId(tmp2(12329), obj2);
  }
  items = [tmp7, ];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp6(5925).Stack;
  items1 = [unpackModuleId(Text_Text.Heading, { variant: "heading-lg/semibold", color: "text-default", lineClamp: 1, children: tmp4 }), ];
  const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: items3 };
  const Stack3 = tmp6(5925).Stack;
  let tmp5Result = null;
  if (null != application) {
    const obj5 = { children: items2 };
    const obj6 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: application.name };
    items2 = [unpackModuleId(Text_Text.Text, obj6), ];
    const obj7 = { style: tmp.dot };
    items2[1] = unpackModuleId(View, obj7);
    tmp5Result = tmp5(map1, obj5);
  }
  items3 = [tmp5Result, unpackModuleId(CreatorByline, { creator, originalCreator })];
  items1[1] = authStore2(Stack3, obj4);
  items[1] = authStore2(Stack2, obj3);
  return authStore2(Stack, obj);
}
function ConjureAppChannelSheetContent(channel) {
  let TableRow11;
  let TableRowIcon;
  let TableRowIcon10;
  let TableRowIcon11;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let TableRowIcon6;
  let TableRowIcon7;
  let TableRowIcon8;
  let TableRowIcon9;
  let closure_3;
  let creator;
  let formatToPlainStringResult;
  let intl;
  let intl11;
  let intl12;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl8;
  let obj11;
  let obj14;
  let obj17;
  let obj18;
  let obj21;
  let obj23;
  let obj25;
  let obj27;
  let obj29;
  let obj4;
  let obj6;
  let obj8;
  let originalCreator;
  let string;
  let t;
  const f111689 = () => {
    let fn = null;
    if (null != report) {
      fn = () => {
        const obj = report(remixProject[11]);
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
  ({ creator, originalCreator } = tmp7Result);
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
  const launch = appChannelAppActions.launch;
  const items5 = [launch];
  const memo = react.useMemo(f111689, items5);
  const reload = appChannelAppActions.reload;
  const items6 = [reload];
  const memo1 = react.useMemo(f111689, items6);
  const stop = appChannelAppActions.stop;
  const items7 = [stop];
  const memo2 = react.useMemo(f111689, items7);
  const appInfo = appChannelAppActions.appInfo;
  const items8 = [appInfo];
  const memo3 = react.useMemo(f111689, items8);
  const devicePermissions = appChannelAppActions.devicePermissions;
  const items9 = [devicePermissions];
  const memo4 = react.useMemo(f111689, items9);
  const report = appChannelAppActions.report;
  const items10 = [report];
  const memo5 = react.useMemo(f111689, items10);
  const items11 = [guild_id, remixProject];
  const items12 = [tmp11];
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
  }, items11);
  const items13 = [canManageChannel, channel.id];
  const callback1 = react.useCallback(() => {
    if (null != closure_3) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      openConjureHomeScreenDefault(tmp.id, { entryPoint: "app_channel" });
    }
  }, items12);
  const items14 = [channel.id];
  const callback2 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = ChannelSettingsActionCreatorsDefault;
    obj2.setSection(canManageChannel ? metroImportAll.OVERVIEW : metroImportAll.NOTIFICATIONS);
    const tmp3Result = ChannelSettingsActionCreatorsDefault;
    tmp3Result.open(channel.id);
  }, items13);
  const items15 = [channel];
  const callback3 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = openConjureAppChannelSheet;
    const result1 = obj2.openConjureAppChannelMembersSheet(channel.id);
  }, items14);
  let tmp27 = isConjureMobileEnabled;
  const callback4 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = instant_invite_InstantInviteUtils;
    const obj3 = { source: constants.CONTEXT_MENU };
    const result1 = obj2.showInstantInviteActionSheet(channel, obj3);
  }, items15);
  if (isConjureMobileEnabled) {
    tmp27 = null != remixProject;
  }
  if (tmp27) {
    tmp27 = null != guild_id;
  }
  const items16 = [closure_11(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator, originalCreator }), , , , ];
  const tmp30 = closure_13;
  if (null == memo) {
    if (null == memo1) {
      if (null == memo2) {
        let tmp29Result;
        let ChannelNotificationIcon;
        if (!(isConjureMobileEnabled1 && null != tmp11 && null != guild_id)) {
          tmp29Result = null;
        }
        items16[1] = tmp29Result;
        let tmp31Result = null;
        if (null != memo3) {
          let obj3 = { onPress: memo3, icon: closure_11(TableRowIcon6, obj4), label: intl6.string(tmp2(tmp3[14]).t.Sh2z9g) };
          const TableRow6 = tmp2(tmp3[31]).TableRow;
          obj4 = { IconComponent: tmp2(tmp3[39]).CircleInformationIcon };
          TableRowIcon6 = tmp2(tmp3[32]).TableRowIcon;
          intl6 = tmp2(tmp3[14]).intl;
          tmp31Result = tmp31(TableRow6, obj3);
        }
        const items17 = [tmp31Result, , ];
        const obj5 = { onPress: callback2, icon: closure_11(TableRowIcon7, obj6), label: string(canManageChannel ? t.XPDhcc : t.h850Ss), trailing: closure_11(tmp2(tmp3[37]).TableRowArrow, {}) };
        const TableRow7 = tmp2(tmp3[31]).TableRow;
        TableRowIcon7 = tmp2(tmp3[32]).TableRowIcon;
        if (canManageChannel) {
          ChannelNotificationIcon = tmp2(tmp3[40]).SettingsIcon;
        } else {
          ChannelNotificationIcon = tmp2(tmp3[41]).ChannelNotificationIcon;
        }
        obj6 = { IconComponent: ChannelNotificationIcon };
        const intl7 = tmp2(tmp3[14]).intl;
        string = intl7.string;
        t = tmp2(tmp3[14]).t;
        items17[1] = closure_11(TableRow7, obj5);
        let tmp31Result9 = null;
        if (null != memo4) {
          const obj7 = { onPress: memo4, icon: closure_11(TableRowIcon8, obj8), label: intl8.string(guild_id(tmp3[15]).wum6n2), trailing: closure_11(tmp2(tmp3[37]).TableRowArrow, {}) };
          const TableRow8 = tmp2(tmp3[31]).TableRow;
          obj8 = { IconComponent: tmp2(tmp3[42]).ShieldIcon };
          TableRowIcon8 = tmp2(tmp3[32]).TableRowIcon;
          intl8 = tmp2(tmp3[14]).intl;
          tmp31Result9 = tmp31(TableRow8, obj7);
        }
        const obj9 = { children: items17 };
        items17[2] = tmp31Result9;
        items16[2] = closure_12(AppMenuGroup, obj9);
        const obj10 = { onPress: callback3, icon: closure_11(TableRowIcon9, obj11), label: formatToPlainStringResult, trailing: closure_11(tmp2(tmp3[37]).TableRowArrow, {}) };
        const TableRow9 = tmp2(tmp3[31]).TableRow;
        obj11 = { IconComponent: tmp2(tmp3[43]).GroupIcon };
        TableRowIcon9 = tmp2(tmp3[32]).TableRowIcon;
        if (null != stateFromStores) {
          const intl10 = tmp2(tmp3[14]).intl;
          const obj12 = { count: stateFromStores };
          formatToPlainStringResult = intl10.formatToPlainString(tmp2(tmp3[14]).t.AWmdd9, obj12);
        } else {
          const intl9 = tmp2(tmp3[14]).intl;
          formatToPlainStringResult = intl9.string(tmp2(tmp3[14]).t.x87QCk);
        }
        const items18 = [closure_11(TableRow9, obj10), ];
        let tmp31Result10 = null;
        if (canInvite) {
          const obj13 = { onPress: callback4, icon: closure_11(TableRowIcon10, obj14), label: intl11.string(tmp2(tmp3[14]).t["f1+QIK"]), trailing: closure_11(tmp2(tmp3[37]).TableRowArrow, {}) };
          const TableRow10 = tmp2(tmp3[31]).TableRow;
          obj14 = { IconComponent: tmp2(tmp3[44]).GroupPlusIcon };
          TableRowIcon10 = tmp2(tmp3[32]).TableRowIcon;
          intl11 = tmp2(tmp3[14]).intl;
          tmp31Result10 = tmp31(TableRow10, obj13);
        }
        const obj15 = { children: items18 };
        items18[1] = tmp31Result10;
        items16[3] = closure_12(AppMenuGroup, obj15);
        let tmp31Result11 = null;
        if (null != memo5) {
          const obj16 = { children: closure_11(TableRow11, obj17) };
          obj17 = { onPress: memo5, variant: "danger", icon: closure_11(TableRowIcon11, obj18), label: intl12.string(tmp2(tmp3[14]).t.NgA5vp) };
          TableRow11 = tmp2(tmp3[31]).TableRow;
          obj18 = { IconComponent: tmp2(tmp3[45]).FlagIcon, variant: "danger" };
          TableRowIcon11 = tmp2(tmp3[32]).TableRowIcon;
          intl12 = tmp2(tmp3[14]).intl;
          tmp31Result11 = tmp31(tmp39, obj16);
        }
        const obj19 = { children: items16 };
        items16[4] = tmp31Result11;
        return closure_12(tmp30, obj19);
      }
    }
  }
  let tmp31Result12 = null;
  const tmp33 = AppMenuGroup;
  if (null != memo) {
    const obj20 = { onPress: memo, icon: closure_11(TableRowIcon, obj21), label: intl.string(tmp2(tmp3[14]).t.PPYvuv) };
    const TableRow = tmp2(tmp3[31]).TableRow;
    obj21 = { IconComponent: tmp2(tmp3[33]).PlayIcon };
    TableRowIcon = tmp2(tmp3[32]).TableRowIcon;
    intl = tmp2(tmp3[14]).intl;
    tmp31Result12 = tmp31(TableRow, obj20);
  }
  const items19 = [tmp31Result12, , , , ];
  let tmp31Result13 = null;
  if (null != memo1) {
    const obj22 = { onPress: memo1, icon: closure_11(TableRowIcon2, obj23), label: intl2.string(tmp2(tmp3[14]).t.kHie4V) };
    const TableRow2 = tmp2(tmp3[31]).TableRow;
    obj23 = { IconComponent: tmp2(tmp3[34]).RefreshIcon };
    TableRowIcon2 = tmp2(tmp3[32]).TableRowIcon;
    intl2 = tmp2(tmp3[14]).intl;
    tmp31Result13 = tmp31(TableRow2, obj22);
  }
  items19[1] = tmp31Result13;
  let tmp31Result14 = null;
  if (null != memo2) {
    const obj24 = { onPress: memo2, icon: closure_11(TableRowIcon3, obj25), label: intl3.string(tmp2(tmp3[14]).t.wP5B4S) };
    const TableRow3 = tmp2(tmp3[31]).TableRow;
    obj25 = { IconComponent: tmp2(tmp3[35]).StopIcon };
    TableRowIcon3 = tmp2(tmp3[32]).TableRowIcon;
    intl3 = tmp2(tmp3[14]).intl;
    tmp31Result14 = tmp31(TableRow3, obj24);
  }
  items19[2] = tmp31Result14;
  let tmp31Result15 = null;
  if (isConjureMobileEnabled1 && null != tmp11 && null != guild_id) {
    const obj26 = { onPress: callback1, icon: closure_11(TableRowIcon4, obj27), label: intl4.string(guild_id(tmp3[15]).jMMrDM), trailing: closure_11(tmp2(tmp3[37]).TableRowArrow, {}) };
    const TableRow4 = tmp2(tmp3[31]).TableRow;
    obj27 = { IconComponent: tmp2(tmp3[36]).MagicWandIcon };
    TableRowIcon4 = tmp2(tmp3[32]).TableRowIcon;
    intl4 = tmp2(tmp3[14]).intl;
    tmp31Result15 = tmp31(TableRow4, obj26);
  }
  items19[3] = tmp31Result15;
  let tmp31Result16 = null;
  if (tmp27) {
    const obj28 = { onPress: callback, icon: closure_11(TableRowIcon5, obj29), label: intl5.string(guild_id(tmp3[15]).XWgAfc) };
    const TableRow5 = tmp2(tmp3[31]).TableRow;
    obj29 = { IconComponent: tmp2(tmp3[38]).PaperPlusIcon };
    TableRowIcon5 = tmp2(tmp3[32]).TableRowIcon;
    intl5 = tmp2(tmp3[14]).intl;
    tmp31Result16 = tmp31(TableRow5, obj28);
  }
  items19[4] = tmp31Result16;
  tmp29Result = tmp29(tmp33, { children: items19 });
}
let react = react_mod;
const View = react_native.View;
({ ChannelSettingsSections: metroImportAll, InstantInviteSources: c9, Permissions: c10 } = Constants);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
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
    const BottomSheet = tmp2(7819).BottomSheet;
    obj3 = { children: closure_11(SafeAreaPaddingView, obj4) };
    BottomSheetScrollView = tmp2(7162).BottomSheetScrollView;
    obj4 = { bottom: true, style: tmp.content, children: closure_11(Stack, obj5) };
    SafeAreaPaddingView = tmp2(7791).SafeAreaPaddingView;
    obj5 = { spacing: stateFromStores(575).space.PX_24, children: closure_11(ConjureAppChannelSheetContent, obj6) };
    Stack = tmp2(5925).Stack;
    obj6 = { channel: stateFromStores };
    tmp6 = closure_11(BottomSheet, obj2);
  }
  return tmp6;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default memoResult;
