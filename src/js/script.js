//solicitamos um valor ao usuario
//let numero = parseInt(prompt("Inserir número"))

// A cada repetição calculamos o número inserido vezes o número da repetição
//for(let i = 1; i <= 10; i++) {
    //let resultado = numero * i;
    //console.log(numero + " X " + i + " = " + resultado)
//}

//let entrada = prompt("Inserir um dado")
//Repetimos com while até que o usuário digite sair

//while (entrada != 'sair'){
    //alert(`O usuário inseriu + ${entrada}`)

    //entrada = prompt('Insira outro dado:');
//}

//function mostrarMenores(numero) {
    //let resultado = '';
    //for (let i = 1; 1 < numero; i++){
        //resultado += i + ' ';
    //}
    //alert(resultado);
//}

//let numero = parseInt(prompt('Digite um número de 1 a 10'))

// mostrarMenores(numero);

// let numero = 0;
// do{
//     //Repetimos com do...while enquanto o usuário não inserir um número
//     numero = prompt("Inserir um número:");
//     console.log(numero);
// } while (!parseInt(numero));

let entrada = prompt("Inserir um nome");
//Repetimos até que 'sair' seja inserido.
while (entrada != "sair"){
    switch (entrada){
        case "ANA":
            alert('OLA, ANA');
            break
    }
}
