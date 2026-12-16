const reverseAnyNumber = (num) => {
  let copyNum = Number(num);
  let counter;
  let firstNum = 0;

  while (copyNum > 0) {
    counter = copyNum % 10;
    firstNum = firstNum * 10 + counter;
    copyNum = Math.floor(copyNum / 10);
  }

  return firstNum;
};

console.log(reverseAnyNumber(123456789));
