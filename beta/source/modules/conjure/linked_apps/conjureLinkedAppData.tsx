// Module ID: 11297
// Function ID: 11298
// Name: conjureLinkedAppData
// Dependencies: [4497, 1114, 2]
// Exports: linkedAppCallerSides, linkedAppDataSummary, linkedAppHeaderAria, linkedAppPurpose, linkedAppSettings, linkedAppTargetSides

// Module 11297 (conjureLinkedAppData)
import intl6 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import size from "module_2" /* 2 */;

let obj = { live: _modDef4497["PeX+1n"], preview: _modDef4497["Gtd/KL"] };
let obj2 = { gets: _modDef4497.aiHmSc, sends: _modDef4497.i1D8eM, both: _modDef4497.QEIP5j };
const result = size.fileFinishedImporting("modules/conjure/linked_apps/conjureLinkedAppData.tsx");

export function linkedAppCallerSides(caller, callerHasPreview) {
  const live_unavailable_reason = callerHasPreview.live_unavailable_reason;
  let tmp = typeof live_unavailable_reason === "string";
  obj = { caller: caller.names[callerHasPreview.project_id], target: caller.name, targetLive: caller.live, targetHasPreview: caller.hasPreview, callerHasPreview: callerHasPreview.has_preview, callerHostedExternally: true === callerHasPreview.live_hosted_externally };
  if (typeof live_unavailable_reason === "string") {
    tmp = { callerLiveUnavailableReason: callerHasPreview.live_unavailable_reason };
    obj2 = { callerLiveUnavailableReason: callerHasPreview.live_unavailable_reason };
  }
  const merged = Object.assign(tmp);
  return obj;
}
export function linkedAppTargetSides(caller, live) {
  return { caller: caller.name, target: caller.names[live.project_id], targetLive: live.live, targetHasPreview: live.has_preview, callerHasPreview: caller.hasPreview, callerHostedExternally: false };
}
export function linkedAppSettings(sides, build) {
  let intl2;
  let intl3;
  let intl5;
  let obj5;
  let str4;
  if (sides.targetHasPreview) {
    let tmp6;
    obj = { caller: null, target: null };
    ({ caller: obj.caller, target: obj.target } = sides);
    let str = "published";
    let str2 = "published";
    if (sides.callerHasPreview) {
      str2 = "auto";
    }
    if ("preview" === build) {
      obj2 = { testDataToggle: null, legacyLiveUsesPreview: true, fixLiveBuild: str2, note: intl5.formatToPlainString(_modDef4497["U+jxta"], obj) };
      intl5 = intl6.intl;
      tmp6 = obj2;
    } else {
      const obj3 = { testDataToggle: null, legacyLiveUsesPreview: false, fixLiveBuild: null, note: null };
      if (sides.targetLive) {
        let tmp7 = null;
        if (sides.callerHasPreview) {
          const obj4 = {
            label: intl2.string(_modDef4497["5mm4Eu"]),
            description: intl3.formatToPlainString(_modDef4497["7PCPT1"], obj5),
            checked: "preview" === str4,
            buildFor(arg0) {
                      let str = "published";
                      const tmp = arg0;
                      if (tmp) {
                        str = "auto";
                      }
                      return str;
                    }
          };
          intl2 = intl6.intl;
          intl3 = intl6.intl;
          str4 = "preview";
          obj5 = { target: sides.target };
          if ("published" === build) {
            str4 = "live";
          }
          tmp7 = obj4;
        }
        obj3.testDataToggle = tmp7;
        obj3.fixLiveBuild = str2;
        let formatToPlainStringResult = null;
        if (!sides.callerHasPreview) {
          const intl4 = intl6.intl;
          const obj6 = { target: sides.target };
          formatToPlainStringResult = intl4.formatToPlainString(_modDef4497.QhPlAe, obj6);
        }
        obj3.note = formatToPlainStringResult;
        tmp6 = obj3;
      } else {
        obj3.fixLiveBuild = str2;
        const intl = intl6.intl;
        const obj7 = { target: sides.target };
        obj3.note = intl.formatToPlainString(_modDef4497.LDcVj4, obj7);
        tmp6 = obj3;
      }
    }
    return tmp6;
  } else {
    let tmp = null;
    return null;
  }
}
export function linkedAppDataSummary(sides, build) {
  let intl2;
  let intl3;
  let intl4;
  let str6;
  let tmp9;
  if (sides.targetHasPreview) {
    let formatToPlainStringResult;
    const callerHasPreview = sides.callerHasPreview;
    const intl = intl6.intl;
    const formatToPlainString = intl.formatToPlainString;
    const tmp6 = _modDef4497;
    if (callerHasPreview) {
      let str5 = "preview";
      const MZuPO3 = tmp6.MZuPO3;
      if ("published" === build) {
        str5 = "live";
      }
      obj2 = { preview: intl3.string(obj[str5]), live: intl4.string(tmp9[str6]) };
      intl3 = tmp3(1114).intl;
      str6 = "live";
      tmp9 = obj;
      if ("preview" === build) {
        str6 = "preview";
      }
      intl4 = tmp3(1114).intl;
      formatToPlainStringResult = formatToPlainString(MZuPO3, obj2);
    } else {
      let str = "live";
      const Tt5ih9 = tmp6.Tt5ih9;
      if ("preview" === build) {
        str = "preview";
      }
      obj = { live: intl2.string(obj[str]) };
      intl2 = tmp3(1114).intl;
      formatToPlainStringResult = formatToPlainString(Tt5ih9, obj);
    }
    return formatToPlainStringResult;
  } else {
    return null;
  }
}
export function linkedAppPurpose(link_purpose) {
  let str;
  if (link_purpose != null) {
    str = link_purpose.trim();
  }
  if (str == null) {
    str = "";
  }
  let sum = null;
  if ("" !== str) {
    const charAtResult = str.charAt(0);
    const toLocaleUpperCaseResult = charAtResult.toLocaleUpperCase();
    sum = toLocaleUpperCaseResult + str.slice(1);
  }
  return sum;
}
export function linkedAppHeaderAria(caller, flow) {
  let tkCyiM;
  const intl = intl6.intl;
  const formatToPlainString = intl.formatToPlainString;
  if (null == flow) {
    tkCyiM = _modDef4497.tkCyiM;
  } else {
    tkCyiM = obj2[flow];
  }
  obj = { caller: caller.caller, target: caller.target };
  return formatToPlainString(tkCyiM, obj);
}
