// Module ID: 10853
// Function ID: 10854
// Name: QR8bitByte
// Dependencies: [10854]

// Module 10853 (QR8bitByte)
import _mod10854 from "module_10854" /* 10854 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10854.MODE_8BIT_BYTE, data });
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
