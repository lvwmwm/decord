// Module ID: 15291
// Function ID: 15292
// Name: ConjureAppChannelSheet
// Dependencies: [19, 17, 15288, 5250, 5330, 7994, 1071, 21, 5398, 575, 7114, 15292, 15289, 5978, 5926, 1114, 4499, 5925, 5599, 6023, 12347, 15259, 7907, 14403, 9925, 14398, 504, 5835, 11020, 11043, 8444, 10925, 7908, 15293, 11048, 9308, 15294, 11070, 11040, 11028, 7023, 7035, 11018, 7036, 6962, 8140, 12944, 15154, 11168, 13708, 15130, 11041, 6139, 11280, 10947, 11373, 11354, 6980, 11356, 11646, 7819, 7162, 7791, 2]

// Module 15291 (ConjureAppChannelSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl19 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import UserUtils from "UserUtils" /* 5599 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import Stack_Stack from "Stack/Stack" /* 5925 */;
import Text_Text from "Text/Text" /* 5926 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import useChannelNameDefault from "useChannelName" /* 6023 */;
import TableRowGroup from "TableRowGroup" /* 7114 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import ChannelSettingsActionCreatorsDefault from "ChannelSettingsActionCreators" /* 8444 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9308 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10925 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11020 */;
import pinConjureApp from "pinConjureApp" /* 11040 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11043 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 11070 */;
import openConjureAppChannelSheet from "openConjureAppChannelSheet" /* 15289 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15292 */;
import ConjureSurfaceOrderSheet from "ConjureSurfaceOrderSheet" /* 15294 */;
import react_mod from "react" /* 19 */;
import ChannelMemberCountStore from "ChannelMemberCountStore" /* 15288 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let map1;
let obj2;
let obj3;
let obj4;
let size;
let unpackModuleId;
function AppMenuGroup(children) {
  children = children.children;
  const obj = { style: closure_17().group, children: gesture(TableRowGroup.TableRowGroup, { hasIcons: true, children }) };
  return gesture(View, obj);
}
function CreatorBylineLink(arg0) {
  let label;
  let userId;
  ({ userId: require, label } = arg0);
  let obj = {
    style: closure_17().text,
    hitSlop: nativeDefault.space.PX_12,
    accessibilityRole: "button",
    accessibilityLabel: label,
    onPress() {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = { userId: require };
      showUserProfileActionSheetDefault(obj2);
    },
    children: closure_14(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: label })
  };
  closure_17();
  const tmp2 = AnimatedPressableOpacityDefault;
  return closure_14(tmp2, obj);
}
function CreatorByline(arg0) {
  let Lx1r08;
  let O3UUmm;
  let ThorDA;
  let creator;
  let formatToPlainString;
  let formatToPlainString2;
  let formatToPlainString3;
  let intl3;
  let items;
  let obj11;
  let obj12;
  let obj4;
  let obj5;
  let obj8;
  let obj9;
  let originalCreator;
  let tmp9;
  ({ creator, originalCreator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_17();
  if (null == creator) {
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl3.string(_modDef4499.BUJbp3) };
    const Text = Text_Text.Text;
    intl3 = intl19.intl;
    tmp9 = gesture(Text, obj2);
  } else if (null != originalCreator) {
    const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, style: tmp.text, children: items };
    const Stack = Stack_Stack.Stack;
    const obj3 = { userId: creator.id, label: formatToPlainString(O3UUmm, obj5) };
    const intl = intl19.intl;
    formatToPlainString = intl.formatToPlainString;
    obj5 = { name: obj4.getName(creator) };
    O3UUmm = _modDef4499.O3UUmm;
    obj4 = UserUtils;
    items = [gesture(CreatorBylineLink, obj3), , ];
    const obj6 = { style: tmp.dot };
    items[1] = gesture(View, obj6);
    const obj7 = { userId: originalCreator.id, label: formatToPlainString2(Lx1r08, obj9) };
    const intl2 = intl19.intl;
    formatToPlainString2 = intl2.formatToPlainString;
    obj9 = { name: obj8.getName(originalCreator) };
    Lx1r08 = _modDef4499.Lx1r08;
    obj8 = UserUtils;
    items[2] = gesture(CreatorBylineLink, obj7);
    tmp9 = closure_15(Stack, obj);
  } else {
    const obj10 = { userId: creator.id, label: formatToPlainString3(ThorDA, obj11) };
    const intl4 = intl19.intl;
    formatToPlainString3 = intl4.formatToPlainString;
    obj11 = { name: obj12.getName(creator) };
    ThorDA = _modDef4499.ThorDA;
    obj12 = UserUtils;
    tmp9 = gesture(CreatorBylineLink, obj10);
  }
  return tmp9;
}
function ConjureAppChannelSheetHeader(arg0) {
  let application;
  let channel;
  let creator;
  let items;
  let items1;
  let items3;
  let originalCreator;
  let tmp7Result2;
  ({ application, originalCreator } = arg0);
  ({ channel, creator } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  const tmp = closure_17();
  let conjureProjectId;
  const tmp4 = useChannelNameDefault(channel);
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  const obj = { spacing: nativeDefault.space.PX_16, align: "flex-start", children: items };
  const Stack = Stack_Stack.Stack;
  let tmp9 = null;
  if (null != application) {
    const obj2 = { application, variant: "sheet" };
    tmp9 = gesture(tmp2(12347), obj2);
  }
  items = [tmp9, ];
  const obj3 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp8(5925).Stack;
  items1 = [gesture(Text_Text.Heading, { variant: "heading-lg/semibold", color: "text-default", lineClamp: 1, children: tmp4 }), ];
  if (null != application) {
    const obj4 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, children: items3 };
    const Stack3 = tmp8(5925).Stack;
    let tmp7Result = null;
    if (null != application) {
      const obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: application.name };
      const items2 = [gesture(Text_Text.Text, obj5), ];
      let tmp11Result = null;
      const tmp14 = authStore3;
      if (null != conjureProjectId) {
        const obj6 = { style: tmp.dot };
        tmp11Result = tmp11(View, obj6);
      }
      const obj7 = { children: items2 };
      items2[1] = tmp11Result;
      tmp7Result = tmp7(tmp14, obj7);
    }
    items3 = [tmp7Result, ];
    let tmp11Result2 = null;
    if (null != conjureProjectId) {
      const obj8 = { creator, originalCreator };
      tmp11Result2 = tmp11(CreatorByline, obj8);
    }
    items3[1] = tmp11Result2;
    tmp7Result2 = tmp7(Stack3, obj4);
  } else {
    tmp7Result2 = null;
  }
  items1[1] = tmp7Result2;
  items[1] = closure_15(Stack2, obj3);
  return closure_15(Stack, obj);
}
function ConjureAppChannelSheetContent(channel) {
  let TableRow;
  let TableRow16;
  let TableRowIcon;
  let TableRowIcon10;
  let TableRowIcon11;
  let TableRowIcon12;
  let TableRowIcon13;
  let TableRowIcon14;
  let TableRowIcon15;
  let TableRowIcon16;
  let TableRowIcon17;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let TableRowIcon6;
  let TableRowIcon7;
  let creator;
  let formatToPlainStringResult;
  let intl;
  let intl10;
  let intl11;
  let intl13;
  let intl14;
  let intl17;
  let intl18;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let kkKapG;
  let obj12;
  let obj14;
  let obj16;
  let obj18;
  let obj20;
  let obj23;
  let obj26;
  let obj29;
  let obj30;
  let obj33;
  let obj35;
  let obj37;
  let obj39;
  let obj4;
  let obj41;
  let obj43;
  let obj5;
  let originalCreator;
  let string;
  let string2;
  let t;
  let user;
  const f112120 = () => {
    let fn = null;
    if (null != report) {
      fn = () => {
        const obj = report(remixProject[12]);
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
  let closure_5;
  let guild_id = channel.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp2 = channel;
  const tmp3 = remixProject;
  let obj = channel(remixProject[21]);
  const appChannelAppActions = obj.useAppChannelAppActions(channel);
  let obj2 = channel(remixProject[22]);
  const appChannelApplication = obj2.useAppChannelApplication(channel);
  let conjureProjectId;
  let tmp7 = guild_id(remixProject[23]);
  if (appChannelApplication != null) {
    conjureProjectId = appChannelApplication.conjureProjectId;
  }
  const tmp7Result = tmp7(appChannelApplication, guild_id, null != conjureProjectId);
  remixProject = tmp7Result.remixProject;
  ({ creator, originalCreator } = tmp7Result);
  const tmp2Result = tmp2(tmp3[24]);
  const isConjureMobileEnabled = tmp2Result.useIsConjureMobileEnabled(null != remixProject, "ConjureAppChannelSheet");
  const tmp11 = guild_id(tmp3[25])(channel);
  react = tmp11;
  const tmp2Result9 = tmp2(tmp3[24]);
  const isConjureMobileEnabled1 = tmp2Result9.useIsConjureMobileEnabled(null != tmp11, "ConjureAppChannelSheet");
  const items = [PermissionStore];
  const items1 = [channel];
  const tmp2Result10 = tmp2(tmp3[26]);
  const stateFromStoresObject = tmp2Result10.useStateFromStoresObject(items, () => {
    const obj = { canManageChannel: PermissionStore.can(map1.MANAGE_CHANNELS, channel), canInvite: PermissionStore.can(map1.CREATE_INSTANT_INVITE, channel) };
    return obj;
  }, items1);
  canManageChannel = stateFromStoresObject.canManageChannel;
  const canInvite = stateFromStoresObject.canInvite;
  const items2 = [closure_5];
  const items3 = [channel.id];
  const tmp2Result11 = tmp2(tmp3[26]);
  const stateFromStores = tmp2Result11.useStateFromStores(items2, () => ChannelMemberCountStore.getMemberCount(channel.id).total, items3);
  const items4 = [guild_id, channel.id];
  const effect = react.useEffect(() => {
    if (null != guild_id) {
      const count = ChannelMemberCountStore.requestCount(tmp, channel.id);
    }
  }, items4);
  const launch = appChannelAppActions.launch;
  const items5 = [launch];
  const memo = react.useMemo(f112120, items5);
  const reload = appChannelAppActions.reload;
  const items6 = [reload];
  const memo1 = react.useMemo(f112120, items6);
  const stop = appChannelAppActions.stop;
  const items7 = [stop];
  const memo2 = react.useMemo(f112120, items7);
  const appInfo = appChannelAppActions.appInfo;
  const items8 = [appInfo];
  const memo3 = react.useMemo(f112120, items8);
  const devicePermissions = appChannelAppActions.devicePermissions;
  const items9 = [devicePermissions];
  const memo4 = react.useMemo(f112120, items9);
  const report = appChannelAppActions.report;
  const items10 = [report];
  const memo5 = react.useMemo(f112120, items10);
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
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: gesture(ConjureRemixSheetDefault, obj3) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj3 = {
        project: tmp,
        currentGuildId: guild_id,
        onRemixed(arg0) {
            return guild_id(remixProject[29])(arg0, { entryPoint: "remix" });
          }
      };
      showActionSheet(obj2);
    }
  }, items11);
  const items13 = [canManageChannel, channel.id];
  const callback1 = react.useCallback(() => {
    if (null != user) {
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
    obj2.setSection(canManageChannel ? React4.OVERVIEW : React4.NOTIFICATIONS);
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
  closure_5 = tmp28;
  let tmp29 = tmp28;
  const callback4 = react.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = instant_invite_InstantInviteUtils;
    const obj3 = { source: unpackModuleId.CONTEXT_MENU };
    const result1 = obj2.showInstantInviteActionSheet(channel, obj3);
  }, items15);
  const tmp27 = constants;
  if (channel.type === constants.DM) {
    const tmp2Result12 = tmp2(tmp3[32]);
    tmp29 = !tmp2Result12.isDMAppChannelOpenedFromPin(channel.id);
  }
  let tmp31 = null;
  const tmp6Result = guild_id(tmp3[33]);
  if (channel.type === constants.DM) {
    tmp31 = tmp11;
  }
  const canReorder = tmp6Result(tmp31, { connect: false }).canReorder;
  const items16 = [ConjurePinnedAppsStore];
  const items17 = [tmp11];
  let result = tmp28;
  const tmp2Result13 = tmp2(tmp3[26]);
  const stateFromStores1 = tmp2Result13.useStateFromStores(items16, () => {
    const isPinnedResult = null != user && ConjurePinnedAppsStore.isPinned(tmp.id);
    return isPinnedResult;
  }, items17);
  if (channel.type === constants.DM) {
    const tmp2Result14 = tmp2(tmp3[34]);
    result = tmp2Result14.canPinConjureProjectToRail(tmp11);
  }
  let result1 = tmp28;
  if (result1) {
    const tmp2Result15 = tmp2(tmp3[34]);
    result1 = tmp2Result15.projectHasProfileWidgetSurface(tmp11);
  }
  const items18 = [, , ];
  ({ guild_id: arr19[0], id: arr19[1] } = channel);
  items18[2] = channel.type === constants.DM;
  const items19 = [tmp11];
  const callback5 = obj7.useCallback(() => {
    const obj = openConjureAppChannelSheet;
    const result = obj.closeConjureAppChannelSheet();
    const tmp4 = closure_5;
    if (tmp4) {
      const tmp5 = channel;
      const tmpResult = conjureDMAppChannel;
      if (!tmpResult.isDMAppChannelOpenedFromPin(channel.id)) {
        const tmpResult2 = conjureDMAppChannel;
        tmpResult2.closeDMAppChannel(tmp5.id);
      }
    }
    guild_id = channel.guild_id;
    const tmp7 = openChannelSecondaryViewChatDefault;
    const tmp8 = channel;
    if (guild_id == null) {
      guild_id = authStore2;
    }
    tmp7(guild_id, tmp8.id);
  }, items18);
  const items20 = [tmp11];
  const callback6 = obj7.useCallback(() => {
    if (null != user) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = ConjureSurfaceOrderSheet;
      const result1 = obj2.openConjureSurfaceOrderSheet(tmp);
    }
  }, items19);
  const items21 = [tmp11];
  const callback7 = obj7.useCallback(() => {
    if (null != user) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = ConjureSettingsSheet;
      const result1 = obj2.openConjureProjectSettings(tmp.id, undefined);
    }
  }, items20);
  const items22 = [tmp11];
  const callback8 = obj7.useCallback(() => {
    if (null != user) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = pinConjureApp;
      obj2.pinConjureApp(user.id, user.name);
    }
  }, items21);
  const callback9 = obj7.useCallback(() => {
    if (null != user) {
      const obj = openConjureAppChannelSheet;
      const result = obj.closeConjureAppChannelSheet();
      const obj2 = pinConjureApp;
      obj2.unpinConjureApp(tmp.id);
    }
  }, items22);
  let tmp41 = isConjureMobileEnabled1;
  const callback10 = obj7.useCallback(() => {
    const obj = channel(remixProject[12]);
    const result = obj.closeConjureAppChannelSheet();
    const obj2 = channel(remixProject[39]);
    const result1 = obj2.openOwnProfileWidgets();
  }, []);
  if (isConjureMobileEnabled1) {
    tmp41 = null != tmp11;
  }
  if (tmp41) {
    tmp41 = null != guild_id || channel.type === constants.DM;
  }
  let tmp43 = channel.type === tmp27.GUILD_APP;
  if (!tmp43) {
    let tmp44 = tmp28;
    if (tmp44) {
      let projectHasBotSurfaceResult = null == tmp11;
      if (!projectHasBotSurfaceResult) {
        const tmp2Result16 = tmp2(tmp3[34]);
        projectHasBotSurfaceResult = tmp2Result16.projectHasBotSurface(tmp11);
      }
      tmp44 = projectHasBotSurfaceResult;
    }
    tmp43 = tmp44;
  }
  const items23 = [closure_14(ConjureAppChannelSheetHeader, { channel, application: appChannelApplication, creator, originalCreator }), , , , , , ];
  let tmp48Result = null;
  const tmp47 = closure_16;
  if (isConjureMobileEnabled) {
    tmp48Result = null;
    if (null != remixProject) {
      tmp48Result = null;
      if (null != guild_id) {
        let obj3 = { children: closure_14(TableRow, obj4) };
        obj4 = { onPress: callback, icon: closure_14(TableRowIcon, obj5), label: intl.string(guild_id(tmp3[16]).XWgAfc), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
        TableRow = tmp2(tmp3[40]).TableRow;
        obj5 = { IconComponent: tmp2(tmp3[42]).PaperPlusIcon };
        TableRowIcon = tmp2(tmp3[41]).TableRowIcon;
        intl = tmp2(tmp3[15]).intl;
        tmp48Result = tmp48(AppMenuGroup, obj3);
      }
    }
  }
  items23[1] = tmp48Result;
  if (!tmp43) {
    if (null == memo) {
      if (null == memo1) {
        let tmp46Result2;
        let tmp48Result19;
        if (null == memo2) {
          tmp46Result2 = null;
        }
        items23[2] = tmp46Result2;
        let tmp48Result15 = null;
        if (result) {
          let tmp61;
          const obj6 = { onPress: null, icon: null, label: null };
          const TableRow8 = tmp2(tmp3[40]).TableRow;
          const tmp60 = AppMenuGroup;
          if (stateFromStores1) {
            obj6.onPress = callback9;
            const obj8 = { IconComponent: tmp2(tmp3[50]).PinUprightSlashIcon };
            const TableRowIcon9 = tmp2(tmp3[41]).TableRowIcon;
            obj6.icon = closure_14(TableRowIcon9, obj8);
            const intl9 = tmp2(tmp3[15]).intl;
            obj6.label = intl9.string(guild_id(tmp3[16]).fQk4Zq);
            tmp61 = obj6;
          } else {
            obj6.onPress = callback8;
            const obj9 = { IconComponent: tmp2(tmp3[51]).PinUprightIcon };
            const TableRowIcon8 = tmp2(tmp3[41]).TableRowIcon;
            obj6.icon = closure_14(TableRowIcon8, obj9);
            const intl8 = tmp2(tmp3[15]).intl;
            obj6.label = intl8.string(guild_id(tmp3[16]).ACVCM1);
            tmp61 = obj6;
          }
          const obj10 = { children: closure_14(TableRow8, tmp61) };
          tmp48Result15 = tmp48(tmp60, obj10);
        }
        items23[3] = tmp48Result15;
        let tmp48Result16 = null;
        if (null != memo3) {
          const obj11 = { onPress: memo3, icon: closure_14(TableRowIcon10, obj12), label: intl10.string(tmp2(tmp3[15]).t.Sh2z9g) };
          const TableRow9 = tmp2(tmp3[40]).TableRow;
          obj12 = { IconComponent: tmp2(tmp3[52]).CircleInformationIcon };
          TableRowIcon10 = tmp2(tmp3[41]).TableRowIcon;
          intl10 = tmp2(tmp3[15]).intl;
          tmp48Result16 = tmp48(TableRow9, obj11);
        }
        const items24 = [tmp48Result16, , , ];
        let tmp48Result17 = null;
        if (result1) {
          const obj13 = { onPress: callback10, icon: closure_14(TableRowIcon11, obj14), label: intl11.string(guild_id(tmp3[16])["G1zp9+"]), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
          const TableRow10 = tmp2(tmp3[40]).TableRow;
          obj14 = { IconComponent: tmp2(tmp3[53]).UserIcon };
          TableRowIcon11 = tmp2(tmp3[41]).TableRowIcon;
          intl11 = tmp2(tmp3[15]).intl;
          tmp48Result17 = tmp48(TableRow10, obj13);
        }
        items24[1] = tmp48Result17;
        if (channel.type === constants.DM) {
          let tmp48Result18 = null;
          if (tmp41) {
            const obj15 = { onPress: callback7, icon: closure_14(TableRowIcon13, obj16), label: intl13.string(guild_id(tmp3[16]).FzfmQ8), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
            const TableRow12 = tmp2(tmp3[40]).TableRow;
            obj16 = { IconComponent: tmp2(tmp3[54]).SettingsIcon };
            TableRowIcon13 = tmp2(tmp3[41]).TableRowIcon;
            intl13 = tmp2(tmp3[15]).intl;
            tmp48Result18 = tmp48(TableRow12, obj15);
          }
          tmp48Result19 = tmp48Result18;
        } else {
          let ChannelNotificationIcon;
          const obj17 = { onPress: callback2, icon: closure_14(TableRowIcon12, obj18), label: string2(canManageChannel ? t.XPDhcc : t.h850Ss), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
          const TableRow11 = tmp2(tmp3[40]).TableRow;
          TableRowIcon12 = tmp2(tmp3[41]).TableRowIcon;
          if (canManageChannel) {
            ChannelNotificationIcon = tmp2(tmp3[54]).SettingsIcon;
          } else {
            ChannelNotificationIcon = tmp2(tmp3[55]).ChannelNotificationIcon;
          }
          obj18 = { IconComponent: ChannelNotificationIcon };
          const intl12 = tmp2(tmp3[15]).intl;
          string2 = intl12.string;
          t = tmp2(tmp3[15]).t;
          tmp48Result19 = tmp48(TableRow11, obj17);
        }
        items24[2] = tmp48Result19;
        let tmp48Result20 = null;
        if (null != memo4) {
          const obj19 = { onPress: memo4, icon: closure_14(TableRowIcon14, obj20), label: intl14.string(guild_id(tmp3[16]).wum6n2), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
          const TableRow13 = tmp2(tmp3[40]).TableRow;
          obj20 = { IconComponent: tmp2(tmp3[56]).ShieldIcon };
          TableRowIcon14 = tmp2(tmp3[41]).TableRowIcon;
          intl14 = tmp2(tmp3[15]).intl;
          tmp48Result20 = tmp48(TableRow13, obj19);
        }
        const obj21 = { children: items24 };
        items24[3] = tmp48Result20;
        items23[4] = closure_15(AppMenuGroup, obj21);
        let tmp46Result = null;
        if (channel.type !== constants.DM) {
          const obj22 = { onPress: callback3, icon: closure_14(TableRowIcon15, obj23), label: formatToPlainStringResult, trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
          const TableRow14 = tmp2(tmp3[40]).TableRow;
          obj23 = { IconComponent: tmp2(tmp3[57]).GroupIcon };
          TableRowIcon15 = tmp2(tmp3[41]).TableRowIcon;
          if (null != stateFromStores) {
            const intl16 = tmp2(tmp3[15]).intl;
            const obj24 = { count: stateFromStores };
            formatToPlainStringResult = intl16.formatToPlainString(tmp2(tmp3[15]).t.AWmdd9, obj24);
          } else {
            const intl15 = tmp2(tmp3[15]).intl;
            formatToPlainStringResult = intl15.string(tmp2(tmp3[15]).t.x87QCk);
          }
          const items25 = [closure_14(TableRow14, obj22), ];
          let tmp48Result21 = null;
          if (canInvite) {
            const obj25 = { onPress: callback4, icon: closure_14(TableRowIcon16, obj26), label: intl17.string(tmp2(tmp3[15]).t["f1+QIK"]), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
            const TableRow15 = tmp2(tmp3[40]).TableRow;
            obj26 = { IconComponent: tmp2(tmp3[58]).GroupPlusIcon };
            TableRowIcon16 = tmp2(tmp3[41]).TableRowIcon;
            intl17 = tmp2(tmp3[15]).intl;
            tmp48Result21 = tmp48(TableRow15, obj25);
          }
          const obj27 = { children: items25 };
          items25[1] = tmp48Result21;
          tmp46Result = tmp46(tmp62, obj27);
        }
        items23[5] = tmp46Result;
        let tmp48Result22 = null;
        if (null != memo5) {
          const obj28 = { children: closure_14(TableRow16, obj29) };
          obj29 = { onPress: memo5, variant: "danger", icon: closure_14(TableRowIcon17, obj30), label: intl18.string(tmp2(tmp3[15]).t.NgA5vp) };
          TableRow16 = tmp2(tmp3[40]).TableRow;
          obj30 = { IconComponent: tmp2(tmp3[59]).FlagIcon, variant: "danger" };
          TableRowIcon17 = tmp2(tmp3[41]).TableRowIcon;
          intl18 = tmp2(tmp3[15]).intl;
          tmp48Result22 = tmp48(tmp62, obj28);
        }
        const obj31 = { children: items23 };
        items23[6] = tmp48Result22;
        return closure_15(tmp47, obj31);
      }
    }
  }
  let tmp48Result23 = null;
  const tmp52 = AppMenuGroup;
  if (tmp43) {
    const obj32 = { onPress: callback5, icon: closure_14(TableRowIcon2, obj33), label: string(kkKapG), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
    const TableRow2 = tmp2(tmp3[40]).TableRow;
    obj33 = { IconComponent: tmp2(tmp3[44]).ChatIcon };
    TableRowIcon2 = tmp2(tmp3[41]).TableRowIcon;
    const intl2 = tmp2(tmp3[15]).intl;
    string = intl2.string;
    if (tmp29) {
      kkKapG = tmp6(tmp3[16]).HOiFJu;
    } else {
      kkKapG = tmp2(tmp3[15]).t.kkKapG;
    }
    tmp48Result23 = tmp48(TableRow2, obj32);
  }
  const items26 = [tmp48Result23, , , , , ];
  let tmp48Result24 = null;
  if (null != memo) {
    const obj34 = { onPress: memo, icon: closure_14(TableRowIcon3, obj35), label: intl3.string(tmp2(tmp3[15]).t.PPYvuv) };
    const TableRow3 = tmp2(tmp3[40]).TableRow;
    obj35 = { IconComponent: tmp2(tmp3[45]).PlayIcon };
    TableRowIcon3 = tmp2(tmp3[41]).TableRowIcon;
    intl3 = tmp2(tmp3[15]).intl;
    tmp48Result24 = tmp48(TableRow3, obj34);
  }
  items26[1] = tmp48Result24;
  let tmp48Result25 = null;
  if (null != memo1) {
    const obj36 = { onPress: memo1, icon: closure_14(TableRowIcon4, obj37), label: intl4.string(tmp2(tmp3[15]).t.kHie4V) };
    const TableRow4 = tmp2(tmp3[40]).TableRow;
    obj37 = { IconComponent: tmp2(tmp3[46]).RefreshIcon };
    TableRowIcon4 = tmp2(tmp3[41]).TableRowIcon;
    intl4 = tmp2(tmp3[15]).intl;
    tmp48Result25 = tmp48(TableRow4, obj36);
  }
  items26[2] = tmp48Result25;
  let tmp48Result26 = null;
  if (null != memo2) {
    const obj38 = { onPress: memo2, icon: closure_14(TableRowIcon5, obj39), label: intl5.string(tmp2(tmp3[15]).t.wP5B4S) };
    const TableRow5 = tmp2(tmp3[40]).TableRow;
    obj39 = { IconComponent: tmp2(tmp3[47]).StopIcon };
    TableRowIcon5 = tmp2(tmp3[41]).TableRowIcon;
    intl5 = tmp2(tmp3[15]).intl;
    tmp48Result26 = tmp48(TableRow5, obj38);
  }
  items26[3] = tmp48Result26;
  let tmp48Result27 = null;
  if (tmp41) {
    const obj40 = { onPress: callback1, icon: closure_14(TableRowIcon6, obj41), label: intl6.string(guild_id(tmp3[16]).jMMrDM), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
    const TableRow6 = tmp2(tmp3[40]).TableRow;
    obj41 = { IconComponent: tmp2(tmp3[48]).MagicWandIcon };
    TableRowIcon6 = tmp2(tmp3[41]).TableRowIcon;
    intl6 = tmp2(tmp3[15]).intl;
    tmp48Result27 = tmp48(TableRow6, obj40);
  }
  items26[4] = tmp48Result27;
  let tmp48Result28 = null;
  if (channel.type === constants.DM) {
    tmp48Result28 = null;
    if (null != tmp11) {
      tmp48Result28 = null;
      if (canReorder) {
        const obj42 = { onPress: callback6, icon: closure_14(TableRowIcon7, obj43), label: intl7.string(guild_id(tmp3[16])["i/26hH"]), trailing: closure_14(tmp2(tmp3[43]).TableRowArrow, {}) };
        const TableRow7 = tmp2(tmp3[40]).TableRow;
        obj43 = { IconComponent: tmp2(tmp3[49]).ArrowsUpDownIcon };
        TableRowIcon7 = tmp2(tmp3[41]).TableRowIcon;
        intl7 = tmp2(tmp3[15]).intl;
        tmp48Result28 = tmp48(TableRow7, obj42);
      }
    }
  }
  items26[5] = tmp48Result28;
  tmp46Result2 = tmp46(tmp52, { children: items26 });
}
let react = react_mod;
const View = react_native.View;
({ ChannelSettingsSections: c9, ChannelTypes: c10, InstantInviteSources: unpackModuleId, ME: closure_12, Permissions: map1 } = Constants);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = Fragment);
let createStyles = createStyles_mod;
let obj = { sheet: obj2, content: obj3, group: obj4, text: { flexShrink: 1 }, dot: size };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24 };
obj4 = { borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
size = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.TEXT_SUBTLE };
let closure_17 = createStyles(obj);
const memoResult = react.memo(function ConjureAppChannelSheet(channelId) {
  let BottomSheetScrollView;
  let SafeAreaPaddingView;
  let Stack;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  channelId = channelId.channelId;
  const tmp = closure_17();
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
    const obj2 = { startExpanded: true, scrollable: true, backgroundStyles: tmp.sheet, children: closure_14(BottomSheetScrollView, obj3) };
    const BottomSheet = tmp2(7819).BottomSheet;
    obj3 = { children: closure_14(SafeAreaPaddingView, obj4) };
    BottomSheetScrollView = tmp2(7162).BottomSheetScrollView;
    obj4 = { bottom: true, style: tmp.content, children: closure_14(Stack, obj5) };
    SafeAreaPaddingView = tmp2(7791).SafeAreaPaddingView;
    obj5 = { spacing: stateFromStores(575).space.PX_24, children: closure_14(ConjureAppChannelSheetContent, obj6) };
    Stack = tmp2(5925).Stack;
    obj6 = { channel: stateFromStores };
    tmp6 = closure_14(BottomSheet, obj2);
  }
  return tmp6;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelSheet.tsx");

export default memoResult;
