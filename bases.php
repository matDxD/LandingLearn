<?php
function create_database_table() {
    global $wpdb;

    $tabla = $wpdb->prefix . 'servicios';

    $charset_collate = $wpdb->get_charset_collate();
    if ( $wpdb->get_var( $wpdb->prepare("SHOW TABLES LIKE %s", $tabla) ) === $tabla ) {
        return; 
    }    
    $sql = "CREATE TABLE $tabla (
        id INT NOT NULL AUTO_INCREMENT,
        nombre VARCHAR(100) NOT NULL,
        cantidad INT(11) NOT NULL DEFAULT 0,
        descripcion TEXT NULL,
        fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        usuario_creacion VARCHAR(100) NULL,
        slug VARCHAR(50) UNIQUE, 
        PRIMARY KEY  (id)



    ) $charset_collate;";

    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    dbDelta( $sql );
}

?> 