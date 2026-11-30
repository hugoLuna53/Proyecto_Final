var ANIO_ACTUAL = 2026;    
var PRIMER_ANIO = 2023;   

var partidos = [];       
var jornada = 1;          
var jornadaActual = 1;   
var ultimaJornada = 1;    
var esTemporadaActual = false;
var respuesta;
var jornadaHtml;

var celdaPartidos = document.getElementById("partidos");
var btnBuscar = document.getElementById("buscar");
var btnAnterior = document.getElementById("anterior");
var btnSiguiente = document.getElementById("siguiente");
var btnActual = document.getElementById("actual");
var btnCompara = document.getElementById("comparar");
var btnPrimera = document.getElementById("primera");
var btnUltimo = document.getElementById("ultima");


window.onload = iniciar;

function iniciar(){

  btnBuscar.addEventListener('click',buscarPartidos,false);
  btnAnterior.addEventListener('click',anterior,false);
  btnSiguiente.addEventListener('click',siguiente,false);
  btnActual.addEventListener('click',IrAjornadaActual,false);
  btnCompara.addEventListener('click',comparar,false);
  btnPrimera.addEventListener('click',IrprimeraJornada,false);
  btnUltimo.addEventListener('click',IrultimaJornada,false);
  buscarPartidos();


}

var select = document.getElementById("anio");
for (var x = ANIO_ACTUAL; x >= PRIMER_ANIO; x--) {
  var anioSiguiente = (x+1)%100;
  select.innerHTML = select.innerHTML + '<option value="' + x + '">' + x + '-' + anioSiguiente + '</option>';
}

async function buscarPartidos(){

  var anio = Number(document.getElementById("anio").value);
  var liga = document.getElementById("liga").value;
  
  var peticionLigaElegida = "https://api.football-data.org/v4/competitions/" + liga + "/matches?season="+anio;
  var errorPermiso = 403;
  var demasiadasPetis = 429;
  var todoCorrecto = 200;


   respuesta = await fetch(peticionLigaElegida,{ headers: { "X-Auth-Token": TOKEN }});

  if(respuesta.status === todoCorrecto){ 
   jornadaHtml = document.getElementById("Jornada");
 
  var datos = await respuesta.json();
  partidos = datos.matches;
    mostrarPartidos();
    rellenarEquipos();
  }
  else if(respuesta.status === errorPermiso){
    alert("No tienes permiso");
    window.location.href = "FutbolJornadas.html";
  
  }
  else if(respuesta.status === demasiadasPetis){
   alert("Demasiadas peticiones para el plan gratuito");
   window.location.href = "FutbolJornadas.html";
  }
  else {
    alert("Error " + respuesta.status);
    window.location.href = "FutbolJornadas.html";
  }

}


function filaPartido(p, estado, golesLocal, golesVisitante) {
  return '<div class="flex items-center gap-3 border-b border-gray-100 px-3 py-2 hover:bg-gray-50">'
   
    + '<div class="w-20 shrink-0 text-center text-xs text-gray-500">' + estado + '</div>'

    + '<div class="flex-1 grid grid-cols-[1fr_auto_1fr] items-center text-sm">'
    +   '<div class="flex items-center justify-end gap-2 text-right">'
    +     '<span>' + p.homeTeam.name + '</span>'
    +     '<img src="' + p.homeTeam.crest + '" class="h-10 w-10 object-contain">'
    +   '</div>'
    +   '<span class="w-20 text-center font-bold text-xl">' + golesLocal + ' - ' + golesVisitante + '</span>'
    +   '<div class="flex items-center justify-start gap-2 text-left">'
    +     '<img src="' + p.awayTeam.crest + '" class="h-10 w-10 object-contain">'
    +     '<span>' + p.awayTeam.name + '</span>'
    +   '</div>'
    + '</div>'
    + '<div class="w-20 shrink-0"></div>'
    + '</div>'; 
}

