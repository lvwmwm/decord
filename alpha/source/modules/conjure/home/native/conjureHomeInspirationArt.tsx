// Module ID: 19630
// Function ID: 19631
// Name: conjureHomeInspirationArt
// Dependencies: [19631, 19632, 19633, 19634, 19635, 19636, 19637, 19638, 2, 19639]
// Exports: conjureHomeCarouselEntries

// Module 19630 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19631 */;
import AssetRegistry2 from "AssetRegistry" /* 19632 */;
import AssetRegistry3 from "AssetRegistry" /* 19633 */;
import AssetRegistry4 from "AssetRegistry" /* 19634 */;
import AssetRegistry5 from "AssetRegistry" /* 19635 */;
import AssetRegistry6 from "AssetRegistry" /* 19636 */;
import AssetRegistry7 from "AssetRegistry" /* 19637 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19638 */;
import AssetRegistry8 from "AssetRegistry" /* 19639 */;
import size from "module_2" /* 2 */;

let obj = { "server-calendar": AssetRegistry, "cowboy-chat-bot": AssetRegistry2, "library-voice-channel": AssetRegistry3, "flappy-discord": AssetRegistry4, "no-yelling": AssetRegistry5, "what-should-we-play": AssetRegistry6, "kd-tracker": AssetRegistry7 };
let result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeInspirationArt.tsx");

export default obj;
export const CONJURE_HOME_INSPIRATION_BACKDROP = AssetRegistry8;
export function conjureHomeCarouselEntries() {
  obj = conjureHomeInspirationEntries;
  const result = obj.conjureHomeInspirationEntries();
  return result.filter((item) => null != obj[item.id]);
}
