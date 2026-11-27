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


}

var select = document.getElementById("anio");
for (var x = ANIO_ACTUAL; x >= PRIMER_ANIO; x--) {
  var anioSiguiente = (x+1)%100;
  select.innerHTML = select.innerHTML + '<option value="' + x + '">' + x + '-' + anioSiguiente + '</option>';
}




async function buscarPartidos(){
  btnActual.hidden = false;
  btnAnterior.hidden = false;
  btnPrimera.hidden = false;
  btnUltimo.hidden = false;
  btnSiguiente.hidden = false;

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
    window.location.href = "prueba2.html";
  
  }
  else if(respuesta.status === demasiadasPetis){
   alert("Demasiadas peticiones para el plan gratuito");
   window.location.href = "prueba2.html";
  }
  else {
    alert("Error " + respuesta.status);
    window.location.href = "prueba2.html";
  }

}



async function mostrarPartidos(){
   celdaPartidos.innerHTML = "";
  jornadaActual = partidos[0].season.currentMatchday;
  ultimaJornada = partidos[partidos.length-1].matchday;
  if(jornada ==1){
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


  for(var x = 0; x < partidos.length;x++){
     if(partidos[x].matchday === jornada){
    if(partidos[x].status === "FINISHED"){
     jornadaHtml.innerHTML = "Jornada "+ jornada;
    celdaPartidos.innerHTML += partidos[x].homeTeam.name + " "+partidos[x].score.fullTime.home + "-"+ partidos[x].score.fullTime.away + " " +  partidos[x].awayTeam.name + "<br>";
      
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
    
    if(mes < 10){
      mes = "0" + mes;
    } 

    var fechaFormateada = dia + "/" + mes + " " + horas + ":" + minutos;
    jornadaHtml.innerHTML = "Jornada "+ jornada;
    celdaPartidos.innerHTML += partidos[x].homeTeam.name + " - " + fechaFormateada + " - " + partidos[x].awayTeam.name + "<br>";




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
  for(var x=0;x < partidos.length;x++){
    var local = partidos[x].homeTeam.name;
    var visitante = partidos[x].awayTeam.name;

    if(equipos.indexOf(local) == -1){
      equipos.push(local);
    }
    if(equipos.indexOf(visitante) == -1){
      equipos.push(visitante);
    }
  
  }
  equipos.sort();

  for (var j = 0; j < equipos.length; j++) {
    var opcion = '<option value="' + equipos[j] + '">' + equipos[j] + '</option>';
    selectA.innerHTML += opcion;
    selectB.innerHTML += opcion;
  }
  selectB.selectedIndex = 1;
  document.getElementById("comparacion").innerHTML = "";
  document.getElementById("comparador").style.display = "block";


}



