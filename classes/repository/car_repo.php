<?php
namespace coingenios\travels\repository;

use Exception;
class car_repo
{
     public function add($obj)
        {
            try {
                global $wpdb;

                $wpdb->insert($wpdb->prefix . "car", array(
                'total' => $obj->total,
                'creacion_usuario' => $obj->creacion_usuario,
                ));

                if ($wpdb->last_error !== '')
                    throw new Exception($wpdb->last_error);

                $obj->id = $wpdb->insert_id;

                return $obj;
            } catch (Exception $ex) {
                throw $ex;
            }
        }


}
?>