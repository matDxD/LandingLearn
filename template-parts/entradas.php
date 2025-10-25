<?php
$entradas = get_posts([
    'numberposts' => 5,
    'orderby'     => 'date',
    'order'       => 'DESC',
    'post_type'   => 'post',
    'post_status' => 'publish'
]);

// $entradas = get_posts($q_args);

if (!empty($entradas)) {
    foreach ($entradas as $post) {
        $post_link = get_permalink($post->ID);
        ?>
            <h2><?php echo get_the_title($post->ID); ?></h2>

            <a href="<?php echo get_permalink($post->ID); ?>">Leer más</a>
        </a>
        <?php
    }
} else {
    echo '<p>No hay entradas disponibles.</p>';
}
?>