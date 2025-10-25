

jQuery(document).ready(function ($) {

    $('#request').on('submit', function (event) {
        event.preventDefault();
        
        let data = new FormData(this);


        $('#btn_add_to_cart').text('Cargando...').attr('disabled', true);


    fetch(ajax_object.root + 'travels/v1/add_to_cart', {
            method: 'POST',
            body: data
        })
        .then(response => response.json())
        .then(result => {

            if (result.result) {

                window.location.href = result.redirect_url;

            } else {

                alert('Error: ' + result.mssg);

                $('#btn_add_to_cart').text('Adquirir Servicio').attr('disabled', false);
            }
        })
        .catch(error => {
            console.error('Error:', error);

            $('#btn_add_to_cart').text('Adquirir Servicio').attr('disabled', false);
        });
    });

});