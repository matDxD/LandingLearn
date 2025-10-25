<?php


use coingenios\travels\business\car_service_handler;


$current_user_id = get_current_user_id();
?>
<div class="container" style="padding:3rem 1rem; text-align:center;">
    <h1 style="margin-bottom:1rem;">Carrito de compras</h1>

    <?php if ($current_user_id): ?>
        <p>Usuario actual: <strong><?php echo esc_html($current_user_id); ?></strong></p>
    <?php else: ?>
        <p>No hay usuario logueado.</p>
    <?php endif; ?>

    <p>Tu carrito fue creado correctamente. Pronto podrás ver los servicios añadidos aquí.</p>
    

    <a href="http://localhost/job/Landing/wordpress/landing/" 
       style="display:inline-block; margin-top:2rem; padding:0.75rem 1.5rem; background:#0073aa; color:#fff; border-radius:5px; text-decoration:none;">
       ← Volver al inicio
    </a>
</div>
