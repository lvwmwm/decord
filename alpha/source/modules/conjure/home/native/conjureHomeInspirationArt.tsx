// Module ID: 19702
// Function ID: 19703
// Name: conjureHomeInspirationArt
// Dependencies: [19703, 19704, 19705, 19706, 19707, 19708, 19709, 19710, 2, 19711]
// Exports: conjureHomeCarouselEntries

// Module 19702 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19703 */;
import AssetRegistry2 from "AssetRegistry" /* 19704 */;
import AssetRegistry3 from "AssetRegistry" /* 19705 */;
import AssetRegistry4 from "AssetRegistry" /* 19706 */;
import AssetRegistry5 from "AssetRegistry" /* 19707 */;
import AssetRegistry6 from "AssetRegistry" /* 19708 */;
import AssetRegistry7 from "AssetRegistry" /* 19709 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19710 */;
import AssetRegistry8 from "AssetRegistry" /* 19711 */;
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
