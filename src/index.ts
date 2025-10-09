type Matriz2x2 = [[number, number], [number, number]];

function lerMatriz(idBase: string): Matriz2x2 {
    const m11 =
        parseFloat(
            (document.getElementById(`${idBase}11`) as HTMLInputElement).value
        ) || 0;
    const m12 =
        parseFloat(
            (document.getElementById(`${idBase}12`) as HTMLInputElement).value
        ) || 0;
    const m21 =
        parseFloat(
            (document.getElementById(`${idBase}21`) as HTMLInputElement).value
        ) || 0;
    const m22 =
        parseFloat(
            (document.getElementById(`${idBase}22`) as HTMLInputElement).value
        ) || 0;

    return [
        [m11, m12],
        [m21, m22],
    ];
}

function exibirResultado(matriz: Matriz2x2): void {
    (document.getElementById("C11") as HTMLSpanElement).innerText =
        matriz[0][0].toString();
    (document.getElementById("C12") as HTMLSpanElement).innerText =
        matriz[0][1].toString();
    (document.getElementById("C21") as HTMLSpanElement).innerText =
        matriz[1][0].toString();
    (document.getElementById("C22") as HTMLSpanElement).innerText =
        matriz[1][1].toString();
}

function calcular(operacao: "adicao" | "subtracao" | "multiplicacao"): void {
    const A = lerMatriz("A");
    const B = lerMatriz("B");

    let C: Matriz2x2 = [
        [0, 0],
        [0, 0],
    ];

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            if (operacao === "adicao") {
                C[i][j] = A[i][j] + B[i][j];
            } else if (operacao === "subtracao") {
                C[i][j] = A[i][j] - B[i][j];
            } else if (operacao === "multiplicacao") {
                let soma = 0;
                for (let k = 0; k < 2; k++) {
                    soma += A[i][k] * B[k][j];
                }
                C[i][j] = soma;
            }
        }
    }

    exibirResultado(C);
}

(window as any).calcular = calcular;
