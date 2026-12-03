// Module ID: 18408
// Function ID: 18409
// Name: addLeadingZeros
// Dependencies: []
// Exports: default

// Module 18408 (addLeadingZeros)

export default function addLeadingZeros(arg0, arg1) {
  let length;
  let str = "";
  if (arg0 < 0) {
    str = "-";
  }
  const str2 = Math.abs(arg0);
  const str1 = str2.toString();
  let tmp = str1;
  let tmp2 = str1;
  if (str1.length < arg1) {
    do {
      let text = `0${tmp}`;
      tmp = text;
      tmp2 = text;
      length = `0${tmp}`.length;
    } while (length < arg1);
  }
  return str + tmp2;
};
