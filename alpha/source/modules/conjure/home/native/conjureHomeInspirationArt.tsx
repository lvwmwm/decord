// Module ID: 19839
// Function ID: 19840
// Name: conjureHomeInspirationArt
// Dependencies: [19840, 19841, 19842, 19843, 19844, 19845, 19846, 19847, 2, 19848]
// Exports: conjureHomeCarouselEntries

// Module 19839 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19840 */;
import AssetRegistry2 from "AssetRegistry" /* 19841 */;
import AssetRegistry3 from "AssetRegistry" /* 19842 */;
import AssetRegistry4 from "AssetRegistry" /* 19843 */;
import AssetRegistry5 from "AssetRegistry" /* 19844 */;
import AssetRegistry6 from "AssetRegistry" /* 19845 */;
import AssetRegistry7 from "AssetRegistry" /* 19846 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19847 */;
import AssetRegistry8 from "AssetRegistry" /* 19848 */;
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
