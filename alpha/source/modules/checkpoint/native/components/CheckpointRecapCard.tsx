// Module ID: 13068
// Function ID: 13069
// Name: CheckpointRecapCard
// Dependencies: [19, 17, 21, 575, 12791, 12793, 12825, 6268, 6610, 1660, 12786, 12794, 2]
// Exports: default

// Module 13068 (CheckpointRecapCard)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import CheckpointCharacterAccessibilityUtils from "CheckpointCharacterAccessibilityUtils" /* 6610 */;
import useCheckpointCharacterImagesDefault from "useCheckpointCharacterImages" /* 12791 */;
import useCheckpointCompositeRevealStyleDefault from "useCheckpointCompositeRevealStyle" /* 12793 */;
import CheckpointStepHeaderRefContextDefault from "CheckpointStepHeaderRefContext" /* 12825 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const _modDef1660 = tmp(1660);
const CheckpointCardFrameDefault = tmp(12786);
const CheckpointShareCardYearDefault = tmp(12794);
let View = react_native.View;
const jsx = Fragment.jsx;
const rect = { size: 240, top: nativeDefault.space.PX_16, left: -20 };
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointRecapCard.tsx");

export default function CheckpointRecapCard(character) {
  let maxHeight;
  let maxScale;
  let obj8;
  character = character.character;
  ({ maxHeight, maxScale } = character);
  if (maxScale === undefined) {
    maxScale = 1;
  }
  let flag = character.isStepFocusTarget;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = importDefault;
  const tmp3 = useCheckpointCharacterImagesDefault(character, 240);
  let obj = react;
  let bound = maxScale;
  const tmp4 = useCheckpointCompositeRevealStyleDefault(tmp3);
  const context = react.useContext(CheckpointStepHeaderRefContextDefault);
  if (null != maxHeight) {
    const _Math = Math;
    const _Math2 = Math;
    bound = Math.min(Math.max(maxHeight / 268, 0.75), maxScale);
  }
  const obj2 = character(6268);
  const characterCardColorPalette = obj2.getCharacterCardColorPalette(character);
  const items = [character];
  const obj3 = character(6268);
  const primaryBackgroundColor = obj3.getCardColors(characterCardColorPalette).primaryBackgroundColor;
  const memo = obj.useMemo(() => {
    let checkpointCharacterAccessibilityLabel = null;
    if (null != character) {
      const obj = CheckpointCharacterAccessibilityUtils;
      checkpointCharacterAccessibilityLabel = obj.getCheckpointCharacterAccessibilityLabel(tmp);
    }
    return checkpointCharacterAccessibilityLabel;
  }, items);
  View = _modDef1660.View;
  ({ path: character(12794).YEAR_PATH, x: 200 - character(12794).YEAR_WIDTH, color: primaryBackgroundColor });
  CheckpointCardFrameDefault;
  CheckpointShareCardYearDefault;
  const tmp13 = <View style={tmp4}>{null}</View>;
  const tmp10 = jsx;
  const tmp14 = View;
  if (null == memo) {
    obj8 = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: tmp13 };
    const obj7 = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: tmp13 };
  } else {
    let tmp15;
    if (flag) {
      tmp15 = context;
    }
    obj8 = { ref: tmp15, accessible: true, accessibilityRole: "image", accessibilityLabel: memo, children: tmp13 };
  }
  return tmp10(tmp14, obj8);
};
export const CARD_WIDTH = 200;
export const CARD_HEIGHT = 268;
