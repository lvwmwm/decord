// Module ID: 14014
// Function ID: 14015
// Name: ConjurePrivateLinkSection
// Dependencies: [5, 19, 17, 21, 5310, 575, 6022, 1114, 4451, 14015, 5740, 14017, 2126, 14010, 5753, 5757, 7771, 6021, 9092, 7018, 6927, 6939, 6049, 14018, 6036, 13026, 5831, 2]
// Exports: default

// Module 14014 (ConjurePrivateLinkSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl8 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import useAlertStore from "useAlertStore" /* 5753 */;
import AlertModal2 from "AlertModal" /* 5757 */;
import ToastUtils from "ToastUtils" /* 6021 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import showShareActionSheet from "showShareActionSheet" /* 9092 */;
import conjureShareLinkMaxAges from "conjureShareLinkMaxAges" /* 14010 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c0, c1;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { failed: obj2 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjurePrivateLinkSection.tsx");

export default function ConjurePrivateLinkSection(isOwner) {
  let BrzFak;
  let TableRowIcon;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let Text;
  let TrailingText;
  let disabled;
  let formatToPlainString;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items6;
  let items7;
  let obj12;
  let obj14;
  let obj16;
  let obj18;
  let obj2;
  let obj3;
  let obj5;
  let obj6;
  let obj7;
  let obj9;
  let pending;
  let prepareLink;
  let shareLink;
  let tmp8Result;
  ({ shareLink, disabled } = isOwner);
  isOwner = isOwner.isOwner;
  if (disabled === undefined) {
    disabled = false;
  }
  prepareLink = undefined;
  let callback1;
  const readyLink = shareLink.readyLink;
  let maxAge = shareLink.maxAge;
  let setMaxAge = shareLink.setMaxAge;
  ({ pending, prepareLink } = shareLink);
  const revokeLinks = shareLink.revokeLinks;
  const tmp = closure_9();
  const mintFailed = shareLink.mintFailed;
  if (!pending) {
    pending = disabled;
  }
  if (!pending) {
    pending = shareLink.disabled;
  }
  let items = [prepareLink];
  const callback = revokeLinks.useCallback(prepareLink(function*(arg0, value) {
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c1 = 1;
            c0 = 1;
            const obj4 = { value: prepareLink(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp5) {
        c0 = 3;
        throw tmp5;
      }
    }
  }), items);
  const items1 = [revokeLinks];
  callback1 = revokeLinks.useCallback(prepareLink(function*(arg0, value) {
    let c2;
    let closure_0;
    let intl;
    let intl2;
    let v1;
    if (setMaxAge === 2) {
      setMaxAge = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        setMaxAge = 2;
        if (0 === maxAge) {
          if (arg0 === 1) {
            setMaxAge = 3;
            throw value;
          } else if (arg0 === 2) {
            setMaxAge = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            maxAge = 1;
            setMaxAge = 1;
            const obj4 = { value: revokeLinks(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          setMaxAge = 3;
          throw value;
        } else if (arg0 === 2) {
          setMaxAge = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          const open = maxAge(setMaxAge[6]).open;
          const tmp26 = maxAge(setMaxAge[6]);
          if (value) {
            const obj6 = { text: intl2.string(maxAge(setMaxAge[8]).HzpEcv), icon: tmp3(setMaxAge[9]).RefreshIcon };
            intl2 = tmp3(setMaxAge[7]).intl;
            open("CONJURE_PRIVATE_LINK_RESET", obj6);
          } else {
            const obj = { text: intl.string(maxAge(setMaxAge[8]).NAlaya), icon: tmp3(setMaxAge[9]).RefreshIcon, iconColor: "icon-feedback-critical" };
            intl = tmp3(setMaxAge[7]).intl;
            open("CONJURE_PRIVATE_LINK_RESET", obj);
          }
          setMaxAge = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp19) {
        setMaxAge = 3;
        throw tmp19;
      }
    }
  }), items1);
  const items2 = [maxAge, setMaxAge];
  const items3 = [callback1];
  const callback2 = revokeLinks.useCallback(() => {
    let intl;
    let prop;
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    let obj = {
      title: intl.string(_modDef4451.eMlOXz),
      options: prop.map((value) => {
        let obj2;
        const obj = { value, label: obj2.conjureShareLinkMaxAgeLabel(value) };
        obj2 = readyLink(setMaxAge[13]);
        return obj;
      }),
      value: maxAge,
      onChange(arg0) {
        return setMaxAge(arg0);
      }
    };
    const tmp2 = asyncRequire(14017, dependencyMap.paths);
    intl = intl8.intl;
    prop = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_MAX_AGES;
    openLazy(tmp2, "ConjurePrivateLinkMaxAge", obj, "stack");
  }, items2);
  const items4 = [readyLink];
  const callback3 = revokeLinks.useCallback(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items;
    let obj2;
    const openAlert = useAlertStore.openAlert;
    const obj = { title: intl.string(_modDef4451.rg38hP), content: intl2.string(_modDef4451.LNDHxq), actions: metroImportAll(metroImportDefault, obj2) };
    useAlertStore;
    const AlertModal = AlertModal2.AlertModal;
    intl = intl8.intl;
    intl2 = intl8.intl;
    obj2 = { children: items };
    const obj3 = { variant: "destructive", text: intl3.string(_modDef4451.Zl16qn), onPress: callback1 };
    const AlertActionButton = AlertModal2.AlertActionButton;
    intl3 = intl8.intl;
    items = [metroRequire(AlertActionButton, obj3), ];
    const obj4 = { variant: "secondary", text: intl4.string(intl8.t["ETE/oC"]) };
    const AlertActionButton2 = AlertModal2.AlertActionButton;
    intl4 = intl8.intl;
    items[1] = metroRequire(AlertActionButton2, obj4);
    openAlert("ConjurePrivateLinkReset", metroRequire(AlertModal, obj));
  }, items3);
  const items5 = [readyLink];
  const callback4 = revokeLinks.useCallback(() => {
    if (null != readyLink) {
      const obj = ClipboardUtils;
      obj.copy(tmp);
      const obj2 = ToastUtils;
      obj2.presentLinkCopied();
    }
  }, items4);
  const callback5 = revokeLinks.useCallback(() => {
    if (null != readyLink) {
      const obj2 = { url: tmp };
      const obj = showShareActionSheet;
      obj.showShareActionSheet(obj2, "ConjurePrivateLinkSection");
    }
  }, items5);
  let obj = { description: formatToPlainString(BrzFak, obj2), hasIcons: true, children: items6 };
  const TableRowGroup = readyLink(setMaxAge[19]).TableRowGroup;
  let intl = readyLink(setMaxAge[7]).intl;
  formatToPlainString = intl.formatToPlainString;
  obj2 = { duration: obj3.conjureShareLinkMaxAgeLabel(maxAge) };
  BrzFak = maxAge(setMaxAge[8]).BrzFak;
  obj3 = readyLink(setMaxAge[13]);
  let obj4 = { icon: closure_6(TableRowIcon, obj5), label: intl2.string(maxAge(setMaxAge[8]).eMlOXz), trailing: closure_6(TrailingText, obj6), arrow: true, disabled: pending, onPress: callback2 };
  const TableRow = readyLink(setMaxAge[20]).TableRow;
  obj5 = { IconComponent: readyLink(setMaxAge[22]).ClockIcon };
  TableRowIcon = readyLink(setMaxAge[21]).TableRowIcon;
  intl2 = readyLink(setMaxAge[7]).intl;
  obj6 = { text: obj7.conjureShareLinkMaxAgeLabel(maxAge) };
  TrailingText = readyLink(setMaxAge[20]).TableRow.TrailingText;
  obj7 = readyLink(setMaxAge[13]);
  items6 = [closure_6(TableRow, obj4), , ];
  if (null == readyLink) {
    const obj8 = { icon: closure_6(TableRowIcon2, obj9), label: intl3.string(maxAge(setMaxAge[8]).wELODD), disabled: pending, onPress: callback };
    const TableRow2 = tmp10(tmp11[20]).TableRow;
    obj9 = { IconComponent: readyLink(setMaxAge[23]).LinkPlusIcon };
    TableRowIcon2 = tmp10(tmp11[21]).TableRowIcon;
    intl3 = tmp10(tmp11[7]).intl;
    tmp8Result = tmp13(TableRow2, obj8);
  } else {
    const obj10 = { children: items7 };
    const obj11 = { icon: closure_6(TableRowIcon4, obj12), label: intl6.string(readyLink(setMaxAge[7]).t.WqhZss), subLabel: readyLink, subLabelLineClamp: 1, onPress: callback4 };
    const TableRow4 = tmp10(tmp11[20]).TableRow;
    obj12 = { IconComponent: readyLink(setMaxAge[24]).LinkIcon };
    TableRowIcon4 = tmp10(tmp11[21]).TableRowIcon;
    intl6 = tmp10(tmp11[7]).intl;
    items7 = [tmp13(TableRow4, obj11), ];
    const obj13 = { icon: closure_6(TableRowIcon5, obj14), label: intl7.string(readyLink(setMaxAge[7]).t.RDE0Sc), onPress: callback5 };
    const TableRow5 = tmp10(tmp11[20]).TableRow;
    obj14 = { IconComponent: readyLink(setMaxAge[25]).ShareIcon };
    TableRowIcon5 = tmp10(tmp11[21]).TableRowIcon;
    intl7 = tmp10(tmp11[7]).intl;
    items7[1] = closure_6(TableRow5, obj13);
    tmp8Result = tmp8(closure_7, obj10);
  }
  items6[1] = tmp8Result;
  let tmp13Result3 = null;
  if (isOwner) {
    const obj15 = { icon: closure_6(TableRowIcon3, obj16), variant: "danger", label: intl4.string(maxAge(setMaxAge[8]).Zl16qn), disabled: pending, onPress: callback3 };
    const TableRow3 = tmp10(tmp11[20]).TableRow;
    obj16 = { IconComponent: readyLink(setMaxAge[9]).RefreshIcon, variant: "danger" };
    TableRowIcon3 = tmp10(tmp11[21]).TableRowIcon;
    intl4 = tmp10(tmp11[7]).intl;
    tmp13Result3 = tmp13(TableRow3, obj15);
  }
  items6[2] = tmp13Result3;
  const children = [tmp8(TableRowGroup, obj), ];
  let tmp13Result4 = null;
  if (mintFailed) {
    const obj17 = { accessibilityRole: "alert", style: tmp.failed, children: closure_6(Text, obj18) };
    obj18 = { variant: "body-sm/normal", color: "text-feedback-critical", children: intl5.string(maxAge(setMaxAge[8]).KIrnzC) };
    Text = tmp10(tmp11[26]).Text;
    intl5 = tmp10(tmp11[7]).intl;
    tmp13Result4 = tmp13(tmp9, obj17);
  }
  children[1] = tmp13Result4;
  return closure_8(callback1, { children });
};
