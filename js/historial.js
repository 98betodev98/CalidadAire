// =========================================
// DATOS DE PRUEBA
// =========================================

const historial = [

    {
        fecha: "17/07/2026",
        pm25: 7,
        pm10: 14,
        inca: 25,
        estado: "Buena"
    },

    {
        fecha: "16/07/2026",
        pm25: 18,
        pm10: 40,
        inca: 68,
        estado: "Moderada"
    },

    {
        fecha: "15/07/2026",
        pm25: 42,
        pm10: 95,
        inca: 120,
        estado: "Mala"
    },

    {
        fecha: "14/07/2026",
        pm25: 95,
        pm10: 170,
        inca: 210,
        estado: "Muy Mala"
    }

];

function llenarTabla(){

    const tabla =
    document.getElementById("tablaHistorial");

    tabla.innerHTML="";

    historial.forEach(dia=>{

        let color="";

        switch(dia.estado){

            case "Buena":
                color="estado-buena";
                break;

            case "Moderada":
                color="estado-moderada";
                break;

            case "Mala":
                color="estado-mala";
                break;

            default:
                color="estado-muymala";

        }

        tabla.innerHTML+=`

        <tr>

            <td>${dia.fecha}</td>

            <td>${dia.pm25} µg/m³</td>

            <td>${dia.pm10} µg/m³</td>

            <td>${dia.inca}</td>

            <td class="${color}">

                ● ${dia.estado}

            </td>

        </tr>

        `;

    });

}

function actualizarResumen(){

    const promedioPM25 =
        historial.reduce((s,d)=>s+d.pm25,0)/historial.length;

    const promedioPM10 =
        historial.reduce((s,d)=>s+d.pm10,0)/historial.length;

    const promedioINCA =
        historial.reduce((s,d)=>s+d.inca,0)/historial.length;

    document.getElementById("promPM25").innerHTML =
        promedioPM25.toFixed(1)+" µg/m³";

    document.getElementById("promPM10").innerHTML =
        promedioPM10.toFixed(1)+" µg/m³";

    document.getElementById("promINCA").innerHTML =
        promedioINCA.toFixed(0);

    let estado = "🟢 Buena";
    let clase = "estado-buena";

    if(promedioINCA > 50 && promedioINCA <= 100){

        estado = "🟡 Moderada";
        clase = "estado-moderada";

    }
    else if(promedioINCA > 100 && promedioINCA <= 200){

        estado = "🟠 Mala";
        clase = "estado-mala";

    }
    else if(promedioINCA > 200){

        estado = "🔴 Muy Mala";
        clase = "estado-muymala";

    }

    const estadoPromedio =
        document.getElementById("estadoPromedio");

    estadoPromedio.className = clase;

    estadoPromedio.innerHTML = estado;

}

function crearGrafico(){

    const ctx =
    document.getElementById("graficoHistorial");

    new Chart(ctx,{

        type:"line",

        data:{

            labels: historial.map(x=>x.fecha),

            datasets:[

                {

                    label:"Índice INCA",

                    data: historial.map(x=>x.inca),

                    borderColor:"#0d6efd",

                    backgroundColor:"rgba(13,110,253,.15)",

                    fill:true,

                    tension:.4,

                    borderWidth:3,

                    pointRadius:5

                }

            ]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    position:"top"

                }

            },

            scales:{

                y:{

                    beginAtZero:true

                }

            }

        }

    });

}

// =========================================
// INICIAR DASHBOARD
// =========================================

llenarTabla();

actualizarResumen();

crearGrafico();

console.log("Historial cargado correctamente");