// Module ID: 12208
// Function ID: 12209
// Name: AcceptStep
// Dependencies: [5, 32, 19, 17, 11451, 12202, 21, 5186, 575, 12199, 12200, 1266, 1505, 6827, 12019, 12209, 12217, 5898, 1113, 7982, 7984, 5706, 12204, 5707, 2678, 12219, 2680, 12220, 12207, 6037, 5721, 2]
// Exports: AcceptStep

// Module 12208 (AcceptStep)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import GameOrganizationJoinModalConstants from "GameOrganizationJoinModalConstants" /* 12202 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11451 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let c5, c6, id, navigation;

let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let obj2;
let unpackModuleId;
let react = react_mod;
const View = react_native.View;
({ GameOrganizationInviteJoinImpressionSteps: metroImportDefault, GameOrganizationCharacterMode: metroImportAll, GameOrganizationInviteAcceptStatus: c9 } = GameOrganizationInviteConstants);
const onPress = GameOrganizationJoinModalConstants.closeGameOrganizationJoinModal;
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let obj = { text: { textAlign: "center" }, buttonGroup: { paddingVertical: 0 }, divider: obj2 };
obj2 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_14 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/steps/AcceptStep.tsx");

export function AcceptStep(code) {
  let ButtonGroup;
  let WmxMAI;
  let closure_5;
  let first;
  let formatToPlainString;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj10;
  let obj18;
  code = code.code;
  let character = code.character;
  navigation = undefined;
  let closure_3;
  let disabled;
  react = undefined;
  let obj = function _handleAcceptInvite() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let intl;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        let c4;
        try {
          let closure_2;
          let joinStatus;
          let obj7;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp;
              character = undefined;
              joinStatus = undefined;
              obj7 = undefined;
              closure_2_5(true);
              c4 = 2;
              id = undefined;
              const acceptGameOrganizationInvite = joinStatus(closure_2[14]).acceptGameOrganizationInvite;
              const tmp54 = joinStatus(closure_2[14]);
              const tmp55 = code;
              if (id != null) {
                id = id.id;
              }
              c5 = 3;
              c6 = 1;
              const obj4 = { value: acceptGameOrganizationInvite(tmp55, id), done: false };
              return obj4;
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_130_5(false);
            throw closure_3;
          } else {
            if (2 === c5) {
              c4 = 1;
              const obj5 = { text: intl.string(character(closure_2[18]).t.fEptJP) };
              const open = joinStatus(closure_2[17]).open;
              const tmp37 = joinStatus(closure_2[17]);
              intl = character(closure_2[18]).intl;
              open("GAME_ORGANIZATION_INVITE_ACCEPT_ERROR", obj5);
            } else {
              if (3 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_5(false);
                  c6 = 3;
                  const obj6 = { value, done: true };
                  return obj6;
                } else {
                  character = value;
                  joinStatus = character.game_organization_join_status;
                  obj7 = { joinStatus, failureReason: character.game_organization_join_failure_reason, guildJoinStatus: character.guild_join_status, character };
                  character = closure_130_1;
                  if (closure_130_1 == null) {
                    character = null;
                  }
                  if (joinStatus === constants.JOINED) {
                    closure_1_10();
                    joinStatus(closure_2[15])(closure_130_0, obj7);
                  } else {
                    c5 = 4;
                    c6 = 1;
                    const obj8 = { value: joinStatus(closure_2[16])(closure_130_0, obj7), done: false };
                    return obj8;
                  }
                }
              } else if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_130_5(false);
                c6 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_1_10();
              }
              c4 = 1;
            }
            c4 = 0;
            closure_130_5(false);
            c6 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp57) {
          closure_3 = tmp57;
          if (0 === c4) {
            c6 = 3;
            throw tmp57;
          } else if (1 === tmp59) {
            c5 = 1;
          } else {
            c5 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let tmp = closure_14();
  const tmp3 = navigation;
  const tmp4 = character(navigation[9])(code);
  obj = { invite: tmp4, step: constants.ACCEPT, type: code(navigation[11]).ImpressionTypes.MODAL };
  const tmp5 = character(navigation[10]);
  tmp5(obj);
  let obj2 = code(navigation[12]);
  navigation = obj2.useNavigation();
  let characterMode;
  if (tmp4 != null) {
    characterMode = tmp4.characterMode;
  }
  closure_3 = tmp10;
  const tmp11 = disabled(react.useState(false), 2);
  disabled = tmp11[0];
  react = tmp11[1];
  const items = [navigation, disabled, tmp10];
  const layoutEffect = react.useLayoutEffect(() => {
    obj = code(navigation[13]);
    if (closure_3) {
      let headerCloseButton = obj.getHeaderCloseButton(() => {
        const tmp = first;
        if (!tmp) {
          onPress();
        }
      });
    } else {
      let tmp = first;
      headerCloseButton = obj.getHeaderBackButton(undefined, first);
    }
    const obj2 = {
      headerLeft(arg0) {
        obj = { disabled };
        const merged = Object.assign(arg0);
        return headerCloseButton(obj);
      },
      gestureEnabled: !first
    };
    navigation.setOptions(obj2);
  }, items);
  if (null == tmp4) {
    return null;
  } else {
    const displayNoun = tmp4.displayNoun;
    const linkedGuild = tmp4.linkedGuild;
    const ModalScreen = tmp6(tmp3[19]).ModalScreen;
    const ModalContent = tmp6(tmp3[20]).ModalContent;
    let obj3 = { spacing: tmp2(tmp3[8]).space.PX_32, children: items2 };
    const Stack4 = tmp6(tmp3[21]).Stack;
    let tmp19Result = tmp10;
    if (tmp19Result) {
      let obj4 = { children: items1 };
      let obj5 = { invite: tmp4 };
      items1 = [tmp20(tmp2(tmp3[22]), obj5), ];
      let obj6 = { style: tmp.divider };
      items1[1] = closure_11(obj, obj6);
      tmp19Result = tmp19(closure_12, obj4);
    }
    items2 = [tmp19Result, ];
    let obj7 = { spacing: tmp2(tmp3[8]).space.PX_48, children: items4 };
    const Stack = tmp6(tmp3[21]).Stack;
    let obj8 = { spacing: tmp2(tmp3[8]).space.PX_24, children: items3 };
    const Stack2 = tmp6(tmp3[21]).Stack;
    const obj9 = { variant: "body-md/normal", color: "text-subtle", style: tmp.text, children: formatToPlainString(WmxMAI, obj10) };
    const Text = tmp6(tmp3[23]).Text;
    let intl = tmp6(tmp3[18]).intl;
    formatToPlainString = intl.formatToPlainString;
    let str = displayNoun;
    WmxMAI = tmp2(tmp3[24]).WmxMAI;
    if (displayNoun == null) {
      str = "other";
    }
    obj10 = { displayNoun: str };
    items3 = [tmp20(Text, obj9), ];
    const obj11 = { linkedGuild };
    items3[1] = closure_11(character(tmp3[25]), obj11);
    items4 = [tmp19(Stack2, obj8), ];
    const obj12 = { spacing: character(tmp3[8]).space.PX_24, children: items5 };
    const Stack3 = tmp6(tmp3[21]).Stack;
    let tmp20Result = !tmp10;
    if (tmp20Result) {
      const obj13 = { variant: "heading-lg/semibold", children: intl2.string(character(tmp3[26]).Tt5YbA) };
      const Text2 = tmp6(tmp3[23]).Text;
      intl2 = tmp6(tmp3[18]).intl;
      tmp20Result = tmp20(Text2, obj13);
    }
    const obj14 = { children: items6 };
    items5 = [tmp20Result, ];
    const obj15 = { children: closure_13(Stack4, obj3) };
    const obj16 = { displayNoun };
    items5[1] = closure_11(character(tmp3[27]), obj16);
    items4[1] = closure_13(Stack3, obj12);
    items2[1] = closure_13(Stack, obj7);
    items6 = [tmp20(ModalContent, obj15), ];
    const obj17 = { children: closure_13(ButtonGroup, obj18) };
    const ModalFooter = tmp6(tmp3[28]).ModalFooter;
    obj18 = { style: tmp.buttonGroup, children: items7 };
    ButtonGroup = tmp6(tmp3[29]).ButtonGroup;
    const obj19 = {
      text: intl3.string(character(tmp3[24]).BaZ6nt),
      size: "lg",
      loading: disabled,
      disabled,
      onPress: function handleAcceptInvite() {
          return obj(...arguments);
        }
    };
    const Button = tmp6(tmp3[30]).Button;
    intl3 = tmp6(tmp3[18]).intl;
    items7 = [tmp20(Button, obj19), ];
    const obj20 = { text: intl4.string(code(tmp3[18]).t["ETE/oC"]), size: "lg", variant: "secondary", onPress, disabled };
    const Button2 = tmp6(tmp3[30]).Button;
    intl4 = tmp6(tmp3[18]).intl;
    items7[1] = closure_11(Button2, obj20);
    items6[1] = closure_11(ModalFooter, obj17);
    return closure_13(ModalScreen, obj14);
  }
}
