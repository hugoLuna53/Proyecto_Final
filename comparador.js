
window.onload = iniciar;


function calcularEstadisticas(equipo) {
  var estadisticas = { jugados: 0, victorias: 0, empates: 0, derrotas: 0, golesFavor: 0, golesContra: 0 };

  for (var i = 0; i < partidos.length; i++) {
    var p = partidos[i];

    if (p.status == "FINISHED") {
      var local = p.homeTeam.name;
      var visitante = p.awayTeam.name;

      if (local == equipo || visitante == equipo) {
        var golesPropios;
        var golesRival;

        if (local == equipo) {
          golesPropios = p.score.fullTime.home;
          golesRival = p.score.fullTime.away;
        } else {
          golesPropios = p.score.fullTime.away;
          golesRival = p.score.fullTime.home;
        }

        estadisticas.jugados = estadisticas.jugados + 1;
        estadisticas.golesFavor = estadisticas.golesFavor + golesPropios;
        estadisticas.golesContra = estadisticas.golesContra + golesRival;

        if (golesPropios > golesRival) {
          estadisticas.victorias = estadisticas.victorias + 1;
        } else if (golesPropios == golesRival) {
          estadisticas.empates = estadisticas.empates + 1;
        } else {
          estadisticas.derrotas = estadisticas.derrotas + 1;
        }
      }
    }
  }

  return estadisticas;
}


function filaComparacion(etiqueta, valorA, valorB) {
  var total = valorA + valorB;
  var porcentajeA = 50;
  if (total > 0) {
    porcentajeA = (valorA / total) * 100;
  }
  var porcentajeB = 100 - porcentajeA;

  return '<div style="margin-bottom: 14px;">'
    + '<div style="display: flex; justify-content: space-between;">'
    + '<b>' + valorA + '</b><span>' + etiqueta + '</span><b>' + valorB + '</b>'
    + '</div>'
    + '<div style="display: flex; height: 8px;">'
    + '<div style="width: ' + porcentajeA + '%; background: #7F77DD;"></div>'
    + '<div style="width: ' + porcentajeB + '%; background: #1D9E75;"></div>'
    + '</div>'
    + '</div>';
}


function comparar() {
  var equipoA = document.getElementById("equipoA").value;
  var equipoB = document.getElementById("equipoB").value;

  if (equipoA == equipoB) {
    document.getElementById("comparacion").innerHTML = "<p>Elige dos equipos distintos.</p>";
    return;
  }

  var a = calcularEstadisticas(equipoA);
  var b = calcularEstadisticas(equipoB);

  var texto = '<b><h3><span style="color: #7F77DD;">' + equipoA +'</span> contra <span style="color: #1D9E75;">' + equipoB + '</span></b></h3>';

  texto = texto + filaComparacion("Partidos jugados", a.jugados, b.jugados);
  texto = texto + filaComparacion("Victorias", a.victorias, b.victorias);
  texto = texto + filaComparacion("Empates", a.empates, b.empates);
  texto = texto + filaComparacion("Derrotas", a.derrotas, b.derrotas);
  texto = texto + filaComparacion("Goles a favor", a.golesFavor, b.golesFavor);
  texto = texto + filaComparacion("Goles en contra", a.golesContra, b.golesContra);

  texto = texto + "<h3><b>Enfrentamientos directos:</b></h3>";
  var hayDirectos = false;

  for (var i = 0; i < partidos.length; i++) {
    var p = partidos[i];
    var local = p.homeTeam.name;
    var visitante = p.awayTeam.name;
    var esEnfrentamiento = false;
    if((local == equipoA && visitante == equipoB) || (local == equipoB && visitante == equipoA)){
        esEnfrentamiento = true;
    }

    if (esEnfrentamiento) {
      hayDirectos = true;
      var centro;

      if (p.status == "FINISHED") {
        centro = p.score.fullTime.home + " - " + p.score.fullTime.away;
      } else {
       var fecha = new Date(p.utcDate);
        var dia = fecha.getDate();          
        var mes = fecha.getMonth() + 1;     
        var horas = fecha.getHours();       
        var minutos = fecha.getMinutes();
        if (minutos < 10) {
        minutos = "0" + minutos;
        }  
        if(mes <10){
          mes = "0"+mes;
        }
        if(dia<10){
          dia = "0"+dia;
        }
        if(horas<10){
          horas = "0" + horas;
        }
        centro =  dia + "/" + mes + " " + horas + ":" + minutos;
      }

      texto = texto + "<p class='flex items-center gap-2 text-lg'>Jornada " + p.matchday + ": " + local +'<img src="' + p.homeTeam.crest + '" class="h-10 w-10 object-contain">' +" <b>" + centro + "</b> " +'<img src="' + p.awayTeam.crest + '" class="h-10 w-10 object-contain">'+ visitante + "</p>";
    }
  }

  if (hayDirectos == false) {
    texto += "<p>No hay enfrentamientos entre estos equipos en esta temporada.</p>";
  }

  document.getElementById("comparacion").innerHTML = texto

} 