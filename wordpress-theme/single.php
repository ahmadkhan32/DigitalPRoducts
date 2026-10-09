<?php
/**
 * Single Post Template
 *
 * @package Waris_Digital_Hub
 */

get_header(); ?>

<main id="main" class="site-main">
  <div class="site-container" style="max-width: 860px; margin: 0 auto; padding: 48px 20px 80px;">
    <?php
    while (have_posts()) :
      the_post();
      ?>
      <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
        <header class="entry-header" style="margin-bottom: 32px; text-align: center;">
          <div style="margin-bottom: 12px;">
            <span style="display: inline-block; padding: 4px 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(99,102,241,0.15); color: #818cf8; border-radius: 9999px;">
              <?php
              $categories = get_the_category();
              if (!empty($categories)) {
                echo esc_html($categories[0]->name);
              } else {
                echo 'Resource';
              }
              ?>
            </span>
          </div>
          <h1 class="entry-title" style="font-size: 38px; font-weight: 800; color: var(--text-1, #f9fafb); line-height: 1.25;">
            <?php the_title(); ?>
          </h1>
          <p style="color: var(--text-4, #6b7280); font-size: 14px; margin-top: 12px;">
            Published on <?php echo get_the_date(); ?>
          </p>
        </header>

        <?php if (has_post_thumbnail()) : ?>
          <div class="featured-image" style="margin-bottom: 32px; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-color, #1f2937);">
            <?php the_post_thumbnail('large', ['style' => 'width:100%;height:auto;display:block;']); ?>
          </div>
        <?php endif; ?>

        <div class="entry-content" style="color: var(--text-2, #d1d5db); font-size: 16px; line-height: 1.8;">
          <?php the_content(); ?>
        </div>
      </article>
    <?php endwhile; ?>
  </div>
</main>

<?php get_footer(); ?>
