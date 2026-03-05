let nome=window.prompt("insira o nome do produto:");
let valor=window.prompt("insira o valor do produto:");
let porcentagem=window.prompt("insira o percentual do produto:");

let desconto=valor*porcentagem/100;
let totalD=valor-desconto;


window.document.writeln(`${nome} <br\> do valor de ${valor} e o percentual de ${porcentagem} <br\>Com  o desconto: ${desconto}<br\> fica no valor total: ${totalD}`)