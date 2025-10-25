<?php
namespace coingenios\travels\business;
use coingenios\travels\entity\car;
use coingenios\travels\entity\car_servicio;
use coingenios\travels\repository\car_repo;
use coingenios\travels\repository\car_servicio_repo;
use Exception;

    class car_service_handler
    {
        private $carRepo;        
        private $carServicioRepo;

        public function __construct()
        {
            $this->carRepo = new car_repo();
            $this->carServicioRepo = new car_servicio_repo();
        }

            public function addToCart($request)
        {

            try
            {
                $car = new car();
                $car->total = 0.00;
                $car -> creacion_usuario = null;
                $car->fecha_creacion = current_time('Y-m-d H:i:s');                
           
            $item = $this->carRepo->add($car);
            if (!$item) {
                           
                throw new Exception('Error al guardar el carrito en la base de datos.');
            }

             

 if (!isset($request['servicio_id']) || !isset($request['cantidad'])) {
                throw new Exception('Faltan los datos del servicio o la cantidad.');
            }


            $servicio_item = new car_servicio();
            $servicio_item->id_car = $item->id; 
            $servicio_item->servicio_id = (int)$request['servicio_id'];
            $servicio_item->cantidad = (int)$request['cantidad'];
            

            $item_agregado = $this->carServicioRepo->add($servicio_item);
            
            return $item_agregado;

        } catch (Exception $ex) {
                throw $ex;

        }
    }


    
        public function getServicesCart($id)
        {
            try {
                if (is_null($id) || !is_numeric($id) || $id <= 0) {
                    throw new Exception("El ID del carrito no puede ser null.");
                }
                return $this->carServicioRepo->getAllByCarritoId($id);
            } catch (Exception $ex) {
                throw $ex;
            }
        }

}

?>