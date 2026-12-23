// Module ID: 1816
// Function ID: 1817
// Name: processSVGGradientStops
// Dependencies: [1675, 1811, 1813]
// Exports: processSVGGradientStops

// Module 1816 (processSVGGradientStops)
import _mod1675 from "module_1675" /* 1675 */;
import _mod1811 from "module_1811" /* 1811 */;
import processPercentage3 from "processPercentage" /* 1813 */;

let color, logger;


export const processSVGGradientStops = (arr) => {
  const tmp = arr;
  if (tmp) {
    const _Array = Array;
    if (Array.isArray(arr)) {
      let num = 0;
      if (0 !== arr.length) {
        const mapped = arr.map((color) => {
          color = color.color;
          if (color) {
            const obj = _mod1811;
            color = obj.processColorSVG(color.color);
          }
          const processStyleValue = _mod1675.processStyleValue;
          let num = color.opacity;
          _mod1675;
          const processPercentage = processPercentage3.processPercentage;
          if (num == null) {
            num = 1;
          }
          const processStyleValueResult = processStyleValue(processPercentage, num);
          let tmp7 = color;
          if (typeof color === "number") {
            tmp7 = color;
            if (typeof processStyleValueResult === "number") {
              const _Math = Math;
              tmp7 = (Math.round((color >>> 24 & 255) * processStyleValueResult) << 24 | 16777215 & color) >>> 0;
            }
          }
          const processStyleValue2 = _mod1675.processStyleValue;
          let num2 = color.offset;
          _mod1675;
          const processPercentage2 = tmp3(tmp4[2]).processPercentage;
          if (num2 == null) {
            num2 = 0;
          }
          const obj2 = { offset: processStyleValue2(processPercentage2, num2), color: tmp7 };
          return obj2;
        });
        const sorted = mapped.sort((offset, offset2) => {
          const NumberResult = Number(offset.offset);
          return NumberResult - Number(offset2.offset);
        });
        const items = [];
        const tmp4 = mapped;
        for (const item10018 of mapped) {
          arr = items.push(item10018.offset);
          let arr3 = items.push(item10018.color);
          continue;
        }
        return items;
      }
    }
  }
  logger = _mod1675.logger;
  logger.warn("No stops in SVG gradient");
  return [];
};
