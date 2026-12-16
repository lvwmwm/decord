// Module ID: 19625
// Function ID: 19626
// Name: conjureHomeInspirationArt
// Dependencies: [19626, 19627, 19628, 19629, 19630, 19631, 19632, 19633, 2, 19634]
// Exports: conjureHomeCarouselEntries

// Module 19625 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19626 */;
import AssetRegistry2 from "AssetRegistry" /* 19627 */;
import AssetRegistry3 from "AssetRegistry" /* 19628 */;
import AssetRegistry4 from "AssetRegistry" /* 19629 */;
import AssetRegistry5 from "AssetRegistry" /* 19630 */;
import AssetRegistry6 from "AssetRegistry" /* 19631 */;
import AssetRegistry7 from "AssetRegistry" /* 19632 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19633 */;
import AssetRegistry8 from "AssetRegistry" /* 19634 */;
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
