// Module ID: 19823
// Function ID: 19824
// Name: conjureHomeInspirationArt
// Dependencies: [19824, 19825, 19826, 19827, 19828, 19829, 19830, 19831, 2, 19832]
// Exports: conjureHomeCarouselEntries

// Module 19823 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19824 */;
import AssetRegistry2 from "AssetRegistry" /* 19825 */;
import AssetRegistry3 from "AssetRegistry" /* 19826 */;
import AssetRegistry4 from "AssetRegistry" /* 19827 */;
import AssetRegistry5 from "AssetRegistry" /* 19828 */;
import AssetRegistry6 from "AssetRegistry" /* 19829 */;
import AssetRegistry7 from "AssetRegistry" /* 19830 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19831 */;
import AssetRegistry8 from "AssetRegistry" /* 19832 */;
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
