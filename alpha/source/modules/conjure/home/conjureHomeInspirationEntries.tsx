// Module ID: 19753
// Function ID: 19754
// Name: conjureHomeInspirationEntries
// Dependencies: [1114, 4462, 2]
// Exports: conjureHomeCategoryLabel, conjureHomeInspirationEntries

// Module 19753 (conjureHomeInspirationEntries)
import intl34 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/home/conjureHomeInspirationEntries.tsx");

export function conjureHomeCategoryLabel(category) {
  if ("games" === category) {
    const intl6 = intl34.intl;
    return intl6.string(_modDef4462["JU01/4"]);
  } else if ("apps" === category) {
    const intl5 = intl34.intl;
    return intl5.string(_modDef4462["bvcT/Q"]);
  } else if ("profile_widget" === category) {
    const intl4 = intl34.intl;
    return intl4.string(_modDef4462.GUb2zA);
  } else if ("overlay_widget" === category) {
    const intl3 = intl34.intl;
    return intl3.string(_modDef4462.uVOH1p);
  } else if ("automod" === category) {
    const intl2 = intl34.intl;
    return intl2.string(_modDef4462["+EKk4D"]);
  } else if ("chat_bot" === category) {
    const intl = intl34.intl;
    return intl.string(_modDef4462.KBHZfO);
  }
}
export const CONJURE_FEATURED_PROJECT_COUNT = 6;
export function conjureHomeInspirationEntries() {
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl21;
  let intl22;
  let intl23;
  let intl24;
  let intl25;
  let intl26;
  let intl27;
  let intl28;
  let intl29;
  let intl3;
  let intl30;
  let intl31;
  let intl32;
  let intl33;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  const obj = { id: "server-calendar", category: "apps", shortPrompt: intl.string(_modDef4462.qbaf5O), fullPrompt: intl2.string(_modDef4462.vo1ZBs), name: intl3.string(_modDef4462.Zx7B6B), authorAvatarSeed: "1" };
  intl = intl34.intl;
  intl2 = intl34.intl;
  intl3 = intl34.intl;
  const items = [obj, , , , , , , , , , ];
  const obj2 = { id: "cowboy-chat-bot", category: "chat_bot", shortPrompt: intl4.string(_modDef4462.i0y7Ld), fullPrompt: intl5.string(_modDef4462.Hddwvt), name: intl6.string(_modDef4462.dLyihE), authorAvatarSeed: "2" };
  intl4 = intl34.intl;
  intl5 = intl34.intl;
  intl6 = intl34.intl;
  items[1] = obj2;
  const obj3 = { id: "library-voice-channel", category: "games", shortPrompt: intl7.string(_modDef4462.vYjIS6), fullPrompt: intl8.string(_modDef4462["4pASEG"]), name: intl9.string(_modDef4462.e8Jbz3), authorAvatarSeed: "3" };
  intl7 = intl34.intl;
  intl8 = intl34.intl;
  intl9 = intl34.intl;
  items[2] = obj3;
  const obj4 = { id: "flappy-discord", category: "games", shortPrompt: intl10.string(_modDef4462.gtX7tS), fullPrompt: intl11.string(_modDef4462["Sfa50+"]), name: intl12.string(_modDef4462.Tbag5k), authorAvatarSeed: "4" };
  intl10 = intl34.intl;
  intl11 = intl34.intl;
  intl12 = intl34.intl;
  items[3] = obj4;
  const obj5 = { id: "no-yelling", category: "automod", shortPrompt: intl13.string(_modDef4462.H8fuGK), fullPrompt: intl14.string(_modDef4462.XuiHpi), name: intl15.string(_modDef4462["5XJ55E"]), authorAvatarSeed: "5" };
  intl13 = intl34.intl;
  intl14 = intl34.intl;
  intl15 = intl34.intl;
  items[4] = obj5;
  const obj6 = { id: "what-should-we-play", category: "apps", shortPrompt: intl16.string(_modDef4462.tZv5cM), fullPrompt: intl17.string(_modDef4462.qd87yI), name: intl18.string(_modDef4462["7KvZ91"]), authorAvatarSeed: "6" };
  intl16 = intl34.intl;
  intl17 = intl34.intl;
  intl18 = intl34.intl;
  items[5] = obj6;
  const obj7 = { id: "squad-finder", category: "apps", shortPrompt: intl19.string(_modDef4462["Y/453A"]), fullPrompt: intl20.string(_modDef4462.nHQ0Ve), name: intl21.string(_modDef4462["L+nlQC"]), authorAvatarSeed: "1" };
  intl19 = intl34.intl;
  intl20 = intl34.intl;
  intl21 = intl34.intl;
  items[6] = obj7;
  const obj8 = { id: "quote-bot", category: "chat_bot", shortPrompt: intl22.string(_modDef4462["7Bmvti"]), fullPrompt: intl23.string(_modDef4462.gVkSzs), name: intl24.string(_modDef4462["62+EII"]), authorAvatarSeed: "2" };
  intl22 = intl34.intl;
  intl23 = intl34.intl;
  intl24 = intl34.intl;
  items[7] = obj8;
  const obj9 = { id: "link-guard", category: "automod", shortPrompt: intl25.string(_modDef4462.Nj8nah), fullPrompt: intl26.string(_modDef4462.vMA5Ft), name: intl27.string(_modDef4462["M+358g"]), authorAvatarSeed: "3" };
  intl25 = intl34.intl;
  intl26 = intl34.intl;
  intl27 = intl34.intl;
  items[8] = obj9;
  const obj10 = { id: "game-shelf", category: "profile_widget", shortPrompt: intl28.string(_modDef4462.a7XuBF), fullPrompt: intl29.string(_modDef4462.XjxQh4), name: intl30.string(_modDef4462["9hOKkm"]), authorAvatarSeed: "4" };
  intl28 = intl34.intl;
  intl29 = intl34.intl;
  intl30 = intl34.intl;
  items[9] = obj10;
  const obj11 = { id: "kd-tracker", category: "overlay_widget", shortPrompt: intl31.string(_modDef4462.tqEROk), fullPrompt: intl32.string(_modDef4462.yym7Yj), name: intl33.string(_modDef4462.vRpB6m), authorAvatarSeed: "7" };
  intl31 = intl34.intl;
  intl32 = intl34.intl;
  intl33 = intl34.intl;
  items[10] = obj11;
  return items;
}
