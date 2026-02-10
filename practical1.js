console.log('JavaScript PlayGround Ready')

function add(a,b){
    return a+b;
}
console.log(add(50,56))
const array=(a,b) => a+b
console.log('add array(): ',array(5,6))
console.log('add array(): ',array)

const square =(x)=> x*x;

const numberSquare = (n) => {
    return n*n
};
console.log(numberSquare(8))
///func with formated string
const greeting =(name='Guest') => {
    return `Hello as, ${name}`;
}
console.log (greeting())
const number = [1,8,2,9]
const doubled=number.map(n=> n*2)
console.log(doubled)
//Arrow func + condition
const checkAge  = age =>  age>=18 ? 'Adult':"Minor"
console.log (checkAge(9))


