jQuery(document).ready(function ($) {
    let input = document.querySelector(".input-phone");
    let iti;
    if (input) {
        iti = window.intlTelInput(input, {
            initialCountry: "auto",
            geoIpLookup: function (callback) {
                $.get('https://ipinfo.io', function () { }, "jsonp").always(function (resp) {
                    let countryCode = (resp && resp.country) ? resp.country : "us";
                    callback(countryCode);
                });
            },
            utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
        });
    }

    window.onload = function () {

        let servicioDiasDisponibles = '';
        let servicio = '';
        if (window.location.href.includes(ajax_object_user.urlBase + "/services/detail/")) {
            let isTour = $('#isTour').val();
            let id_servicio = $('#id_servicio').val();
            let data = new FormData();
            data.append('id', id_servicio);            
            if (isTour) {
                fetch(ajax_object.root + 'travels/v1/queryservice_tours', {
                    method: 'POST',
                    body: data
                })
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            servicio = JSON.parse(result.data);

                            fetch(ajax_object.root + `travels/v1/get_service_availability_by_service_id?id=${servicio.servicio.id}&origin=2`)
                                .then(response => response.json())
                                .then(result => {
                                    if (result.result) {
                                        let disponibilidad = JSON.parse(result.data);

                                        let diasDisponibles = disponibilidad
                                            .map(disp => disp.diaSemana)
                                            .filter((value, index, self) => self.indexOf(value) === index);
                                        servicioDiasDisponibles = diasDisponibles;
                                        $('#fecha_servicio').prop('disabled', false)
                                        if (servicioDiasDisponibles && servicioDiasDisponibles.length > 0) {
                                            $('#diasDisp').text('');
                                            servicioDiasDisponibles.forEach(item => {
                                                $('#diasDisp').append(item + ', ');
                                            });
                                            $('#diasDisp').text($('#diasDisp').text().substring(0,$('#diasDisp').text().length - 2));
                                            $('#diasDisp').css({ 'color': '#FE7000' });
                                        } else {
                                            $('#diasDisp').text('Sin disponibilidad')
                                                .css({ 'color': '#a9a9a9', 'font-weight': 'bold' });
                                        }

                                    } else {
                                        alert('Error: ' + result.mssg);
                                    }
                                })
                                .catch(error => console.error('Error:', error));

                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                fetch(ajax_object.root + 'travels/v1/queryservicecars', {
                    method: 'POST',
                    body: data
                })
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            servicio = JSON.parse(result.data);

                            fetch(ajax_object.root + `travels/v1/get_service_availability_by_service_id?id=${servicio.servicio.id}&origin=2`)
                                .then(response => response.json())
                                .then(result => {
                                    if (result.result) {                                        
                                        let disponibilidad = JSON.parse(result.data);
                                        let diasDisponibles = disponibilidad
                                            .map(disp => disp.diaSemana)
                                            .filter((value, index, self) => self.indexOf(value) === index);
                                        servicioDiasDisponibles = diasDisponibles;                                        
                                        $('#fecha_servicio').prop('disabled', false)

                                        if (servicioDiasDisponibles && servicioDiasDisponibles.length > 0) {
                                            $('#diasDisp').text('');
                                            servicioDiasDisponibles.forEach(item => {
                                                $('#diasDisp').append(item + ', ');
                                            });
                                            $('#diasDisp').text($('#diasDisp').text().substring(0,$('#diasDisp').text().length - 2));
                                            $('#diasDisp').css({ 'color': '#FE7000' });
                                        } else {
                                            $('#diasDisp').text('Sin disponibilidad')
                                                .css({ 'color': '#a9a9a9', 'font-weight': 'bold' });
                                        }

                                    } else {
                                        alert('Error: ' + result.mssg);
                                    }
                                })
                                .catch(error => console.error('Error:', error));

                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            }

        }


        //MANEJO DE FECHAS DISPONIBLES EN CHECKOUT
        $('.add_fecha_servicio').on('change', function () {

            let fechaSeleccionada = new Date(this.value);
            let diaSemana = fechaSeleccionada.getDay();
            let diasNombres = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];
            let nombreDia = diasNombres[diaSemana];

            if (!servicioDiasDisponibles.includes(nombreDia)) {

                $('#infoModalLabel').text("¡Advertencia!");
                $('#modalInfoMessage').text(`Lo sentimos, por ahora, los dias ${nombreDia} no brindamos este servicio, elija otra fecha, por favor`);
                $('#infoModal').modal('show');
                $('#fecha_servicio').val('');
                $('#select_hour').prop('disabled', true)
                limpiarHoras();

            } else {
                $('#select_hour').prop('disabled', true)
                limpiarHoras();
                fetch(ajax_object.root + `travels/v1/get_service_availability_day_by_service_id?id=${servicio.servicio.id}&dia=${nombreDia}&esTour=${$('#isTour').val()}`)
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            let disponibilidad = JSON.parse(result.data);
                            renderizarHoras(disponibilidad);
                            $('#select_hour').prop('disabled', false)
                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));

            }

        });


        //MANEJO DE FECHAS DISPONIBLES EN RESERVATION
        $('tbody').on('change', '.edit-fecha_servicio', function () {
            let fechaSeleccionada = new Date(this.value);
            let diaSemana = fechaSeleccionada.getDay();
            let diasNombres = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];
            let nombreDia = diasNombres[diaSemana];
            let servicio_id = $(this).data('id_servicio')
            let carrito_id = $(this).data('id_carrito')

            let disp = localStorage.getItem('servicio_' + servicio_id)
            if (!disp.includes(nombreDia)) {
                $('#infoModalLabel').text("Lo sentimos");
                $('#modalInfoMessage').text(`Por ahora, no hay disponibilidad los días ${nombreDia}, por favor, elija otra fecha`);
                $('#infoModal').modal('show');
            } else {
                fetch(ajax_object.root + `travels/v1/get_service_availability_day_by_service_id?id=${servicio_id}&dia=${nombreDia}&esTour=${$('#isTour').val()}`)
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            let disponibilidad = JSON.parse(result.data);                            
                            renderizarHorasAct(disponibilidad, carrito_id, '#hora_servicio_');
                            $('#hora_servicio_ ' + carrito_id).prop('disabled', false)
                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));

            }

        });

        //MANEJO DE FECHAS DISPONIBLES EN RESERVATION -- MODAL --
        $('.edit-fecha_servicio').on('change', function () {
            let fechaSeleccionada = new Date(this.value);
            let diaSemana = fechaSeleccionada.getDay();
            let diasNombres = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];
            let nombreDia = diasNombres[diaSemana];
            let servicio_id = $(this).data('id_servicio')
            let carrito_id = $(this).data('id_carrito')

            let disp = localStorage.getItem('servicio_' + servicio_id)
            if (!disp.includes(nombreDia)) {
                $('#infoModalLabel').text("Lo sentimos");
                $('#modalInfoMessage').text(`Por ahora, no hay disponibilidad los días ${nombreDia}, por favor, elija otra fecha`);
                $('#infoModal').modal('show');
            } else {
                fetch(ajax_object.root + `travels/v1/get_service_availability_day_by_service_id?id=${servicio_id}&dia=${nombreDia}&esTour=${$('#isTour').val()}`)
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            let disponibilidad = JSON.parse(result.data);                            
                            renderizarHorasAct(disponibilidad, carrito_id, '#hora_servicio_modal_');
                            $('#hora_servicio_ ' + carrito_id).prop('disabled', false)
                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));

            }

        });


        function renderizarHoras(disponibilidad) {
            let selectHour = $('#select_hour');
            selectHour.empty();

            let optionTemplate = $('#template_option_hora')[0].content.cloneNode(true);
            $(optionTemplate).find('option').text('Seleccione una hora').val('');
            selectHour.append(optionTemplate);

            disponibilidad.forEach(disp => {
                let optionTemplate = $('#template_option_hora')[0].content.cloneNode(true);
                $(optionTemplate).find('option').val(disp.hora).text(disp.hora);
                selectHour.append(optionTemplate);
            });
        }

        function renderizarHorasAct(disponibilidad, carrito_id, pref_modal) {
            let selectHour = $(pref_modal + carrito_id);

            if (selectHour.length) {
                selectHour.empty();

                selectHour.append($('<option>', {
                    value: '',
                    text: 'Seleccione una hora'
                }));

                if (Array.isArray(disponibilidad) && disponibilidad.length > 0) {

                    disponibilidad.forEach(disp => {
                        selectHour.append($('<option>', {
                            value: disp.hora,
                            text: disp.hora
                        }));
                    });

                    selectHour.prop('disabled', false).removeClass('d-none');
                } else {
                }
            } else {
                console.error("El elemento select de horas no está presente en el DOM");
            }
        }



        function limpiarHoras() {
            renderizarHoras([]);
        }


        let fechaServicioInput = $('.fecha_servicio');
        if (fechaServicioInput) {
            let today = new Date().toISOString().split('T')[0];
            $('.fecha_servicio').attr('min', today);
        }

        function formatCurrency(value) {
            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " COP";
        }

        //AGREGAR AL CARRITO

        $('#request').on('submit', function (event) {
            event.preventDefault();
            let data = new FormData(this);
            let n_adultos = parseInt(data.get('n_adultos'))
            let n_ninios = parseInt(data.get('n_ninios'))
            let cant_adultos = $(this).data('cant-adultos')
            let cant_ninios = $(this).data('cant-ninios')
            let creacion_fecha = $(this).data('creacion-fecha')
            let creacion_user = $(this).data('creacion-user');
            data.append('creacion_fecha', creacion_fecha)
            data.append('creacion_user', creacion_user)

            let isValid = true;
            let infoMessage = "";


            if (n_adultos > cant_adultos || n_adultos <= 0) {
                isValid = false;
                infoMessage = "Este servicio admite entre 1 y " + cant_adultos + " adultos máximo";
            } else if (cant_ninios > 0 && n_ninios > cant_ninios) {
                isValid = false;
                infoMessage = "Este servicio admite  " + cant_ninios + " niños máximo.";
            }
            else if ($('#select_hour').val() == "" )
            {
                isValid = false;
                infoMessage = "Debe seleccionar una hora para el servicio";
            }

            if (!isValid) {
                $('#infoModalLabel').text("¡Advertencia!");
                $('#modalInfoMessage').text(infoMessage);
                $('#infoModal').modal('show');

            } else {
                $('#btn_add_to_cart').text('Cargando...').attr('disabled', true);

                fetch(ajax_object.root + 'travels/v1/add_to_cart', {
                    method: 'POST',
                    body: data
                })
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {

                            if (result.duplicado) {
                                $('#infoModalLabel').text("¡Advertencia!");
                                $('#modalInfoMessage').text(result.mssg);
                                $('#infoModal').modal('show');
                                $('#btn_add_to_cart').text('RESERVAR').attr('disabled', false);

                            } else {

                                window.location.href = result.redirect_url;
                            }
                        } else {
                            alert('Error: ' + result.mssg);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            }

        });
        //ELIMINAR DEL CARRITO
        $('tbody').on('click', '.btn_eliminar', function () {
            $(`.btn_eliminar_${$(this).data('id_detalle')}`).text('Eliminando...').prop('disabled', true);
            $('.btn_eliminar').prop('disabled', true);
            $('.btn_editar').prop('disabled', true);
            $('#pagar').prop('disabled', true);

            let data = new FormData();

            data.append('id', $(this).data('id_detalle'))
            data.append('usuario_actualizacion', ajax_object.usuario)


            fetch(ajax_object.root + 'travels/v1/remove_from_cart', {
                method: 'POST',
                body: data
            })
                .then(response => response.json())
                .then(result => {
                    if (result.result) {
                        let carrito_servicio_deleted = JSON.parse(result.carrito_servicio_deleted)
                        $('tr[data-id_detalle="' + carrito_servicio_deleted.id + '"]').remove();
                    } else {
                        alert('Error: ' + result.mssg);
                    }
                })
                .catch(error => console.error('Error:', error))
                .finally(() => {
                    $('.btn_eliminar').prop('disabled', false);
                    $('.btn_editar').prop('disabled', false);
                    $('#pagar').prop('disabled', false);



                });
        });

        //REMOVER VELIDACION EN INPUTS ACTUALIZAR --MODAL RESPOSIVE RESERVATION--
        $('.input-modal-form').on('input', function () {
            $('#modal-n_adultos').removeClass('error');
            $('#modal-n_ninios').removeClass('error');
            $('.error-message').hide().text('');

        });

        // ACTUALIZAR EN EL CARRITO
        $('tbody').on('click', '.btn_editar', function () {
            let $tr = $(this).closest('tr');
            let isEditing = $(this).hasClass('is-editing');
            let cmx_adultos = $(this).data('cmx_adultos')
            let cmx_ninios = $(this).data('cmx_ninios')
            $('.btn_editar').prop('disabled', true);
            $('.btn_eliminar').prop('disabled', true);
            $('#pagar').prop('disabled', true);

            $(this).prop('disabled', false);

            if ($(window).width() < 769) {
                $('#editModal').modal('show');

                $('#modal-btn-guardar').data('cmx_adultos', cmx_adultos);
                $('#modal-btn-guardar').data('cmx_ninios', cmx_ninios);
                $('#modal-id_detalle').val($tr.data('id_detalle'));
                $('#modal-id_servicio').val($(this).data('id_servicio'));
                $('#modal-n_adultos').val($tr.find('.display-n_adultos').text());
                $tr.find('.display-n_ninios').text() !== '' ? $('#modal-n_ninios').val($tr.find('.display-n_ninios').text()) : $('#modal-n_ninios').addClass('d-none');
                $tr.find('.display-n_ninios').text() !== '' ? $('#modal-label-n_ninios').removeClass('d-none') : $('#modal-label-n_ninios').addClass('d-none');
                $('#modal-fecha_servicio').val($tr.find('.display-fecha_servicio').text())
                    .attr('data-id_servicio', $(this).data('id_servicio'))
                    .attr('data-id_carrito', $tr.data('id_detalle'));
                $('#initial-option').val($tr.find('.display-hora_servicio').text()).text($tr.find('.display-hora_servicio').text());
                $('.edit-hora_servicio_modal').prop('id', 'hora_servicio_modal_' + $tr.data('id_detalle'));


                // ACTUALIZAR EN MODAL --RESPONSIVE--
                $('#modal-btn-guardar').on('click', function () {


                    let today = new Date().toISOString().split('T')[0];
                    $('#modal-fecha_servicio').attr('min', today);
                    let id_detalle = $('#modal-id_detalle').val();
                    let id_servicio = $('#modal-id_servicio').val();
                    let n_adultos = $('#modal-n_adultos').val();
                    let n_ninios = $('#modal-n_ninios').val();
                    let fecha_servicio = $('#modal-fecha_servicio').val();
                    let hora_servicio = $('#hora_servicio_modal_' + id_detalle).val();

                    let data = new FormData();
                    data.append('id', id_detalle);
                    data.append('id_servicio', id_servicio);
                    data.append('n_adultos', n_adultos);
                    data.append('n_ninios', $tr.find('.edit-n_ninios').val() ? $tr.find('.edit-n_ninios').val() : 0)
                    data.append('fecha_servicio', fecha_servicio);
                    data.append('hora_servicio', hora_servicio);
                    data.append('usuario_actualizacion', ajax_object.usuario);

                    let isValid = true;

                    if (n_adultos > cmx_adultos || n_adultos <= 0) {
                        isValid = false;
                        $('#modal-n_adultos').siblings($('#error-message')).text("Este servicio admite entre 1 y " + cmx_adultos + " adultos máximo").show();;
                        $('#modal-n_adultos').addClass('error');
                        return;

                    } else if (n_ninios > cmx_ninios) {
                        isValid = false;
                        $('#modal-n_ninios').siblings($('#error-message')).text("Este servicio admite  " + cmx_ninios + " niños máximo").show();;
                        $('#modal-n_ninios').addClass('error');
                        return;
                    }

                    if (isValid) {
                        fetch(ajax_object.root + 'travels/v1/update_cart_detail', {
                            method: 'POST',
                            body: data
                        }).then(response => response.json())
                            .then(result => {
                                if (result.result) {
                                    let carrito_servicios_upd = JSON.parse(result.carrito_servicio);
                                    let $tr = $('tr[data-id_detalle="' + id_detalle + '"]');
                                    $tr.find('.display-n_adultos').text(n_adultos);
                                    if (n_ninios > 0) {
                                        $tr.find('.display-n_ninios').text(n_ninios);
                                    } else {
                                        $tr.find('.display-n_ninios').text("");
                                    }
                                    $tr.find('#total_detalle_carrito').text("$" + formatCurrency(carrito_servicios_upd.valorCarritoServicio));
                                    $tr.find('.display-fecha_servicio').text(fecha_servicio);
                                    $tr.find('.display-hora_servicio').text(hora_servicio);
                                    $('#modal-n_adultos').removeClass('error');
                                    $('#modal-n_ninios').removeClass('error');
                                    $('.error-message').hide().text('');
                                    $('#editForm').addClass('d-none');
                                    $('#modal-btn-guardar').addClass('d-none');
                                    $('#modal-btn-cerrar').addClass('d-none');

                                    $('#success').removeClass('d-none');
                                    setTimeout(() => {
                                        $('#editModal').modal('hide');
                                        $('#success').addClass('d-none');
                                        $('#editForm').removeClass('d-none');
                                        $('#modal-btn-guardar').removeClass('d-none');
                                        $('#modal-btn-cerrar').removeClass('d-none');
                                    }, 2000);

                                } else {
                                    alert('Error: ' + result.mssg);
                                }
                            })
                            .catch(error => console.error('Error:', error))
                            .finally(() => {
                                $('.btn_editar').prop('disabled', false);
                                $('.btn_eliminar').prop('disabled', false);
                                $('#pagar').prop('disabled', false);


                            });
                    }


                });

                $('#editModal .btn-close, #editModal .btn-secondary').on('click', function () {
                    $('#editModal').modal('hide');
                });

            }
            //ACTUALIZAR EN LA TABLA
            if (isEditing) {
                let carrito_id = $tr.data('id_detalle');
                let data = new FormData();
                data.append('id', $tr.data('id_detalle'))
                data.append('id_servicio', $(this).data('id_servicio'))
                data.append('n_adultos', $tr.find('.edit-n_adultos').val())
                data.append('n_ninios', $tr.find('.edit-n_ninios').val() ? $tr.find('.edit-n_ninios').val() : 0)
                data.append('fecha_servicio', $tr.find('.edit-fecha_servicio').val())
                data.append('hora_servicio', $tr.find('.edit-hora_servicio').val())
                data.append('usuario_actualizacion', ajax_object.usuario)

                let n_adultos = data.get('n_adultos')
                let n_ninios = data.get('n_ninios')

                let isValid = true;
                let infoMessage = "";

                if (n_adultos > cmx_adultos || n_adultos <= 0) {
                    isValid = false;
                    infoMessage = "Este servicio admite entre 1 y " + cmx_adultos + " adultos máximo";
                } else if (n_ninios > cmx_ninios) {
                    isValid = false;
                    infoMessage = "Este servicio admite  " + cmx_ninios + " niños máximo";
                }

                if (!isValid) {
                    $('#infoModalLabel').text("¡Advertencia!");
                    $('#modalInfoMessage').text(infoMessage);
                    $('#infoModal').modal('show');
                } else {
                    fetch(ajax_object.root + 'travels/v1/update_cart_detail', {
                        method: 'POST',
                        body: data
                    }).then(response => response.json())
                        .then(result => {
                            if (result.result) {

                                let resp = JSON.parse(result.carrito_servicio)
                                $tr.find('.display-n_adultos').text(resp.cantidadAdultos);
                                if (resp.cantidadNinios > 0) {
                                    $tr.find('.display-n_ninios').text(resp.cantidadNinios);
                                } else {
                                    $tr.find('.display-n_ninios').text("");
                                }
                                $tr.find('#total_detalle_carrito').text("$" + formatCurrency(resp.valorCarritoServicio));
                                $tr.find('.display-fecha_servicio').text(resp.servicioFecha);
                                $tr.find('.display-hora_servicio').text(resp.servicioHora);
                                $tr.find('span').removeClass('d-none');
                                $tr.find('input').addClass('d-none');
                                $(`#hora_servicio_${carrito_id}`).addClass('d-none');
                                $tr.find('.btn_eliminar').prop('disabled', false);
                                $('.btn_editar').text('Editar').removeClass('is-editing');
                                $('.btn_editar').text('Editar').removeClass('btn-guardar').addClass('btn-editar');
                                $('#infoModalLabel').text("¡Exitoso!");
                                $('#modalInfoMessage').text("Servicio actualizado correctamente");
                                $('#infoModal').modal('show');
                                $('.btn_editar').prop('disabled', false);
                                $('.btn_eliminar').prop('disabled', false);
                                $('#pagar').prop('disabled', false);


                            } else {
                                alert('Error: ' + result.mssg);
                            }
                        })
                        .catch(error => console.error('Error:', error));
                }
            } else if (!isEditing && !($(window).width() < 769)) {
                $tr.find('span').addClass('d-none');
                $tr.find('input').removeClass('d-none');
                $tr.find('select').removeClass('d-none');
                $tr.find('.btn_eliminar').prop('disabled', true);
                $tr.find('.edit-n_ninios').prop('disabled', cmx_ninios == 0);
                $(this).text('Guardar').removeClass('btn-editar').addClass('btn-guardar').addClass('is-editing');
            }
        });

        //OBTENCIÓN DE COOKIE PARA CONSULTAR CARRITO EN BBDD
        function getCookie(name) {
            let cookieArr = document.cookie.split(";");

            for (let i = 0; i < cookieArr.length; i++) {
                let cookiePair = cookieArr[i].split("=");

                if (name == cookiePair[0].trim()) {
                    return decodeURIComponent(cookiePair[1]);
                }
            }

            return null;
        }


        //RENDERIZAR CARRITO EN RESERVATION
        if (window.location.href == ajax_object.urlBase + "/carrito/") {
            let carrito = '';
            let reservation = $('#reservation')
            let carritoId = getCookie('carrito_id');

            if (!carritoId) {
                reservation.removeClass('d-none')
                $('#loader-carrito').removeClass('d-flex').addClass('d-none');
                $('#infoModalLabel').text("¡Advertencia!");
                $('#modalInfoMessage').text("Sin carrito asociado o tiempo excedido para pagar");
                $('#btn-modal').text('Ir a Servicios');
                $('#infoModal').modal({
                    backdrop: 'static',
                    keyboard: false
                }).modal('show');
                $('#btn-modal').on('click', function (event) {
                    event.preventDefault();
                    window.location.href = ajax_object.urlBase + '/services'
                })

            } else {

                fetch(ajax_object.root + `travels/v1/get_services_cart?id=${carritoId}`).then(response => {
                    if (!response.ok) {
                        throw new Error(`Error al obtener los datos del carrito ${response.data}`);
                    }
                    return response.json();
                }).then(data => {
                    carrito = JSON.parse(data.carrito_servicio);
                    get_cant_adultos_ninios(carrito);
                    // actualizarTablaConDatos(carrito);
                    reservation.removeClass('d-none')

                }).catch(error => {
                    $('#loader-carrito').removeClass('d-flex').addClass('d-none');
                }).finally(() => {

                    let disponibilidades = '';
                    let disponibilidadServicio = '';
                    carrito.forEach(item => {

                        fetch(ajax_object.root + `travels/v1/get_service_availability_by_service_id?id=${item.servicio.id}&origin=2`).then(response => {
                            if (!response.ok) {
                                throw new Error(`Error al obtener la disponibilidad del servicio ${response.data}`);
                            }
                            return response.json();
                        }).then(data => {
                            let disponibilidad = JSON.parse(data.data);
                            let diasDisponibles = disponibilidad
                                .map(disp => disp.diaSemana)
                                .filter((value, index, self) => self.indexOf(value) === index);

                            localStorage.setItem('servicio_' + item.servicio.id, diasDisponibles)
                            // $('#modal-fecha_servicio').prop('disabled', false)
                            // $('#fecha_servicio').prop('disabled', false)


                        }).catch(error => {
                            $('#loader-carrito').removeClass('d-flex').addClass('d-none');
                        }).finally(() => {

                        });
                    })
                });
            }


        }

        async function get_cant_adultos_ninios(datos) {
            let cantidades = [];


            const promesas = datos.map(async (detalle) => {
                let data = new FormData();
                data.append('id', detalle.servicio.id);

                if (detalle.servicio.categoriaServicio.id == 1) {

                    const response = await fetch(ajax_object.root + `travels/v1/get_service_car_by_service_id/`, {
                        method: 'POST',
                        body: data
                    });

                    if (!response.ok) {
                        throw new Error(`Error al obtener el servicio de vehículo`);
                    }

                    const responseData = await response.json();
                    let servicio = JSON.parse(responseData.data);

                    if (servicio) {
                        let obj = {
                            idServicio: detalle.servicio.id,
                            cantAdultos: servicio.cantidadAdultos,
                            cantNinios: servicio.cantidadNinios
                        };
                        return obj;
                    }
                } else if (detalle.servicio.categoriaServicio.id == 2 || detalle.servicio.categoriaServicio.id == 3) {

                    const response = await fetch(ajax_object.root + `travels/v1/get_service_tour_by_service_id/`, {
                        method: 'POST',
                        body: data
                    });

                    if (!response.ok) {
                        throw new Error(`Error al obtener el servicio de tour`);
                    }

                    const responseData = await response.json();
                    let servicio = JSON.parse(responseData.data);

                    if (servicio) {
                        let obj = {
                            idServicio: detalle.servicio.id,
                            cantAdultos: servicio.cantidadAdultos,
                            cantNinios: servicio.cantidadNinios
                        };
                        return obj;
                    }
                }
            });

            try {
                cantidades = await Promise.all(promesas);

                actualizarTablaConDatos(datos, cantidades)
                $('#loader-carrito').removeClass('d-flex').addClass('d-none');


            } catch (error) {
                console.error(`Se produjo un error al obtener las cantidades maxima de adminitos de los servicios: ${error}`);
            }
        }

        function actualizarTablaConDatos(datos, cantidades) {
            let tbody = $('tbody');
            let template = $('#fila-template').html().trim();

            tbody.empty();
            datos.forEach(detalle => {

                let row = $(template);

                row.attr('data-id_detalle', detalle.id);
                row.find('#id_detalle').text(detalle.id);
                row.find('.display-fecha_servicio').text(detalle.servicioFecha)
                    .attr('data-id_servicio', detalle.servicio.id);
                row.find('#fecha_servicio').val(detalle.servicioFecha)
                    .attr('data-id_servicio', detalle.servicio.id)
                    .attr('data-id_carrito', detalle.id);
                row.find('.display-hora_servicio').text(detalle.servicioHora);
                row.find('option').val(detalle.servicioHora).text(detalle.servicioHora);
                row.find('.edit-hora_servicio').prop('id', 'hora_servicio_' + detalle.id);
                row.find('[data-label="Servicio"] span').text(detalle.servicio.nombre);
                row.find('.display-n_adultos').text(detalle.cantidadAdultos);
                row.find('.edit-n_adultos').val(detalle.cantidadAdultos);
                row.find('.display-n_ninios').text(detalle.cantidadNinios > 0 ? detalle.cantidadNinios : '');
                row.find('.edit-n_ninios').val(detalle.cantidadNinios);
                row.find('#total_detalle_carrito').text(`$ ${new Intl.NumberFormat('es-CO', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                    useGrouping: true
                }).format(detalle.valorCarritoServicio)} COP`);
                let servicio = cantidades.find(item => item.idServicio === detalle.servicio.id)
                row.find('.btn_editar')
                    .attr('data-id_servicio', detalle.servicio.id)
                    .attr('data-id_detalle', detalle.id)
                    .attr('data-cmx_adultos', servicio.cantAdultos)
                    .attr('data-cmx_ninios', servicio.cantNinios);

                row.find('.btn_eliminar').attr('data-id_detalle', detalle.id).addClass(`btn_eliminar_${detalle.id}`);

                tbody.append(row);
            });
        }




        //RENDERIZAR CARRITO EN CHECKOUT
        if (window.location.href == ajax_object.urlBase + "/checkout/") {
            let carritoId = getCookie('carrito_id');

            if (!carritoId) {
                $('#checkoutModalLabel').text("¡Advertencia!");
                $('#checkoutModalBody').text("Sin carrito asociado o tiempo excedido para pagar");
                $('#checkoutModal').modal({
                    backdrop: 'static',
                    keyboard: false
                }).modal('show');
                $('#btn-modal').on('click', function (event) {
                    event.preventDefault();
                    window.location.href = ajax_object.urlBase + '/services'
                })

            } else {

                fetch(ajax_object.root + `travels/v1/get_cart?id=${carritoId}`)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Error al obtener los datos del carrito");

                        }
                        return response.json();
                    })
                    .then(data => {
                        let carrito = JSON.parse(data.carrito)
                        if (carrito == null) {
                            $('#checkoutModal').modal({
                                backdrop: 'static',
                                keyboard: false
                            }).modal('show');
                            return;
                        } {
                            $('#a-loader').text('CARRITO ENCONTRADO...');
                            $('#valor-total').text(new Intl.NumberFormat('es-CO', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0,
                                useGrouping: true
                            }).format(carrito.valorTotal));
                        }


                        return fetch(ajax_object.root + `travels/v1/get_services_cart?id=${carritoId}`);
                    })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Error al obtener los detalles del carrito");
                        }
                        return response.json();
                    })
                    .then(data => {
                        let carrito_servicio_found = JSON.parse(data.carrito_servicio);
                        if (carrito_servicio_found.length === 0) {

                            $('#sinCarritoModal').modal({
                                backdrop: 'static',
                                keyboard: false
                            }).modal('show');

                        } else {

                            $('#badge-carrito').text(carrito_servicio_found.length)
                            renderCarritoCheckout(carrito_servicio_found);
                            $('#loader').remove();
                            $('#ccr-detail').removeClass('d-none');
                        }
                    })
                    .catch(error => {
                        console.error("Error:", error);
                    });
            }

        }

        function renderCarritoCheckout(datos) {
            let template = $('#checkout-item-template');
            let totalCarritoElement = $('#total-carrito-checkout');

            datos.forEach(detalle => {

                let clone = $(template.html().trim());

                clone.find('h5.my-0').text(detalle.servicio.nombre);
                clone.find('.descripcion').text(detalle.servicio.notas);
                clone.find('.fecha').text(detalle.servicioFecha);
                clone.find('.hora').text(detalle.servicioHora);
                clone.find('.adultos').text(detalle.cantidadAdultos);
                clone.find('.ninios').text(detalle.cantidadNinios > 0 ? detalle.cantidadNinios : '');
                clone.find('.precio').text(`$ ${new Intl.NumberFormat('es-CO', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                    useGrouping: true
                }).format(detalle.valorCarritoServicio)} COP`);

                if (detalle.cantidadNinios == 0) {
                    clone.find('.tm-ninios').addClass('d-none')
                }
                totalCarritoElement.before(clone);
            });
        }

        //COMPORTAMIENTO RADIOS DE PAGO
        $('.payment-details').hide();
        $('input[name="paymentMethod"]').on('change', function () {
            if ($('#credit').is(':checked') || $('#debit').is(':checked')) {
                $('.payment-details').show();
            } else {
                $('.payment-details').hide();
            }
        });


        //BOTON PAGAR -- RESERVACIÓN --
        $('#pagar').on('click', function (event) {
            event.preventDefault();
            $('#pagar').prop('disabled', true);
            $(`#pagar`).text('Cargando...');
            $('.btn_editar').prop('disabled', true);
            $('.btn_eliminar').prop('disabled', true);

            let carritoId = getCookie('carrito_id');
            fetch(ajax_object.root + `travels/v1/get_cart?id=${carritoId}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Error al obtener los datos del carrito");
                    }
                    return response.json();
                })
                .then(data => {

                    return fetch(ajax_object.root + `travels/v1/get_services_cart?id=${carritoId}`);
                })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Error al obtener los detalles del carrito");
                    }
                    return response.json();
                })
                .then(data => {
                    let carritos_servicio_found = JSON.parse(data.carrito_servicio);
                    if (carritos_servicio_found.length > 0) {
                        window.location.href = ajax_object.urlBase + "/checkout"
                    } else {
                        $(`#pagar`).text('PAGAR').attr('disabled', false);

                        $('#infoModalLabel').text("¡ACCIÓN NO PERMITIDA!");
                        $('#modalInfoMessage').text("No hay items en el carrito para proceder a un pago");
                        $('#btn-modal').text('Ir a Servicios');
                        $('#infoModal').modal({
                            backdrop: 'static',
                            keyboard: false
                        }).modal('show');
                        $('#btn-modal').on('click', function (event) {
                            event.preventDefault();
                            window.location.href = ajax_object.urlBase + '/services'
                        })
                        return;
                    }
                })
                .catch(error => {
                    console.error("Error:", error);
                });
        });


        // MOSTRAR MENSAJES EN MODAL
        function mostrarModal(titulo, mensaje, mostrarBotonCerrar = false) {
            $('#checkoutModalBody').empty().text(mensaje);
            $('#checkoutModalLabel').text(titulo);

            if (mostrarBotonCerrar) {
                $('#btn-checkout-modal').addClass('d-none');
                $('#btn-cerrar-checkout-modal').removeClass('d-none');
            } else {
                $('#btn-checkout-modal').removeClass('d-none');
                $('#btn-cerrar-checkout-modal').addClass('d-none');
            }

            $('#checkoutModal').modal({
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
        if ($('#birthDate')) {
            let today = new Date()
            let year = today.getFullYear() - 18;
            let month = ('0' + (today.getMonth() + 1)).slice(-2);
            let day = ('0' + today.getDate()).slice(-2);

            let minBirthDate = `${year}-${month}-${day}`;

            $('#birthDate').attr('max', minBirthDate);
        }

        let cliente_carrito;
        let usuario_carrito;
        // BOTÓN CONTINUAR COMPRA -- CHECKOUT --
        $('#btn-continuar-compra').on('click', function (event) {
            event.preventDefault();

            let button = $(this);
            let buttonText = $('#btn-text-checkout-compra');
            let buttonLoader = $('#btn-loader-checkout-compra');

            buttonText.hide();
            buttonLoader.show();
            button.prop('disabled', true);

            // VERIFICAR EL ESTADO DEL CARRITO
            let carritoId = getCookie('carrito_id');
            let check_change_data = new FormData();
            check_change_data.append('carrito_id', carritoId);
            check_change_data.append('estado_nuevo_id', 4);

            fetch(ajax_object.root + `travels/v1/check_cart_status_change`, {
                method: 'POST',
                body: check_change_data
            })
                .then(response => response.json())
                .then(result => {
                    let cambio = JSON.parse(result.cambio);
                    if (!cambio) {
                        mostrarModal('Acción No Permitida', 'Este carrito se encuentra en proceso de Pago', false);
                        setTimeout(() => {
                            $('#checkoutModal').modal('hide');
                        }, 2000);
                        return;
                    }

                    let nombre = $('#firstName').val();
                    let apellido = $('#lastName').val();
                    let telefono = iti.getNumber();
                    let email = $('#email').val();
                    let tipoDocumentoIdentidad = $('#identityDocumentType').val();
                    let DocumentoIdentidad = $('#identityDocument').val();
                    let direccion = $('#address').val();
                    let fechaNacimiento = $('#birthDate').val();

                    if (!nombre || !apellido || !email || !direccion || !tipoDocumentoIdentidad || !DocumentoIdentidad || !telefono || !fechaNacimiento) {
                        mostrarModal('Advertencia', 'Por favor, llene todos los campos con sus datos personales', true);
                        setTimeout(() => {
                            $('#checkoutModal').modal('hide');
                        }, 3000);
                        buttonText.show();
                        buttonLoader.hide();
                        button.prop('disabled', false);
                        return;
                    }

                    if (!validatePhoneNumber(telefono)) {
                        mostrarModal('Advertencia', 'Número de teléfono no válido, asegúrese de ingresar el indicativo de su país', true);
                        buttonText.show();
                        buttonLoader.hide();
                        button.prop('disabled', false);
                        return;
                    }

                    if (!validateDocument(tipoDocumentoIdentidad, DocumentoIdentidad)) {
                        mostrarModal('Advertencia', 'Documento de identidad no válido para el tipo de documento elegido', true);
                        buttonText.show();
                        buttonLoader.hide();
                        button.prop('disabled', false);
                        return;
                    }

                    // Verificar cliente y correo
                    let cliente_data = new FormData();
                    cliente_data.append('nombre', nombre);
                    cliente_data.append('apellido', apellido);
                    cliente_data.append('telefono', telefono);
                    cliente_data.append('email', email);
                    cliente_data.append('tipoDocumentoIdentidad', tipoDocumentoIdentidad);
                    cliente_data.append('documentoIdentidad', DocumentoIdentidad);
                    cliente_data.append('direccion', direccion);
                    cliente_data.append('fechaNacimiento', fechaNacimiento);

                    let cliente_id;
                    let existe_doc;

                    fetch(ajax_object.root + `travels/v1/get_client_by_identification?id=${DocumentoIdentidad}`)
                        .then(response => {
                            if (!response.ok) throw new Error("Error al validar documento de identidad");
                            return response.json();
                        })
                        .then(data => {
                            let cliente = JSON.parse(data.cliente)
                            existe_doc = cliente ? true : false;
                            cliente_id = cliente ? cliente.id : null;

                            return fetch(ajax_object.root + `travels/v1/exist_email?email=${email}`);
                        })
                        .then(response => {
                            if (!response.ok) throw new Error("Error al validar email");
                            return response.json();
                        })
                        .then(data => {
                            if (data.correo_valido) {
                                if (!data.usuario && !existe_doc) {
                                    // Crear nuevo usuario
                                    let data_nuevo_usuario = new FormData();
                                    data_nuevo_usuario.append('email', email);
                                    data_nuevo_usuario.append('nombre', nombre);
                                    data_nuevo_usuario.append('apellido', apellido);

                                    fetch(ajax_object.root + `travels/v1/create_user`, {
                                        method: 'POST',
                                        body: data_nuevo_usuario
                                    })
                                        .then(response => response.json())
                                        .then(result => {
                                            if (result.result) {
                                                usuario_carrito = result.usuario_id;
                                                cliente_data.append('usuario_id', result.usuario_id);
                                                guardarInformacionPersonal(cliente_data);

                                            }
                                        })
                                        .catch(() => mostrarModal('Error', 'Error al crear usuario, por favor intente nuevamente.', true));
                                } else if (data.usuario && !existe_doc) {
                                    mostrarModal('¡Lo sentimos!', 'El correo ingresado ya se encuentra en uso, por favor, digite un correo distinto para continuar con la compra.', true);
                                    buttonText.show();
                                    buttonLoader.hide();
                                    button.prop('disabled', false);
                                } else if (!data.usuario && existe_doc) {
                                    fetch(ajax_object.root + `travels/v1/get_client_by_identification?id=${DocumentoIdentidad}`)
                                        .then(response => {
                                            if (!response.ok) throw new Error("Error al validar documento de identidad");
                                            return response.json();
                                        })
                                        .then(data => {
                                            let cliente = JSON.parse(data.cliente)
                                            mostrarModal('¡Advertencia!', `Hola ${cliente.nombre}, parece que has hecho compra antes, por favor, ingresa el mismo correo o actualízalo para continuar con la compra.`, true);
                                            buttonText.show();
                                            buttonLoader.hide();
                                            button.prop('disabled', false);
                                        })
                                        .catch(() => mostrarModal('Error', 'Error al validar documento de identidad, por favor intente nuevamente.', true));
                                } else {
                                    cliente_data.append('id', cliente_id);
                                    cliente_data.append('usuario_id', data.usuario);
                                    usuario_carrito = data.usuario;

                                    fetch(ajax_object.root + `travels/v1/update_client`, {
                                        method: 'POST',
                                        body: cliente_data
                                    })
                                        .then(response => response.json())
                                        .then(result => {
                                            if (result.result) {
                                                let cliente_upd = JSON.parse(result.cliente)
                                                cliente_carrito = cliente_upd.id;

                                                pagar();
                                            }
                                        })
                                        .catch(() => mostrarModal('Error', 'Error al actualizar cliente, por favor intente nuevamente.', true));
                                }
                            } else {
                                mostrarModal('¡Error!', 'El correo ingresado no es válido. Por favor, ingrese un correo electrónico correcto.', true);
                                buttonText.show();
                                buttonLoader.hide();
                                button.prop('disabled', false);
                            }
                        })
                        .catch(() => mostrarModal('Error', 'Error en el proceso, por favor intente nuevamente.', true));
                })
                .finally(() => {
                });
        })

        // GUARDAR INFORMACIÓN PERSONAL DEL CLIENTE
        function guardarInformacionPersonal(cliente_data) {
            fetch(ajax_object.root + `travels/v1/add_client`, {
                method: 'POST',
                body: cliente_data
            })
                .then(response => response.json())
                .then(result => {
                    if (result.result) {
                        let cliente_upd = JSON.parse(result.cliente);                        
                        cliente_carrito = cliente_upd.id;                        
                        pagar();

                    } else {
                        mostrarModal('Error', 'Error al guardar la información personal.', true);
                    }
                })
                .catch(error => mostrarModal('Error', `Error al guardar información personal: ${error.message}`, true));
        }

        // GENERAR PAGO
        function generarPago(carrito_id, metodo_pago) {

            let data_pago = new FormData();
            data_pago.append('carrito_id', carrito_id);
            data_pago.append('metodoPago', metodo_pago);
            data_pago.append('creacionUsuario', usuario_carrito);

            fetch(ajax_object.root + `travels/v1/add_pago`, {
                method: 'POST',
                body: data_pago
            })
                .then(response => response.json())
                .then(async result => {
                    if (result.result) {
                        let pago = JSON.parse(result.pago);
                        let pagoRealizado = pago.id;

                        //GENERAR ORDEN DE SERVICIO
                        let data_orden_servicio = new FormData();
                        data_orden_servicio.append('carrito_id', carrito_id);
                        data_orden_servicio.append('pago_id', pagoRealizado);
                        data_orden_servicio.append('creacionUsuario', usuario_carrito);

                        fetch(ajax_object.root + `travels/v1/add_orden_servicio`, {
                            method: 'POST',
                            body: data_orden_servicio
                        })
                            .then(response => response.json())
                            .then(result => {
                                if (result.result) {
                                    let ordenServicio = JSON.parse(result.ordenServicio);

                                    window.location.href = ajax_object.urlBase + `/confirmacion-de-pago/?ordenServicio=${ordenServicio.id}`;

                                } else {
                                    mostrarModal('Error', 'Error al generar orden de servicio.', true);
                                }
                            })
                            .catch(error => mostrarModal('Error', `Error al generar orden de servicio: ${error.message}`, true));
                    } else {
                        mostrarModal('Error', 'Error al iniciar el proceso de pago.', true);

                    }
                })
                .catch(error => {
                    mostrarModal('Error', `Error al iniciar el proceso de pago: ${error.message}`, true)

                });

        }

        // // GENERAR ORDEN DE SERVICIO
        // function generarOrdenServicio(carrito_id, pago_id) {

        //     let data_orden_servicio = new FormData();
        //     data_orden_servicio.append('carrito_id', carrito_id);
        //     data_orden_servicio.append('pagoId', pago_id);
        //     data_orden_servicio.append('creacionUsuario', usuario_carrito);
        //     data_orden_servicio.append('creacionFecha', ajax_object.fecha);

        //     fetch(ajax_object.root + `travels/v1/add_orden_servicio`, {
        //         method: 'POST',
        //         body: data_orden_servicio
        //     })
        //         .then(response => response.json())
        //         .then(result => {
        //             if (result.result) {
        //                 mostrarModal('Pago', 'Se ha generado una orden de servicio.', true);
        //             } else {
        //                 mostrarModal('Error', 'Error al generar orden de servicio.', true);
        //             }
        //         })
        //         .catch(error => mostrarModal('Error', `Error al generar orden de servicio: ${error.message}`, true));
        // }


        //CONFIRMAR PAGAR
        function pagar() {
            let carritoId = getCookie('carrito_id');
            let data = new FormData();
            data.append('cliente_id', cliente_carrito);
            data.append('carrito_id', carritoId)
            data.append('actualizacionUsuario', usuario_carrito)
            data.append('creacionUsuario', usuario_carrito)


            let radioMetodoPago = $('input[name="paymentMethod"]:checked')
            let metodo_pago = radioMetodoPago.attr('id');


            fetch(ajax_object.root + `travels/v1/pay_cart`, {
                method: 'POST',
                body: data
            }).then(response => response.json())
                .then(result => {
                    if (result) {
                        let carrito = JSON.parse(result.carrito);
                        if (carrito) {
                            let carrito_id = carrito.id;
                            let pago = generarPago(carrito_id, metodo_pago);

                            // if (pago) {
                            //     generarOrdenServicio(carrito_id, pago.id);
                            // }
                        }

                        // $('#checkoutModalBody').empty();
                        // $('#checkoutModalBody').text('Se ha iniciado un proceso de pago para su carrito.');
                        // $('#btn-confirmar-pagar').removeClass('d-none')
                        // $('#btn-checkout-modal').addClass('d-none');
                        // $('#checkoutModalLabel').text(result.mssg);
                        // $('#checkoutModal').modal({
                        //     backdrop: 'static',
                        //     keyboard: false
                        // }).modal('show');

                        // setTimeout(() => {
                        //     $('#checkoutModal').modal('hide');
                        //     $('#btn-confirmar-pagar').addClass('d-none')
                        // }, 2000);
                    }
                });
        }

        if (window.location.href.includes(ajax_object_user.urlBase + "/confirmacion-de-pago/")) {
            let urlParams = new URLSearchParams(window.location.search);
            let ordenServicioId = urlParams.get('ordenServicio');

            if (ordenServicioId) {

                fetch(ajax_object.root + `travels/v1/get_orden_servicio_by_id?id=${ordenServicioId}`)
                    .then(response => response.json())
                    .then(result => {
                        if (result.result) {
                            let ordenServicio = JSON.parse(result.ordenServicio);
                            $('.container-payment-confirmation').removeClass('d-none');
                            $('#ordenId').text(ordenServicio.id);
                            $('#fechaOrden').text(formatoFecha(ordenServicio.creacionFecha));

                        } else {
                            $('#loader-payment-confirmation').removeClass('d-flex').addClass('d-none');
                            $('#infoModalLabel').text("¡Advertencia!");
                            $('#modalInfoMessage').text(`No se pudo cargar la información de la orden de servicio No. ${ordenServicioId}`);
                            $('#btn-modal').text('Ir a Servicios');
                            $('#infoModal').modal({
                                backdrop: 'static',
                                keyboard: false
                            }).modal('show');
                            $('#btn-modal').on('click', function (event) {
                                event.preventDefault();
                                window.location.href = ajax_object.urlBase + '/services'
                            })
                        }
                    })
                    .catch(() => mostrarModal('Error', 'Error al obtener los datos de la orden de servicio generada.', true))
                    .finally(() => {
                        $('#loader-payment-confirmation').removeClass('d-flex').addClass('d-none');
                    });

            } else {

                $('#loader-payment-confirmation').removeClass('d-flex').addClass('d-none');
                $('#infoModalLabel').text("¡Advertencia!");
                $('#modalInfoMessage').text("Acción no autorizada");
                $('#btn-modal').text('Ir a Servicios');
                $('#infoModal').modal({
                    backdrop: 'static',
                    keyboard: false
                }).modal('show');
                $('#btn-modal').on('click', function (event) {
                    event.preventDefault();
                    window.location.href = ajax_object.urlBase + '/services'
                })

            }

        }

        function formatoFecha(fechaBase) {
            const fecha = new Date(fechaBase);
            const dia = String(fecha.getDate()).padStart(2, '0');
            const mes = String(fecha.getMonth() + 1).padStart(2, '0');
            const anio = fecha.getFullYear();

            return `${dia}/${mes}/${anio}`;
        }

        $('#ir_confirmPayment').on('click', function (event) {
            event.preventDefault();
            $(this).prop('disabled', true)
        })
    };
});