function filaPartidoSinFinalizar(p, fecha, golesLocal, golesVisitante) {
  return '<div class="flex items-center gap-8 border-b border-gray-100 px-3 py-2 hover:bg-gray-50">'
   
    + '<div class="w-20 shrink-0 text-center text-xs text-gray-500">' + "No jugado" + '</div>'

    + '<div class="flex-1 grid grid-cols-[1fr_auto_1fr] items-center text-sm">'
    +   '<div class="flex items-center justify-end gap-2 text-right">'
    +     '<span>' + p.homeTeam.name + '</span>'
    +     '<img src="' + p.homeTeam.crest + '" class="h-10 w-10 object-contain">'
    +   '</div>'
    +   '<span class="w-20 text-center font-bold text-lg">' +fecha + '</span>'
    +   '<div class="flex items-center justify-start gap-2 text-left">'
    +     '<img src="' + p.awayTeam.crest + '" class="h-10 w-10 object-contain">'
    +     '<span>' + p.awayTeam.name + '</span>'
    +   '</div>'
    + '</div>'
    + '<div class="w-20 shrink-0"></div>'
    + '</div>'; 
}

async function mostrarPartidos(){
  celdaPartidos.innerHTML = "";
  jornadaActual = partidos[0].season.currentMatchday;
  ultimaJornada = partidos[partidos.length-1].matchday;
  if(jornada == 1){
    btnPrimera.hidden = true;
    btnUltimo.hidden = false;
  }
  else if(jornada == 38){
    btnPrimera.hidden = false;
    btnUltimo.hidden = true;
  }
  else {
    btnPrimera.hidden = false;
    btnUltimo.hidden = false;
  }

  for(var x = 0; x < partidos.length; x++){
    if(partidos[x].matchday === jornada){
      jornadaHtml.innerHTML = "Jornada " + jornada;

      if(partidos[x].status === "FINISHED"){
        celdaPartidos.innerHTML += filaPartido(partidos[x], "Finalizado", partidos[x].score.fullTime.home, partidos[x].score.fullTime.away);
      }
      else {
        var fecha = new Date(partidos[x].utcDate);
        var dia = fecha.getDate();
        var mes = fecha.getMonth() + 1;
        var horas = fecha.getHours();
        var minutos = fecha.getMinutes();
        if (minutos < 10) {
          minutos = "0" + minutos;
        }
        if(mes <10){
          mes = "0" + mes;
        }
        if(horas < 10){
          horas = "0" +horas;
        }
        if(dia<10){
          dia = "0"+dia;
        }

        var fechaFormateada = dia + "/" + mes + " " + horas + ":" + minutos;
        celdaPartidos.innerHTML += filaPartidoSinFinalizar(partidos[x], fechaFormateada, "", "");
      }
    }
  }
}



function IrprimeraJornada(){
  jornada = 1;
  mostrarPartidos();
}

function IrAjornadaActual(){
  jornada = jornadaActual;
  mostrarPartidos();

}
function anterior(){
  jornada--;
  if(jornada <1){
    jornada = 1;
  }
  mostrarPartidos();

}

function siguiente(){
  jornada++;
  if(jornada > ultimaJornada){
    jornada = ultimaJornada;
  }
  mostrarPartidos();

}
function IrultimaJornada(){
  jornada = ultimaJornada;
  mostrarPartidos();

}

function rellenarEquipos(){
  var selectA = document.getElementById("equipoA");
  var selectB = document.getElementById("equipoB");
  selectA.innerHTML = "";
  selectB.innerHTML = "";
  var equipos = [];
  var escudos = [];
  for(var x=0;x < partidos.length;x++){
    var local = partidos[x].homeTeam.name;
    var escudoLocal = partidos[x].homeTeam.crest;
    var visitante = partidos[x].awayTeam.name;
    var escudoVisitante = partidos[x].awayTeam.crest;

    if(equipos.indexOf(local) == -1){
      equipos.push(local);
      escudos.push(escudoLocal);
    }
    if(equipos.indexOf(visitante) == -1){
      equipos.push(visitante);
      escudos.push(escudoVisitante);
    }
  
  }
  equipos.sort();

  for (var j = 0; j < equipos.length; j++) {
    var opcion = '<option value="' + equipos[j] + '">' + equipos[j] +'</option>';
    selectA.innerHTML += opcion;
    selectB.innerHTML += opcion;
  }
  selectB.selectedIndex = 1;
  document.getElementById("comparacion").innerHTML = "";
  document.getElementById("comparador").style.display = "block";


}
