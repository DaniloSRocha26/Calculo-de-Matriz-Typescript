const matrizA: number[] = [10, 20, 5, 15];

const matrizB: number[] = [30, 40, 10, 20];

function sumMatrices(matrizA: number[], matrizB: number[]) {
    const result: number[] = matrizA.map((valorA, index) => {
        const valorB = matrizB[index] ?? 0;

        return valorA + valorB;
    });

    return result;
}

const resultadoSoma = sumMatrices(matrizA, matrizB);

console.log(resultadoSoma);

function subMatrices(matrizA: number[], matrizB: number[]) {
    const result: number[] = matrizA.map((valorA, index) => {
        const valorB = matrizB[index] ?? 0;

        return valorA - valorB;
    });

    return result;
}

const resultadoSubtração = subMatrices(matrizA, matrizB);

console.log(resultadoSubtração);
