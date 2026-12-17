// Module ID: 11752
// Function ID: 11753
// Name: ChannelFollowSuccessAlert
// Dependencies: [19, 21, 11753, 11754, 11755, 11756, 11757, 11758, 11759, 11760, 11761, 11762, 11763, 11764, 1114, 5315, 6135, 5322, 10578, 12, 5878, 6042, 7042, 5846, 2]
// Exports: default

// Module 11752 (ChannelFollowSuccessAlert)
import _modDef12 from "module_12" /* 12 */;
import intl3 from "intl" /* 1114 */;
import AlertDefault from "Alert" /* 5878 */;
import FastImageDefault from "FastImage" /* 6042 */;
import useThemeDefault from "useTheme" /* 6135 */;
import _modDef11754 from "module_11754" /* 11754 */;
import _modDef11756 from "module_11756" /* 11756 */;
import _modDef11758 from "module_11758" /* 11758 */;
import _modDef11760 from "module_11760" /* 11760 */;
import _modDef11762 from "module_11762" /* 11762 */;
import _modDef11764 from "module_11764" /* 11764 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import metadata_mod from "module_11753" /* 11753 */;
import metadata_mod2 from "module_11755" /* 11755 */;
import metadata_mod3 from "module_11757" /* 11757 */;
import metadata_mod4 from "module_11759" /* 11759 */;
import metadata_mod5 from "module_11761" /* 11761 */;
import metadata_mod6 from "module_11763" /* 11763 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let metadata = metadata_mod2;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj2 = { uri: _modDef11754 };
obj[3] = obj2;
let items = [obj, , ];
metadata = metadata_mod2;
let obj3 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj4 = { uri: _modDef11756 };
obj3[3] = obj4;
items[1] = obj3;
metadata = metadata_mod2;
let obj5 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj5[3] = { uri: _modDef11758 };
items[2] = obj5;
({ uri: _modDef11758 });
metadata = metadata_mod2;
const obj7 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj7[3] = { uri: _modDef11760 };
let items1 = [obj7, , ];
({ uri: _modDef11760 });
metadata = metadata_mod2;
const obj9 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj9[3] = { uri: _modDef11762 };
items1[1] = obj9;
({ uri: _modDef11762 });
metadata = metadata_mod2;
const obj11 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj11[3] = { uri: _modDef11764 };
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
({ uri: _modDef11764 });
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
  const tmp5Result = require("module_10578");
  const stableMemo = tmp5Result.useStableMemo(() => {
    const obj = _modDef12;
    return obj.sample(closure_0);
  }, items);
  const tmp5Result3 = require("module_10578");
  const stableMemo1 = tmp5Result3.useStableMemo(() => {
    const obj = _modDef12;
    return obj.sample(items2);
  }, []);
  const obj2 = { confirmText: intl.string(require("intl").t["+IrDzN"]), children: items1 };
  const tmp2Result = AlertDefault;
  const merged = Object.assign(arg0);
  intl = tmp5(1114).intl;
  const obj3 = { source: tmp5Result4.getAssetSource(stableMemo), style: tmp.image };
  const tmp2Result2 = FastImageDefault;
  tmp5Result4 = require("react-native");
  items1 = [closure_3(tmp2Result2, obj3), , ];
  const obj4 = { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: stableMemo1() };
  const Text = tmp5(5846).Text;
  items1[1] = closure_3(Text, obj4);
  const obj5 = { style: tmp.text, variant: "body-md/medium", color: "text-muted", children: intl2.string(require("intl").t["2QbSea"]) };
  const Text2 = tmp5(5846).Text;
  intl2 = tmp5(1114).intl;
  items1[2] = closure_3(Text2, obj5);
  return closure_4(tmp2Result, obj2);
};
