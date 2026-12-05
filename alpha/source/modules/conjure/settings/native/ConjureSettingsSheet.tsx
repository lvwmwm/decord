// Module ID: 18897
// Function ID: 18898
// Name: ConjureSettingsSheet
// Dependencies: [5, 32, 19, 17, 7799, 7808, 5370, 21, 4338, 5186, 575, 5616, 8800, 504, 18898, 18909, 18936, 18938, 5721, 1113, 7650, 7594, 18914, 7651, 5707, 7567, 5706, 18939, 18942, 18949, 18950, 6644, 9209, 13495, 9210, 2]

// Module 18897 (ConjureSettingsSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5616 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7799 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7808 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5370 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let c2, c3, closure_3;

let c10;
let c9;
let closure_12;
let map1;
function openLinkedAppSettings(projectId) {
  let obj3;
  obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(ConjureSettingsSheet_str);
  const obj2 = { content: authStore2(ConjureSettingsSheet, obj3, projectId), key: ConjureSettingsSheet_str };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj3 = { projectId, initialTab: "linked" };
  ActionSheetActionCreators;
  showActionSheet(obj2);
}
class ConjureSettingsSheet {
  constructor(projectId) {
    let A7dQd9;
    let BottomSheetTitleHeader;
    let closure_4;
    let closure_5;
    let conjureSetupTitleResult;
    let fields;
    let formatToPlainStringResult;
    let guildId;
    let initialTab;
    let intl2;
    let intl5;
    let isPreview;
    let items10;
    let items11;
    let items9;
    let note;
    let notifyAgent;
    let obj14;
    let obj8;
    let obj9;
    let onLayout;
    let onSaved;
    let ref;
    let scopeKeys;
    let tmp40Result;
    let tmp43;
    let tmp44;
    projectId = projectId.projectId;
    let ref1;
    let stateFromStores1;
    _asyncToGenerator = undefined;
    _slicedToArray = undefined;
    react = undefined;
    let closure_6;
    let closure_7;
    let closure_8;
    let isScoped;
    let loaded;
    let closure_11;
    let memo;
    let closure_13;
    let found;
    let closure_15;
    let canSave;
    const tmp = ref1;
    let tmp2 = stateFromStores1;
    ({ guildId, initialTab, scopeKeys, note, notifyAgent, onSaved, isPreview } = projectId);
    const tmp3 = ref1(stateFromStores1[12])();
    const height = tmp3.height;
    let num = 0;
    ({ ref, onLayout } = tmp3);
    let tmp4 = canSave;
    if (undefined !== height) {
      num = height;
    }
    const tmp4Result = tmp4(num);
    obj = react;
    ref1 = react.useRef(null);
    const obj2 = projectId(tmp2[13]);
    let items = [closure_11];
    const items1 = [projectId];
    const stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
    let obj3 = projectId(tmp2[13]);
    const items2 = [closure_8];
    const items3 = [projectId];
    stateFromStores1 = obj3.useStateFromStores(items2, () => {
      const modelSettings = ConjureModelSettingsStore.getModelSettings(projectId);
      let tierSettings;
      if (modelSettings != null) {
        tierSettings = modelSettings.tierSettings;
      }
      return null != tierSettings;
    }, items3);
    let obj4 = projectId(tmp2[13]);
    const items4 = [closure_7];
    const items5 = [projectId];
    let tmp11 = null != stateFromStores;
    const stateFromStores2 = obj4.useStateFromStores(items4, () => "open" === ConjureConnectionStore.getConnState(projectId), items5);
    if (tmp11) {
      let tmp12 = loaded;
      tmp11 = loaded(stateFromStores);
    }
    _asyncToGenerator = tmp11;
    let tmp13 = null != stateFromStores;
    if (tmp13) {
      tmp13 = isScoped(stateFromStores);
    }
    _slicedToArray = tmp13;
    let guild_id;
    const tmpResult = tmp(tmp2[14]);
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = guildId;
    }
    let obj5 = { readOnly: !tmp11 };
    const tmpResultResult = tmpResult(projectId, guild_id, obj5);
    react = tmpResultResult;
    const tmp18 = tmp(tmp2[15])({ projectId, scopeKeys, note, notifyAgent, onSaved, isPreview });
    closure_6 = tmp18;
    let tmp19 = tmp(tmp2[16])(projectId, tmp13);
    const tmp20 = tmp(tmp2[17])(projectId);
    closure_7 = tmp21;
    closure_8 = tmp22;
    isScoped = tmp18.isScoped;
    loaded = tmp18.loaded;
    if (loaded) {
      let tmp23 = tmp18.valueCount > 0 || 0 === tmp18.secretCount;
      loaded = tmp23;
    }
    let tmp24 = tmp18.secretCount > 0;
    closure_11 = tmp24;
    const items6 = [tmp13, null != tmp20, tmp22, stateFromStores1, tmp11, loaded, tmp24];
    memo = obj.useMemo(() => {
      const items = [];
      const tmp2 = closure_3 || closure_4;
      if (tmp2) {
        items.push("project");
      }
      const tmp4 = loaded;
      if (tmp4) {
        items.push("app");
      }
      const tmp6 = closure_11;
      if (tmp6) {
        items.push("secrets");
      }
      const tmp8 = closure_7;
      if (tmp8) {
        items.push("permissions");
      }
      const tmp10 = stateFromStores1;
      if (tmp10) {
        items.push("model");
      }
      const tmp12 = closure_8;
      if (tmp12) {
        items.push("linked");
      }
      if (closure_3) {
        items.push("experimental");
      }
      return items;
    }, items6);
    const tmp25 = _slicedToArray(obj.useState(null), 2);
    closure_13 = tmp26;
    const items7 = [tmp25[0], initialTab];
    found = items7.find((item) => {
      const hasItem = null != item && memo.includes(item);
      return hasItem;
    });
    if (found == null) {
      found = memo[0];
    }
    closure_15 = tmp28;
    let hasItem = tmp11 || isScoped;
    if (!hasItem) {
      let str = "app";
      hasItem = memo.includes("app");
    }
    if (!hasItem) {
      let str2 = "secrets";
      hasItem = memo.includes("secrets");
    }
    canSave = tmp18.canSave;
    if (!canSave) {
      canSave = !isScoped && tmp11 && tmpResultResult.canSave;
      const tmp30 = !isScoped && tmp11 && tmpResultResult.canSave;
    }
    const items8 = [tmp18, canSave, tmp11, tmpResultResult, tmp11 && tmpResultResult.saving || tmp18.saving, isScoped, found, memo];
    const callback = obj.useCallback(_asyncToGenerator(async (arg0, value) => {
      let closure_1;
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
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          let closure_0;
          let closure_2;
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
              closure_0 = undefined;
              ref1 = undefined;
              closure_2 = undefined;
              closure_3 = undefined;
              const tmp46 = canSave;
              if (tmp46) {
                const tmp19 = closure_15;
                if (!tmp19) {
                  let validateResult = null;
                  if (canSave.canSave) {
                    validateResult = null;
                    if (!isScoped) {
                      validateResult = obj2.validate();
                    }
                  }
                  if (null == validateResult) {
                    let submitResult = null;
                    if (!isScoped) {
                      submitResult = null;
                      if (closure_3) {
                        submitResult = closure_5.submit();
                      }
                    }
                    const items = [submitResult, canSave.submit()];
                    c2 = 1;
                    c3 = 1;
                    const obj5 = { value: all(items), done: false };
                    return obj5;
                  } else {
                    const tmp23 = isScoped;
                    if (!tmp23) {
                      let str2 = "app";
                      const tmp24 = closure_13;
                      if ("secretFields" === validateResult) {
                        str2 = "secrets";
                      }
                      tmp24(str2);
                    }
                  }
                }
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_0 = value;
            ref1 = closure_1_4(closure_0, 2);
            closure_2 = ref1[0];
            closure_3 = ref1[1];
            if (null == closure_2) {
              const tmp6 = closure_3;
              if (tmp6) {
                const current = closure_129_1.current;
                if (current != null) {
                  current.closeActionSheet();
                }
              }
            }
            if (null != closure_2) {
              closure_129_13(closure_2);
            } else {
              let str = "secrets";
              if ("secrets" !== closure_129_14) {
                const tmp43 = closure_129_13;
                if (closure_129_12.includes("app")) {
                  str = "app";
                }
                tmp43(str);
              }
            }
          }
          c3 = 3;
          return { value: "JSON", done: "JSON" };
        } catch (tmp31) {
          c3 = 3;
          throw tmp31;
        }
      }
    }), items8);
    const Button = tmp7(tmp2[18]).Button;
    const intl = tmp7(tmp2[19]).intl;
    const string = intl.string;
    if (isScoped) {
      A7dQd9 = tmp(tmp2[8]).A7dQd9;
    } else {
      A7dQd9 = tmp7(tmp2[19]).t["R3BPH+"];
    }
    const obj6 = { text: string(A7dQd9), variant: "primary", loading: tmp11 && tmpResultResult.saving || tmp18.saving, disabled: !canSave, onPress: callback };
    const tmp32Result = memo(Button, obj6);
    const obj7 = { ref: ref1, startExpanded: true, keyboardShouldPersistTaps: "always", dismissAccessibilityLabel: intl2.string(tmp(tmp2[8]).bA4VU5), header: memo(BottomSheetTitleHeader, obj8), footer: tmp40Result, children: tmp43(tmp44, obj14) };
    const ActionSheet = tmp7(tmp2[20]).ActionSheet;
    intl2 = tmp7(tmp2[19]).intl;
    BottomSheetTitleHeader = tmp7(tmp2[21]).BottomSheetTitleHeader;
    if (isScoped) {
      let name;
      const conjureSetupTitle = tmp7(tmp2[22]).conjureSetupTitle;
      projectId(tmp2[22]);
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      conjureSetupTitleResult = conjureSetupTitle(name);
    } else {
      const intl3 = tmp7(tmp2[19]).intl;
      conjureSetupTitleResult = intl3.string(tmp(tmp2[8]).I2XSKe);
    }
    obj8 = { title: conjureSetupTitleResult, subtitle: formatToPlainStringResult, trailing: memo(projectId(tmp2[23]).ActionSheetCloseButton, obj9) };
    formatToPlainStringResult = undefined;
    if (null != tmp18.progress) {
      const intl4 = tmp7(tmp2[19]).intl;
      formatToPlainStringResult = intl4.formatToPlainString(tmp(tmp2[8]).hoevP8, tmp18.progress);
    }
    tmp40Result = undefined;
    obj9 = {
      onPress() {
        const current = ref1.current;
        let closeActionSheetResult;
        if (current != null) {
          closeActionSheetResult = current.closeActionSheet();
        }
        return closeActionSheetResult;
      }
    };
    if (isScoped) {
      let tmp32Result7 = null;
      const obj10 = { style: tmp4Result.footer, ref, onLayout, children: items9 };
      const tmp40 = closure_13;
      const tmp41 = closure_6;
      if (null != tmp18.status) {
        let str3 = "text-muted";
        const Text = tmp7(tmp2[24]).Text;
        if (tmp18.statusIsError) {
          str3 = "text-feedback-critical";
        }
        ({ status: obj11.accessibilityLabel, status: obj11.children } = tmp18);
        const obj12 = { variant: "body-xs/normal", color: str3, lineClamp: projectId(tmp2[22]).SETUP_STATUS_MAX_LINES, accessibilityLabel: null, accessibilityLiveRegion: "polite", children: null };
        tmp32Result7 = tmp32(Text, obj12);
      }
      items9 = [tmp32Result7, ];
      const obj13 = { bottom: true, children: tmp32Result };
      items9[1] = memo(projectId(tmp2[25]).SafeAreaPaddingView, obj13);
      tmp40Result = tmp40(tmp41, obj10);
    }
    tmp43 = closure_13;
    let tmp32Result8 = null;
    obj14 = { style: tmp4Result.container, children: items10 };
    tmp44 = closure_6;
    if (!isScoped) {
      tmp32Result8 = null;
      if (memo.length > 1) {
        tmp32Result8 = null;
        if (null != found) {
          let tmp46 = SettingsTabStrip;
          const obj15 = { tabs: memo, selected: found, onSelect: tmp25[1] };
          tmp32Result8 = tmp32(SettingsTabStrip, obj15, memo.join(","));
        }
      }
    }
    items10 = [tmp32Result8, , , , , , , , , ];
    if (isScoped) {
      fields = tmp18.fields;
    } else {
      fields = null;
    }
    items10[1] = fields;
    let tmp43Result = null;
    if (!isScoped) {
      tmp43Result = null;
      if ("project" === found) {
        const obj16 = { spacing: tmp(tmp2[10]).space.PX_24, children: items11 };
        const Stack = tmp7(tmp2[26]).Stack;
        items11 = [tmpResultResult.fields, ];
        const obj17 = { projectId, canEdit: tmp13 };
        items11[1] = memo(tmp(tmp2[27]), obj17, projectId);
        tmp43Result = tmp43(Stack, obj16);
      }
    }
    items10[2] = tmp43Result;
    let tmp32Result9 = null;
    if (!isScoped) {
      tmp32Result9 = null;
      if ("linked" === found) {
        const obj18 = { linkedApps: tmp19, onOpenSettings: openLinkedAppSettings };
        tmp32Result9 = tmp32(tmp(tmp2[28]), obj18);
      }
    }
    items10[3] = tmp32Result9;
    let experimentalFields = null;
    if (!isScoped) {
      experimentalFields = null;
      if ("experimental" === found) {
        experimentalFields = tmpResultResult.experimentalFields;
      }
    }
    items10[4] = experimentalFields;
    let secretFields = null;
    if (!isScoped) {
      secretFields = null;
      if ("secrets" === found) {
        secretFields = tmp18.secretFields;
      }
    }
    items10[5] = secretFields;
    let tmp32Result10 = null;
    if (!isScoped) {
      tmp32Result10 = null;
      if ("permissions" === found) {
        tmp32Result10 = null;
        if (null != tmp20) {
          const obj19 = { permissions: tmp20 };
          tmp32Result10 = tmp32(tmp(tmp2[29]), obj19);
        }
      }
    }
    items10[6] = tmp32Result10;
    let tmp32Result11 = null;
    if (!isScoped) {
      tmp32Result11 = null;
      if ("model" === found) {
        const obj20 = { projectId };
        tmp32Result11 = tmp32(tmp7(tmp2[30]).ConjureModelSettingsContent, obj20);
      }
    }
    items10[7] = tmp32Result11;
    let tmp55 = null;
    if (!isScoped) {
      tmp55 = null;
      if (null == found) {
        let tmp32Result12;
        if (stateFromStores2) {
          const obj36 = { variant: "body-sm/normal", color: "text-muted", children: intl5.string(tmp(tmp2[8]).lJJayk) };
          const Text2 = tmp7(tmp2[24]).Text;
          intl5 = tmp7(tmp2[19]).intl;
          tmp32Result12 = tmp32(Text2, obj36);
        } else {
          tmp32Result12 = tmp32(tmp7(tmp2[31]).ActivityIndicator, {});
        }
        tmp55 = tmp32Result12;
      }
    }
    items10[8] = tmp55;
    let tmp57 = null;
    if (!isScoped) {
      tmp57 = null;
      if (hasItem) {
        if ("linked" === found) {
          tmp57 = null;
        }
        tmp57 = tmp32Result;
      }
    }
    items10[9] = tmp57;
    return memo(ActionSheet, obj7);
  }
}
function SettingsTabStrip(tabs) {
  let onLayout;
  let ref;
  let selected;
  let tmp9Result;
  tabs = tabs.tabs;
  ({ selected, onSelect: importDefault } = tabs);
  let index;
  let setActiveIndex;
  const tmp = index;
  const tmp2 = require("useMeasuredLayout")();
  const width = tmp2.width;
  let num = 0;
  ({ ref, onLayout } = tmp2);
  if (undefined !== width) {
    num = width;
  }
  const items = [tabs];
  const memo = react.useMemo(() => tabs.map((id) => {
    let intl;
    obj = { id, label: intl.string(closure_1_15[id]), page: null };
    intl = tabs(index[19]).intl;
    return obj;
  }), items);
  const tmp5 = tabs(tmp[32]);
  obj = {
    items: memo,
    pageWidth: num,
    defaultIndex: Math.max(0, tabs.indexOf(selected)),
    onSetActiveIndex(arg0) {
      if (null != tabs[arg0]) {
        importDefault(tabs[arg0]);
      }
    }
  };
  const useSegmentedControlState = tmp5.useSegmentedControlState;
  const segmentedControlState = useSegmentedControlState(obj);
  index = tabs.indexOf(selected);
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items1 = [index, setActiveIndex];
  const effect = react.useEffect(() => {
    if (index >= 0) {
      setActiveIndex(tmp, false);
    }
  }, items1);
  const obj2 = { ref, onLayout, children: tmp9Result };
  const tmp10 = View;
  if (tabs.length > 3) {
    const obj3 = { state: segmentedControlState };
    tmp9Result = tmp9(tmp4(tmp[33]).Tabs, obj3);
  } else {
    const obj4 = { state: segmentedControlState };
    tmp9Result = tmp9(tmp4(tmp[34]).SegmentedControl, obj4);
  }
  return closure_12(tmp10, obj2);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
let ConjureProjectStore = ConjureProjectStore_mod;
({ canPublishProject: c9, isProjectOwner: c10 } = ConjureProjectStore);
ConjureProjectStore = ConjureProjectStore_mod;
({ jsx: closure_12, jsxs: map1 } = Fragment);
const ConjureSettingsSheet_str = "ConjureSettingsSheet";
let obj = { project: _modDef4338.W0eQfN, app: _modDef4338.lFaJYF, secrets: _modDef4338.vDpCPU, permissions: _modDef4338.mfJiDj, model: _modDef4338.Rs3qc9, linked: _modDef4338.fBEHdq, experimental: _modDef4338["0Pe9uw"] };
let closure_16 = createStyles.createStyles((paddingBottom) => {
  obj = { container: { gap: nativeDefault.space.PX_16, paddingBottom }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 } };
  ({ gap: nativeDefault.space.PX_16, paddingBottom });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureSettingsSheet.tsx");

export default ConjureSettingsSheet;
export const CONJURE_SETTINGS_SHEET_KEY = "ConjureSettingsSheet";
