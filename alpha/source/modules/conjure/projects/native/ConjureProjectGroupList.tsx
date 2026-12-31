// Module ID: 15207
// Function ID: 15208
// Name: ConjureProjectGroupList
// Dependencies: [32, 19, 17, 5262, 1392, 8005, 5552, 21, 575, 5398, 2027, 5835, 5554, 11289, 11045, 6868, 5926, 15195, 15208, 504, 11026, 5599, 15210, 1114, 4499, 6874, 11282, 1189, 9363, 11323, 15211, 11372, 11170, 15212, 7889, 15215, 6980, 5940, 7989, 2]
// Exports: default

// Module 15207 (ConjureProjectGroupList)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureServerProject from "conjureServerProject" /* 5554 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6868 */;
import GuildIcon from "GuildIcon" /* 6874 */;
import native from "native" /* 9363 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11045 */;
import MagicWandIcon2 from "MagicWandIcon" /* 11170 */;
import openConjureProject from "openConjureProject" /* 11289 */;
import ChevronSmallDownIcon2 from "ChevronSmallDownIcon" /* 11372 */;
import ConjureProjectGroupsTypes from "ConjureProjectGroupsTypes" /* 15211 */;
import useConjureProjectGroupState from "useConjureProjectGroupState" /* 15212 */;
import useConjureActiveProjectGroupsDefault from "useConjureActiveProjectGroups" /* 15215 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GuildStore from "GuildStore" /* 5262 */;
import UserStore from "UserStore" /* 1392 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
let _require, currentUser, dependencyMap;

let closure_12;
let hasOwnProperty;
let items;
let map1;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let size3;
let size4;
let unpackModuleId;
function ActivityIndicatorBadge(activity) {
  let tmp2Result;
  activity = activity.activity;
  const tmp = closure_15();
  const obj = { style: tmp.trailingIndicator, children: tmp2Result };
  if ("unread" === activity) {
    const obj2 = { style: tmp.unreadDot };
    tmp2Result = tmp2(tmp3, obj2);
  } else {
    tmp2Result = tmp2(ActivityIndicator_ActivityIndicator.ActivityIndicator, { size: "small" });
  }
  return unpackModuleId(metroRequire, obj);
}
function SubLabelText(arg0) {
  let children;
  let style;
  ({ children, style } = arg0);
  return unpackModuleId(Text_Text.Text, { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style, children });
}
function ProjectRows(arg0) {
  let ChevronSmallDownIcon;
  let _undefined;
  let c3;
  let closure_2;
  let groupGuildId;
  let intl;
  let items;
  let items1;
  let obj4;
  let projects;
  let require;
  let showScope;
  let tmp3;
  ({ projects, groupGuildId: require, showScope } = arg0);
  if (showScope === undefined) {
    showScope = false;
  }
  _slicedToArray = undefined;
  const tmp = closure_15();
  dependencyMap = tmp;
  [tmp3, c3] = react.useState(false);
  let tmp4 = !tmp3;
  _slicedToArray(react.useState(false), 2);
  if (tmp4) {
    tmp4 = projects.length > ConjureProjectGroupsTypes.CONJURE_PROJECT_GROUP_PAGE_SIZE;
  }
  let substr = projects;
  if (tmp4) {
    substr = projects.slice(0, ConjureProjectGroupsTypes.CONJURE_PROJECT_GROUP_PAGE_SIZE);
  }
  let obj = { style: tmp.rows, children: items };
  items = [
    substr.map((project) => {
      const obj = { project, groupGuildId: require, showScope };
      return unpackModuleId(closure_18, obj, project.id);
    }),

  ];
  let tmp9Result = null;
  if (tmp4) {
    const obj2 = {
      style(pressed) {
          let showMorePressed = pressed.pressed;
          const items = [closure_2.showMore, ];
          if (showMorePressed) {
            showMorePressed = closure_2.showMorePressed;
          }
          items[1] = showMorePressed;
          return items;
        },
      accessibilityRole: "button",
      accessibilityState: { expanded: false },
      onPress() {
          return _undefined(true);
        },
      children: items1
    };
    const obj3 = { style: tmp.showMoreIcon, "aria-hidden": true, children: closure_11(ChevronSmallDownIcon, obj4) };
    obj4 = { size: "sm", color: showScope(575).colors.ICON_MUTED };
    ChevronSmallDownIcon = ChevronSmallDownIcon2.ChevronSmallDownIcon;
    items1 = [closure_11(closure_6, obj3), ];
    const obj5 = { variant: "body-sm/medium", color: "text-muted", children: intl.string(showScope(4499).RnfkKs) };
    const Text = Text_Text.Text;
    intl = intl7.intl;
    items1[1] = closure_11(Text, obj5);
    tmp9Result = tmp9(closure_5, obj2);
  }
  items[1] = tmp9Result;
  return closure_12(closure_6, obj);
}
function ActiveProjectsGroup(projects) {
  let items;
  let items1;
  let obj3;
  projects = projects.projects;
  const tmp = closure_15();
  const intl = intl7.intl;
  const obj = { style: tmp.group, children: items1 };
  const obj2 = { style: tmp.groupHeader, children: authStore2(metroRequire, obj3) };
  obj3 = { style: tmp.groupTitle, accessibilityRole: "header", children: items };
  const obj4 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
  const stringResult = intl.string(_modDef4499.iKycVJ);
  const MagicWandIcon = MagicWandIcon2.MagicWandIcon;
  items = [unpackModuleId(MagicWandIcon, obj4), ];
  const obj5 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp.groupName, children: stringResult };
  items[1] = unpackModuleId(Text_Text.Text, obj5);
  items1 = [unpackModuleId(metroRequire, obj2), unpackModuleId(ProjectRows, { projects, showScope: true })];
  return authStore2(metroRequire, obj);
}
function ProjectGroup(arg0) {
  let ChevronSmallDownIcon;
  let bEFqlW;
  let collapsed;
  let forceExpanded;
  let groupKey;
  let guild;
  let icon;
  let id;
  let items;
  let items1;
  let items2;
  let items3;
  let obj11;
  let obj12;
  let obj14;
  let onOpen;
  let projects;
  let title;
  let tmp17;
  let tmp6Result2;
  let toggle;
  ({ title, icon, guild, onOpen, projects } = arg0);
  ({ groupKey, forceExpanded } = arg0);
  const tmp = closure_15();
  const obj = useConjureProjectGroupState;
  const conjureProjectGroupCollapsed = obj.useConjureProjectGroupCollapsed(groupKey, forceExpanded);
  ({ collapsed, toggle } = conjureProjectGroupCollapsed);
  const obj2 = useConjureProjectGroupState;
  const conjureProjectGroupActivity = obj2.useConjureProjectGroupActivity(projects);
  if (collapsed) {
    ChevronSmallDownIcon = tmp2(7889).ChevronSmallRightIcon;
  } else {
    ChevronSmallDownIcon = tmp2(11372).ChevronSmallDownIcon;
  }
  const tmp7 = map1;
  if (null != guild) {
    const obj3 = { guild, size: GuildIcon.GuildIconSizes.XSMALL_20, selected: false, style: tmp.groupIcon };
    const tmp10 = GuildIconDefault;
    icon = unpackModuleId(tmp10, obj3);
  }
  const obj4 = { children: items };
  items = [icon, ];
  const obj5 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp.groupName, children: title };
  items[1] = unpackModuleId(Text_Text.Text, obj5);
  const tmp6Result = authStore2(tmp7, obj4);
  const intl = tmp2(1114).intl;
  const formatToPlainString = intl.formatToPlainString;
  const tmp15 = _modDef4499;
  if (collapsed) {
    bEFqlW = tmp15.bEFqlW;
    tmp17 = tmp14;
  } else {
    bEFqlW = tmp15["+0dHt6"];
    tmp17 = tmp14;
  }
  const formatToPlainStringResult = formatToPlainString(bEFqlW, { name: title });
  const obj6 = { style: tmp.group, children: items3 };
  if (null != onOpen) {
    const obj7 = { style: tmp.groupHeader, children: items1 };
    const obj8 = { scaleAmountInPx: 4, style: tmp.groupTitle, accessibilityRole: "button", accessibilityLabel: title, onPress: onOpen, children: tmp6Result };
    items1 = [unpackModuleId(native.PressableScale, obj8), , ];
    let tmp11Result = null;
    if (collapsed && null != conjureProjectGroupActivity) {
      const obj9 = { activity: conjureProjectGroupActivity };
      tmp11Result = tmp11(ActivityIndicatorBadge, obj9);
    }
    items1[1] = tmp11Result;
    const obj10 = { scaleAmountInPx: 4, hitSlop: PX_8, accessibilityRole: "button", accessibilityState: obj11, accessibilityLabel: formatToPlainStringResult, onPress: toggle, children: unpackModuleId(ChevronSmallDownIcon, obj12) };
    obj11 = { expanded: !collapsed };
    obj12 = { size: "xs", color: tmp17(575).colors.ICON_MUTED };
    const PressableScale = tmp2(9363).PressableScale;
    items1[2] = unpackModuleId(PressableScale, obj10);
    tmp6Result2 = tmp6(tmp19, obj7);
  } else {
    const obj13 = { scaleAmountInPx: 4, style: tmp.groupHeader, accessibilityRole: "button", accessibilityState: obj14, accessibilityLabel: formatToPlainStringResult, onPress: toggle, children: items2 };
    obj14 = { expanded: !collapsed };
    const obj15 = { style: tmp.groupTitle, children: tmp6Result };
    const PressableScale2 = tmp2(9363).PressableScale;
    items2 = [unpackModuleId(metroRequire, obj15), , ];
    let tmp11Result3 = null;
    if (collapsed && null != conjureProjectGroupActivity) {
      const obj16 = { activity: conjureProjectGroupActivity };
      tmp11Result3 = tmp11(ActivityIndicatorBadge, obj16);
    }
    items2[1] = tmp11Result3;
    const obj17 = { size: "xs", color: tmp17(575).colors.ICON_MUTED };
    items2[2] = unpackModuleId(ChevronSmallDownIcon, obj17);
    tmp6Result2 = tmp6(PressableScale2, obj13);
  }
  items3 = [tmp6Result2, ];
  let tmp11Result4 = null;
  if (!collapsed) {
    const obj18 = { projects, groupGuildId: id };
    id = undefined;
    const tmp27 = ProjectRows;
    if (guild != null) {
      id = guild.id;
    }
    tmp11Result4 = tmp11(tmp27, obj18);
  }
  items3[1] = tmp11Result4;
  return authStore2(metroRequire, obj6);
}
function ServerProjectGroup(guildId) {
  let forceExpanded;
  let name;
  let projects;
  let tmp9;
  guildId = guildId.guildId;
  ({ projects, forceExpanded } = guildId);
  let obj = guildId(504);
  const items = [GuildStore];
  const items1 = [guildId];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId), items1);
  const items2 = [guildId];
  let obj2 = { groupKey: guildId, title: name, guild: stateFromStores, onOpen: tmp9, projects, forceExpanded };
  name = undefined;
  const callback = react.useCallback(() => {
    const obj = KeyboardManagerUtils;
    const result = obj.dismissGlobalKeyboard();
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideAllActionSheets();
    const obj3 = openConjureProject;
    obj3.openConjureProject(guildId);
  }, items2);
  const tmp = guildId;
  const tmp5 = closure_11;
  const tmp6 = ProjectGroup;
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  if (name == null) {
    const intl = tmp(1114).intl;
    name = intl.string(_modDef4499["6bhivN"]);
  }
  tmp9 = undefined;
  if (null != stateFromStores) {
    tmp9 = callback;
  }
  return tmp5(tmp6, obj2);
}
let _slicedToArray = _slicedToArray_mod;
({ Pressable: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { state: obj2, trailingIndicator: size, rows: obj3, row: obj4, deleting: { opacity: 0.5 }, icon: { flexShrink: 0 }, statusBadge: size1, statusSpinner: obj5, rowBody: obj6, rowName: { flexShrink: 1 }, subLabel: obj7, subLabelDot: size2, shareTarget: obj8, shareTargetIcon: obj9, shareTargetLabel: { flexShrink: 1 }, unreadPill: size3, unreadDot: size4, showMore: obj10, showMorePressed: obj11, showMoreIcon: obj12, group: obj13, groupHeader: obj14, groupTitle: obj15, groupIcon: obj16, groupName: { flexShrink: 1 } };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, alignItems: "center", justifyContent: "center" };
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, marginHorizontal: -nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.md };
size1 = { position: "absolute", right: -nativeDefault.space.PX_8, bottom: -nativeDefault.space.PX_6, width: PX_20, height: PX_20, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { transform: items };
items = [{ scale: 0.7 }];
obj6 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
size2 = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
obj9 = { borderRadius: nativeDefault.radii.xs };
size3 = { position: "absolute", left: -nativeDefault.space.PX_16, top: "50%", width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_4, borderTopRightRadius: nativeDefault.radii.xs, borderBottomRightRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE };
size4 = { width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj10 = { flexDirection: "row", alignItems: "center", minHeight: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_12, marginHorizontal: -nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md };
obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj12 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj13 = { gap: nativeDefault.space.PX_8 };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32 };
obj15 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj16 = { borderRadius: nativeDefault.radii.xs };
let closure_15 = createStyles(obj);
let closure_18 = react.memo(function ProjectRow(project) {
  let items10;
  let items11;
  let items12;
  let items5;
  let items6;
  let items7;
  let items8;
  let obj19;
  let obj23;
  let stringResult1;
  let stringResult2;
  project = project.project;
  let guild_id = project.groupGuildId;
  let flag = project.showScope;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_15();
  let obj = project(15195);
  const conjureHomeProjectState = obj.useConjureHomeProjectState(project.id);
  let stringResult3 = guild_id(15208)(project.id);
  let obj2 = project(504);
  const items = [ConjurePublishStatusStore];
  const items1 = [project.id];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    if (publishState == null) {
      publishState = null;
    }
    return publishState;
  }, items1);
  let obj3 = project(504);
  const items2 = [UserStore];
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let owner_user_id;
  if (!flag) {
    if (null == stateFromStores1) {
      owner_user_id = project.owner_user_id;
    }
  }
  let messageAuthorUser = null;
  const tmp2Result = project(11026);
  if (null != owner_user_id) {
    messageAuthorUser = tmp2Result.useMessageAuthorUser(owner_user_id);
  }
  const tmp2Result7 = project(5599);
  const name = tmp2Result7.useName(messageAuthorUser);
  const tmp2Result8 = project(15195);
  let result = tmp2Result8.conjureHomeProjectShowsDraft(conjureHomeProjectState, stateFromStores);
  let conjureProjectShareTargetDetails = null;
  const tmp2Result9 = project(15210);
  if (flag) {
    conjureProjectShareTargetDetails = tmp2Result9.useConjureProjectShareTargetDetails(project);
  }
  let tmp16 = !tmp15;
  let tmp17 = tmp16;
  if ("deleting" !== conjureHomeProjectState) {
    tmp17 = "in_progress" === conjureHomeProjectState;
  }
  if ("deleting" !== conjureHomeProjectState) {
    tmp16 = "unread" === conjureHomeProjectState;
  }
  const tmp2Result10 = project(15195);
  let result1 = tmp2Result10.conjureProjectActivityTimeLabel(project, "abbreviated");
  let stringResult = null;
  if (result) {
    const intl = tmp2(1114).intl;
    stringResult = intl.string(tmp5(4499).CSAaT0);
  }
  const tmp2Result11 = project(15210);
  if (tmp2Result11.isConjureProjectWithoutServer(project)) {
    const intl3 = tmp2(1114).intl;
    stringResult1 = intl3.string(tmp5(4499).poYQxw);
  } else {
    stringResult1 = null;
    if (flag) {
      stringResult1 = null;
      if (null == conjureProjectShareTargetDetails) {
        stringResult1 = null;
        const tmp2Result12 = project(5554);
        if (null != tmp2Result12.conjureServerProjectGuildId(project)) {
          const intl2 = tmp2(1114).intl;
          stringResult1 = intl2.string(tmp5(4499)["6bhivN"]);
        }
      }
    }
  }
  if ("deleting" === conjureHomeProjectState) {
    const intl5 = tmp2(1114).intl;
    stringResult2 = intl5.string(tmp5(4499).Yh5pAc);
  } else if (tmp17) {
    if (stringResult3 == null) {
      const intl4 = tmp2(1114).intl;
      stringResult3 = intl4.string(tmp5(4499)["Y8pS+n"]);
    }
    stringResult2 = stringResult3;
  } else {
    const items3 = [result1, , , ];
    let label;
    if (conjureProjectShareTargetDetails != null) {
      label = conjureProjectShareTargetDetails.label;
    }
    if (label == null) {
      label = stringResult1;
    }
    items3[1] = label;
    let tmp22 = null;
    if (null != messageAuthorUser) {
      tmp22 = name;
    }
    items3[2] = tmp22;
    items3[3] = stringResult;
    const found = items3.filter((item) => null != item);
    stringResult2 = found.join(" \u00B7 ");
  }
  const items4 = [project.name, stringResult2, ];
  let stringResult4 = null;
  if (tmp16) {
    const intl6 = tmp2(1114).intl;
    stringResult4 = intl6.string(tmp5(4499)["N+3Pzk"]);
  }
  items4[2] = stringResult4;
  const found1 = items4.filter((item) => null != item && "" !== item);
  if ("deleting" !== conjureHomeProjectState) {
    let tmp28Result4;
    if (!tmp17) {
      let tmp28Result;
      if (null == conjureProjectShareTargetDetails) {
        if (null == messageAuthorUser) {
          tmp28Result4 = null;
          if ("" !== stringResult2) {
            let obj4 = { children: stringResult2 };
            tmp28Result4 = closure_11(SubLabelText, obj4);
          }
        }
      }
      let tmp30 = null;
      const obj5 = { style: tmp.subLabel, children: items5 };
      if (null != result1) {
        const obj6 = { children: result1 };
        tmp30 = closure_11(SubLabelText, obj6);
      }
      items5 = [tmp30, , , ];
      let tmp33 = null;
      if (null != result1) {
        const obj7 = { style: tmp.subLabelDot };
        tmp33 = closure_11(tmp29, obj7);
      }
      items5[1] = tmp33;
      if (null != conjureProjectShareTargetDetails) {
        let tmp40;
        let tmp39;
        const obj8 = { style: tmp.shareTarget, children: items6 };
        if ("guild" === conjureProjectShareTargetDetails.kind) {
          const obj9 = { guild: conjureProjectShareTargetDetails.guild, size: project(6874).GuildIconSizes.XXSMALL, selected: false, style: tmp.shareTargetIcon };
          const tmp5Result = guild_id(6874);
          tmp40 = closure_11(tmp5Result, obj9);
          tmp39 = closure_11;
        } else {
          const obj10 = { size: "xxs", color: guild_id(575).colors.TEXT_SUBTLE };
          const UserIcon = tmp2(11282).UserIcon;
          tmp39 = closure_11;
          tmp40 = closure_11(UserIcon, obj10);
        }
        items6 = [tmp40, ];
        const obj11 = { style: tmp.shareTargetLabel, children: conjureProjectShareTargetDetails.label };
        items6[1] = tmp39(SubLabelText, obj11);
        tmp28Result = tmp28(tmp29, obj8);
      } else {
        tmp28Result = null;
        if (null != messageAuthorUser) {
          tmp28Result = null;
          if (null != name) {
            const obj12 = { style: tmp.shareTarget, children: items7 };
            const obj13 = { user: messageAuthorUser, guildId: guild_id, size: project(1189).AvatarSizes.SIZE_16, accessible: false };
            const Avatar = tmp2(1189).Avatar;
            if (guild_id == null) {
              guild_id = project.guild_id;
            }
            items7 = [closure_11(Avatar, obj13), ];
            const obj14 = { style: tmp.shareTargetLabel, children: name };
            items7[1] = closure_11(SubLabelText, obj14);
            tmp28Result = tmp28(tmp29, obj12);
          }
        }
      }
      items5[2] = tmp28Result;
      let tmp28Result3 = null;
      if (null != stringResult) {
        const obj15 = { children: items8 };
        const obj16 = { style: tmp.subLabelDot };
        items8 = [closure_11(closure_6, obj16), ];
        const obj17 = { children: stringResult };
        items8[1] = closure_11(SubLabelText, obj17);
        tmp28Result3 = tmp28(closure_13, obj15);
      }
      items5[3] = tmp28Result3;
      tmp28Result4 = tmp28(tmp29, obj5);
    }
    const items9 = [tmp.row, ];
    let deleting = tmp15;
    const AnimatedPressableHighlight = tmp2(9363).AnimatedPressableHighlight;
    if ("deleting" === conjureHomeProjectState) {
      deleting = tmp.deleting;
    }
    const obj18 = {
      style: items9,
      disabled: "deleting" === conjureHomeProjectState,
      onPress() {
          let result = guild_id;
          if (guild_id == null) {
            const obj = conjureServerProject;
            result = obj.conjureServerProjectGuildId(tmp);
          }
          if (null != result) {
            if (null != GuildStore.getGuild(result)) {
              const obj2 = KeyboardManagerUtils;
              const result1 = obj2.dismissGlobalKeyboard();
              const obj3 = ActionSheetActionCreatorsDefault;
              obj3.hideAllActionSheets();
              const obj4 = openConjureProject;
              obj4.openConjureProject(result, project.id);
            }
          }
          openConjureHomeScreenDefault(project.id, { entryPoint: "project_list" });
        },
      accessibilityRole: "button",
      accessibilityLabel: tmp26,
      accessibilityState: obj19,
      children: items11
    };
    items9[1] = deleting;
    obj19 = { disabled: "deleting" === conjureHomeProjectState };
    const obj20 = { style: tmp.icon, children: items10 };
    const obj21 = { project, size: "card" };
    items10 = [closure_11(tmp5(11323), obj21), ];
    let tmp50Result = null;
    if (tmp17) {
      const obj22 = { style: tmp.statusBadge, children: closure_11(project(6868).ActivityIndicator, obj23) };
      obj23 = { size: "small", style: tmp.statusSpinner };
      tmp50Result = tmp50(tmp49, obj22);
    }
    items10[1] = tmp50Result;
    items11 = [closure_12(closure_6, obj20), , ];
    let str6 = "text-default";
    const obj24 = { style: tmp.rowBody, children: items12 };
    const Text = tmp2(5926).Text;
    if (tmp16) {
      str6 = "text-strong";
    }
    const obj25 = { variant: "body-md/medium", color: str6, lineClamp: 1, style: tmp.rowName, children: project.name };
    items12 = [closure_11(Text, obj25), tmp28Result4];
    items11[1] = closure_12(closure_6, obj24);
    let tmp50Result3 = null;
    if ("deleting" === conjureHomeProjectState) {
      tmp50Result3 = tmp50(tmp2(6868).ActivityIndicator, { size: "small" });
    }
    items11[2] = tmp50Result3;
    const items13 = [closure_12(AnimatedPressableHighlight, obj18), ];
    let tmp50Result4 = null;
    if (tmp16) {
      const obj26 = { style: tmp.unreadPill, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no" };
      tmp50Result4 = tmp50(tmp49, obj26);
    }
    const obj27 = { children: items13 };
    items13[1] = tmp50Result4;
    return closure_12(closure_6, obj27);
  }
  tmp28Result4 = closure_11(SubLabelText, { children: stringResult2 });
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectGroupList.tsx");

export default function ConjureProjectGroupList(query) {
  let GroupIcon;
  let Text;
  let Text3;
  let UserIcon;
  let active;
  let collaborating;
  let forceExpanded;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items1;
  let obj12;
  let obj14;
  let obj3;
  let obj9;
  let ownedProjectsFetchState;
  let personal;
  let servers;
  _require = undefined;
  const tmp = closure_15();
  const tmp4 = useConjureActiveProjectGroupsDefault(query.query);
  ({ active, personal, collaborating, servers } = tmp4);
  const hasProjects = tmp4.hasProjects;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const stateFromStores = obj.useStateFromStores(items, () => ownedProjectsFetchState.getOwnedProjectsFetchState());
  const tmp7 = "" !== query.query.trim();
  _require = tmp7;
  if (active.length <= 0) {
    if (personal.length <= 0) {
      if (collaborating.length <= 0) {
        let tmp14Result;
        if (servers.length <= 0) {
          if (hasProjects) {
            const obj2 = { style: tmp.state, children: closure_11(Text3, obj3) };
            obj3 = { variant: "body-sm/normal", color: "text-subtle", children: intl4.string(_modDef4499.X37fkR) };
            Text3 = tmp5(5926).Text;
            intl4 = tmp5(1114).intl;
            tmp14Result = closure_11(closure_6, obj2);
          } else if ("error" === stateFromStores) {
            const obj4 = { style: tmp.state, children: items1 };
            const obj5 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(_modDef4499.DJAPMO) };
            const Text2 = tmp5(5926).Text;
            intl2 = tmp5(1114).intl;
            items1 = [closure_11(Text2, obj5), ];
            const obj6 = {
              variant: "secondary",
              size: "sm",
              text: intl3.string(_modDef4499["WFJ/vb"]),
              onPress() {
                          const obj = forceExpanded(dependencyMap[38]);
                          return obj.listMyProjects();
                        }
            };
            const Button = tmp5(5940).Button;
            intl3 = tmp5(1114).intl;
            items1[1] = closure_11(Button, obj6);
            tmp14Result = closure_12(closure_6, obj4);
          } else {
            let obj8;
            const tmp26 = closure_6;
            if ("success" !== stateFromStores) {
              obj8 = { style: tmp.state, children: closure_11(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}) };
              const obj7 = { style: tmp.state, children: closure_11(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}) };
            } else {
              obj8 = { style: tmp.state, children: closure_11(Text, obj9) };
              obj9 = { variant: "body-sm/normal", color: "text-subtle", children: intl.string(_modDef4499["9/5sLV"]) };
              Text = tmp5(5926).Text;
              intl = tmp5(1114).intl;
            }
            tmp14Result = tmp25(tmp26, obj8);
          }
        }
        return tmp14Result;
      }
    }
  }
  let tmp16 = null;
  const tmp14 = closure_12;
  const tmp15 = closure_13;
  if (active.length > 0) {
    const obj10 = { projects: active };
    tmp16 = closure_11(ActiveProjectsGroup, obj10);
  }
  const items2 = [tmp16, , , ];
  let tmp19 = null;
  if (personal.length > 0) {
    const obj11 = { groupKey: require("ConjureProjectGroupsTypes").CONJURE_PERSONAL_GROUP_KEY, title: intl5.string(_modDef4499.w9wAEy), icon: closure_11(UserIcon, obj12), projects: personal, forceExpanded: tmp7 };
    intl5 = tmp5(1114).intl;
    obj12 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    UserIcon = tmp5(11282).UserIcon;
    tmp19 = closure_11(ProjectGroup, obj11);
  }
  items2[1] = tmp19;
  let tmp22 = null;
  if (collaborating.length > 0) {
    const obj13 = { groupKey: require("ConjureProjectGroupsTypes").CONJURE_COLLABORATING_GROUP_KEY, title: intl6.string(_modDef4499.dOfCq0), icon: closure_11(GroupIcon, obj14), projects: collaborating, forceExpanded: tmp7 };
    intl6 = tmp5(1114).intl;
    obj14 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    GroupIcon = tmp5(6980).GroupIcon;
    tmp22 = closure_11(ProjectGroup, obj13);
  }
  const obj15 = { children: items2 };
  items2[2] = tmp22;
  items2[3] = servers.map((guildId) => {
    const obj = { guildId: guildId.guildId, projects: guildId.projects, forceExpanded };
    return unpackModuleId(ServerProjectGroup, obj, guildId.guildId);
  });
  tmp14Result = tmp14(tmp15, obj15);
};
