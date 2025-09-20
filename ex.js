function Countcaractere(str) {
    return str.length;
}
function reverse(str) {
     return str.split("").reverse().join();
    
}
function Majus(str) {
    return str.split("").str[i].toUpperCase().join();
    
}
function minMax(arr) {
	var min= minMax[0] ;
	var max=minMax[0];
    var i=0;
	for (  i=0,i < arr.length; i++;){
		if(minMax[i]>max){
			max=minMax[i];
		}
		if (minMax[i]<min){
			min=minMax[i];
		}
	}
	
}
function somme(arr) {
   var sum=arr[0];
   for (let index = 0; index < array.length; index++) {
    sum=sum+arr[0];
    
   }
    
}function filterArray(arr) {
  return arr.filter(e => e > 3);
}

function Factoriel(p) {
    var p=1;
    var i;
    for (let index = 0; index < p; index++) {
        p=p*i;
        
    }

    
}
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0) return false;
for (let i = 3; i <=n; i += 2) {
    if (n % i === 0) {
      return false;
    }

}}
function fibonacci(n) {
  let fib = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      fib.push(0);
    } else if (i === 1) {
      fib.push(1);
    } else {
      fib.push(fib[i - 1] + fib[i - 2]);
    }
  }
  return fib;
}