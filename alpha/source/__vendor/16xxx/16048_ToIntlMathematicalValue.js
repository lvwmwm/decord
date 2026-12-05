// Module ID: 16048
// Function ID: 16049
// Name: ToIntlMathematicalValue
// Dependencies: [1160, 15990, 15989]
// Exports: ToIntlMathematicalValue

// Module 16048 (ToIntlMathematicalValue)
import ToString from "ToString" /* 15989 */;
import _mod15990 from "module_15990" /* 15990 */;
import module_1160 from "module_1160" /* 1160 */;

const module_15990 = module_1160.__importDefault(_mod15990);

export function ToIntlMathematicalValue(isFinite) {
  const ToPrimitiveResult = ToString.ToPrimitive(isFinite, "number");
  if (typeof ToPrimitiveResult === "bigint") {
    const self13 = this;
    const self14 = this;
    const _default = new module_15990.default(ToPrimitiveResult);
    return _default;
  } else if (undefined === ToPrimitiveResult) {
    const self11 = this;
    const self12 = this;
    const _default1 = new module_15990.default(NaN);
    return _default1;
  } else if (true === ToPrimitiveResult) {
    const self9 = this;
    const self10 = this;
    const _default2 = new module_15990.default(1);
    return _default2;
  } else if (false === ToPrimitiveResult) {
    const self7 = this;
    const self8 = this;
    const _default3 = new module_15990.default(0);
    return _default3;
  } else if (null === ToPrimitiveResult) {
    const self5 = this;
    const self6 = this;
    const _default4 = new module_15990.default(0);
    return _default4;
  } else {
    try {
      const self = this;
      const self2 = this;
      const _default5 = new module_15990.default(ToPrimitiveResult);
      return _default5;
    } catch (err) {
      const self3 = this;
      const self4 = this;
      const _default6 = new module_15990.default(NaN);
      return _default6;
    }
  }
}
