<?php

namespace coingenios\travels;

use Exception;


require_once get_template_directory() . '/inc/autoloader.php';
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
require_once get_template_directory() . '/bases.php';
// add_action('after_switch_theme', 'create_database_table');
add_action('init', 'create_database_table');


if ( ! class_exists('travels_site') ) {

    class travels_site {

        const THEME_VERSION = '1.0.0';
        const THEME_ABR = 'travels';        
        const THEME_DOMAIN  = 'ingstc-theme-v3';

        private $wizard_install = null;

        /**
         * @throws Exception
         */
        function __construct()
        {
            try {
                add_theme_support('post-thumbnails');

                $this->add_hooks();



            } catch (Exception $ex) {
                throw $ex;
            }
        }

        public function add_hooks() 
        {
            add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
            add_shortcode('travels-landing-v2-page', array($this, 'load_landing_v2_page'));
            add_shortcode('entradas-part', array($this, 'load_entradas'));        
            add_shortcode('entradas-render', array($this, 'load_entradas_render'));                     
            add_shortcode('servicios_list', array($this, 'load_servicios_list'));                     
            add_shortcode('servicios_page', array($this, 'load_servicios_page'));  
            add_shortcode('car_page', array($this, 'load_car_page'));  
            
        
            add_action('rest_api_init', array($this, 'register_rest_api'));

        }


        public function enqueue_assets() {

            wp_enqueue_style(self::THEME_ABR . '-bootstrap', get_template_directory_uri() . '/assets/css/bootstrap.min.css', array(), self::THEME_VERSION);
            wp_enqueue_style(self::THEME_ABR . '-style', get_template_directory_uri() . '/assets/css/style.css', array(), self::THEME_VERSION);
            wp_enqueue_style(self::THEME_ABR . '-perfil-usuario', get_template_directory_uri() . '/assets/css/perfil-usuario.css', array(), self::THEME_VERSION);
            wp_enqueue_style(self::THEME_ABR . '-responsive', get_template_directory_uri() . '/assets/css/responsive.css', array(), self::THEME_VERSION);            
            wp_enqueue_style(self::THEME_ABR . '-blog-style', get_template_directory_uri() . '/assets/css/blog-style.css', array(), self::THEME_VERSION);    
            wp_enqueue_script(\coingenios\travels\travels_site::THEME_ABR . '-car', get_template_directory_uri() . '/assets/scripts/car.js', array('jquery'), \coingenios\travels\travels_site::THEME_VERSION, true);
            wp_enqueue_script(\coingenios\travels\travels_site::THEME_ABR . '-intlTelInput', 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js', array('jquery'), \coingenios\travels\travels_site::THEME_VERSION, true);
            wp_localize_script(\coingenios\travels\travels_site::THEME_ABR . '-car', 'ajax_object', array(
                'ajaxurl' => admin_url('admin-ajax.php'),
                'root' => esc_url_raw(rest_url()),
                'usuario' => get_current_user_id(),
                'urlBase' => home_url(),

            ));
        }


        function register_rest_api()
        {        
                register_rest_route(self::THEME_ABR . '/v1', 'add_to_cart', array(
                'methods'  => 'POST',
                'callback' => array(api\car::class, 'add_to_cart'),
                
            ));

        }
        function load_landing_v2_page($attributes, $content = null)
        {


            ob_start();
            require('templates/landing_v2.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;


        
        }
                function load_entradas($attributes, $content = null)
        {
            ob_start();
            require('template-parts/entradas.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;
        }
                function load_entradas_render($attributes, $content = null)
        {
            ob_start();
            require('template-parts/entradas.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;
        }
                function load_servicios_list($attributes, $content = null)
        {
            ob_start();
            require('template-parts/servicios_list.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;
        }
                function load_servicios_page($attributes, $content = null)
        {
            ob_start();
            require('template-parts/servicios_page.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;
        }
                function load_car_page($attributes, $content = null)
        {
            ob_start();
            require('template-parts/car_page.php');
            $html = ob_get_contents();
            ob_end_clean();

            return $html;
        }


    }


    
}

    $travels_site = new travels_site();



?>