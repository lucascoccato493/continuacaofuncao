
 function subtrair(numero1,numero2){ //parametros // escopo local
    console.log("calculando....")
    return numero1 - numero2;
}
console.log( subtrair(10,3) ); //argumento
console.log("**************************\n");

 function multiplicar(numero1,numero2){
    console.log("calculando....")
    return numero1 * numero2;
}
console.log( multiplicar(4,3) ); //escopo global
console.log("**************************\n");

function dividir(numero1, numero2){
    if(numero2 === 0 ){

        return "nao e possivel dividir por zero"
    }

    console.log("calculando....")
    return numero1 / numero2
}
console.log( dividir(4,5) );
console.log("**************************\n");

 function dobro(numero){
    return numero * 2
 }
 console.log(dobro(5));
 console.log("**************************\n");

 function maiorNumero(numero1, numero2){
    if(numero1 > numero2){
        return numero1
    }else{
        return numero2  
    }
 }
 console.log(maiorNumero(15, 9));
 console.log("**************************\n");

 function ParImpar(numero){
    if(numero % 2 === 0 ){
        return "Numero Par"
    }else{
        return "Numero Impar"
    }
 }
  console.log(ParImpar(898));
 console.log("**************************\n");

function saudacao (nome){
    return `Olá, ${nome} ! Seja bem vindo!`
}
console.log(saudacao("Lucas"))
console.log("**************************\n");

function calcularIdade(anoNascimento) {
    let anoAtual = 2026
    return anoAtual - anoNascimento
}
console.log(calcularIdade(2008));
console.log("**************************\n");

function verificarAprovacao(mediaAluno){
    if(mediaAluno >= 7){
        return "Aprovado"
    }else if(mediaAluno >= 5 ){
        return "Recuperação"
    }else{
        return "Reprovado"
    }
}

console.log(verificarAprovacao(6));
console.log("**************************\n");

function tabuada(numero){

    for(let cont = 1; cont <=10; cont++){

        console.log(`${numero} X ${cont} = ${numero * cont}`)
    }

}
tabuada(5)
console.log("**************************\n");