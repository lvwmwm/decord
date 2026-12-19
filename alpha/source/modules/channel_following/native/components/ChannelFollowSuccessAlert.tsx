// Module ID: 11927
// Function ID: 11928
// Name: ChannelFollowSuccessAlert
// Dependencies: [19, 21, 11928, 11929, 11930, 11931, 11932, 11933, 11934, 11935, 11936, 11937, 11938, 11939, 1114, 5299, 6116, 5306, 10569, 12, 5859, 6023, 7024, 5827, 2]
// Exports: default

// Module 11927 (ChannelFollowSuccessAlert)
import _modDef12 from "module_12" /* 12 */;
import intl3 from "intl" /* 1114 */;
import AlertDefault from "Alert" /* 5859 */;
import FastImageDefault from "FastImage" /* 6023 */;
import useThemeDefault from "useTheme" /* 6116 */;
import _modDef11929 from "module_11929" /* 11929 */;
import _modDef11931 from "module_11931" /* 11931 */;
import _modDef11933 from "module_11933" /* 11933 */;
import _modDef11935 from "module_11935" /* 11935 */;
import _modDef11937 from "module_11937" /* 11937 */;
import _modDef11939 from "module_11939" /* 11939 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import metadata_mod from "module_11928" /* 11928 */;
import metadata_mod2 from "module_11930" /* 11930 */;
import metadata_mod3 from "module_11932" /* 11932 */;
import metadata_mod4 from "module_11934" /* 11934 */;
import metadata_mod5 from "module_11936" /* 11936 */;
import metadata_mod6 from "module_11938" /* 11938 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let metadata = metadata_mod2;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj2 = { uri: _modDef11929 };
obj[3] = obj2;
let items = [obj, , ];
metadata = metadata_mod2;
let obj3 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj4 = { uri: _modDef11931 };
obj3[3] = obj4;
items[1] = obj3;
metadata = metadata_mod2;
let obj5 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj5[3] = { uri: _modDef11933 };
items[2] = obj5;
({ uri: _modDef11933 });
metadata = metadata_mod2;
const obj7 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj7[3] = { uri: _modDef11935 };
let items1 = [obj7, , ];
({ uri: _modDef11935 });
metadata = metadata_mod2;
const obj9 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj9[3] = { uri: _modDef11937 };
items1[1] = obj9;
({ uri: _modDef11937 });
metadata = metadata_mod2;
const obj11 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj11[3] = { uri: _modDef11939 };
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
({ uri: _modDef11939 });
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
  const tmp5Result = require("module_10569");
  const stableMemo = tmp5Result.useStableMemo(() => {
    const obj = _modDef12;
    return obj.sample(closure_0);
  }, items);
  const tmp5Result3 = require("module_10569");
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
  const Text = tmp5(5827).Text;
  items1[1] = closure_3(Text, obj4);
  const obj5 = { style: tmp.text, variant: "body-md/medium", color: "text-muted", children: intl2.string(require("intl").t["2QbSea"]) };
  const Text2 = tmp5(5827).Text;
  intl2 = tmp5(1114).intl;
  items1[2] = closure_3(Text2, obj5);
  return closure_4(tmp2Result, obj2);
};
