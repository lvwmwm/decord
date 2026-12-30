// Module ID: 19910
// Function ID: 19911
// Name: conjureHomeInspirationArt
// Dependencies: [19911, 19912, 19913, 19914, 19915, 19916, 19917, 19918, 2, 19919]
// Exports: conjureHomeCarouselEntries

// Module 19910 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19911 */;
import AssetRegistry2 from "AssetRegistry" /* 19912 */;
import AssetRegistry3 from "AssetRegistry" /* 19913 */;
import AssetRegistry4 from "AssetRegistry" /* 19914 */;
import AssetRegistry5 from "AssetRegistry" /* 19915 */;
import AssetRegistry6 from "AssetRegistry" /* 19916 */;
import AssetRegistry7 from "AssetRegistry" /* 19917 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19918 */;
import AssetRegistry8 from "AssetRegistry" /* 19919 */;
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
