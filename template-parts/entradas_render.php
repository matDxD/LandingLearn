<?php

$post_id = $args['id'] ?? get_the_ID();
$post = get_post($post_id);


$category = get_the_category($post_id)[0] ?? null;
?>

<section class="page-section">
    <div class="col-lg-12">
        <div class="titlepage text_align_center py-5">
            <h2 class="text-center tours"><?= esc_html($post->post_title); ?></h2>
            <span class="entry-date"><?= get_the_date('', $post_id); ?></span> -
            <span class="entry-author"><?= esc_html(get_the_author_meta('nickname', $post->post_author)); ?></span>

  
        </div>
    </div>

    <div class="main-container-blog">

        <div class="container-posts-blog">
            <div class="container">
                <div class="row">
                    <div class="col-md-12">
                        <?php if (has_post_thumbnail($post_id)) : ?>
                            <?php
                        $thumbnail_url = get_the_post_thumbnail_url($post_id, 'single-post-thumbnail');
                            $thumbnail_alt = get_the_title($post_id);
                            $thumbnail_class = wp_is_mobile() ? 'col-12 mb-3' : 'page-section-thumbnail float-left pb-2 pr-4';
                            $thumbnail_style = wp_is_mobile() ? '' : 'style="max-width:60%;"';
                            ?>
                            <div class="<?= esc_attr($thumbnail_class); ?>" <?= $thumbnail_style; ?>>
                                <img src="<?= esc_url($thumbnail_url); ?>" class="d-block w-100 img-post-blog" alt="<?= esc_attr($thumbnail_alt); ?>">
                            </div>
                        <?php endif; ?>


                        <div class="post-content">
                                    <?php the_content(); ?>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>