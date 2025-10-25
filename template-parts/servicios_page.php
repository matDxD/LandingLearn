<?php 
global $wpdb;

$table_name = $wpdb->prefix . 'servicios';
$slug = isset($_GET['service']) ? sanitize_text_field($_GET['service']) : null;

if (!$slug) {
    echo '<p>No se encontró el servicio solicitado.</p>';
    return;
}

$servicio = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table_name WHERE slug = %s", $slug));

if ($servicio): ?>
    <div class="servicio-detalle">
                <form id="request" class="carrito-form">
        <h2><?php echo ($servicio->nombre); ?></h2>
        <?php if (!empty($servicio->imagen)): ?>
            <img src="<?php echo ($servicio->imagen); ?>" alt="<?php echo esc_attr($servicio->nombre); ?>">
            
        <?php endif; ?>
                <p><strong>Fecha de creación:</strong> <?php echo ($servicio->fecha_creacion); ?></p>
        <p><?php echo ($servicio->descripcion); ?></p>
        <p><strong>Cantidad:</strong> <?php echo($servicio->cantidad); ?></p>

        <input type="hidden" name="servicio_id" value="<?php echo (int)$servicio->id; ?>">
            
        <div class="form-group">
                <label for="cantidad-input">Cantidad a adquirir:</label>
                <input style ="background-color:blue;" id="cantidad-input" type="number" name="cantidad" value="1" min="1" max="<?php echo (int)$servicio->cantidad; ?>">
            </div>
            <button type="submit" id="btn_add_to_cart" class="btn btn-primary">
                Adquirir Servicio
            </button>
        </form>
        
    </div>
<?php else: ?>
    <p>El servicio no existe o ha sido eliminado.</p>
<?php endif; ?>
