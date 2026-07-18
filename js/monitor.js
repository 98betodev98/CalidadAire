
// =========================
// GRÁFICO PM2.5
// =========================

const ctx = document.getElementById("graficoPM25");

const grafico = new Chart(ctx, {

    type: "line",

    data: {

        labels: [],

        datasets: [{

            label: "PM2.5 (µg/m³)",

            data: [],

            borderColor: "#0d6efd",

            backgroundColor: "rgba(13,110,253,.15)",

            borderWidth: 3,

            fill: true,

            tension: .35

        }]

    },

    options: {

        responsive: true,

        animation: false,

        scales: {

            y: {

                beginAtZero: true

            }

        }

    }

});


async function cargarDatos() {

    try {

        const respuesta = await fetch("https://gases-api.vercel.app/api/measurements");

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la información de la API.");
        }

        const datos = await respuesta.json();

        console.clear();
        console.log("Nueva lectura");
        console.log(datos);

        // ===============================
        // TARJETAS
        // ===============================

        document.getElementById("temperatura").innerHTML =
            `${datos.temperature_c} °C`;

        document.getElementById("humedad").innerHTML =
            `${datos.humidity_percent} %`;

        document.getElementById("co2").innerHTML =
            `${datos.co2_ppm} ppm`;

        document.getElementById("pm1").innerHTML =
            `${datos.particles.pm1_ug_m3} µg/m³`;

        document.getElementById("pm25").innerHTML =
            `${datos.particles.pm25_ug_m3} µg/m³`;

        document.getElementById("pm10").innerHTML =
            `${datos.particles.pm10_ug_m3} µg/m³`;

        document.getElementById("gas").innerHTML =
            datos.mq135.gas_index;


        // ===============================
        // CLASIFICACIÓN DETECTADA
        // ===============================

        let clasificacion = "Sin clasificación";

        if (datos.classification != null) {

            clasificacion = datos.classification
                .replaceAll("_", " ")
                .replace(/\b\w/g, l => l.toUpperCase());

        }

        document.getElementById("clasificacion").innerHTML = clasificacion;


        // ===============================
        // ESTADO GENERAL
        // ===============================

        let estado = "";
        let descripcion = "";
        let recomendaciones = "";

        const pm25 = datos.particles.pm25_ug_m3;

        if (pm25 <= 12) {

            estado = "🟢 Buena";

            descripcion =
                "La calidad del aire es satisfactoria.";

            recomendaciones = `
                <li>Puede realizar actividades al aire libre.</li>
                <li>No existen riesgos para la población.</li>
            `;

        }

        else if (pm25 <= 25) {

            estado = "🟡 Moderada";

            descripcion =
                "Las personas sensibles deben tomar precauciones.";

            recomendaciones = `
                <li>Las personas sensibles deben reducir esfuerzos prolongados.</li>
                <li>La población general puede continuar sus actividades normalmente.</li>
            `;

        }

        else if (pm25 <= 125) {

            estado = "🟠 Mala";

            descripcion =
                "La contaminación puede afectar a personas sensibles.";

            recomendaciones = `
                <li>Evite actividades físicas intensas al aire libre.</li>
                <li>Mantenga puertas y ventanas cerradas.</li>
                <li>Se recomienda el uso de mascarilla.</li>
            `;

        }

        else {

            estado = "🔴 Muy Mala";

            descripcion =
                "La calidad del aire representa un riesgo para toda la población.";

            recomendaciones = `
                <li>Evite salir si no es necesario.</li>
                <li>Use mascarilla de protección.</li>
                <li>Mantenga los ambientes cerrados.</li>
                <li>Proteja especialmente a niños y adultos mayores.</li>
            `;

        }

        document.getElementById("estadoGeneral").innerHTML = estado;

        document.getElementById("descripcionEstado").innerHTML = descripcion;

        document.getElementById("recomendaciones").innerHTML = recomendaciones;


        // ===============================
        // HORA DE ACTUALIZACIÓN
        // ===============================

        document.getElementById("ultimaActualizacion").innerHTML =
            new Date(datos.sampled_at).toLocaleTimeString();

            //============================
            // Información del sistema
            //============================

            let estadoSistema = "Desconocido";

            switch (datos.status) {

                case "idle":
                    estadoSistema = "🟢 En espera";
                    break;

                case "running":
                    estadoSistema = "🟡 Simulación en ejecución";
                    break;

                case "finished":
                    estadoSistema = "🔵 Simulación finalizada";
                    break;

                default:
                    estadoSistema = datos.status;
            }

            document.getElementById("estadoSistema").innerHTML = estadoSistema;

            let simulacion = "Sin simulación";

            if (datos.active_simulation != null) {

                simulacion = datos.active_simulation
                    .replaceAll("_", " ")
                    .replace(/\b\w/g, l => l.toUpperCase());

            }

            document.getElementById("simulacion").innerHTML = simulacion;

            document.getElementById("tiempo").innerHTML =
                datos.elapsed_real_seconds + " segundos";

            document.getElementById("sample").innerHTML =
                datos.sample_id;

            document.getElementById("lectura").innerHTML =
                new Date(datos.sampled_at).toLocaleTimeString();

            const barra =
            document.getElementById("barraProgreso");

            barra.style.width =
            datos.progress_percent + "%";

            barra.innerHTML =
            datos.progress_percent + "%";
            //========================
            // Actualizar gráfico
            //========================

            grafico.data.labels.push(
                new Date(datos.sampled_at).toLocaleTimeString()
            );

            grafico.data.datasets[0].data.push(
                datos.particles.pm25_ug_m3
            );

            // Mantener solo las últimas 20 muestras

            if(grafico.data.labels.length>20){

                grafico.data.labels.shift();

                grafico.data.datasets[0].data.shift();

            }

            grafico.update();
    }

    catch (error) {

        console.error(error);

    }

}




cargarDatos();

setInterval(cargarDatos, 5000);