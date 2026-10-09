<?php get_header(); ?>

<main id="main" class="site-main">
  <div class="site-container">

    <!-- HERO -->
    <section class="wdh-hero">
      <h1>Discover the Best<br>
        <span style="background:linear-gradient(135deg,#6366f1,#8b5cf6,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
          Digital Tools &amp; Resources
        </span>
      </h1>
      <p>Your curated directory of AI tools, apps, games, software and digital products.</p>
      <div class="wdh-hero-btns">
        <a href="<?php echo get_post_type_archive_link('wdh_tool'); ?>" class="wdh-btn wdh-btn-primary">🛠 Explore Tools</a>
        <a href="<?php echo get_permalink( get_page_by_path('guides') ); ?>" class="wdh-btn wdh-btn-ghost">📖 Read Guides</a>
      </div>
    </section>

    <!-- STATS -->
    <section style="display:flex;gap:40px;justify-content:center;flex-wrap:wrap;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:20px;max-width:700px;margin:0 auto 60px;">
      <?php
      $tool_count    = wp_count_posts('wdh_tool')->publish;
      $product_count = wp_count_posts('wdh_product')->publish;
      $game_count    = wp_count_posts('wdh_game')->publish;
      $stats = [
        [$tool_count ?: '47+', 'Digital Tools'],
        [$product_count ?: '0', 'Products'],
        [$game_count ?: '5',   'Featured Games'],
        ['17',                  'Practical Guides'],
      ];
      foreach ($stats as [$num, $label]) : ?>
        <div style="text-align:center;">
          <div style="font-size:28px;font-weight:900;background:linear-gradient(135deg,#6366f1,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;"><?php echo esc_html($num); ?></div>
          <div style="font-size:13px;color:var(--text-4);"><?php echo esc_html($label); ?></div>
        </div>
      <?php endforeach; ?>
    </section>

    <!-- TOOL CATALOGUE (from Supabase via shortcode OR WP query) -->
    <section style="margin-bottom:60px;">
      <h2 style="font-size:28px;margin-bottom:8px;">Tool Catalogue</h2>
      <p style="color:var(--text-4);margin-bottom:28px;">Browse our curated collection of digital tools</p>

      <!-- React-powered catalogue loaded via JS from Supabase -->
      <div id="wdh-react-catalogue" data-type="tool"></div>

      <!-- Fallback: WordPress CPT query -->
      <noscript>
        <?php
        $tools = new WP_Query(['post_type' => 'wdh_tool', 'posts_per_page' => 6]);
        if ($tools->have_posts()) :
        ?>
        <div class="wdh-grid">
          <?php while ($tools->have_posts()) : $tools->the_post(); ?>
            <div class="wdh-card">
              <?php if (has_post_thumbnail()) : ?>
                <div style="height:160px;overflow:hidden;"><?php the_post_thumbnail('medium', ['style'=>'width:100%;height:100%;object-fit:cover']); ?></div>
              <?php endif; ?>
              <div class="wdh-card-body">
                <span class="wdh-badge wdh-badge-tool">🛠 Tool</span>
                <h3 class="wdh-card-title"><?php the_title(); ?></h3>
                <p class="wdh-card-desc"><?php echo wp_trim_words(get_the_excerpt(), 20); ?></p>
                <a href="<?php the_permalink(); ?>" class="wdh-btn wdh-btn-ghost" style="font-size:12px;padding:6px 14px;margin-top:12px;">View →</a>
              </div>
            </div>
          <?php endwhile; wp_reset_postdata(); ?>
        </div>
        <?php endif; ?>
      </noscript>
    </section>

    <!-- FEATURED GAMES -->
    <section style="margin-bottom:60px;">
      <h2 style="font-size:28px;margin-bottom:28px;">🎮 Featured Games</h2>
      <?php
      $games = new WP_Query(['post_type' => 'wdh_game', 'posts_per_page' => 5]);
      $static_games = [
        ['Forza Horizon 5', 'Racing',    '🏎'],
        ['Hogwarts Legacy', 'RPG',       '🧙'],
        ['Minecraft',       'Sandbox',   '⛏'],
        ['Fortnite',        'Action',    '🔫'],
        ['Genshin Impact',  'Adventure', '⚔'],
      ];
      ?>
      <div class="wdh-grid">
        <?php if ($games->have_posts()) :
          while ($games->have_posts()) : $games->the_post(); ?>
            <div class="wdh-card">
              <div class="wdh-card-body">
                <span class="wdh-badge wdh-badge-game">🎮 Game</span>
                <h3 class="wdh-card-title"><?php the_title(); ?></h3>
                <p class="wdh-card-desc"><?php echo wp_trim_words(get_the_excerpt(), 18); ?></p>
              </div>
            </div>
          <?php endwhile; wp_reset_postdata();
        else :
          foreach ($static_games as [$name, $type, $emoji]) : ?>
            <div class="wdh-card">
              <div class="wdh-card-body">
                <span class="wdh-badge wdh-badge-game"><?php echo $emoji; ?> <?php echo $type; ?></span>
                <h3 class="wdh-card-title"><?php echo esc_html($name); ?></h3>
                <p class="wdh-card-desc">A featured <?php echo strtolower($type); ?> game.</p>
              </div>
            </div>
          <?php endforeach;
        endif; ?>
      </div>
    </section>

  </div>
</main>

<?php get_footer(); ?>
