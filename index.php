<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<?php get_header(); ?>



<main class="site-main">

    <?php if (have_posts()) : the_post(); ?>
    

        <?php
        $content = get_the_content();

        if (has_shortcode($content, 'travels-landing-v2-page')||     has_shortcode($content, 'servicios_page')) :
            echo do_shortcode($content);
        else :

            if (is_search()) :
                echo get_template_part('template-parts/search-results');
            elseif (is_category()) :
                echo get_template_part('template-parts/category');
            elseif (get_post_type() === "post") :
                echo get_template_part('template-parts/entradas_render', null, ['id' => get_the_ID()]);
            else :

                the_content();
            endif;
        endif;
        ?>

    <?php else : ?>
        <section class="no-results text-center py-5">
            <p><?php _e('No se han encontrado resultados.', 'textdomain'); ?></p>
        </section>
    <?php endif; ?>

</main>

<?php get_footer(); ?>
</html>
