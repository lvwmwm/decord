// Module ID: 20180
// Function ID: 20181
// Name: ChannelSetup
// Dependencies: [19, 21, 8568, 20181, 20182, 20183, 5051, 5731, 2]
// Exports: ChannelSetup, getChannelSetupSource, useChannelSetupSource

// Module 20180 (ChannelSetup)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5051 */;
import FastImageDefault from "FastImage" /* 5731 */;
import _mod8568 from "module_8568" /* 8568 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function dark() {
  return require("AssetRegistry");
}
function darker() {
  return require("AssetRegistry");
}
function light() {
  return require("AssetRegistry");
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  const obj = _mod8568;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useChannelSetupSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod8568;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod8568;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
