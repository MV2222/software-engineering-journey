const multiplicationTable = (num) => {
  let multiple = 1;
  while (multiple <= 10) {
    console.log(`${Number(num)}*${multiple} = ${Number(num) * multiple}`);
    multiple++;
  }
};

multiplicationTable(25);
