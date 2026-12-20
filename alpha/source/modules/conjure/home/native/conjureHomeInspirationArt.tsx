// Module ID: 19704
// Function ID: 19705
// Name: conjureHomeInspirationArt
// Dependencies: [19705, 19706, 19707, 19708, 19709, 19710, 19711, 19712, 2, 19713]
// Exports: conjureHomeCarouselEntries

// Module 19704 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19705 */;
import AssetRegistry2 from "AssetRegistry" /* 19706 */;
import AssetRegistry3 from "AssetRegistry" /* 19707 */;
import AssetRegistry4 from "AssetRegistry" /* 19708 */;
import AssetRegistry5 from "AssetRegistry" /* 19709 */;
import AssetRegistry6 from "AssetRegistry" /* 19710 */;
import AssetRegistry7 from "AssetRegistry" /* 19711 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19712 */;
import AssetRegistry8 from "AssetRegistry" /* 19713 */;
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
