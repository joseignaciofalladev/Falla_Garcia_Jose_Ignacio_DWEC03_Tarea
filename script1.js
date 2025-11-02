document.getElementById("boton").addEventListener("click", function() {
    const ventana = window.open("", "", "width=600,height=400");

    const fechahoy = new Date();
    const dia = fechahoy.getDate();
    const mes = fechahoy.getMonth() + 1;
    const año = fechahoy.getFullYear();

    const findeanio = new Date(año, 11, 31);

    const diferencia = findeanio - fechahoy;
    const diasfaltantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

    ventana.document.write(`
        <html>
            <head>
                <title>fecha</title>
            </head>
            <body>
                <h2>Hoy es ${dia}/${mes}/${año} y faltan ${diasfaltantes} días para fin de año.</h2>
            </body>
        </html>
    `);
});