// Module ID: 19481
// Function ID: 19482
// Name: conjureHomeInspirationArt
// Dependencies: [19482, 19483, 19484, 19485, 19486, 19487, 19488, 19489, 2, 19490]
// Exports: conjureHomeCarouselEntries

// Module 19481 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19482 */;
import AssetRegistry2 from "AssetRegistry" /* 19483 */;
import AssetRegistry3 from "AssetRegistry" /* 19484 */;
import AssetRegistry4 from "AssetRegistry" /* 19485 */;
import AssetRegistry5 from "AssetRegistry" /* 19486 */;
import AssetRegistry6 from "AssetRegistry" /* 19487 */;
import AssetRegistry7 from "AssetRegistry" /* 19488 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19489 */;
import AssetRegistry8 from "AssetRegistry" /* 19490 */;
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
