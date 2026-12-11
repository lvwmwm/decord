// Module ID: 10815
// Function ID: 10816
// Name: ConjureRemixSheet
// Dependencies: [5, 32, 19, 17, 5113, 21, 5242, 575, 10816, 10820, 10821, 1659, 8872, 10817, 1113, 4381, 10823, 10831, 5788, 5671, 10832, 6868, 6830, 10833, 10836, 10870, 5952, 10871, 7708, 7651, 7624, 5762, 5776, 10872, 6969, 5426, 6947, 6856, 6707, 6945, 6948, 5971, 10875, 2]
// Exports: default

// Module 10815 (ConjureRemixSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import timing_timing from "timing/timing" /* 5788 */;
import AppsIcon from "AppsIcon" /* 6830 */;
import TableRowIcon4 from "TableRowIcon" /* 6868 */;
import ConjureRemix from "ConjureRemix" /* 10817 */;
import conjureCopyDefaultNameDefault from "conjureCopyDefaultName" /* 10820 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 10832 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5113 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3, c4, set;

let c9;
let metroImportAll;
let react = react_mod;
const View = react_native.View;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const ConjureRemixSheet_str = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = { list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 }, footer: { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 }, footerBody: { gap: nativeDefault.space.PX_16 }, permissions: { gap: nativeDefault.space.PX_8 }, permissionsScreen: { gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  return obj;
});
let closure_13 = { code: "(function ConjureRemixSheetTsx1(){let[slideOffset,SLIDE_DISTANCE]=this.__closure;return{opacity:1-Math.abs(slideOffset.get())/SLIDE_DISTANCE,transform:[{translateX:slideOffset.get()}]};})" };
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  let BottomSheetTitleHeader;
  let O25g5n;
  let TableRow;
  let TableRowIcon2;
  let TableRowIcon3;
  let Text;
  let _undefined;
  let _undefined2;
  let c10;
  let c5;
  let c7;
  let c9;
  let destinationGuild;
  let formatToPlainString;
  let formatToPlainString2;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl17;
  let intl6;
  let intl7;
  let intl9;
  let items10;
  let items11;
  let items8;
  let items9;
  let loading;
  let name;
  let obj10;
  let obj12;
  let obj13;
  let obj19;
  let obj28;
  let obj31;
  let obj33;
  let obj5;
  let obj6;
  let onLayout;
  let permissions;
  let prop;
  let ref;
  let setDestination;
  let str4;
  let title;
  let tmp13;
  let tmp15;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp48;
  let tmp49;
  let tmp5;
  let tmp50;
  let tmp9;
  project = project.project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  let onRemixed = project.onRemixed;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  react = undefined;
  c7 = undefined;
  c9 = undefined;
  c10 = undefined;
  let memo;
  let c14;
  let stringResult1;
  let id;
  let c17;
  let closure_18;
  let closure_19;
  let tmp = onRemixed;
  let tmp2 = shareTicket;
  const tmp3 = onRemixed(shareTicket[8])(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, setDestination } = tmp3);
  let obj = react;
  const changesType = tmp3.changesType;
  let tmp4 = setDestination(react.useState(str), 2);
  [tmp5, c5] = tmp4;
  let tmp6 = setDestination(react.useState(() => conjureCopyDefaultNameDefault(project.name)), 2);
  const str2 = tmp6[0];
  const tmp7 = tmp6[1];
  let tmp8 = setDestination(react.useState(false), 2);
  [tmp9, c7] = tmp8;
  const tmp10 = setDestination(react.useState(false), 2);
  let closure_8 = tmp10[1];
  const first = tmp10[0];
  [tmp13, c9] = setDestination(react.useState(null), 2);
  setDestination(react.useState(null), 2);
  [tmp15, c10] = setDestination(react.useState(null), 2);
  const tmp14 = setDestination(react.useState(null), 2);
  ({ permissions, loading } = onRemixed(shareTicket[10])(project.id));
  const tmp16 = onRemixed(shareTicket[10])(project.id);
  const tmp17 = setDestination(react.useState("details"), 2);
  let closure_11 = tmp17[1];
  const first1 = tmp17[0];
  let obj2 = project(shareTicket[11]);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = project(shareTicket[11]);
  let items = [memo, sharedValue, 32];
  let c0;
  let c1;
  [tmp21, tmp22, tmp23] = items;
  class ConjureRemixSheetTsx1 {
    constructor() {
      let items;
      const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
      items = [{ translateX: _undefined.get() }];
      ({ translateX: _undefined.get() });
      return obj;
    }
  }
  const items1 = [tmp22, tmp23];
  ConjureRemixSheetTsx1.__closure = items1;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp21;
  const animatedStyle = obj3.useAnimatedStyle(ConjureRemixSheetTsx1);
  const tmp25 = tmp(tmp2[12])();
  const height = tmp25.height;
  let num = 0;
  ({ ref, onLayout } = tmp25);
  const tmp26 = sharedValue;
  if (undefined !== height) {
    num = height;
  }
  const tmp26Result = tmp26(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => {
    const obj = ConjureRemix;
    return obj.createConjureRemix(project, undefined, shareTicket);
  }, items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  const intl = tmp19(tmp2[14]).intl;
  const stringResult = intl.string(tmp(tmp2[15])["maL0+X"]);
  c14 = stringResult;
  const intl2 = tmp19(tmp2[14]).intl;
  stringResult1 = intl2.string(tmp(tmp2[15])["0Vceid"]);
  const intl3 = tmp19(tmp2[14]).intl;
  const stringResult2 = intl3.string(tmp(tmp2[15])["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  const tmp19Result = project(tmp2[16]);
  let result = tmp19Result.conjureCopyKeepsUpdates(project, id, "copy" === tmp5);
  c17 = result;
  let tmp35 = 0 === tmp(tmp2[17])() && !tmp9 && !first;
  const tmp19Result2 = project(tmp2[13]);
  const tmp36 = tmp19Result2.isValidCopyName(str2) && !tmp35;
  closure_18 = tmp36;
  if (tmp15 == null) {
    let stringResult3 = null;
    if (tmp35) {
      const intl4 = tmp19(tmp2[14]).intl;
      stringResult3 = intl4.string(tmp(tmp2[15])["lh+h/p"]);
    }
  }
  const intl5 = tmp19(tmp2[14]).intl;
  let tmp39 = null != destinationGuild;
  const stringResult4 = intl5.string(tmp(tmp2[15]).XWgAfc);
  if (tmp39) {
    tmp39 = permissions.length > 0;
  }
  const items4 = [sharedValue];
  closure_19 = obj.useCallback((arg0) => {
    closure_11(arg0);
    let num = -32;
    if ("permissions" === arg0) {
      num = 32;
    }
    set = sharedValue.set;
    const withSequence = _mod1659.withSequence;
    _mod1659;
    const obj = timing_timing;
    const withTimingResult = obj.withTiming(num, { duration: 0 });
    const obj2 = timing_timing;
    const result = set(withSequence(withTimingResult, obj2.withTiming(0, { duration: 200 })));
  }, items4);
  const items5 = [id, stringResult, guilds, stringResult1, setDestination];
  const callback = obj.useCallback(() => {
    let TableRowIcon;
    let obj2;
    let obj3;
    let obj4;
    let tmp2;
    const obj = { key: ConjureRemixServerSheet, stackingBehavior: "stack", content: metroImportAll(tmp2, obj2) };
    const showActionSheet = ActionSheetActionCreators.showActionSheet;
    obj2 = {
      sheetKey: ConjureRemixServerSheet,
      title,
      guilds,
      selectedGuildId: id,
      onPick(id) {
        return setDestination(id.id);
      },
      otherOption: obj3
    };
    obj3 = {
      label: stringResult1,
      icon: metroImportAll(TableRowIcon, obj4),
      selected: null == id,
      onPick() {
        return setDestination(project(shareTicket[8]).CONJURE_REMIX_LIBRARY);
      }
    };
    ActionSheetActionCreators;
    obj4 = { IconComponent: AppsIcon.AppsIcon };
    tmp2 = ConjureServerPickerSheetDefault;
    TableRowIcon = TableRowIcon4.TableRowIcon;
    showActionSheet(obj);
  }, items5);
  const items6 = [tmp36, id, result, str2, onRemixed, project, memo];
  const callback1 = obj.useCallback(guilds(function*(arg0, value) {
    let closure_1;
    let closure_2;
    let guild;
    let obj8;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let _var;
        let c1;
        let tmp;
        let projectId;
        let guildId;
        let appChannelId;
        c4 = 2;
        const tmp4 = c3;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            onRemixed = tmp4;
            _var = undefined;
            c1 = undefined;
            tmp = undefined;
            projectId = undefined;
            guildId = undefined;
            appChannelId = undefined;
            const tmp140 = closure_18;
            if (tmp140) {
              let obj13;
              guild(true);
              _undefined2(null);
              _var = null;
              let hasProfileWidgetResult = c17 && null == id;
              if (hasProfileWidgetResult) {
                const obj15 = _var(tmp[23]);
                hasProfileWidgetResult = obj15.hasProfileWidget(project);
              }
              c1 = hasProfileWidgetResult;
              const _confirm = memo.confirm;
              const tmp104 = id;
              if (c17) {
                const obj9 = { name: str2, copy: true };
                obj13 = obj9;
              } else {
                obj13 = { name: str2 };
              }
              c3 = 1;
              c4 = 1;
              const obj14 = {
                value: _confirm(tmp104, obj13, (arg0, arg1) => {
                            const tmp = closure_2_17 && null != arg1;
                            if (!tmp) {
                              c0 = arg0;
                              const obj = _undefined(shareTicket[19]);
                              obj.hideActionSheet(_undefined2);
                              closure_2_1(arg0, arg1);
                            }
                          }),
                done: false
              };
              return obj14;
            }
          }
        } else {
          if (1 === tmp4) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj16 = { value, done: true };
              return obj16;
            } else {
              tmp = value;
              if (null != tmp) {
                if (tmp.ok) {
                  const obj3 = _var(tmp[16]);
                  const result = obj3.sendConjureCopyFirstMessage(closure_130_0, tmp.projectId, closure_130_16);
                  const tmp13 = closure_130_17 || null == tmp.guildId;
                  if (!tmp13) {
                    const obj4 = _var(tmp[24]);
                    const result1 = obj4.allowConjureRemixPermissions(tmp.projectId, closure_130_0.id);
                  }
                }
                if (null != _var) {
                  if (tmp.ok) {
                    const tmp87 = c1;
                    if (tmp87) {
                      const obj12 = _var(tmp[25]);
                      const result2 = obj12.showConjureCopyWidgetSetupSheet(tmp.projectId);
                    }
                  } else {
                    const obj10 = _var(tmp[26]);
                    obj10.presentError(tmp.message);
                    if (!tmp.kept) {
                      const obj11 = _var(tmp[27]);
                      const conjureProjectLeave = obj11.requestConjureProjectLeave(_var, { type: "remix_not_created" });
                    }
                  }
                  c4 = 3;
                  const obj17 = { value: tmp86, done: true };
                  return obj17;
                } else if (tmp.ok) {
                  projectId = tmp.projectId;
                  guildId = tmp.guildId;
                  const tmp35 = closure_130_17;
                  if (tmp35) {
                    if (null != guildId) {
                      guild = guild.getGuild(guildId);
                      let name;
                      const tmp57 = closure_130_9;
                      if (guild != null) {
                        name = guild.name;
                      }
                      _var = name;
                      if (name == null) {
                        _var = "";
                      }
                      tmp57(_var);
                      c3 = 2;
                      c4 = 1;
                      const obj18 = { value: obj8.publishConjureCopy(projectId, guildId, closure_130_0.id), done: false };
                      obj8 = _var(tmp[24]);
                      return obj18;
                    }
                  }
                } else {
                  closure_130_10(tmp.message);
                  closure_130_8(tmp.kept);
                  closure_130_7(false);
                  c4 = 3;
                  const obj19 = { value: undefined, done: true };
                  return obj19;
                }
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj20 = { value, done: true };
            return obj20;
          } else {
            appChannelId = value;
            if (null != appChannelId) {
              const obj21 = onRemixed(tmp[19]);
              const hideActionSheetResult = obj21.hideActionSheet(closure_1_10);
              const obj22 = _var(tmp[24]);
              obj22.openConjureCopy(projectId, guildId, appChannelId.appChannelId, _var(tmp[25]).openOwnProfileWidgets);
              c4 = 3;
              let obj = { value: undefined, done: true };
              return obj;
            }
          }
          const obj6 = onRemixed(tmp[19]);
          obj6.hideActionSheet(closure_1_10);
          closure_130_1(projectId, guildId);
          const tmp48 = c1;
          if (tmp48) {
            const obj7 = _var(tmp[25]);
            const result3 = obj7.showConjureCopyWidgetSetupSheet(projectId);
          }
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp108) {
        c4 = 3;
        throw tmp108;
      }
    }
  }), items6);
  let obj4 = { startExpanded: true, keyboardShouldPersistTaps: "handled", header: closure_8(BottomSheetTitleHeader, obj5), footer: null, children: null };
  const ActionSheet = tmp19(tmp2[28]).ActionSheet;
  obj5 = { title: intl6.formatToPlainString(tmp(tmp2[15]).vU1gB6, obj6), subtitle: intl7.string(tmp(tmp2[15]).PrV2rD) };
  BottomSheetTitleHeader = tmp19(tmp2[29]).BottomSheetTitleHeader;
  intl6 = tmp19(tmp2[14]).intl;
  obj6 = { projectName: project.name };
  intl7 = tmp19(tmp2[14]).intl;
  let obj7 = { style: tmp26Result.footer, ref, onLayout, children: null };
  let obj8 = { bottom: true, style: tmp26Result.footerBody, children: null };
  let tmp43Result = null;
  const SafeAreaPaddingView = tmp19(tmp2[30]).SafeAreaPaddingView;
  if (null != tmp15) {
    let obj9 = { accessibilityRole: "alert", children: closure_8(tmp19(tmp2[31]).Text, obj10) };
    obj10 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp15 };
    tmp43Result = tmp43(tmp44, obj9);
  }
  const items7 = [tmp43Result, , , ];
  let tmp43Result4 = null;
  if (null != tmp13) {
    let obj11 = { accessibilityLiveRegion: "polite", children: closure_8(Text, obj12) };
    obj12 = { variant: "body-xs/normal", color: "text-muted", children: formatToPlainString(O25g5n, obj13) };
    Text = tmp19(tmp2[31]).Text;
    const intl8 = tmp19(tmp2[14]).intl;
    formatToPlainString = intl8.formatToPlainString;
    obj13 = { projectName: str2.trim(), server: tmp13 };
    O25g5n = tmp(tmp2[15]).O25g5n;
    tmp43Result4 = tmp43(tmp44, obj11);
  }
  items7[1] = tmp43Result4;
  if (tmp39) {
    let obj14;
    let tmp43Result6;
    if (!(tmp39 && "permissions" === first1)) {
      obj14 = {
        variant: "primary",
        size: "md",
        text: intl9.string(tmp19(tmp2[14]).t.PDTjLN),
        disabled: tmp49,
        onPress() {
              return closure_19("permissions");
            }
      };
      intl9 = tmp19(tmp2[14]).intl;
      tmp49 = !tmp36;
      if (tmp36) {
        tmp49 = loading;
      }
    }
    items7[2] = closure_8(tmp48, obj14);
    let tmp43Result5 = null;
    if (tmp39 && "permissions" === first1) {
      let obj15 = {
        variant: "secondary",
        size: "md",
        text: intl10.string(tmp19(tmp2[14]).t["13/7kX"]),
        disabled: tmp9,
        onPress() {
              return closure_19("details");
            }
      };
      const Button = tmp19(tmp2[32]).Button;
      intl10 = tmp19(tmp2[14]).intl;
      tmp43Result5 = tmp43(Button, obj15);
    }
    items7[3] = tmp43Result5;
    obj8.children = items7;
    obj7.children = c9(SafeAreaPaddingView, obj8);
    obj4.footer = closure_8(str2, obj7);
    let obj16 = { style: animatedStyle, children: null };
    if (tmp39 && "permissions" === first1) {
      let obj23;
      if (null != destinationGuild) {
        let obj17 = { style: tmp26Result.permissionsScreen, children: items8 };
        let obj18 = { variant: "body-md/normal", color: "text-subtle", children: formatToPlainString2(prop, obj19) };
        const Text2 = tmp19(tmp2[31]).Text;
        const intl16 = tmp19(tmp2[14]).intl;
        formatToPlainString2 = intl16.formatToPlainString;
        obj19 = { projectName: str2.trim(), server: destinationGuild.name };
        prop = tmp(tmp2[15])["j6ScA+"];
        items8 = [closure_8(Text2, obj18), ];
        let obj20 = { style: tmp26Result.permissions, children: items9 };
        let obj21 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl17.string(tmp(tmp2[15]).BQlj3j) };
        const Text3 = tmp19(tmp2[31]).Text;
        intl17 = tmp19(tmp2[14]).intl;
        items9 = [closure_8(Text3, obj21), ];
        let obj22 = { permissions };
        items9[1] = closure_8(tmp(tmp2[33]), obj22);
        items8[1] = c9(str2, obj20);
        obj23 = obj17;
      }
      obj16.children = c9(str2, obj23);
      obj4.children = closure_8(tmp52, obj16);
      return closure_8(ActionSheet, obj4);
    }
    obj23 = { style: tmp26Result.list, children: items10 };
    const obj24 = { label: intl11.string(tmp(tmp2[15])["7gI+sw"]), value: str2, onChange: tmp7, maxLength: project(tmp2[35]).MAX_PROJECT_NAME_LENGTH, disabled: tmp9 };
    const TextInput = tmp19(tmp2[34]).TextInput;
    intl11 = tmp19(tmp2[14]).intl;
    items10 = [closure_8(TextInput, obj24), , ];
    const obj25 = { title: stringResult, hasIcons: true, children: closure_8(TableRow, obj28) };
    const TableRowGroup = tmp19(tmp2[36]).TableRowGroup;
    TableRow = tmp19(tmp2[37]).TableRow;
    if (null != destinationGuild) {
      const obj26 = { guild: destinationGuild, size: project(tmp2[38]).GuildIconSizes.SMALL_32 };
      const tmpResult = tmp(tmp2[38]);
      tmp43Result6 = tmp43(tmpResult, obj26);
    } else {
      const obj27 = { IconComponent: project(tmp2[22]).AppsIcon };
      let TableRowIcon = tmp19(tmp2[21]).TableRowIcon;
      tmp43Result6 = tmp43(TableRowIcon, obj27);
    }
    obj28 = { icon: tmp43Result6, label: name, labelLineClamp: 1, arrow: true, disabled: tmp9, onPress: callback };
    name = undefined;
    if (destinationGuild != null) {
      name = destinationGuild.name;
    }
    if (name == null) {
      name = stringResult1;
    }
    items10[1] = closure_8(TableRowGroup, obj25);
    const obj29 = {
      title: stringResult2,
      hasIcons: true,
      value: str4,
      onChange(arg0) {
          return _undefined(arg0);
        },
      accessibilityLabel: stringResult2,
      children: items11
    };
    str4 = "remix";
    const TableRadioGroup = tmp19(tmp2[39]).TableRadioGroup;
    if (result) {
      str4 = "copy";
    }
    const obj30 = { value: "copy", icon: closure_8(TableRowIcon2, obj31), label: intl12.string(tmp(tmp2[15]).sx5jYE), subLabel: intl13.string(tmp(tmp2[15])["S+Fcvd"]), disabled: tmp9 || changesType };
    const TableRadioRow = tmp19(tmp2[40]).TableRadioRow;
    obj31 = { IconComponent: project(tmp2[41]).CopyIcon };
    TableRowIcon2 = tmp19(tmp2[21]).TableRowIcon;
    intl12 = tmp19(tmp2[14]).intl;
    intl13 = tmp19(tmp2[14]).intl;
    items11 = [closure_8(TableRadioRow, obj30), ];
    const obj32 = { value: "remix", icon: closure_8(TableRowIcon3, obj33), label: intl14.string(tmp(tmp2[15]).ZdvGpk), subLabel: intl15.string(tmp(tmp2[15]).EIh4da), disabled: tmp9 };
    const TableRadioRow2 = tmp19(tmp2[40]).TableRadioRow;
    obj33 = { IconComponent: project(tmp2[42]).MagicWandIcon };
    TableRowIcon3 = tmp19(tmp2[21]).TableRowIcon;
    intl14 = tmp19(tmp2[14]).intl;
    intl15 = tmp19(tmp2[14]).intl;
    items11[1] = closure_8(TableRadioRow2, obj32);
    items10[2] = c9(TableRadioGroup, obj29);
  }
  const obj34 = { variant: "primary", size: "md", text: stringResult4, loading: tmp9, disabled: tmp50, onPress: callback1 };
  tmp50 = !tmp36;
  if (tmp36) {
    tmp50 = loading;
  }
  obj14 = obj34;
};
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
