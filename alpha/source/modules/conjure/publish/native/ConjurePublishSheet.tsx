// Module ID: 18984
// Function ID: 18985
// Name: ConjurePublishSheet
// Dependencies: [5, 32, 19, 17, 5387, 21, 5204, 575, 5634, 18983, 10791, 504, 8825, 18985, 5719, 7616, 10809, 5916, 18993, 1113, 4345, 7669, 5725, 7585, 5739, 18994, 6668, 1188, 2]
// Exports: default

// Module 18984 (ConjurePublishSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import GuildIcon from "GuildIcon" /* 6668 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10791 */;
import showConjurePublishSheet from "showConjurePublishSheet" /* 18983 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

const GuildIconDefault = GuildIcon;
let c1, c2, closure_2, importDefault, text;

let c9;
let metroImportAll;
let obj2;
let obj3;
function hidePublishSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
}
function PublishSheetBody(project) {
  let NEPcoi;
  let _undefined;
  let c4;
  let closure_5;
  let disabled;
  let failure;
  let identity;
  let items2;
  let items3;
  let obj3;
  let obj8;
  let obj9;
  let onLayout;
  let ref;
  project = project.project;
  const publish = project.publish;
  const entryPoint = project.entryPoint;
  let closure_3;
  _slicedToArray = undefined;
  react = undefined;
  let current;
  let closure_7;
  function saveEdits(arg0) {
    return obj(...arguments);
  }
  let obj = function _saveEdits() {
    let ref;
    obj = _asyncToGenerator(async (text) => {
      let c5 = 0;
      let c6 = 0;
      let c4 = 0;
      return (async (arg0, value) => {
        if (c6 === 2) {
          c6 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            return { value, done: true };
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            c6 = 2;
            if (0 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                closure_2 = tmp;
                closure_1 = tmp4;
                text = undefined;
                if (ref.current) {
                  c6 = 3;
                  return { value: false, done: true };
                } else {
                  _undefined(null);
                  ref.current = true;
                  c4 = 2;
                  c5 = 3;
                  c6 = 1;
                  const obj6 = { publishing: tmp43 };
                  const obj7 = { value: closure_2_3.save(obj6), done: false };
                  return obj7;
                }
              }
            } else if (1 === c5) {
              c4 = 0;
              closure_130_5.current = false;
              throw closure_3;
            } else if (2 === c5) {
              c4 = 1;
              closure_1 = closure_3;
              const obj3 = text(closure_2[16]);
              text = obj3.conjurePublishSaveErrorMessage(closure_1);
              if (closure_130_7.current) {
                closure_130_4(text);
              } else {
                const obj8 = { text, variant: "critical" };
                const obj4 = closure_1(closure_2[17]);
                obj4.open("CONJURE_PUBLISH_SHEET_ERROR", obj8);
              }
              c4 = 0;
              closure_130_5.current = false;
              c6 = 3;
              return { value: false, done: true };
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_130_5.current = false;
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 0;
              closure_130_5.current = false;
              c6 = 3;
              return { value, done: true };
            }
          } catch (tmp36) {
            closure_3 = tmp36;
            if (0 === c4) {
              c6 = 3;
              throw tmp36;
            } else if (1 === tmp38) {
              c5 = 1;
            } else {
              c5 = 2;
            }
          }
        }
      })();
    });
    return obj(...arguments);
  };
  obj = function _handleConjureIcon() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let v1;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_0 = tmp;
              c1 = 1;
              c2 = 1;
              const obj4 = { value: saveEdits(false), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            if (value) {
              closure_1_12();
              c1(c2[18])(closure_128_0.id);
            }
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp13) {
          c2 = 3;
          throw tmp13;
        }
      }
    });
    return obj(...arguments);
  };
  obj = function _handlePublish() {
    obj = _asyncToGenerator(async (arg0, value) => {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_0 = tmp;
              c1 = 1;
              c2 = 1;
              const obj4 = { value: saveEdits(true), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            current = value && closure_128_7.current;
            if (current) {
              let obj7;
              closure_1_12();
              const appChannelsPrivate = closure_128_3.appChannelsPrivate;
              let isPrivate;
              const run = closure_128_1.run;
              const tmp11 = closure_128_2;
              if (appChannelsPrivate != null) {
                isPrivate = appChannelsPrivate.isPrivate;
              }
              obj = { appChannelsPrivate: true === isPrivate };
              const placement = closure_128_3.placement;
              let wire;
              if (placement != null) {
                wire = placement.wire;
              }
              if (null != wire) {
                const obj6 = { viewMounts: closure_128_3.placement.wire };
                obj7 = obj6;
              } else {
                obj7 = {};
              }
              const merged = Object.assign(obj7);
              run(tmp11, obj);
            }
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp25) {
          c2 = 3;
          throw tmp25;
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = publish;
  const tmp3 = publish(entryPoint[12])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  const tmp4 = obj;
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = tmp4(num);
  const tmp6 = tmp(entryPoint[13])(project, publish.guildId);
  closure_3 = tmp6;
  obj = react;
  [failure, c4] = _slicedToArray(react.useState(null), 2);
  const items = [, , , ];
  ({ name: arr[0], identity } = tmp6);
  let iconURL;
  const useEffect = react.useEffect;
  const tmp7 = _slicedToArray(react.useState(null), 2);
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items[1] = iconURL;
  const identity2 = tmp6.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items[2] = description;
  let value;
  if (tmp6.remix != null) {
    value = iter.value;
  }
  items[3] = value;
  const effect = useEffect(() => {
    _undefined(null);
  }, items);
  tmp(entryPoint[14])(() => true, tmp6.saving);
  react = obj.useRef(false);
  const context = obj.useContext(tmp(tmp2[15]));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp15 = null == transitionState;
  if (!tmp15) {
    tmp15 = "visible" === transitionState;
  }
  current = tmp15;
  closure_7 = obj.useRef(tmp15);
  const items1 = [tmp15];
  const layoutEffect = obj.useLayoutEffect(() => {
    closure_7.current = current;
    return () => {
      closure_1_7.current = false;
    };
  }, items1);
  if (failure == null) {
    failure = publish.failure;
  }
  const reason = tmp6.reason;
  const intl = project(tmp2[19]).intl;
  const string = intl.string;
  if ("adds_surfaces" === reason) {
    NEPcoi = tmp(tmp2[20]).wnZ4yU;
  } else {
    NEPcoi = tmp(tmp2[20]).NEPcoi;
  }
  let obj2 = { startExpanded: tmp6.editable, keyboardShouldPersistTaps: "handled", dismissAccessibilityLabel: string(NEPcoi), footer: tmp20(tmp21, obj3), children: tmp19(tmp21, obj8) };
  obj3 = { style: tmp4Result.footer, ref, onLayout, children: items2 };
  let tmp19Result = null;
  string(NEPcoi);
  const ActionSheet = tmp17(tmp2[21]).ActionSheet;
  if (null != failure) {
    let obj4 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", style: tmp4Result.footerError, children: failure };
    tmp19Result = tmp19(tmp17(tmp2[22]).Text, obj4);
  }
  items2 = [tmp19Result, ];
  let obj5 = { bottom: true, style: tmp4Result.footerBody, children: items3 };
  let tmp19Result2 = null;
  const SafeAreaPaddingView = tmp17(tmp2[23]).SafeAreaPaddingView;
  if (null != tmp6.destination) {
    let obj6 = { destination: tmp6.destination };
    tmp19Result2 = tmp19(PublishDestination, obj6);
  }
  items3 = [tmp19Result2, ];
  let obj7 = {
    variant: "primary",
    size: "md",
    text: publish.label,
    disabled,
    loading: tmp6.saving,
    onPress: function handlePublish() {
      return obj(...arguments);
    }
  };
  disabled = publish.disabled;
  const Button = tmp17(tmp2[24]).Button;
  if (!disabled) {
    disabled = null != tmp6.nameError;
  }
  if (!disabled) {
    let placement = tmp6.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    disabled = true === blocked;
  }
  items3[1] = saveEdits(Button, obj7);
  items2[1] = obj(SafeAreaPaddingView, obj5);
  obj8 = { style: tmp4Result.content, children: tmp19(tmp(tmp2[25]), obj9) };
  obj9 = {
    review: tmp6,
    onConjureIcon: function handleConjureIcon() {
      return obj(...arguments);
    }
  };
  return saveEdits(ActionSheet, obj2);
}
function PublishDestination(destination) {
  let intl2;
  let items;
  let items1;
  let name;
  let tmp10;
  let tmp11;
  let tmp8;
  destination = destination.destination;
  const tmp = closure_11();
  if ("server" === destination.type) {
    name = destination.guild.name;
  } else {
    const intl = intl3.intl;
    name = intl.string(_modDef4345["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: items };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    const tmp15 = GuildIconDefault;
    tmp11 = metroImportAll(tmp15, obj2);
    tmp8 = require;
    tmp10 = metroImportAll;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    const Avatar = native.Avatar;
    tmp10 = metroImportAll;
    tmp11 = metroImportAll(Avatar, obj3);
  }
  items = [tmp11, ];
  const obj4 = { style: tmp.destinationText, children: items1 };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: intl2.string(_modDef4345.XHjO6t) };
  const Text = tmp8(5725).Text;
  intl2 = tmp8(1113).intl;
  items1 = [tmp10(Text, obj5), tmp10(tmp8(5725).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name })];
  items[1] = React4(View, obj4);
  return React4(View, obj);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = { content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE }, footerError: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 }, footerBody: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12 });
  return obj;
});
createStyles = createStyles_mod;
let obj = { destination: obj2, destinationText: obj3 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexShrink: 1, gap: nativeDefault.space.PX_4 / 2 };
let closure_11 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishSheet.tsx");

export default function ConjurePublishSheet(projectId) {
  let closure_1;
  let entryPoint;
  let publishOptions;
  projectId = projectId.projectId;
  ({ publishOptions, entryPoint } = projectId);
  let tmp = useConjurePublishActionDefault(projectId, publishOptions);
  let obj = projectId(504);
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  importDefault = tmp3;
  const items2 = [tmp3];
  const effect = react.useEffect(() => {
    const tmp = closure_1;
    if (tmp) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
    }
  }, items2);
  let tmp5 = null;
  if (null != tmp) {
    tmp5 = null;
    if (null != stateFromStores) {
      const obj2 = { project: stateFromStores, publish: tmp, entryPoint };
      tmp5 = closure_8(PublishSheetBody, obj2);
    }
  }
  return tmp5;
};
