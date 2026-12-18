
$(document).ready(function () {

    // VALIDAR FORMULARIO AL ENVIAR
    $("#formContacto").on("submit", function (event) {

        event.preventDefault();

        let errores = [];

        // Obtener valores
        let nombre = $("#nombre").val().trim();
        let correo = $("#correo").val().trim();
        let telefono = $("#telefono").val().trim();
        let mensaje = $("#mensaje").val().trim();

        // Limpiar errores anteriores
        $(".form-control").removeClass("campo-error");
        $(".error-texto").remove();

        // VALIDAR NOMBRE
        if (nombre.length < 3) {
            errores.push("El nombre debe tener al menos 3 caracteres.");
            $("#nombre").addClass("campo-error");
        }

        // VALIDAR CORREO
        let expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expresionCorreo.test(correo)) {
            errores.push("Ingresa un correo electrónico válido.");
            $("#correo").addClass("campo-error");
        }

        // VALIDAR TELÉFONO ECUATORIANO
        let expresionTelefono = /^09\d{8}$/;

        if (!expresionTelefono.test(telefono)) {
            errores.push("El teléfono debe tener 10 dígitos y comenzar con 09.");
            $("#telefono").addClass("campo-error");
        }

        // VALIDAR CHOICE (RADIO BUTTON)
        let region = $("input[name='region']:checked").val();

        if (!region) {
            errores.push("Debes seleccionar una región gastronómica.");
        }

        // VALIDAR CHECKBOX (MÍNIMO 2)
        let platosSeleccionados = $(".plato-checkbox:checked").length;

        if (platosSeleccionados < 2) {
            errores.push("Debes seleccionar al menos 2 platos típicos.");
        }

        // VALIDAR MENSAJE
        if (mensaje.length < 10) {
            errores.push("El mensaje debe tener al menos 10 caracteres.");
            $("#mensaje").addClass("campo-error");
        }

        // MOSTRAR RESULTADO
        if (errores.length > 0) {

            let contenido = "<h5 class='text-danger'>Se encontraron errores:</h5>";
            contenido += "<ul>";

            errores.forEach(function (error) {
                contenido += "<li>" + error + "</li>";
            });

            contenido += "</ul>";

            $("#tituloModal").text("Formulario incompleto");
            $("#contenidoModal").html(contenido);

            $("#modalResultado").modal("show");

        } else {

            let contenido = `
                <div class="text-center">
                    <h4 class="text-success">¡Formulario enviado correctamente!</h4>
                    <p>Gracias por visitar Sabores del Ecuador.</p>
                    <p>Hemos recibido tus datos correctamente.</p>
                </div>
            `;

            $("#tituloModal").text("¡Envío exitoso!");
            $("#contenidoModal").html(contenido);

            $("#modalResultado").modal("show");

            // Limpiar formulario
            $("#formContacto")[0].reset();
        }

    });

    // LIMPIAR FORMULARIO Y ERRORES
    $("#formContacto").on("reset", function () {

        setTimeout(function () {
            $(".campo-error").removeClass("campo-error");
            $(".error-texto").remove();
        }, 0);

    });

});
