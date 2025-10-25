<?php
namespace coingenios\travels\api;
use coingenios\travels\business\car_service_handler;
use Exception;
class car
    {

       public static function add_to_cart(\WP_REST_Request $req)
        {
            $handler = new car_service_handler();
            try {
                $request = $req->get_params();
                $data = $handler->addToCart($request);

                $redirect_url = get_home_url() . "/carrito/";

                if (is_array($data) && $data['duplicado']) {
                    return array(
                        'result' => true,
                        'duplicado' => true,
                        'mssg' => $data['mssg']
                    );
                }

                return array(
                    'result' => true,
                    'mssg' => 'Agregado al carrito',
                    'redirect_url' => $redirect_url,
                    'data' => json_encode($data)
                );
            } catch (Exception $ex) {
                return array(
                    'result' => false,
                    'mssg' => $ex->getMessage(),
                    'data' => $req->get_params(),
                    'fichero' => $ex->getFile(),
                    'linea' => $ex->getLine()
                );
            }
        }
    }


?>