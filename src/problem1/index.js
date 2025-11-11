var sum_to_n_a = function(n) {
  var sum = 0;
  for (var i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

var sum_to_n_b = function(n) {
  return [...Array(n)].reduce((a, _, i) => a + i + 1, 0);
};

var sum_to_n_c = function(n) {
  return n * (n + 1) / 2;
};


console.log("a",sum_to_n_a(5));
console.log("b",sum_to_n_b(5));
console.log("c",sum_to_n_c(5));