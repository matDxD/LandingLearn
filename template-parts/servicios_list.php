<?php

    global $wpdb;

    $table_name = $wpdb->prefix . 'servicios';

    $results = $wpdb->get_results( "SELECT * FROM $table_name" );

    foreach ( $results as $servicio ) {

  
        ?>
        <div class="servicio">
            <h3><?php echo $servicio->nombre; ?></h3>
            <p> cantidad <?php echo $servicio ->cantidad; ?> </p>
            <p><?php echo $servicio->descripcion; ?></p>

<a href="<?= home_url() . '/servicios/?service=' . $servicio->slug ?>" class="custom-card"> Ver mas </a>            
        </div>
        <hr>
        <?php

    }

?>

