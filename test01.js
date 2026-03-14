let n = 9;

for (let i = 1; i <= n; i++) {
  let row = "";

  for (let j = 1; j <= n; j++) {
    if (
      (i === 1 && j === Math.ceil(n / 2)) || // top star
      (i === n && j === Math.ceil(n / 2)) || // bottom star
      (i > 1 && i < n && (j === 2 || j === n - 1)) // middle two stars
    ) {
      row += "* ";
    } else {
      row += "  ";
    }
  }

  console.log(row);
}
