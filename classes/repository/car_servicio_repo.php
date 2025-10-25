<?php
namespace coingenios\travels\repository;
use Exception;
use coingenios\travels\entity\car_servicio;
class car_servicio_repo
{
     public function add($obj)
        {
            try {
                global $wpdb;

                $wpdb->insert($wpdb->prefix . "car_servicio", array(
                'id_car' => $obj->id_car,
                'servicio_id' => $obj->servicio_id,
                'cantidad' => $obj->cantidad,
                ));

                if ($wpdb->last_error !== '')
                    throw new Exception($wpdb->last_error);

                $obj->id = $wpdb->insert_id;

                return $obj;
            } catch (Exception $ex) {
                throw $ex;
            }
        }

        
              public function getAllByCarritoId($id)
        {
            try {

                global $wpdb;

                $results = $wpdb->get_results("SELECT * FROM " . $wpdb->prefix . "car_servicio WHERE id_car = " . $id . " ");

                if ($wpdb->last_error !== '')
                    throw new Exception($wpdb->last_error);

                $res_list = array();

                foreach ($results as $item) {
                $obj = new car_servicio();
                $obj->id = $item->id;
                $obj->id_car = $item->id_car;
                $obj->servicio_id = $item->servicio_id;
                $obj->cantidad = $item->cantidad;
                $obj->fecha_creacion = $item->fecha_creacion;


                    $res_list[] = $obj;
                }
                return $res_list;
            } catch (Exception $ex) {
                throw $ex;
            }
        }

}
?>