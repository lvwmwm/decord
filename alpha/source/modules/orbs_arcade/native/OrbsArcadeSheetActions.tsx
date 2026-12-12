// Module ID: 17204
// Function ID: 17205
// Name: OrbsArcadeSheetActions
// Dependencies: [19, 21, 5244, 1113, 5671, 17195, 6092, 17205, 17208, 5776, 2]
// Exports: default

// Module 17204 (OrbsArcadeSheetActions)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openOrbsArcadeSheets from "openOrbsArcadeSheets" /* 17195 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ buttonGroup: { paddingVertical: 0 } });
const OrbsArcadeSheetPrimaryAction = { PLAY: "PLAY", CLAIM: "CLAIM" };
let obj2 = { CLOSE: "CLOSE", HOW_TO_PLAY: "HOW_TO_PLAY" };
const result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadeSheetActions.tsx");

export default function OrbsArcadeSheetActions(sheetKey) {
  let _location;
  let direction;
  let game;
  let intl;
  let intl2;
  let items;
  let items1;
  let obj;
  let primaryAction;
  let secondaryAction;
  let style;
  let surface;
  let tmp14;
  let tmp7;
  ({ game, primaryAction } = sheetKey);
  sheetKey = sheetKey.sheetKey;
  if (primaryAction === undefined) {
    primaryAction = obj.PLAY;
  }
  ({ secondaryAction, surface } = sheetKey);
  ({ location: _location, direction, style } = sheetKey);
  const tmp2 = closure_5();
  if (obj2.CLOSE === secondaryAction) {
    obj2 = {
      text: intl2.string(game(surface[3]).t.cpT0Cq),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          return obj.hideActionSheet(sheetKey);
        }
    };
    intl2 = game(surface[3]).intl;
    tmp7 = obj2;
  } else if (tmp3.HOW_TO_PLAY === secondaryAction) {
    let tmp4 = null;
    if (null != game.instructions) {
      tmp4 = null;
      if ("" !== game.instructions) {
        obj = {
          text: intl.string(game(surface[3]).t["uz4M/z"]),
          onPress() {
                  const obj = openOrbsArcadeSheets;
                  return obj.openOrbsArcadeInfoSheet(game.id, surface);
                }
        };
        intl = game(surface[3]).intl;
        tmp4 = obj;
      }
    }
    tmp7 = tmp4;
  }
  const obj3 = { direction, size: "lg", style: items, children: items1 };
  items = [tmp2.buttonGroup, style];
  const ButtonGroup = game(surface[6]).ButtonGroup;
  const tmp10 = closure_4;
  const tmp11 = game;
  if (primaryAction === obj.CLAIM) {
    const obj4 = { game, size: "lg" };
    tmp14 = closure_3(sheetKey(tmp12[7]), obj4);
  } else {
    tmp14 = null;
    if (primaryAction === tmp13.PLAY) {
      const obj5 = { game, size: "lg", location: _location, surface };
      tmp14 = closure_3(sheetKey(tmp12[8]), obj5);
    }
  }
  items1 = [tmp14, ];
  let tmp19 = null;
  if (null != tmp7) {
    const obj11 = { grow: true, size: "lg", variant: "secondary", text: null, onPress: null };
    ({ text: obj6.text, onPress: obj6.onPress } = tmp7);
    tmp19 = closure_3(tmp11(tmp12[9]).Button, obj11);
  }
  items1[1] = tmp19;
  return tmp10(ButtonGroup, obj3);
};
export { OrbsArcadeSheetPrimaryAction };
export const OrbsArcadeSheetSecondaryAction = obj2;
