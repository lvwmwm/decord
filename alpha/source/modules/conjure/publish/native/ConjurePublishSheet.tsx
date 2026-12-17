// Module ID: 19382
// Function ID: 19383
// Name: ConjurePublishSheet
// Dependencies: [5, 32, 19, 17, 2173, 7939, 5495, 21, 5315, 575, 5755, 19381, 10958, 504, 8963, 7938, 19383, 12569, 5840, 7741, 10960, 6037, 19387, 1114, 4454, 7794, 5846, 7710, 5860, 19388, 6793, 1189, 2]
// Exports: default

// Module 19382 (ConjurePublishSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import GuildIcon from "GuildIcon" /* 6793 */;
import conjureAppInServer from "conjureAppInServer" /* 7938 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10958 */;
import showConjurePublishSheet from "showConjurePublishSheet" /* 19381 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import UserProfileStore from "UserProfileStore" /* 7939 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5495 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

const GuildIconDefault = GuildIcon;
let c1, c2, closure_2, importDefault, text;

let c10;
let obj2;
let obj3;
let unpackModuleId;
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
  let items4;
  let items5;
  let obj11;
  let obj12;
  let obj3;
  let obj6;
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
              const obj3 = text(closure_2[20]);
              text = obj3.conjurePublishSaveErrorMessage(closure_1);
              if (closure_130_7.current) {
                closure_130_4(text);
              } else {
                const obj8 = { text, variant: "critical" };
                const obj4 = closure_1(closure_2[21]);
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
              closure_1_14();
              c1(c2[22])(closure_128_0.id);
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
      let closure_0;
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
              closure_1_14();
              const run = closure_128_1.run;
              obj = tmp(c2[16]);
              run(closure_128_2, obj.conjurePublishReviewRequest(closure_128_3));
            }
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp17) {
          c2 = 3;
          throw tmp17;
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = publish;
  const tmp3 = publish(entryPoint[14])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  const tmp4 = closure_12;
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = tmp4(num);
  obj = project(tmp2[13]);
  const items = [closure_7, saveEdits];
  const items1 = [project, publish.guildId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    obj = conjureAppInServer;
    return obj.readConjureBotInGuild(project, publish.guildId);
  }, items1);
  let obj2 = { placesViewsAsFirstPublish: obj3.conjurePlacesViewsAsFirstPublish(project.install_scope, publish.status, stateFromStores) };
  const guildId = publish.guildId;
  const tmpResult = tmp(entryPoint[16]);
  obj3 = project(tmp2[17]);
  const tmpResultResult = tmpResult(project, guildId, obj2);
  closure_3 = tmpResultResult;
  let obj4 = react;
  [failure, c4] = _slicedToArray(react.useState(null), 2);
  const items2 = [, , , ];
  ({ name: arr3[0], identity } = tmpResultResult);
  let iconURL;
  const useEffect = react.useEffect;
  const tmp10 = _slicedToArray(react.useState(null), 2);
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items2[1] = iconURL;
  const identity2 = tmpResultResult.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items2[2] = description;
  let value;
  if (tmpResultResult.remix != null) {
    value = iter.value;
  }
  items2[3] = value;
  const effect = useEffect(() => {
    _undefined(null);
  }, items2);
  tmp(entryPoint[18])(() => true, tmpResultResult.saving);
  react = obj4.useRef(false);
  const context = obj4.useContext(tmp(tmp2[19]));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp18 = null == transitionState;
  if (!tmp18) {
    tmp18 = "visible" === transitionState;
  }
  current = tmp18;
  closure_7 = obj4.useRef(tmp18);
  const items3 = [tmp18];
  const layoutEffect = obj4.useLayoutEffect(() => {
    closure_7.current = current;
    return () => {
      closure_1_7.current = false;
    };
  }, items3);
  if (failure == null) {
    failure = publish.failure;
  }
  const reason = tmpResultResult.reason;
  const intl = tmp6(tmp2[23]).intl;
  const string = intl.string;
  if ("adds_surfaces" === reason) {
    NEPcoi = tmp(tmp2[24]).wnZ4yU;
  } else {
    NEPcoi = tmp(tmp2[24]).NEPcoi;
  }
  let obj5 = { startExpanded: tmpResultResult.editable, keyboardShouldPersistTaps: "handled", dismissAccessibilityLabel: string(NEPcoi), footer: obj(tmp23, obj6), children: tmp21(tmp23, obj11) };
  obj6 = { style: tmp4Result.footer, ref, onLayout, children: items4 };
  let tmp21Result = null;
  string(NEPcoi);
  const ActionSheet = tmp6(tmp2[25]).ActionSheet;
  if (null != failure) {
    let obj7 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", style: tmp4Result.footerError, children: failure };
    tmp21Result = tmp21(tmp6(tmp2[26]).Text, obj7);
  }
  items4 = [tmp21Result, ];
  let obj8 = { bottom: true, style: tmp4Result.footerBody, children: items5 };
  let tmp21Result2 = null;
  const SafeAreaPaddingView = tmp6(tmp2[27]).SafeAreaPaddingView;
  if (null != tmpResultResult.destination) {
    const obj9 = { destination: tmpResultResult.destination };
    tmp21Result2 = tmp21(PublishDestination, obj9);
  }
  items5 = [tmp21Result2, ];
  const obj10 = {
    variant: "primary",
    size: "md",
    text: publish.label,
    disabled,
    loading: tmpResultResult.saving,
    onPress: function handlePublish() {
      return obj(...arguments);
    }
  };
  disabled = publish.disabled;
  const Button = tmp6(tmp2[28]).Button;
  if (!disabled) {
    disabled = null != tmpResultResult.nameError;
  }
  if (!disabled) {
    const placement = tmpResultResult.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    disabled = true === blocked;
  }
  items5[1] = obj(Button, obj10);
  items4[1] = obj(SafeAreaPaddingView, obj8);
  obj11 = { style: tmp4Result.content, children: obj(tmp(entryPoint[29]), obj12) };
  obj12 = {
    review: tmpResultResult,
    onConjureIcon: function handleConjureIcon() {
      return obj(...arguments);
    }
  };
  return obj(ActionSheet, obj5);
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
  const tmp = closure_13();
  if ("server" === destination.type) {
    name = destination.guild.name;
  } else {
    const intl = intl3.intl;
    name = intl.string(_modDef4454["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: items };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    const tmp15 = GuildIconDefault;
    tmp11 = authStore(tmp15, obj2);
    tmp8 = require;
    tmp10 = authStore;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    const Avatar = native.Avatar;
    tmp10 = authStore;
    tmp11 = authStore(Avatar, obj3);
  }
  items = [tmp11, ];
  const obj4 = { style: tmp.destinationText, children: items1 };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: intl2.string(_modDef4454.XHjO6t) };
  const Text = tmp8(5846).Text;
  intl2 = tmp8(1114).intl;
  items1 = [tmp10(Text, obj5), tmp10(tmp8(5846).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name })];
  items[1] = unpackModuleId(View, obj4);
  return unpackModuleId(View, obj);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let closure_12 = createStyles.createStyles((arg0) => {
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
let closure_13 = createStyles(obj);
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
      tmp5 = closure_10(PublishSheetBody, obj2);
    }
  }
  return tmp5;
};
