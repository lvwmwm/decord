// Module ID: 1800
// Function ID: 1801
// Dependencies: [1670, 1801]
// Exports: initSvgCssSupport

// Module 1800
import _mod1670 from "module_1670" /* 1670 */;
import _mod1801 from "module_1801" /* 1801 */;


export function initSvgCssSupport() {
  const obj = _mod1670;
  const result = obj.registerComponentPropsBuilder("RNSVGCircle", _mod1801.SVG_CIRCLE_PROPERTIES_CONFIG);
  const obj2 = _mod1670;
  const result1 = obj2.registerComponentPropsBuilder("RNSVGEllipse", _mod1801.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const obj3 = _mod1670;
  const result2 = obj3.registerComponentPropsBuilder("RNSVGImage", _mod1801.SVG_IMAGE_PROPERTIES_CONFIG);
  const obj4 = _mod1670;
  const result3 = obj4.registerComponentPropsBuilder("RNSVGLine", _mod1801.SVG_LINE_PROPERTIES_CONFIG);
  const obj5 = _mod1670;
  const result4 = obj5.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1801.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const obj6 = _mod1670;
  const result5 = obj6.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1801.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const obj7 = _mod1670;
  const result6 = obj7.registerComponentPropsBuilder("RNSVGPath", _mod1801.SVG_PATH_PROPERTIES_CONFIG);
  const obj8 = _mod1670;
  const result7 = obj8.registerComponentPropsBuilder("RNSVGPattern", _mod1801.SVG_PATTERN_PROPERTIES_CONFIG);
  const registerComponentPropsBuilder = _mod1670.registerComponentPropsBuilder;
  _mod1670;
  const obj9 = _mod1670;
  const compoundComponentName = obj9.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = registerComponentPropsBuilder(compoundComponentName, _mod1801.SVG_POLYGON_PROPERTIES_CONFIG);
  const registerComponentPropsBuilder2 = _mod1670.registerComponentPropsBuilder;
  _mod1670;
  const obj10 = _mod1670;
  const compoundComponentName1 = obj10.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = registerComponentPropsBuilder2(compoundComponentName1, _mod1801.SVG_POLYLINE_PROPERTIES_CONFIG);
  const obj11 = _mod1670;
  const result10 = obj11.registerComponentPropsBuilder("RNSVGRect", _mod1801.SVG_RECT_PROPERTIES_CONFIG);
  const obj12 = _mod1670;
  const result11 = obj12.registerComponentPropsBuilder("RNSVGText", _mod1801.SVG_TEXT_PROPERTIES_CONFIG);
  const obj13 = _mod1670;
  const result12 = obj13.registerComponentPropsBuilder(/^RNSVG/, _mod1801.SVG_COMMON_PROPERTIES_CONFIG);
}
