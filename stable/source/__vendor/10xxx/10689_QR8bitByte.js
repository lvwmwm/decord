// Module ID: 10689
// Function ID: 10690
// Name: QR8bitByte
// Dependencies: [10690]

// Module 10689 (QR8bitByte)
import _mod10690 from "module_10690" /* 10690 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10690.MODE_8BIT_BYTE, data });
  }
}
const obj = {
  getLength(arg0) {
    return this.data.length;
  },
  write(put) {
    let length;
    const self = this;
    let num = 0;
    if (0 < this.data.length) {
      do {
        let data = self.data;
        let putResult = put.put(data.charCodeAt(num), 8);
        num = num + 1;
        length = self.data.length;
      } while (num < length);
    }
  }
};
QR8bitByte.prototype = obj;

export default QR8bitByte;
