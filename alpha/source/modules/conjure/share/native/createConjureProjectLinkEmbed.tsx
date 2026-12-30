// Module ID: 15500
// Function ID: 15501
// Name: createConjureProjectLinkEmbed
// Dependencies: [109, 17, 1071, 13524, 5398, 575, 11326, 5791, 12457, 1114, 4499, 13526, 12459, 12463, 2]
// Exports: default

// Module 15500 (createConjureProjectLinkEmbed)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import conjureDefaultAppIcon2 from "conjureDefaultAppIcon" /* 11326 */;
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 12457 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12459 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12463 */;
import CodedLinksConstants from "CodedLinksConstants" /* 13524 */;
import CodedLinksTypes from "CodedLinksTypes" /* 13526 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_3 = ["creatorColor"];
const processColor = react_native.processColor;
const ThemeTypes = Constants.ThemeTypes;
const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
let createStyles = createStyles_mod;
let obj = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, borderColor: nativeDefault.colors.BORDER_SUBTLE, titleColor: nativeDefault.colors.TEXT_STRONG, creatorColor: nativeDefault.colors.TEXT_DEFAULT, bodyTextColor: nativeDefault.colors.TEXT_SUBTLE, headerColor: nativeDefault.colors.TEXT_MUTED, coverBackgroundColor: nativeDefault.colors.MOBILE_FLOATINGBAR_BACKGROUND_HIGHER, tagBackgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, tagCoverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, tagTextColor: nativeDefault.colors.TEXT_DEFAULT };
let closure_8 = createStyles.createNativeStyleProperties(obj);
createStyles = createStyles_mod;
let obj2 = { overlayTagBackgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX, overlayTagTextColor: nativeDefault.colors.TEXT_SUBTLE };
let closure_9 = createStyles.createNativeStyleProperties(obj2);
const result = size.fileFinishedImporting("modules/conjure/share/native/createConjureProjectLinkEmbed.tsx");

export default function createConjureProjectLinkEmbed(applicationId, ticket, theme, memo2, arg4) {
  let INFO_ONLY;
  let character;
  let color;
  let coverImageURL;
  let creatorAvatarUrl;
  let formatToParts2Result;
  let formatToPartsResult;
  let id;
  let intl;
  let items1;
  let linkColor;
  let linkColor2;
  let name;
  let obj11;
  let obj13;
  let obj8;
  let stringResult;
  let stringResult1;
  let stringResult2;
  let titleColor;
  let tmp36;
  let tmp50;
  let tmp58;
  let tmp63;
  let tmp67Result;
  let tmp68;
  let tmpResult4;
  let tmpResult5;
  const obj = ConjureGuildExperiment;
  if (obj.hasConjureGuildWithoutExposure("createConjureProjectLinkEmbed")) {
    const tmpResult = conjureProjectLinkCard2;
    const conjureProjectLinkCard = tmpResult.readConjureProjectLinkCard(applicationId, ticket, memo2);
    if (null == conjureProjectLinkCard) {
      return null;
    } else {
      const tmp9 = "no_access" === conjureProjectLinkCard.type || "expired" === conjureProjectLinkCard.type;
      const tmp12 = closure_8(theme);
      const creatorColor = tmp12.creatorColor;
      const tmp15 = _objectWithoutProperties(tmp12, closure_3);
      const obj2 = { extendedType: CodedLinkExtendedType.CONJURE_PROJECT_EMBED, type: null, headerText: null, applicationId, embedCanBeTapped: false, remixLabel: null };
      const merged = Object.assign(closure_9(ThemeTypes.DARK));
      const merged1 = Object.assign(tmp15);
      if (tmp9) {
        let mQma36;
        const intl7 = tmp(1114).intl;
        const string2 = intl7.string;
        if ("expired" === conjureProjectLinkCard.type) {
          mQma36 = _modDef4499.wahvH2;
        } else {
          mQma36 = _modDef4499.mQma36;
        }
        const string2Result = string2(mQma36);
        const obj3 = { displayType: CodedLinksTypes.ConjureProjectEmbedDisplayType.NO_ACCESS, title: null, description: null, descriptionExpanded: false, creatorLabel: null, creatorContent: null, creatorNameContent: null, originalCreatorContent: null, originalCreatorAvatarUrl: null, creatorAvatarUrl: null, projectTypes: [], noticeText: string2Result, iconUrl: null, iconFallback: null, coverUrl: null, installLabel: null, accessibilityLabel: string2Result };
        const merged2 = Object.assign(obj2);
        return obj3;
      } else {
        const application = conjureProjectLinkCard.application;
        let iconURL = application.getIconURL(96);
        if (iconURL == null) {
          iconURL = null;
        }
        let str3;
        if (application.description != null) {
          str3 = str2.trim();
        }
        if (str3 == null) {
          str3 = "";
        }
        let tmp25 = null;
        if ("ready" === conjureProjectLinkCard.type) {
          tmp25 = conjureProjectLinkCard;
        }
        let primaryType;
        if (tmp25 != null) {
          primaryType = tmp25.primaryType;
        }
        const items = [];
        if (null != primaryType) {
          const push = items.push;
          const obj4 = { type: tmp25.primaryType, label: tmpResult4.conjureSharedProjectTypeLabel(tmp25.primaryType) };
          tmpResult4 = conjureSharedProjectSurfaces;
          push(obj4);
        }
        let isPersonal;
        if (tmp25 != null) {
          isPersonal = tmp25.isPersonal;
        }
        if (true === isPersonal) {
          const push2 = items.push;
          const obj5 = { type: "personal", label: intl.string(_modDef4499.KxFFKT) };
          intl = tmp(1114).intl;
          push2(obj5);
        }
        let creator;
        if (tmp25 != null) {
          creator = tmp25.creator;
        }
        const obj6 = { displayType: INFO_ONLY, title: application.name, description: tmp36, descriptionExpanded: tmpResult5.isConjureProjectLinkDescriptionExpanded(arg4, applicationId), creatorLabel: stringResult, creatorContent: formatToPartsResult, creatorNameContent: tmp50, originalCreatorContent: formatToParts2Result, originalCreatorAvatarUrl: tmp58, creatorAvatarUrl, projectTypes: items, noticeText: stringResult1, iconUrl: iconURL, iconFallback: tmp63, coverUrl: coverImageURL, installLabel: stringResult2, accessibilityLabel: application.name };
        const merged3 = Object.assign(obj2);
        if (null != tmp25) {
          INFO_ONLY = tmp(13526).ConjureProjectEmbedDisplayType.READY;
        } else {
          INFO_ONLY = tmp(13526).ConjureProjectEmbedDisplayType.INFO_ONLY;
        }
        tmp36 = null;
        if ("" !== str3) {
          tmp36 = str3;
        }
        let creator1;
        tmpResult5 = conjureProjectLinkExpansion;
        if (tmp25 != null) {
          creator1 = tmp25.creator;
        }
        stringResult = null;
        if (null != creator1) {
          const intl2 = tmp(1114).intl;
          const string = intl2.string;
          const tmp41 = _modDef4499;
          stringResult = string(tmp32 ? tmp41.ex1Y03 : tmp41.RfW4Z7);
        }
        let creator2;
        if (tmp25 != null) {
          creator2 = tmp25.creator;
        }
        formatToPartsResult = null;
        if (null != creator2) {
          const intl3 = tmp(1114).intl;
          const formatToParts = intl3.formatToParts;
          const tmp45 = _modDef4499;
          const obj7 = { name: tmp25.creator.name, nameOnClick: obj8 };
          obj8 = { linkColor: titleColor };
          const tmp46 = null != creator && null != tmp25.originalCreator ? tmp45.MSfQaw : tmp45.dMdop9;
          const merged4 = Object.assign(tmp25.creator.onClick);
          titleColor = tmp25.creator.onClick.linkColor;
          if (titleColor == null) {
            titleColor = tmp15.titleColor;
          }
          formatToPartsResult = formatToParts(tmp46, obj7);
        }
        let creator3;
        if (tmp25 != null) {
          creator3 = tmp25.creator;
        }
        tmp50 = null;
        if (null != creator3) {
          const obj9 = { type: "link", content: items1, target: obj11 };
          items1 = [{ type: "text", content: tmp25.creator.name }];
          const obj10 = { type: "text", content: tmp25.creator.name };
          obj11 = { linkColor, medium: null == tmp25.creator.onClick.fontId };
          const merged5 = Object.assign(tmp25.creator.onClick);
          linkColor = tmp25.creator.onClick.linkColor;
          if (linkColor == null) {
            linkColor = creatorColor;
          }
          const items2 = [obj9];
          tmp50 = items2;
        }
        let creator4;
        if (tmp25 != null) {
          creator4 = tmp25.creator;
        }
        formatToParts2Result = null;
        if (null != creator4) {
          formatToParts2Result = null;
          if (null != tmp25.originalCreator) {
            const intl4 = tmp(1114).intl;
            const formatToParts2 = intl4.formatToParts;
            const obj12 = { name: tmp25.originalCreator.name, nameOnClick: obj13 };
            obj13 = { linkColor: linkColor2, medium: null == tmp25.originalCreator.onClick.fontId };
            const UxtZ8A = _modDef4499.UxtZ8A;
            const merged6 = Object.assign(tmp25.originalCreator.onClick);
            linkColor2 = tmp25.originalCreator.onClick.linkColor;
            if (linkColor2 == null) {
              linkColor2 = creatorColor;
            }
            formatToParts2Result = formatToParts2(UxtZ8A, obj12);
          }
        }
        tmp58 = null;
        if (null != creator && null != tmp25.originalCreator) {
          let prop;
          if (tmp25 != null) {
            prop = tmp25.originalCreatorAvatarUrl;
          }
          if (prop == null) {
            prop = null;
          }
          tmp58 = prop;
        }
        creatorAvatarUrl = undefined;
        if (tmp25 != null) {
          creatorAvatarUrl = tmp25.creatorAvatarUrl;
        }
        if (creatorAvatarUrl == null) {
          creatorAvatarUrl = null;
        }
        stringResult1 = null;
        if (null == tmp25) {
          const intl5 = tmp(1114).intl;
          stringResult1 = intl5.string(_modDef4499["2DSRxV"]);
        }
        tmp63 = null;
        if (null == iconURL) {
          ({ id, name } = application);
          const tmpResult6 = conjureDefaultAppIcon2;
          const getConjureDefaultAppIconColors = tmpResult6.getConjureDefaultAppIconColors;
          const conjureDefaultAppIcon = tmpResult6.getConjureDefaultAppIcon(id, name);
          ({ color, character } = conjureDefaultAppIcon);
          const internal = nativeDefault.internal;
          const conjureDefaultAppIconColors = getConjureDefaultAppIconColors(color, internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_BASE_LOWER));
          const foregroundColor = conjureDefaultAppIconColors.foregroundColor;
          const obj14 = { character, backgroundColor: tmp68, foregroundColor: tmp67Result };
          tmp68 = processColor(conjureDefaultAppIconColors.backgroundColor);
          const tmp67 = processColor;
          if (tmp68 == null) {
            tmp68 = null;
          }
          tmp67Result = tmp67(foregroundColor);
          if (tmp67Result == null) {
            tmp67Result = null;
          }
          tmp63 = obj14;
        }
        coverImageURL = application.getCoverImageURL(1024);
        if (coverImageURL == null) {
          coverImageURL = null;
        }
        let canRemix;
        if (tmp25 != null) {
          canRemix = tmp25.canRemix;
        }
        stringResult2 = null;
        if (true === canRemix) {
          const intl6 = tmp(1114).intl;
          stringResult2 = intl6.string(_modDef4499.XWgAfc);
        }
        return obj6;
      }
    }
  } else {
    return null;
  }
};
