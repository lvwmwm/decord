// Module ID: 11632
// Function ID: 11633
// Name: ChannelFollowSuccessAlert
// Dependencies: [19, 21, 11633, 11634, 11635, 11636, 11637, 11638, 11639, 11640, 11641, 11642, 11643, 11644, 1113, 5238, 6047, 5245, 10472, 12, 5791, 5955, 6951, 5759, 2]
// Exports: default

// Module 11632 (ChannelFollowSuccessAlert)
import _modDef12 from "module_12" /* 12 */;
import intl3 from "intl" /* 1113 */;
import AlertDefault from "Alert" /* 5791 */;
import FastImageDefault from "FastImage" /* 5955 */;
import useThemeDefault from "useTheme" /* 6047 */;
import _modDef11634 from "module_11634" /* 11634 */;
import _modDef11636 from "module_11636" /* 11636 */;
import _modDef11638 from "module_11638" /* 11638 */;
import _modDef11640 from "module_11640" /* 11640 */;
import _modDef11642 from "module_11642" /* 11642 */;
import _modDef11644 from "module_11644" /* 11644 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import metadata_mod from "module_11633" /* 11633 */;
import metadata_mod2 from "module_11635" /* 11635 */;
import metadata_mod3 from "module_11637" /* 11637 */;
import metadata_mod4 from "module_11639" /* 11639 */;
import metadata_mod5 from "module_11641" /* 11641 */;
import metadata_mod6 from "module_11643" /* 11643 */;
import createStyles from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let metadata = metadata_mod2;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj2 = { uri: _modDef11634 };
obj[3] = obj2;
let items = [obj, , ];
metadata = metadata_mod2;
let obj3 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj4 = { uri: _modDef11636 };
obj3[3] = obj4;
items[1] = obj3;
metadata = metadata_mod2;
let obj5 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj5[3] = { uri: _modDef11638 };
items[2] = obj5;
({ uri: _modDef11638 });
metadata = metadata_mod2;
const obj7 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj7[3] = { uri: _modDef11640 };
let items1 = [obj7, , ];
({ uri: _modDef11640 });
metadata = metadata_mod2;
const obj9 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj9[3] = { uri: _modDef11642 };
items1[1] = obj9;
({ uri: _modDef11642 });
metadata = metadata_mod2;
const obj11 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj11[3] = { uri: _modDef11644 };
items1[2] = obj11;
const items2 = [
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t["w2o/60"]);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.FiAvKg);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.vKUFek);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.veQl5T);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.Pxb7BR);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t["W03w++"]);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t["95HTb5"]);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t["+XFelz"]);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.hedHel);
  },
  () => {
    const intl = intl3.intl;
    return intl.string(intl3.t.jgC65t);
  }
];
({ uri: _modDef11644 });
let closure_8 = createStyles.createStyles({ text: { marginTop: 16, lineHeight: 20, textAlign: "center" }, header: { textAlign: "center" }, image: { alignSelf: "center", marginTop: -72, marginBottom: 16, width: "100%", height: 120, resizeMode: "contain" } });
const result = size.fileFinishedImporting("modules/channel_following/native/components/ChannelFollowSuccessAlert.tsx");

export default function ChannelFollowSuccessAlert(arg0) {
  let closure_0;
  let intl;
  let intl2;
  let tmp5Result4;
  const tmp = closure_8();
  const tmp4 = useThemeDefault();
  let obj = require("shared");
  const tmp6 = obj.isThemeDark(tmp4) ? items1 : items;
  _require = tmp6;
  items = [tmp6];
  const tmp5Result = require("module_10472");
  const stableMemo = tmp5Result.useStableMemo(() => {
    const obj = _modDef12;
    return obj.sample(closure_0);
  }, items);
  const tmp5Result3 = require("module_10472");
  const stableMemo1 = tmp5Result3.useStableMemo(() => {
    const obj = _modDef12;
    return obj.sample(items2);
  }, []);
  const obj2 = { confirmText: intl.string(require("intl").t["+IrDzN"]), children: items1 };
  const tmp2Result = AlertDefault;
  const merged = Object.assign(arg0);
  intl = tmp5(1113).intl;
  const obj3 = { source: tmp5Result4.getAssetSource(stableMemo), style: tmp.image };
  const tmp2Result2 = FastImageDefault;
  tmp5Result4 = require("react-native");
  items1 = [closure_3(tmp2Result2, obj3), , ];
  const obj4 = { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: stableMemo1() };
  const Text = tmp5(5759).Text;
  items1[1] = closure_3(Text, obj4);
  const obj5 = { style: tmp.text, variant: "body-md/medium", color: "text-muted", children: intl2.string(require("intl").t["2QbSea"]) };
  const Text2 = tmp5(5759).Text;
  intl2 = tmp5(1113).intl;
  items1[2] = closure_3(Text2, obj5);
  return closure_4(tmp2Result, obj2);
};
