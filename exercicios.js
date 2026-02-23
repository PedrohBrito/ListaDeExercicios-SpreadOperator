// 1
const copiarArray = (arr) => [...arr];

// 2
const adicionarItem = (arr, item) => [...arr, item];

// 3
const combinarArrays = (arr1, arr2) => [...arr1, ...arr2];

// 4
/**
 * Resposta: O array 'lista' NÃO foi alterado.
 * Justificativa: O Spread cria uma nova referência na memória (cópia rasa). 
 * O método .push(40) foi aplicado apenas na variável 'copia'.
 */

// 5
const atualizarIdade = (usuario, novaIdade) => ({ 
  ...usuario, 
  idade: novaIdade 
});

// 6
const adicionarPropriedade = (obj, chave, valor) => ({ 
  ...obj, 
  [chave]: valor 
});

// 7️
const adicionarAoCarrinho = (carrinho, novoProduto) => [
  ...carrinho, 
  { ...novoProduto }
];

// 8
const carnes = ["🥩"];
const massas = ["🍝"];
const sobremesas = ["🍰"];
const menuCompleto = [...carnes, ...massas, ...sobremesas];

// 9
const somarTresNumeros = (a, b, c) => a + b + c;
const numeros = [10, 20, 30];

// 10
/**
 * O que acontece: Se o array tiver menos de 3 valores, o parâmetro faltante será 'undefined'.
 * Resultado: A função tentará somar (ex: 10 + 20 + undefined), resultando em NaN (Not a Number).
 */

// 11
const atualizarPerfil = (usuario, novosDados) => ({ 
  ...usuario, 
  ...novosDados 
});

// 12
const configurarSistema = (padrao, usuario) => ({ 
  ...padrao, 
  ...usuario 
});

// 13
const fazerJogada = (tabuleiro, posicao, simbolo) => {
  const novoTabuleiro = [...tabuleiro];
  novoTabuleiro[posicao] = simbolo;
  return novoTabuleiro;
};

// 14
/**
 * O Spread é fundamental em frameworks como React porque o React se baseia na Imutabilidade.
 * Para detectar mudanças e renderizar a tela novamente, o React compara se a referência 
 * do objeto ou array mudou. O Spread garante a criação de uma nova referência, 
 * sinalizando ao framework que houve uma alteração de forma segura e eficiente.
 */

// testes
console.log("Cópia:", copiarArray([1,2,3]));
console.log("Menu:", menuCompleto);
console.log("Soma:", somarTresNumeros(...numeros));