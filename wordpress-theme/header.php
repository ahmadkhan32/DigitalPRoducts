<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
  <div class="site-container">
    <!-- Logo -->
    <div class="site-branding">
      <?php if (has_custom_logo()) :
        the_custom_logo();
      else : ?>
        <a class="site-title" href="<?php echo home_url('/'); ?>">
          ⚡ <?php bloginfo('name'); ?>
        </a>
      <?php endif; ?>
    </div>

    <!-- Primary Nav -->
    <nav class="primary-navigation">
      <?php wp_nav_menu([
        'theme_location' => 'primary',
        'menu_class'     => 'primary-menu',
        'container'      => false,
        'fallback_cb'    => function() {
          echo '<ul>';
          $pages = [['/', 'Home'], ['/tools', 'AI Tools'], ['/products', 'Products'],
                    ['/games', 'Games'], ['/guides', 'Guides'], ['/about', 'About'], ['/contact', 'Contact']];
          foreach ($pages as [$url, $label]) {
            echo "<li><a href='" . home_url($url) . "'>$label</a></li>";
          }
          echo '</ul>';
        },
      ]); ?>
    </nav>

    <!-- CTA Buttons -->
    <div style="display:flex;gap:10px;margin-left:auto;">
      <a href="<?php echo get_permalink(get_page_by_path('submit-product')); ?>" class="wdh-btn wdh-btn-ghost" style="font-size:13px;padding:8px 16px;">
        Submit Product
      </a>
      <a href="<?php echo wp_login_url(); ?>" class="wdh-btn wdh-btn-primary" style="font-size:13px;padding:8px 16px;">
        Sign In
      </a>
    </div>
  </div>
</header>
