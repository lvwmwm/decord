// Module ID: 19490
// Function ID: 19491
// Name: conjureHomeInspirationArt
// Dependencies: [19491, 19492, 19493, 19494, 19495, 19496, 19497, 19498, 2, 19499]
// Exports: conjureHomeCarouselEntries

// Module 19490 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19491 */;
import AssetRegistry2 from "AssetRegistry" /* 19492 */;
import AssetRegistry3 from "AssetRegistry" /* 19493 */;
import AssetRegistry4 from "AssetRegistry" /* 19494 */;
import AssetRegistry5 from "AssetRegistry" /* 19495 */;
import AssetRegistry6 from "AssetRegistry" /* 19496 */;
import AssetRegistry7 from "AssetRegistry" /* 19497 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19498 */;
import AssetRegistry8 from "AssetRegistry" /* 19499 */;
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
