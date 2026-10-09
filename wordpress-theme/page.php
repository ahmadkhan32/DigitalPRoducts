<?php
/**
 * Single Page Template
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
          <h1 class="entry-title" style="font-size: 36px; font-weight: 800; color: var(--text-1, #f9fafb);">
            <?php the_title(); ?>
          </h1>
        </header>

        <div class="entry-content" style="color: var(--text-2, #d1d5db); font-size: 16px; line-height: 1.8;">
          <?php the_content(); ?>
        </div>
      </article>
    <?php endwhile; ?>
  </div>
</main>

<?php get_footer(); ?>
