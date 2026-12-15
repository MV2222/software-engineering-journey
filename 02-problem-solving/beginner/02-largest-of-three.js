const largestAmongThree = (a, b, c) =>
  Number(a) > Number(b) && Number(a) > Number(c)
    ? `a=${a} is the largest`
    : Number(b) > Number(c)
      ? `b=${b} is the largest`
      : `c=${c} is the largest`;

console.log(largestAmongThree(62, 62, 322));
