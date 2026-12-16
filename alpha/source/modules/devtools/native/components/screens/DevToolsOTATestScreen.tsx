// Module ID: 17950
// Function ID: 17951
// Name: DevToolsOTATestScreen
// Dependencies: [5, 32, 19, 17, 1082, 21, 5310, 575, 7723, 7722, 5831, 11100, 17951, 5740, 5830, 7018, 6927, 17853, 7771, 1114, 14804, 6042, 17952, 2]
// Exports: default

// Module 17950 (DevToolsOTATestScreen)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1082 */;
import Text_Text from "Text/Text" /* 5831 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import BundleUpdaterDefault from "BundleUpdater" /* 11100 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, c3, closure_1;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
function OtaVerificationActionSheet(result) {
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items6;
  let verificationFailure;
  result = result.result;
  const tmp = closure_10();
  _require = tmp;
  const totalFileCount = result.totalFileCount;
  let obj = { header: closure_8(require("BottomSheetTitleHeader").BottomSheetTitleHeader, { title: "OTA Verification Result" }), children: items1 };
  const BottomSheet = require("Sheet/BottomSheet").BottomSheet;
  const obj2 = { style: tmp.verificationLine, children: items };
  items = [closure_8(require("Text/Text").Text, { variant: "heading-sm/semibold", children: "Has OTA Applied" }), ];
  let str = "No";
  let str2 = "No";
  const Text = require("Text/Text").Text;
  if (result.hasOtaApplied) {
    str2 = "Yes";
  }
  items[1] = closure_8(Text, { variant: "body-md/normal", children: str2 });
  items1 = [closure_9(closure_7, obj2), , , , ];
  const obj3 = { style: tmp.verificationLine, children: items2 };
  items2 = [closure_8(require("Text/Text").Text, { variant: "heading-sm/semibold", children: "Has Local Copy" }), ];
  let str3 = "--";
  const Text2 = tmp3(5831).Text;
  if (null != result.hasLocalCopy) {
    let str4 = str;
    if (result.hasLocalCopy) {
      str4 = "Yes";
    }
    str3 = str4;
  }
  items2[1] = closure_8(Text2, { variant: "body-md/normal", children: str3 });
  items1[1] = closure_9(closure_7, obj3);
  const obj4 = { style: tmp.verificationLine, children: items3 };
  items3 = [closure_8(require("Text/Text").Text, { variant: "heading-sm/semibold", children: "OTA is Valid" }), ];
  const Text3 = tmp3(5831).Text;
  if (result.isValid) {
    str = "Yes";
  }
  items3[1] = closure_8(Text3, { variant: "body-md/normal", children: str });
  items1[2] = closure_9(closure_7, obj4);
  let tmp2Result = null;
  if (null !== totalFileCount) {
    const obj5 = { style: tmp.verificationLine, children: items4 };
    items4 = [closure_8(require("Text/Text").Text, { variant: "heading-sm/semibold", children: "File Counts" }), ];
    const items5 = [result.totalFileCount, " files. ", , , , ];
    const successes = result.successes;
    let length;
    const Text4 = tmp3(5831).Text;
    if (successes != null) {
      length = successes.length;
    }
    items5[2] = length;
    items5[3] = " successes, ";
    const failures = result.failures;
    let length1;
    if (failures != null) {
      length1 = failures.length;
    }
    const obj6 = { variant: "body-md/normal", children: items5 };
    items5[4] = length1;
    items5[5] = " failures.";
    items4[1] = closure_9(Text4, obj6);
    tmp2Result = tmp2(tmp6, obj5);
  }
  items1[3] = tmp2Result;
  let tmp2Result2 = null;
  if (result.failures.length > 0) {
    const obj7 = { style: tmp.verificationLine, children: items6 };
    items6 = [closure_8(require("Text/Text").Text, { variant: "heading-sm/semibold", children: "Failures" }), ];
    const failures1 = result.failures;
    items6[1] = failures1.map((children) => {
      const obj = { variant: "body-md/normal", style: verificationFailure.verificationFailure, children };
      return metroImportAll(Text_Text.Text, obj, children);
    });
    tmp2Result2 = tmp2(tmp6, obj7);
  }
  items1[4] = tmp2Result2;
  return closure_9(BottomSheet, obj);
}
({ ScrollView: metroRequire, View: metroImportDefault } = react_native);
const Fonts = Constants.Fonts;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { wrap: obj2, contentContainer: obj3, verificationLine: obj4, verificationFailure: { fontFamily: Fonts.CODE_NORMAL } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, flex: 1 };
createStyles = createStyles.createStyles;
obj3 = { padding: nativeDefault.space.PX_16 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
let result = size.fileFinishedImporting("modules/devtools/native/components/screens/DevToolsOTATestScreen.tsx");

export default function DevToolsOTATestScreen() {
  let Stack;
  let closure_6;
  let intl;
  let obj11;
  let str2;
  let str3;
  let subLabel;
  let tmp11;
  let tmp13;
  let tmp5;
  let tmp7;
  let tmp9;
  let obj = function _verifyFiles() {
    obj = _asyncToGenerator(async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let result;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              result = undefined;
              closure_2_6(true);
              const obj2 = tmp4(c2[11]);
              c2 = 1;
              c3 = 1;
              const obj5 = { value: obj2.verifyOtaFiles(), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            result = value;
            closure_129_6(false);
            const obj7 = { default: closure_1_11 };
            const obj8 = { result };
            const obj6 = tmp4(c2[13]);
            obj6.openLazy(Promise.resolve(obj7), "OtaVerificationActionSheet", obj8);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp9) {
          c3 = 3;
          throw tmp9;
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = closure_10();
  [subLabel, importDefault] = react.useState("");
  const tmp4 = _slicedToArray(react.useState(null), 2);
  [tmp5, dependencyMap] = tmp4;
  [tmp7, _asyncToGenerator] = _slicedToArray(react.useState(null), 2);
  const tmp6 = _slicedToArray(react.useState(null), 2);
  const tmp8 = _slicedToArray(react.useState(""), 2);
  [tmp9, _slicedToArray] = tmp8;
  const tmp10 = _slicedToArray(react.useState(null), 2);
  [tmp11, react] = tmp10;
  [tmp13, closure_6] = _slicedToArray(react.useState(false), 2);
  const tmp12 = _slicedToArray(react.useState(false), 2);
  const effect = react.useEffect(() => {
    function loadLastCheck() {
      return obj(...arguments);
    }
    obj = function _loadLastCheck() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let metrics;
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp4;
                let closure_0 = tmp;
                metrics = undefined;
                c2 = 1;
                c3 = 1;
                const obj5 = { value: obj2.getInitialOtaUpdateChecked(), done: false };
                obj2 = closure_2_1(closure_2_2[11]);
                return obj5;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              metrics = value.metrics;
              closure_1_5(closure_2_1(closure_2_2[12])(metrics));
              c3 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp14) {
            c3 = 3;
            throw tmp14;
          }
        }
      });
      return obj(...arguments);
    };
    obj = closure_1(dependencyMap[11]);
    const otaRootPath = obj.getOtaRootPath();
    otaRootPath.then(closure_1);
    let obj2 = closure_1(dependencyMap[11]);
    const manifestInfo = obj2.getManifestInfo();
    manifestInfo.then(dependencyMap);
    let obj3 = closure_1(dependencyMap[11]);
    const buildOverrideCookieContents = obj3.getBuildOverrideCookieContents();
    buildOverrideCookieContents.then(closure_3);
    let obj4 = closure_1(dependencyMap[11]);
    const otaStatus = obj4.getOtaStatus();
    otaStatus.then(closure_4);
    loadLastCheck();
  }, []);
  obj = { style: tmp.wrap, contentContainerStyle: tmp.contentContainer, children: tmp17(Stack, obj11) };
  Stack = subLabel(5830).Stack;
  const TableRowGroup = subLabel(7018).TableRowGroup;
  let obj2 = { label: "Status", subLabel: tmp9, icon: closure_8(subLabel(17853).WrenchIcon, {}) };
  const TableRow = subLabel(6927).TableRow;
  const items = [closure_8(TableRow, obj2), , ];
  let obj3 = {
    label: "Root Path (tap to copy)",
    subLabel,
    onPress: function copyRootPath() {
      obj = ClipboardUtils;
      obj.copy(first);
    }
  };
  items[1] = closure_8(subLabel(6927).TableRow, obj3);
  let tmp15Result = null;
  const tmp16 = closure_6;
  if (null != tmp11) {
    let obj4 = { label: intl.string(tmp18(1114).t["eeyL+q"]), subLabel: tmp11 };
    const TableRow2 = tmp18(6927).TableRow;
    intl = tmp18(1114).intl;
    tmp15Result = tmp15(TableRow2, obj4);
  }
  items[2] = tmp15Result;
  const items1 = [tmp17(TableRowGroup, { title: "OTA Status", hasIcons: true, children: items }), , , ];
  const TableRowGroup2 = tmp18(7018).TableRowGroup;
  let str;
  const TableRow3 = tmp18(6927).TableRow;
  if (tmp5 != null) {
    str = tmp5.source;
  }
  if (str == null) {
    str = "Unknown";
  }
  let obj5 = { label: "Manifest Source", subLabel: str, icon: tmp15(tmp18(17853).WrenchIcon, {}) };
  const items2 = [tmp15(TableRow3, obj5), ];
  let obj6 = { icon: tmp15(tmp18(14804).PaperIcon, {}), label: str2 };
  const TableRow4 = tmp18(6927).TableRow;
  str2 = "{}";
  if (null != tmp5) {
    let metadata = tmp5.metadata;
    const _JSON = JSON;
    if (metadata == null) {
      metadata = {};
    }
    str2 = stringify(metadata, null, 2);
  }
  let obj7 = { title: "Manifest", hasIcons: true, children: items2 };
  items2[1] = closure_8(TableRow4, obj6);
  items1[1] = closure_9(TableRowGroup2, obj7);
  const TableRowGroup3 = tmp18(7018).TableRowGroup;
  let obj8 = { icon: tmp15(tmp18(17853).WrenchIcon, {}), label: "Is cookie set?", subLabel: str3 };
  const TableRow5 = tmp18(6927).TableRow;
  str3 = "Yes";
  if (null == tmp7) {
    str3 = "No";
  }
  const items3 = [tmp15(TableRow5, obj8), ];
  let tmp15Result2 = null != tmp7;
  if (tmp15Result2) {
    const obj9 = { icon: closure_8(subLabel(17853).WrenchIcon, {}), label: JSON.stringify(tmp7, null, 2) };
    const TableRow6 = tmp18(6927).TableRow;
    const _JSON2 = JSON;
    tmp15Result2 = tmp15(TableRow6, obj9);
  }
  items3[1] = tmp15Result2;
  items1[2] = closure_9(TableRowGroup3, { title: "Build Override Cookie", hasIcons: true, children: items3 });
  const TableRowGroup4 = tmp18(7018).TableRowGroup;
  const obj10 = { label: "Check for Update & Reload", icon: closure_8(subLabel(6042).DownloadIcon, {}), onPress: BundleUpdaterDefault.checkForUpdateAndReload };
  const TableRow7 = tmp18(6927).TableRow;
  const items4 = [tmp15(TableRow7, obj10), ];
  let str4 = "Verify content hashes for all app files";
  const TableRow8 = tmp18(6927).TableRow;
  if (tmp13) {
    str4 = "Verification in progress";
  }
  obj11 = { spacing: 16, children: items1 };
  const obj12 = { title: "Actions", hasIcons: true, children: items4 };
  const obj13 = {
    label: "Verify OTA Files",
    subLabel: str4,
    icon: closure_8(subLabel(17952).ClipboardCheckIcon, {}),
    onPress: function verifyFiles() {
      return obj(...arguments);
    },
    disabled: tmp13
  };
  items4[1] = closure_8(TableRow8, obj13);
  items1[3] = closure_9(TableRowGroup4, obj12);
  return closure_8(tmp16, obj);
};
