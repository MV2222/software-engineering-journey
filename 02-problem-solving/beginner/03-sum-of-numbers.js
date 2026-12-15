const sumTillNum = (num) => {
  let sum = 0;
  while (Number(num) > 0) {
    sum += num;
    num--;
  }
  return sum;
};

console.log(sumTillNum(13));
