var tituloPagina = document.getElementById('titulo-pagina');
tituloPagina.textContent = "Marchinack Nutrição";

var pacientes = document.querySelectorAll('.paciente');
console.log(pacientes);

for(var contador = 0; contador <=4; contador++) {
  
  var tdPeso = pacientes[contador].querySelector('.info-peso');
  var peso = tdPeso.textContent;

  var tdAltura = pacientes[contador].querySelector('.info-altura');
  var altura = tdAltura.textContent;

  var tdGordura = pacientes[contador].querySelector('.info-gordura');
  var gordura = tdGordura.textContent;

  var tdImc = pacientes[contador].querySelector('.info-imc');
  var imc = tdImc.textContent;

  var pesoEhValido = true;
  var alturaEhValida = true;

  if (peso < 0) {
    tdPeso.textContent = "Peso inválido";
  }

  if (altura < 0) {
    tdAltura.textContent = "Altura inválida";
  }
}

function calculaImc(peso, altura) {
  var imc = 0
  
  imc = peso / (altura * altura);

  return imc.toFixed(2)
}

//var nome = document.getElementById('nome');
//nome.textContent = "Paulo";

//var celulaPeso = document.getElementById('peso')
//var peso = celulaPeso.textContent;
//if (peso < 0 ) {
//  celulaPeso.textContent = "Peso inválido";
//}

//var celulaAltura = document.getElementById('altura');
// altura = celulaAltura.textContent
//if (altura < 0 ) {
//  celulaAltura.textContent = "Altura inválida";
//}

//var celulaGordura = document.getElementById('gordura');
//var gordura = celulaGordura.textContent;
//if (gordura < 0 ) {
//  celulaGordura.textContent = "Gordura inválida";
//}