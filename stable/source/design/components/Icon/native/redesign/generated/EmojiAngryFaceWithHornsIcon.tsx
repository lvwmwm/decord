// Module ID: 17409
// Function ID: 17410
// Name: EmojiAngryFaceWithHornsIcon
// Dependencies: [19, 21, 575, 5905, 17410, 2]
// Exports: EmojiAngryFaceWithHornsIcon

// Module 17409 (EmojiAngryFaceWithHornsIcon)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import BaseIconImage2 from "BaseIconImage" /* 5905 */;
import AssetRegistry from "AssetRegistry" /* 17410 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Icon/native/redesign/generated/EmojiAngryFaceWithHornsIcon.tsx");

export function EmojiAngryFaceWithHornsIcon(color) {
  let INTERACTIVE_ICON_DEFAULT = color.color;
  const style = color.style;
  if (INTERACTIVE_ICON_DEFAULT === undefined) {
    INTERACTIVE_ICON_DEFAULT = nativeDefault.colors.INTERACTIVE_ICON_DEFAULT;
  }
  const merged = Object.assign(color, Object.assign({ style: 0, color: 0 }));
  const BaseIconImage = BaseIconImage2.BaseIconImage;
  const merged1 = Object.assign(merged);
  return <BaseIconImage source={AssetRegistry} color={INTERACTIVE_ICON_DEFAULT} style={style} />;
}
