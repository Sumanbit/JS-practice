const accountId=12274
let accountEmail="Suman@google.com"
var accountPassword="13673"
accountCity="Jaipur"

//accountId=2  // not allowed
console.log(accountId)

//console.log(accountCity);

console.table([accountId, accountEmail, accountPassword, accountCity])

/*prefer not to use var because of issue in block scope and functional scope */

x=7
y=9
z=x+y
console.log(z)

const i=9
const j=8
const g=i+j; 
console.log(g);

var k=9
var f=8
f=1
v=k+f
console.log(v);

console.table([z,g,v])