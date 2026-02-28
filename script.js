// Parameters and arguments in javascript
function sum(n1,n2){  // these are parameters because it is written with function keyword
    console.log(n1+n2);
}
sum(3,5); //these are arguments because it is written without function keyword
sum(4,5);

function dance(v1){    //It can also be written as this.
    console.log(`${v1} is dancing`);
}
dance("Horse");

function sum(v1 , v2){  //Default parameter
    console.log(v1 + v2);
}
sum(); // the output will be NaN because the values of v1 and v2 are not set ant he sum of varibles is always not a number

// Rest Parameter(Spread Parameters)
function abcd(...val){ // if the parameters are large in number so it can be written as this
    console.log(val);
}
abcd(1,2,3,4,5,6,7,8,9,10);

function abcd(a,b,c, ...val){
    console.log(a,b,c,val); 
}
abcd(1,2,3,4,5,6); // Output is 1 2 3 [4,5,6]