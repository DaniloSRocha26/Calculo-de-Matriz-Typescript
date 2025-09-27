"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const matrizA = [10, 20, 5, 15];
const matrizB = [30, 40, 10, 20];
function sumMatrices(matrizA, matrizB) {
    const result = matrizA.map((valorA, index) => {
        const valorB = matrizB[index] ?? 0;
        return valorA + valorB;
    });
    return result;
}
const resultadoSoma = sumMatrices(matrizA, matrizB);
console.log(resultadoSoma);
function subMatrices(matrizA, matrizB) {
    const result = matrizA.map((valorA, index) => {
        const valorB = matrizB[index] ?? 0;
        return valorA - valorB;
    });
    return result;
}
const resultadoSubtração = subMatrices(matrizA, matrizB);
console.log(resultadoSubtração);
//# sourceMappingURL=index.js.map