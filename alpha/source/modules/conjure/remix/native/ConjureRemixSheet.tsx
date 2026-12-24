// Module ID: 11021
// Function ID: 11022
// Name: ConjureRemixSheet
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 11022, 11026, 11027, 1662, 9068, 11023, 5834, 11029, 11320, 1114, 4499, 11321, 11331, 5951, 11332, 7034, 6996, 7876, 11333, 7790, 5939, 7817, 5925, 11334, 7135, 5553, 7113, 7022, 6873, 7111, 7114, 6134, 11146, 2]
// Exports: default

// Module 11021 (ConjureRemixSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import timing_timing from "timing/timing" /* 5951 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import TableRowIcon4 from "TableRowIcon" /* 7034 */;
import ConjureRemix from "ConjureRemix" /* 11023 */;
import conjureCopyDefaultNameDefault from "conjureCopyDefaultName" /* 11026 */;
import openConjureDestination from "openConjureDestination" /* 11029 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 11332 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set;

let metroImportAll;
let metroImportDefault;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjureRemixSheet_str = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = { list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 }, footer: { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 }, footerBody: { gap: nativeDefault.space.PX_16 }, permissions: { gap: nativeDefault.space.PX_8 }, permissionsScreen: { gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 }, progressScreen: { paddingBottom: arg0 + nativeDefault.space.PX_24 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ paddingBottom: arg0 + nativeDefault.space.PX_24 });
  return obj;
});
let closure_12 = { code: "(function ConjureRemixSheetTsx1(){let[slideOffset,SLIDE_DISTANCE]=this.__closure;return{opacity:1-Math.abs(slideOffset.get())/SLIDE_DISTANCE,transform:[{translateX:slideOffset.get()}]};})" };
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  let BottomSheetTitleHeader;
  let SafeAreaPaddingView;
  let TableRow;
  let TableRowIcon2;
  let TableRowIcon3;
  let _undefined;
  let c10;
  let changesType;
  let destinationGuild;
  let formatToPlainString;
  let formatToPlainString2;
  let height;
  let intl11;
  let intl12;
  let intl13;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl7;
  let intl9;
  let items10;
  let items11;
  let items12;
  let items13;
  let items8;
  let loading;
  let name;
  let obj10;
  let obj13;
  let obj14;
  let obj16;
  let obj17;
  let obj21;
  let obj28;
  let obj35;
  let obj38;
  let obj41;
  let obj45;
  let obj47;
  let obj6;
  let obj7;
  let obj9;
  let onLayout;
  let permissions;
  let prop;
  let ref;
  let setDestination;
  let str7;
  let title;
  let tmp11;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp38;
  let tmp47;
  let tmp48;
  let tmp63Result4;
  let y16i9W;
  project = project.project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  const onRemixed = project.onRemixed;
  const closeParentSheet = project.closeParentSheet;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  c10 = undefined;
  let memo;
  let onPress;
  let closure_15;
  let phase;
  let c17;
  let stringResult1;
  let id;
  let closure_20;
  let closure_21;
  const tmp = onRemixed;
  let tmp2 = closeParentSheet;
  const tmp3 = onRemixed(closeParentSheet[7])(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, changesType, setDestination } = tmp3);
  let obj = setDestination;
  let tmp4 = guilds(setDestination.useState(str), 2);
  const first = tmp4[0];
  let closure_7 = tmp4[1];
  const tmp6 = guilds(setDestination.useState(() => conjureCopyDefaultNameDefault(project.name)), 2);
  const str2 = tmp6[0];
  const tmp7 = tmp6[1];
  const tmp8 = guilds(setDestination.useState(false), 2);
  let closure_9 = tmp8[1];
  const first1 = tmp8[0];
  [tmp11, c10] = guilds(setDestination.useState(null), 2);
  const tmp10 = guilds(setDestination.useState(null), 2);
  ({ permissions, loading } = onRemixed(closeParentSheet[9])(project.id));
  const tmp12 = onRemixed(closeParentSheet[9])(project.id);
  const tmp13 = guilds(setDestination.useState("details"), 2);
  closure_11 = tmp13[1];
  const tmp15 = project;
  const first2 = tmp13[0];
  let obj2 = project(closeParentSheet[10]);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = project(closeParentSheet[10]);
  let items = [sharedValue, sharedValue, 32];
  let c0;
  let c1;
  [tmp17, tmp18, tmp19] = items;
  class ConjureRemixSheetTsx1 {
    constructor() {
      let items;
      const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
      items = [{ translateX: _undefined.get() }];
      ({ translateX: _undefined.get() });
      return obj;
    }
  }
  const items1 = [tmp18, tmp19];
  ConjureRemixSheetTsx1.__closure = items1;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp17;
  const animatedStyle = obj3.useAnimatedStyle(ConjureRemixSheetTsx1);
  ({ ref, onLayout, height } = tmp(tmp2[11])());
  let num = 0;
  const tmp21 = tmp(tmp2[11])();
  const tmp22 = closure_11;
  if (undefined !== height) {
    num = height;
  }
  const tmp22Result = tmp22(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => {
    const obj = ConjureRemix;
    return obj.createConjureRemix(project, undefined, shareTicket);
  }, items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  onPress = obj.useCallback(() => {
    const obj = onRemixed(closeParentSheet[13]);
    obj.hideActionSheet(closure_9);
  }, []);
  const items4 = [onPress, closeParentSheet, onRemixed];
  const callback1 = obj.useCallback((destination) => {
    callback();
    if (closeParentSheet != null) {
      closeParentSheet();
    }
    if (null == destination.destination) {
      onRemixed(destination.projectId, destination.guildId);
    } else {
      const obj = openConjureDestination;
      const result = obj.openConjureDestination(destination.destination, { transitionToGuildFirst: true });
    }
  }, items4);
  let tmp28 = tmp(tmp2[15])({ remix: memo, onComplete: callback1 });
  closure_15 = tmp28;
  phase = tmp28.phase;
  const intl = tmp15(tmp2[16]).intl;
  const stringResult = intl.string(tmp(tmp2[17])["maL0+X"]);
  c17 = stringResult;
  const intl2 = tmp15(tmp2[16]).intl;
  stringResult1 = intl2.string(tmp(tmp2[17])["0Vceid"]);
  const intl3 = tmp15(tmp2[16]).intl;
  const stringResult2 = intl3.string(tmp(tmp2[17])["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  const tmp15Result = tmp15(tmp2[18]);
  let result = tmp15Result.conjureCopyKeepsUpdates(project, id, "copy" === first);
  const kind = phase.kind;
  const tmp34 = 0 === tmp(tmp2[19])() && "running" !== kind && !first1;
  const tmp15Result2 = tmp15(tmp2[12]);
  const tmp35 = tmp15Result2.isValidCopyName(str2) && !tmp34;
  closure_20 = tmp35;
  if (tmp11 == null) {
    let stringResult3 = null;
    if (tmp34) {
      const intl4 = tmp15(tmp2[16]).intl;
      stringResult3 = intl4.string(tmp(tmp2[17])["lh+h/p"]);
    }
  }
  const intl5 = tmp15(tmp2[16]).intl;
  const string = intl5.string;
  if (result) {
    let HC4Z7C;
    if (null != id) {
      HC4Z7C = tmp(tmp2[17]).eayJhs;
    } else {
      HC4Z7C = tmp(tmp2[17]).HC4Z7C;
    }
    tmp38 = HC4Z7C;
  } else {
    const tmpResult = tmp(tmp2[17]);
    tmp38 = changesType ? tmpResult["9GD0lR"] : tmpResult["xMU5+Y"];
  }
  let formatResult = null;
  const stringResult4 = string(tmp38);
  if (changesType) {
    let Olyu9M;
    const intl6 = tmp15(tmp2[16]).intl;
    const format = intl6.format;
    if ("guild" === project.install_scope) {
      Olyu9M = tmp(tmp2[17])["e4/NHU"];
    } else {
      Olyu9M = tmp(tmp2[17]).Olyu9M;
    }
    let obj4 = {
      projectName: project.name,
      warningHook(arg0) {
          return arg0;
        }
    };
    formatResult = format(Olyu9M, obj4);
  }
  const items5 = [sharedValue];
  closure_21 = obj.useCallback((arg0) => {
    closure_11(arg0);
    let num = -32;
    if ("permissions" === arg0) {
      num = 32;
    }
    set = sharedValue.set;
    const withSequence = _mod1662.withSequence;
    _mod1662;
    const obj = timing_timing;
    const withTimingResult = obj.withTiming(num, { duration: 0 });
    const obj2 = timing_timing;
    const result = set(withSequence(withTimingResult, obj2.withTiming(0, { duration: 200 })));
  }, items5);
  const items6 = [id, stringResult, guilds, stringResult1, setDestination];
  const callback2 = obj.useCallback(() => {
    let TableRowIcon;
    let obj2;
    let obj3;
    let obj4;
    let tmp2;
    const obj = { key: ConjureRemixServerSheet, stackingBehavior: "stack", content: metroImportDefault(tmp2, obj2) };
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
      icon: metroImportDefault(TableRowIcon, obj4),
      selected: null == id,
      onPick() {
        return setDestination(project(closeParentSheet[7]).CONJURE_REMIX_LIBRARY);
      }
    };
    ActionSheetActionCreators;
    obj4 = { IconComponent: AppsIcon.AppsIcon };
    tmp2 = ConjureServerPickerSheetDefault;
    TableRowIcon = TableRowIcon4.TableRowIcon;
    showActionSheet(obj);
  }, items6);
  const items7 = [tmp35, tmp28, project, id, str2, first];
  if ("running" === phase.kind) {
    let obj5 = { startExpanded: true, children: closure_7(first, obj6) };
    obj6 = { style: tmp22Result.progressScreen, children: closure_7(tmp(tmp2[25]), obj7) };
    const ActionSheet2 = tmp15(tmp2[24]).ActionSheet;
    obj7 = { project, title: null, subtitle: null, steps: null };
    ({ title: obj43.title, subtitle: obj43.subtitle, steps: obj43.steps } = phase);
    tmp63Result4 = closure_7(ActionSheet2, obj5);
  } else if ("failed" === phase.kind) {
    const obj8 = { startExpanded: true, footer: closure_7(first, obj9), children: closure_7(first, obj13) };
    obj9 = { style: tmp22Result.footer, ref, onLayout, children: str2(SafeAreaPaddingView, obj10) };
    const ActionSheet = tmp15(tmp2[24]).ActionSheet;
    obj10 = { bottom: true, style: tmp22Result.footerBody, children: items8 };
    SafeAreaPaddingView = tmp15(tmp2[26]).SafeAreaPaddingView;
    const obj11 = {
      variant: "primary",
      size: "md",
      text: intl16.string(tmp(tmp2[17])["3PvN9Y"]),
      onPress() {
          callback();
          onRemixed(phase.projectId, phase.guildId);
        }
    };
    const Button2 = tmp15(tmp2[27]).Button;
    intl16 = tmp15(tmp2[16]).intl;
    items8 = [closure_7(Button2, obj11), ];
    const obj12 = { variant: "secondary", size: "md", text: intl17.string(tmp15(tmp2[16]).t.cpT0Cq), onPress };
    const Button3 = tmp15(tmp2[27]).Button;
    intl17 = tmp15(tmp2[16]).intl;
    items8[1] = closure_7(Button3, obj12);
    obj13 = { style: tmp22Result.progressScreen, children: closure_7(tmp(tmp2[25]), obj14) };
    obj14 = { project, title: null, subtitle: null, steps: null, error: null };
    ({ title: obj40.title, subtitle: obj40.subtitle, steps: obj40.steps, error: obj40.error } = phase);
    tmp63Result4 = closure_7(ActionSheet, obj8);
  } else {
    const obj15 = { startExpanded: true, keyboardShouldPersistTaps: "handled", header: closure_7(BottomSheetTitleHeader, obj16), footer: null, children: null };
    const ActionSheet3 = tmp15(tmp2[24]).ActionSheet;
    obj16 = { title: intl18.string(tmp(tmp2[17]).XWgAfc), subtitle: intl19.formatToPlainString(tmp(tmp2[17]).PrV2rD, obj17) };
    BottomSheetTitleHeader = tmp15(tmp2[28]).BottomSheetTitleHeader;
    intl18 = tmp15(tmp2[16]).intl;
    intl19 = tmp15(tmp2[16]).intl;
    const obj18 = { style: tmp22Result.footer, ref, onLayout, children: null };
    const obj19 = { bottom: true, style: tmp22Result.footerBody, children: null };
    let tmp63Result = null;
    obj17 = { projectName: project.name };
    const SafeAreaPaddingView2 = tmp15(tmp2[26]).SafeAreaPaddingView;
    if (null != tmp11) {
      const obj20 = { accessibilityRole: "alert", children: closure_7(tmp15(tmp2[29]).Text, obj21) };
      obj21 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp11 };
      tmp63Result = tmp63(tmp64, obj20);
    }
    const items9 = [tmp63Result, , ];
    if (null != destinationGuild && permissions.length > 0) {
      let obj22;
      let tmp49;
      let tmp63Result5;
      if (!(tmp41 && "permissions" === first2)) {
        obj22 = {
          variant: "primary",
          size: "md",
          text: intl7.string(tmp15(tmp2[16]).t.PDTjLN),
          disabled: tmp47,
          onPress() {
                  return closure_21("permissions");
                }
        };
        intl7 = tmp15(tmp2[16]).intl;
        tmp47 = !tmp35;
        if (tmp35) {
          tmp47 = loading;
        }
      }
      items9[1] = closure_7(tmp46, obj22);
      const obj23 = { variant: "secondary", size: "md", text: null, onPress: null };
      const Button = tmp15(tmp2[27]).Button;
      const intl8 = tmp15(tmp2[16]).intl;
      const string2 = intl8.string;
      const t = tmp15(tmp2[16]).t;
      if (tmp41 && "permissions" === first2) {
        obj23.text = string2(t["13/7kX"]);
        obj23.onPress = function onPress() {
          return closure_21("details");
        };
        tmp49 = obj23;
      } else {
        obj23.text = string2(t["ETE/oC"]);
        obj23.onPress = onPress;
        tmp49 = obj23;
      }
      items9[2] = closure_7(Button, tmp49);
      obj19.children = items9;
      obj18.children = str2(SafeAreaPaddingView2, obj19);
      obj15.footer = closure_7(first, obj18);
      const obj24 = { style: animatedStyle, children: null };
      if (tmp41 && "permissions" === first2) {
        let obj32;
        if (null != destinationGuild) {
          const obj25 = { style: tmp22Result.permissionsScreen, children: items10 };
          const obj26 = { variant: "body-md/normal", color: "text-subtle", children: formatToPlainString2(prop, obj28) };
          const Text = tmp15(tmp2[29]).Text;
          const intl14 = tmp15(tmp2[16]).intl;
          formatToPlainString2 = intl14.formatToPlainString;
          obj28 = { projectName: str2.trim(), server: destinationGuild.name };
          prop = tmp(tmp2[17])["j6ScA+"];
          items10 = [closure_7(Text, obj26), ];
          const obj29 = { style: tmp22Result.permissions, children: items11 };
          const obj30 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl15.string(tmp(tmp2[17]).BQlj3j) };
          const Text2 = tmp15(tmp2[29]).Text;
          intl15 = tmp15(tmp2[16]).intl;
          items11 = [closure_7(Text2, obj30), ];
          const obj31 = { permissions };
          items11[1] = closure_7(tmp(tmp2[30]), obj31);
          items10[1] = str2(first, obj29);
          obj32 = obj25;
        }
        obj24.children = str2(first, obj32);
        obj15.children = closure_7(tmp50, obj24);
        tmp63Result4 = tmp63(ActionSheet3, obj15);
      }
      obj32 = { style: tmp22Result.list, children: items12 };
      const obj33 = { label: intl9.string(tmp(tmp2[17])["7gI+sw"]), value: str2, onChange: tmp7, maxLength: tmp15(tmp2[32]).MAX_PROJECT_NAME_LENGTH };
      const TextInput = tmp15(tmp2[31]).TextInput;
      intl9 = tmp15(tmp2[16]).intl;
      items12 = [closure_7(TextInput, obj33), , , ];
      const obj34 = { title: stringResult, description: formatToPlainString(y16i9W, obj35), hasIcons: true, children: closure_7(TableRow, obj38) };
      const TableRowGroup = tmp15(tmp2[33]).TableRowGroup;
      const intl10 = tmp15(tmp2[16]).intl;
      formatToPlainString = intl10.formatToPlainString;
      if ("guild" === project.install_scope) {
        y16i9W = tmp(tmp2[17]).y16i9W;
      } else {
        y16i9W = tmp(tmp2[17])["NG/E0J"];
      }
      obj35 = { projectName: project.name };
      TableRow = tmp15(tmp2[34]).TableRow;
      if (null != destinationGuild) {
        const obj36 = { guild: destinationGuild, size: tmp15(tmp2[35]).GuildIconSizes.SMALL_32 };
        const tmpResult2 = tmp(tmp2[35]);
        tmp63Result5 = tmp63(tmpResult2, obj36);
      } else {
        const obj37 = { IconComponent: tmp15(tmp2[23]).AppsIcon };
        let TableRowIcon = tmp15(tmp2[22]).TableRowIcon;
        tmp63Result5 = tmp63(TableRowIcon, obj37);
      }
      obj38 = { icon: tmp63Result5, label: name, labelLineClamp: 1, arrow: true, onPress: callback2 };
      name = undefined;
      if (destinationGuild != null) {
        name = destinationGuild.name;
      }
      if (name == null) {
        name = stringResult1;
      }
      items12[1] = closure_7(TableRowGroup, obj34);
      let tmp63Result6 = null;
      if (null != formatResult) {
        const obj39 = { accessibilityLiveRegion: "polite", children: closure_7(tmp15(tmp2[29]).Text, obj41) };
        obj41 = { variant: "body-xs/normal", color: "text-feedback-warning", children: formatResult };
        tmp63Result6 = tmp63(tmp64, obj39);
      }
      items12[2] = tmp63Result6;
      const obj42 = {
        title: stringResult2,
        hasIcons: true,
        value: str7,
        onChange(arg0) {
              return closure_7(arg0);
            },
        accessibilityLabel: stringResult2,
        children: items13
      };
      str7 = "remix";
      const TableRadioGroup = tmp15(tmp2[36]).TableRadioGroup;
      if (result) {
        str7 = "copy";
      }
      const obj44 = { value: "copy", icon: closure_7(TableRowIcon2, obj45), label: intl11.string(tmp(tmp2[17]).sx5jYE), subLabel: intl12.string(tmp(tmp2[17])["S+Fcvd"]), disabled: changesType };
      const TableRadioRow = tmp15(tmp2[37]).TableRadioRow;
      obj45 = { IconComponent: tmp15(tmp2[38]).CopyIcon };
      TableRowIcon2 = tmp15(tmp2[22]).TableRowIcon;
      intl11 = tmp15(tmp2[16]).intl;
      intl12 = tmp15(tmp2[16]).intl;
      items13 = [closure_7(TableRadioRow, obj44), ];
      const obj46 = { value: "remix", icon: closure_7(TableRowIcon3, obj47), label: intl13.string(tmp(tmp2[17]).ZdvGpk), subLabel: obj27.string(tmp(tmp2[17]).EIh4da) };
      const TableRadioRow2 = tmp15(tmp2[37]).TableRadioRow;
      obj47 = { IconComponent: tmp15(tmp2[39]).MagicWandIcon };
      TableRowIcon3 = tmp15(tmp2[22]).TableRowIcon;
      intl13 = tmp15(tmp2[16]).intl;
      class ConjureRemixSheetTsx1 {
        constructor() {
          let items;
          const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
          items = [{ translateX: _undefined.get() }];
          ({ translateX: _undefined.get() });
          return obj;
        }
      }
      items13[1] = closure_7(TableRadioRow2, obj46);
      items12[3] = str2(TableRadioGroup, obj42);
    }
    const obj48 = { variant: "primary", size: "md", text: stringResult4, disabled: tmp48, onPress: tmp44 };
    tmp48 = !tmp35;
    if (tmp35) {
      tmp48 = loading;
    }
    obj22 = obj48;
  }
  return tmp63Result4;
};
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
