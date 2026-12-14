// Module ID: 19503
// Function ID: 19504
// Name: conjureHomeInspirationArt
// Dependencies: [19504, 19505, 19506, 19507, 19508, 19509, 19510, 19511, 2, 19512]
// Exports: conjureHomeCarouselEntries

// Module 19503 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19504 */;
import AssetRegistry2 from "AssetRegistry" /* 19505 */;
import AssetRegistry3 from "AssetRegistry" /* 19506 */;
import AssetRegistry4 from "AssetRegistry" /* 19507 */;
import AssetRegistry5 from "AssetRegistry" /* 19508 */;
import AssetRegistry6 from "AssetRegistry" /* 19509 */;
import AssetRegistry7 from "AssetRegistry" /* 19510 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19511 */;
import AssetRegistry8 from "AssetRegistry" /* 19512 */;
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
