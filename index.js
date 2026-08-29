// CRIE SUA SOLUÇÃO ABAIXO ================
const cliente = "Mariana Silva"
const cidade = "Fortaleza"
const produto = "Notebook Pro"
const categoria = "Notebook"
const preco = 3500
const quantidade = 2
const descontoPercentual = 10
const valorPago = 7000
const subtotal = preco * quantidade
const valorDesconto = (subtotal * descontoPercentual)/100
const valorFinal = subtotal - valorDesconto
const troco = valorPago - valorFinal
const resumo =`${cliente} fez um pedido de um ${produto} pagando R$ ${valorFinal} e recebendo troco R$ ${troco} de troco`
console.log(resumo)
console.log(`==================
 TECHSTORE SISTEMAS
 RESUMO DO PEDIDO
 cliente = ${cliente}
 cidade = ${cidade}
 Produto = ${produto}
 categoria = ${categoria}
 preco unitário = R$ ${preco}
 subtotal = R$ ${subtotal}
 quantidade = ${quantidade}
 desconto = ${descontoPercentual}%
Valor Pago = R$ ${valorPago}
Valor final = R$ ${valorFinal}
troco =R$ ${troco}

Obrigado pela compra!
====================`)    

// === FIM DO CÓDIGO =======================
// === NÃO FAZER NADA ABAIXO DESSA LINHA ===
module.exports = {
  cliente,
  cidade,
  produto,
  categoria,
  preco,
  quantidade,
  descontoPercentual,
  valorPago,
  subtotal,
  valorDesconto,
  valorFinal,
  troco,
  resumo
}