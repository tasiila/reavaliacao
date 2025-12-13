const escolha = Number(prompt("Digite um número de 1,2,3,4 ou 5"));

if (escolha === 1) {


    const C = Number(prompt("Digite a temperatura em graus Celsius ;"))
    const F = (9 * C + 160) / 5;
    alert("A temperatura em Fahrenheit é: " + F);



} else if (escolha === 2) {

    const n1 = Number(prompt("Digite um número"));
    const n2 = Number(prompt("Digite outro número"));

    if (n1 > n2) {
        alert("o maior numero é:  + " + n1);
    } else if (n2 > n1) {
        alert("o maior numero é: " + n2);
    } else {
        alert("Os dois números são iguais");
    }

} else if (escolha === 3) {

    let soma = 0;
    for (let i = 1; i <= 5; i++) {

        const peso = Number(prompt("Digite o peso da primeira pessoa " + i));

        soma += peso; 
    }

    const media = soma / 5;

    alert("A média dos números é:" + media);


} else if (escolha === 4) {

    const n1 = Number(prompt("Digite o primeiro número"));
    const n2 = Number(prompt("Digite o segundo número"));
    const n3 = Number(prompt("Digite o terceiro número"));

    const menor = (n1, n2, n3);
    alert("O menor número é:" + menor);

} else if (escolha === 5) {

    const termos = Number(prompt("Digite o numero de termo da sequencia de fibonacci: "));

    const a = 0;
    const b = 1;
    const resultado = "quantidade de termos: ";

    for (let i = 1; i <= termos; i++) {
        resultado += a + "quantidade de termos: ";
        const proximo = a + b;
        a = b;
        b = proximo;
    }
    alert("Sequência de Fibonacci: " + resultado);
}
