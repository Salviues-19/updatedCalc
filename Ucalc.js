let num1 = document.getElementById("num1")
let num2 = document.getElementById("num2")
let result = document.getElementById("result")
function getValue(){
return{
    n1:Number(num1.value),
    n2:Number(num2.value),
}
}


document.getElementById("add").addEventListener("click", function(){
    let {n1, n2} = getValue();
    result.innerText= "Result "+(n1+n2)
})

document.getElementById("mul").addEventListener("click", function (){
    let{n1,n2}=getValue();
    if(n1===0 || n2===0){
 result.innerText="result : "+"Zero multiply with any number is equal to zero"
    }else{
 result.innerText="result : "+(n1*n2)
    }
   
})

document.getElementById("clear").addEventListener("click",function(){
   num1.value=""
   num2.value=""
   result.innerText="Result :"

})