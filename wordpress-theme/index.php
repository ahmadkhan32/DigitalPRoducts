<?php
/**
 * Main Template File
 *
 * @package Waris_Digital_Hub
 */

get_header(); ?>

<main id="main" class="site-main">
  <div class="site-container" style="padding-top: 40px; padding-bottom: 80px;">
    <?php if (have_posts()) : ?>
      <header class="page-header" style="margin-bottom: 40px; text-align: center;">
        <h1 class="page-title"><?php single_post_title(); ?></h1>
      </header>

      <div class="wdh-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
        <?php
        while (have_posts()) :
          the_post();
          ?>
          <article id="post-<?php the_ID(); ?>" <?php post_class('wdh-card'); ?> style="background: var(--bg-card, #111827); border: 1px solid var(--border-color, #1f2937); border-radius: 12px; padding: 24px; transition: transform 0.2s, border-color 0.2s;">
            <?php if (has_post_thumbnail()) : ?>
              <div class="post-thumbnail" style="margin-bottom: 16px; border-radius: 8px; overflow: hidden;">
                <?php the_post_thumbnail('medium', ['style' => 'width:100%;height:auto;display:block;']); ?>
              </div>
            <?php endif; ?>
            
            <h2 class="entry-title" style="font-size: 20px; font-weight: 700; margin-bottom: 12px;">
              <a href="<?php the_permalink(); ?>" style="color: var(--text-1, #f9fafb); text-decoration: none;">
                <?php the_title(); ?>
              </a>
            </h2>

            <div class="entry-summary" style="color: var(--text-3, #9ca3af); font-size: 14px; line-height: 1.6; margin-bottom: 16px;">
              <?php the_excerpt(); ?>
            </div>

            <a href="<?php the_permalink(); ?>" class="btn-primary" style="display: inline-block; padding: 8px 16px; font-size: 13px; font-weight: 600; background: #6366f1; color: #fff; border-radius: 8px; text-decoration: none;">
              Read More &rarr;
            </a>
          </article>
        <?php endwhile; ?>
      </div>

      <div class="pagination" style="margin-top: 40px; text-align: center;">
        <?php
        the_posts_pagination([
          'mid_size' => 2,
          'prev_text' => '&larr; Previous',
          'next_text' => 'Next &rarr;',
        ]);
        ?>
      </div>
    <?php else : ?>
      <div style="text-align: center; padding: 60px 0;">
        <h2>Nothing Found</h2>
        <p style="color: var(--text-3, #9ca3af);">No digital tools or posts match your criteria.</p>
      </div>
    <?php endif; ?>
  </div>
</main>

<?php get_footer(); ?>
