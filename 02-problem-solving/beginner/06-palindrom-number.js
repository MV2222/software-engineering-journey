const palindromNumber = (num) => {
  let copyNum = Number(num);
  let counter;
  let reversedNum = 0;

  while (copyNum > 0) {
    counter = copyNum % 10;
    reversedNum = reversedNum * 10 + counter;
    copyNum = Math.floor(copyNum / 10);
  }

  return reversedNum === Number(num) ? "Palindrom" : "Not a palindrom";
};

console.log(palindromNumber("12344321"));
