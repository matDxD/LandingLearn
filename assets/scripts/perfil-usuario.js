jQuery(document).ready(function ($) {

    // CARGAR INFORMACIÓN BASICA DEL USUARIO
    if (window.location.href == ajax_object_user.urlBase + "/usuario/") {


        let usuario_id = ajax_object_user.usuario;

        fetch(ajax_object.root + `travels/v1/get_user?id=${usuario_id}`).then(response => {
            if (!response.ok) {
                throw new Error(`Error al obtener los datos del usuario ${response.data}`);
            }
            return response.json();
        }).then(data => {
            let usuario_found = JSON.parse(data.usuario);
            let usuario = usuario_found.usuario;
            let nombre = usuario_found.usuarioNombre;
            let apellido = usuario_found.usuarioApellido;
            $('#nombre').val(nombre.metaValue);
            $('#apellido').val(apellido.metaValue);
            $('#nombreVisual').val(usuario.nombreVisual);
            $('#usuario').val(usuario.login);
            $('#email').val(usuario.email);


            fetch(ajax_object.root + `travels/v1/get_client_by_user_id?id=${usuario_id}`).then(response => {
                if (!response.ok) {
                    throw new Error(`Error al obtener los datos del cliente ${response.data}`);
                }
                return response.json();
            }).then(data => {
                let cliente = JSON.parse(data.cliente);
                if (cliente) {

                    $('#cliente_exist').val(1);
                    $('#telefono').val(cliente.telefono);
                    $('#direccion').val(cliente.direccion);
                    $('#identityDocument').val(cliente.documentoIdentidad);
                    $('#identityDocumentType-disp').val(cliente.tipoDocumentoIdentidad);
                    $('#fechaNacimiento').val(cliente.fechaNacimiento);
                    $('#identityDocumentType-no-disp').addClass('d-none');
                    $('#identityDocumentType-disp').removeClass('d-none');
                }

            }).catch(error => {
                console.error("Error:", error);
            }).finally(() => {
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
            });

        }).catch(error => {
            console.error("Error:", error);
        })

    }

    // EDITAR INPUTS DATOS BÁSICOS DEL USUARIO
    $('#btn-editar-datos-usuario').on('click', function (event) {
        event.preventDefault();

        if ($('#cliente_exist').val() == 0) {
            $('#nombreVisual').prop('disabled', false);
            $('#nombre').prop('disabled', false);
            $('#apellido').prop('disabled', false);
            $('#telefono').prop('disabled', false);
            $('#email').prop('disabled', false);
            $('#direccion').prop('disabled', false);
            $('#identityDocumentType-no-desp').prop('disabled', false);
            $('#identityDocument').prop('disabled', false);
            $('#fechaNacimiento').prop('disabled', false);

        } else {
            $('#nombreVisual').prop('disabled', false);
            $('#nombre').prop('disabled', false);
            $('#apellido').prop('disabled', false);
            $('#telefono').prop('disabled', false);
            $('#email').prop('disabled', false);
            $('#direccion').prop('disabled', false);
        }

        $('#div-btn-guardar-dataUser').removeClass('d-none');
        $('#div-btn-editar-dataUser').addClass('d-none');


    })

    // CANCELAR EDITAR INPUTS DATOS BÁSICOS DEL USUARIO
    $('#btn-cancelar-guardar-datos-usuario').on('click', function (event) {
        event.preventDefault();
        if ($('#cliente_exist').val() == 0) {
            $('#nombreVisual').prop('disabled', true);
            $('#nombre').prop('disabled', true);
            $('#apellido').prop('disabled', true);
            $('#telefono').prop('disabled', true);
            $('#email').prop('disabled', true);
            $('#direccion').prop('disabled', true);
            $('#identityDocumentType-no-desp').prop('disabled', true);
            $('#identityDocument').prop('disabled', true);
            $('#fechaNacimiento').prop('disabled', true);
        } else {
            $('#nombreVisual').prop('disabled', true);
            $('#nombre').prop('disabled', true);
            $('#apellido').prop('disabled', true);
            $('#telefono').prop('disabled', true);
            $('#email').prop('disabled', true);
            $('#direccion').prop('disabled', true);
        }

        $('#div-btn-guardar-dataUser').addClass('d-none');
        $('#div-btn-editar-dataUser').removeClass('d-none');


    })

    // MOSTRAR MESAJES EN MODAL
    function mostrarModal(titulo, mensaje, mostrarBotonCerrar = false) {
        $('#userpModalBody').empty().text(mensaje);
        $('#userpModalLabel').text(titulo);

        if (mostrarBotonCerrar) {
            $('#btn-guardar-datos-modal').addClass('d-none');
            $('#btn-cerrar-datos-modal').removeClass('d-none');
        } else {
            $('#btn-guardar-datos-modal').removeClass('d-none');
            $('#btn-cerrar-datos-modal').addClass('d-none');
        }

        $('#userpModal').modal({
            backdrop: 'static',
            keyboard: false
        }).modal('show');
    }


    // VALIDAR DOCUMENTO
    function validateDocument(identityDocumentType, identityDocument) {
        let pattern;

        switch (identityDocumentType) {
            case 'CC':
                pattern = /^\d{6,10}$/;
                return pattern.test(identityDocument);
            case 'CE':
                pattern = /^[a-zA-Z0-9]{5,20}$/;
                return pattern.test(identityDocument);
            case 'NIT':
                pattern = /^\d{9,10}$/;
                return pattern.test(identityDocument);
            case 'PAS':
                pattern = /^[a-zA-Z0-9]{5,20}$/;
                return pattern.test(identityDocument);
            default:
                return false;
        }
    }

    // VALIDAR NUMERO DE TELEFONO CON INDICATIVO DEL PAIS
    function validatePhoneNumber(phone) {

        let phonePattern = /^\+\d{1,3} ?\d{10,14}$/;
        return phonePattern.test(phone);
    }

    // EDAD MINIMA (18) EN INPUT FECHA --CHECKOUT--
    if ($('#fechaNacimiento')) {
        let today = new Date()
        let year = today.getFullYear() - 18;
        let month = ('0' + (today.getMonth() + 1)).slice(-2);
        let day = ('0' + today.getDate()).slice(-2);

        let minBirthDate = `${year}-${month}-${day}`;

        $('#fechaNacimiento').attr('max', minBirthDate);
    }

    // ACTUALIZAR DATOS BÁSICOS DEL USUARIO
    $('#btn-guardar-datos-usuario').on('click', function (event) {
        event.preventDefault();

        let usuario_id = ajax_object_user.usuario;
        let usuario = $('#usuario').val();
        let nombreVisual = $('#nombreVisual').val();
        let nombre = $('#nombre').val();
        let apellido = $('#apellido').val();
        let telefono = $('#telefono').val();
        let tipoDocumentoIdentidad = $('#cliente_exist').val() == 0 ? $('#identityDocumentType-no-disp').val() : $('#identityDocumentType-disp').val();
        let documentoIdentidad = $('#identityDocument').val();
        let fechaNacimiento = $('#fechaNacimiento').val();
        let email = $('#email').val();
        let direccion = $('#direccion').val();

        if (!nombre || !apellido || !telefono || !nombreVisual || !email || !tipoDocumentoIdentidad || !documentoIdentidad || !fechaNacimiento || !direccion) {
            mostrarModal('Advertencia', 'Por favor, llene todos los campos del formulario.', true);
            return;
        }

        if (!validatePhoneNumber(telefono)) {
            mostrarModal('Advertencia', 'Número de teléfono no válido, asegúrese de ingresar el indicativo de su país.', true);
            return;
        }

        if (!validateDocument(tipoDocumentoIdentidad, documentoIdentidad)) {
            mostrarModal('Advertencia', 'Documento de identidad no válido para el tipo de documento elegido.', true);
            return;
        }

        let user_data = new FormData();
        user_data.append('usuario_id', usuario_id);
        user_data.append('usuario', usuario);
        user_data.append('nombreVisual', nombreVisual);
        user_data.append('nombre', nombre);
        user_data.append('apellido', apellido);
        user_data.append('email', email);

        // ACTUALIZAR DATOS DEL USUARIO
        fetch(ajax_object.root + `travels/v1/update_user_data`, {
            method: 'POST',
            body: user_data
        }).then(response => {
            if (!response.ok) {
                throw new Error('No se pudo actualizar los datos del usuario.');
            }
            return response.json();
        }).then(data => {
            if (data.result) {
                return fetch(ajax_object.root + `travels/v1/get_client_by_user_id?id=${usuario_id}`);
            } else {
                mostrarModal('¡Advertencia!', data.mssg, true);
            }
            throw new Error(data.mssg || 'Error inesperado al obtener los datos del cliente.');
        }).then(response => {
            if (!response.ok) {
                throw new Error('No se pudo obtener los datos del cliente.');
            }
            return response.json();
        }).then(data => {
            let cliente_data = new FormData();
            cliente_data.append('telefono', telefono);
            cliente_data.append('tipoDocumentoIdentidad', tipoDocumentoIdentidad);
            cliente_data.append('documentoIdentidad', documentoIdentidad);
            cliente_data.append('fechaNacimiento', fechaNacimiento);
            cliente_data.append('direccion', direccion);
            cliente_data.append('nombre', nombre);
            cliente_data.append('apellido', apellido);
            cliente_data.append('email', email);
            cliente_data.append('usuario_id', usuario_id);
            let cliente = JSON.parse(data.cliente)
            if (cliente) {
                cliente_data.append('id', cliente.id);
                return fetch(ajax_object.root + `travels/v1/update_client`, {
                    method: 'POST',
                    body: cliente_data
                });
            } else {
                return fetch(ajax_object.root + `travels/v1/add_client`, {
                    method: 'POST',
                    body: cliente_data
                });
            }
        }).then(response => {
            if (!response.ok) {
                throw new Error('No se pudo guardar los datos del cliente.');
            }
            return response.json();
        }).then(result => {
            if (result.result) {
                mostrarModal('¡Actualización correcta!', 'Se han actualizado los datos del usuario correctamente.', true);
                $('#nombreVisual').prop('disabled', true);
                $('#nombre').prop('disabled', true);
                $('#apellido').prop('disabled', true);
                $('#telefono').prop('disabled', true);
                $('#email').prop('disabled', true);
                $('#direccion').prop('disabled', true);
                $('#div-btn-guardar-dataUser').addClass('d-none');
                $('#div-btn-editar-dataUser').removeClass('d-none');
            }
        }).catch(error => {

            mostrarModal('Error', 'Hubo un problema al actualizar los datos, por favor inténtelo de nuevo.', true);
            console.error('Error del servidor:', error.message);
        });
    });



    // CARGAR COMPRAS DEL USUARIO
    if (window.location.href == ajax_object_user.urlBase + "/usuario/mis-compras/") {

        let usuario_id = ajax_object_user.usuario;

        fetch(ajax_object.root + `travels/v1/get_carts_by_user_id?id=${usuario_id}`).then(response => {
            if (!response.ok) {
                throw new Error(`Error al obtener las comprar del usuario ${response.data}`);
            }
            return response.json();
        }).then(data => {
            let carritos = JSON.parse(data.carritos);
            if (!(carritos.length === 0)) {

                renderComprasUsuario(carritos);
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');

            } else {
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
                $('#userpModalLabel').text('¡Advertencia!');
                $('#userpModalBody').text('No ha iniciado niguna compra aún.');
                $('#userpModal').modal('show');

            }


        }).catch(error => {
            console.error("Error:", error);
        });

    }


    // RENDERIZAR COMPRAS DEL USUARIO
    async function renderComprasUsuario(data) {
        let $template = $("#purchase-item-template").html();
        let $tbody = $("#purchase-table-body");
        $tbody.empty();

        let index = 1;

        for (let detalle of data) {
            let $clone = $($template);

            $clone.find("th").text(index++);
            $clone.find(".display-fecha").text(detalle.creacionFecha);

            $clone.find(".display-estado").text(detalle.estado.nombre);
            $clone.find(".display-valor-total").text(new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(detalle.valorTotal));

            $clone.find('.btn-detalle').attr('data-carrito_id', `${detalle.id}`).on('click', function () {
                let carritoId = $(this).attr('data-carrito_id');
                localStorage.setItem('verDetalle', 'compra');
                window.location.href = ajax_object.urlBase + `/usuario/ver-detalle?id=${carritoId}`;
            });

            try {

                let cantidades = await detallarServicios(detalle);

                $clone.find(".display-tipo-servicios").text('');
                $clone.find(".display-cantidad").text('');

                if (cantidades.vehiculoCounter > 0) {
                    let servicioText = $clone.find(".display-tipo-servicios").html();
                    $clone.find(".display-tipo-servicios").html(servicioText + 'Servicio Vehículo <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.vehiculoCounter} <br>`);
                }
                if (cantidades.pasaDiaCounter > 0) {
                    let servicioText = $clone.find(".display-tipo-servicios").html();
                    $clone.find(".display-tipo-servicios").html(servicioText + 'Servicio Pasa Día <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.pasaDiaCounter} <br>`);
                }
                if (cantidades.paqTourCounter > 0) {
                    let servicioText = $clone.find(".display-tipo-servicios").html();
                    $clone.find(".display-tipo-servicios").html(servicioText + 'Servicio Paquete Turístico <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.paqTourCounter} <br>`);
                }
            } catch (error) {
                console.error("Error al obtener cantidades de servicios:", error);
            }

            $tbody.append($clone);
        }

    }



    async function detallarServicios(data) {
        try {
            let response = await fetch(ajax_object.root + `travels/v1/get_services_cart?id=${data.id}`);

            if (!response.ok) {
                throw new Error(`Error al obtener detalles de compras del usuario ${response.statusText}`);
            }

            let result = await response.json();
            let carrito_servicio = JSON.parse(result.carrito_servicio);
            let vehiculoCounter = 0;
            let pasaDiaCounter = 0;
            let paqTourCounter = 0;

            carrito_servicio.forEach(item => {
                if (item.servicio.categoriaServicio.id == 1) {
                    vehiculoCounter += 1;
                } else if (item.servicio.categoriaServicio.id == 2) {
                    pasaDiaCounter += 1;
                } else if (item.servicio.categoriaServicio.id == 3) {
                    paqTourCounter += 1;
                }
            });


            return {
                vehiculoCounter,
                pasaDiaCounter,
                paqTourCounter
            };
        } catch (error) {
            console.error("Error:", error);
            return {
                vehiculoCounter: 0,
                pasaDiaCounter: 0,
                paqTourCounter: 0
            };
        }
    }




    // CARGAR DETALLE COMPRA DE USUARIO
    if (window.location.href.includes(ajax_object_user.urlBase + "/usuario/ver-detalle/")) {


        let urlParams = new URLSearchParams(window.location.search);
        let carritoId = urlParams.get('id');

        if (carritoId) {

            fetch(ajax_object.root + `travels/v1/get_services_cart?id=${carritoId}`)
                .then(response => response.json())
                .then(data => {
                    let carritos_servicio = JSON.parse(data.carrito_servicio)
                    renderDetalleCarrito(carritos_servicio);
                    $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
                })
                .catch(error => console.error('Error al obtener los servicios del carrito:', error));

        }

    }

    // RENDERIZAR DETALLE COMPRAS DEL USUARIO

    function renderDetalleCarrito(data) {
        let $template = $("#user-cart-detail-template").html();

        let total_carrito = $(".display-total-carrito");

        let verDetalle = localStorage.getItem('verDetalle');

        if (verDetalle) {
            if (verDetalle == 'compra') {
                $('.nic').addClass('active');
            } else if (verDetalle == 'ordenServicio') {
                $('.nios').addClass('active');
            }
        }

        let total = 0;
        console.log(data)
        data.forEach(detalle => {
            let $clone = $($template);

            $clone.find(".display-nombre").text(detalle.servicio.nombre);
            $clone.find(".display-fecha").text(detalle.servicioFecha);
            $clone.find(".display-hora").text(detalle.servicioHora);
            $clone.find(".display-cant_adultos").text(detalle.cantidadAdultos);
            if (detalle.cantidadNinios) {
                $clone.find(".display-cant_ninios").text(detalle.cantidadNinios);

            }
            $clone.find(".display-valor").text(new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(detalle.valorCarritoServicio));

            total += parseInt(detalle.valorCarritoServicio, 10);


            total_carrito.before($clone);
        });

        $("#user-total-carrito").text(new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(total));
        $(".display-contador").text(data.length);
    }



    $('#btn-regresar-mis-compras').on('click', function (event) {
        event.preventDefault();
        let verDetalle = localStorage.getItem('verDetalle');
        if (verDetalle) {
            if (verDetalle == 'compra') {
                window.location.href = ajax_object.urlBase + "/usuario/mis-compras/";
            } else if (verDetalle == 'ordenServicio') {
                window.location.href = ajax_object.urlBase + "/usuario/ordenes-de-servicio/"
            }
            localStorage.removeItem('verDetalle');
        } else {
            window.location.href = ajax_object.urlBase + "/usuario/";
        }


    })

    // RENDERIZAR ORDENES DE SERVICIO
    async function renderOrdenesServicio(data) {
        let $template = $("#ordenes-servicio-usuario").html();
        let $tbody = $("#ordenes-servicio-body");
        $tbody.empty();

        let index = 1;

        for (let orden of data) {
            let $clone = $($template);

            $clone.find("th").text(index++);
            $clone.find(".display-fecha").text(orden.creacionFecha);

            $clone.find(".display-pago").text(orden.pago.metodoPago.toUpperCase());

            $clone.find('.btn-detalle').attr('data-carrito_id', `${orden.carrito.id}`).on('click', function () {
                let carritoId = $(this).attr('data-carrito_id');
                localStorage.setItem('verDetalle', 'ordenServicio');
                window.location.href = ajax_object.urlBase + `/usuario/ver-detalle?id=${carritoId}`;
            });

            $clone.find('.btn-descargar').attr('data-orden_id', `${orden.id}`).on('click', function () {
                let ordenId = $(this).attr('data-orden_id');
                localStorage.setItem('verDetalle', 'ordenServicio');
                window.location.href = ajax_object.urlBase + `/usuario/ordenes-de-servicio/detalle-orden-servicio/?id=${ordenId}`;
            });


            $clone.find(".display-servicio").text('');
            $clone.find(".display-cantidad").text('');


            try {
                let cantidades = await detallarServicios(orden.carrito);


                if (cantidades.vehiculoCounter > 0) {
                    let servicioText = $clone.find(".display-servicio").html();
                    $clone.find(".display-servicio").html(servicioText + 'Servicio Vehículo <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.vehiculoCounter} <br>`);
                }
                if (cantidades.pasaDiaCounter > 0) {
                    let servicioText = $clone.find(".display-servicio").html();
                    $clone.find(".display-servicio").html(servicioText + 'Servicio Pasa Día <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.pasaDiaCounter} <br>`);
                }
                if (cantidades.paqTourCounter > 0) {
                    let servicioText = $clone.find(".display-servicio").html();
                    $clone.find(".display-servicio").html(servicioText + 'Servicio Paquete Turístico <br>');
                    let cantidadServicioText = $clone.find(".display-cantidad").html();
                    $clone.find(".display-cantidad").html(cantidadServicioText + `${cantidades.paqTourCounter} <br>`);
                }
            } catch (error) {
                console.error("Error al obtener cantidades de servicios:", error);
            }


            $tbody.append($clone);
        }
    }


    // CARGAR ORDENES DE SERVICIO DEL USUARIO
    if (window.location.href == ajax_object_user.urlBase + "/usuario/ordenes-de-servicio/") {

        let usuario_id = ajax_object_user.usuario;

        fetch(ajax_object.root + `travels/v1/get_ordenes_servicio_by_user_id?id=${usuario_id}`).then(response => {
            if (!response.ok) {
                throw new Error(`Error al obtener las ordenes de servicio del usuario ${response.data}`);
            }
            return response.json();
        }).then(data => {
            let ordenesServicio = JSON.parse(data.ordenesServicio)
            if (!(ordenesServicio.length === 0)) {
                renderOrdenesServicio(ordenesServicio);
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
            } else {
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
                $('#userpModalLabel').text('¡Advertencia!');
                $('#userpModalBody').text('Aun no tiene ninguna orden de servicio.');
                $('#userpModal').modal('show');

            }


        }).catch(error => {
            console.error("Error:", error);
        });

    }

    //DETALLE DE ORDEN DE SERVICIO
    if (window.location.href.includes(ajax_object_user.urlBase + "/usuario/ordenes-de-servicio/detalle-orden-servicio/")) {

        let verDetalle = localStorage.getItem('verDetalle');
        if (verDetalle) {

            if (verDetalle == 'ordenServicio') {
                $('.nios').addClass('active');
            }
            localStorage.removeItem('verDetalle');
        }

        let urlParams = new URLSearchParams(window.location.search);
        let ordenServicioId = urlParams.get('id');

        fetch(ajax_object.root + `travels/v1/get_orden_servicio_by_id?id=${ordenServicioId}`).then(response => {
            if (!response.ok) {
                throw new Error(`Error al obtener orden de servicio del usuario ${response.data}`);
            }
            return response.json();
        }).then(data => {
            let ordenServicio = JSON.parse(data.ordenServicio);
            if (ordenServicio) {
                $('#fechaOrden').text(ordenServicio.creacionFecha);
                $('#idOrden').text(ordenServicio.id);
                $('#nombreCliente').text(ordenServicio.carrito.cliente.nombre + " " + ordenServicio.carrito.cliente.apellido);
                $('#direccionCliente').text(ordenServicio.carrito.cliente.direccion);
                $('#telefonoCliente').text(ordenServicio.carrito.cliente.telefono);
                $('#subtotalOrden').text(new Intl.NumberFormat('es-CO', {
                    style: 'currency',
                    currency: 'COP',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(ordenServicio.carrito.valorTotal));
                $('#totalOrden').text(new Intl.NumberFormat('es-CO', {
                    style: 'currency',
                    currency: 'COP',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(ordenServicio.carrito.valorTotal));

                fetch(ajax_object.root + `travels/v1/get_services_cart?id=${ordenServicio.carrito.id}`).then(response => {
                    if (!response.ok) {
                        throw new Error("Error al obtener los detalles de la orden");
                    }
                    return response.json();
                }).then(dataDetalle => {
                    let carrito_servicio = JSON.parse(dataDetalle.carrito_servicio)
                    if (carrito_servicio) {
                        renderCarritoOrden(carrito_servicio);
                        $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
                    }
                }).catch(error => {
                    console.error("Error:", error);
                });
            } else {
                $('#loader-user-profile').removeClass('d-flex').addClass('d-none');
                $('#userpModalLabel').text('¡Advertencia!');
                $('#userpModalBody').text('Error al obtener orden de servicio del usuario.');
                $('#userpModal').modal('show');

            }



        }).catch(error => {
            console.error("Error:", error);
        });

    }

    // CARGAR ITEMS COMPRADOS DE LA ORDEN DE SERVICIO PARA LA PLANTILLA A DESCARGAR
    function renderCarritoOrden(datos) {
        let template = $('#carrito_servicio_orden');
        let serviciosTbody = $('#servicios');


        serviciosTbody.empty();

        datos.forEach(detalle => {

            let clone = $(template.html().trim());


            clone.find('#nombreServicio').text(detalle.servicio.nombre);
            clone.find('#fechaServicio').text(detalle.servicioFecha);
            clone.find('#horaServicio').text(detalle.servicioHora);
            clone.find('#tipoServicio').text(detalle.servicio.categoriaServicio.nombre);
            clone.find('#cantidadAdultosServicio').text(detalle.cantidadAdultos);
            clone.find('#cantidadNiniosServicio').text(detalle.cantidadNinios > 0 ? detalle.cantidadNinios : '');
            clone.find('#valorServicio').text(new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(detalle.valorCarritoServicio));

            // Inserta el template clonado en el tbody
            serviciosTbody.append(clone);
        });


    }


    // BOTÓN REDUCIR Ó AMPLIAR SIDEBAR
    $('#sidebarToggle').on('click', function () {

        $('#accordionSidebar').toggleClass('toggled');
    });


})

