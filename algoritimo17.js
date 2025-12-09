function somaDiviselpor(){
    alert("digite seus numeros, e vamos dizer se a soma deles é divisivel por 5")
    let num1=parseInt(prompt("digite o primeiro numero"))
    let num2=parseInt(prompt("digite o segundo numero"))
    let num3=parseInt(prompt("digite o terceiro numero"))
    let soma= num1+num2+num3
    if( soma % 5 === 0){
        document.writeln("A soma é  divisivel por 5."); 
} else{
    document.writeln("A soma  NÃO é divisivel por 5.");

}
} 
somaDiviselpor();
