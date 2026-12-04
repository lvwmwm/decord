// Module ID: 15976
// Function ID: 15977
// Name: ToIntlMathematicalValue
// Dependencies: [1160, 15918, 15917]
// Exports: ToIntlMathematicalValue

// Module 15976 (ToIntlMathematicalValue)
import ToString from "ToString" /* 15917 */;
import _mod15918 from "module_15918" /* 15918 */;
import module_1160 from "module_1160" /* 1160 */;

const module_15918 = module_1160.__importDefault(_mod15918);

export function ToIntlMathematicalValue(isFinite) {
  const ToPrimitiveResult = ToString.ToPrimitive(isFinite, "number");
  if (typeof ToPrimitiveResult === "bigint") {
    const self13 = this;
    const self14 = this;
    const _default = new module_15918.default(ToPrimitiveResult);
    return _default;
  } else if (undefined === ToPrimitiveResult) {
    const self11 = this;
    const self12 = this;
    const _default1 = new module_15918.default(NaN);
    return _default1;
  } else if (true === ToPrimitiveResult) {
    const self9 = this;
    const self10 = this;
    const _default2 = new module_15918.default(1);
    return _default2;
  } else if (false === ToPrimitiveResult) {
    const self7 = this;
    const self8 = this;
    const _default3 = new module_15918.default(0);
    return _default3;
  } else if (null === ToPrimitiveResult) {
    const self5 = this;
    const self6 = this;
    const _default4 = new module_15918.default(0);
    return _default4;
  } else {
    try {
      const self = this;
      const self2 = this;
      const _default5 = new module_15918.default(ToPrimitiveResult);
      return _default5;
    } catch (err) {
      const self3 = this;
      const self4 = this;
      const _default6 = new module_15918.default(NaN);
      return _default6;
    }
  }
}
