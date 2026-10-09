<?php
$year = date('Y');
?>
<footer class="site-footer">
  <div class="site-container">
    <div class="footer-widget">
      <h4>⚡ Waris Digital Hub</h4>
      <p style="color:var(--text-4);font-size:14px;line-height:1.7;max-width:260px;">
        Your curated directory of 47+ digital tools, AI apps, games and resources.
      </p>
    </div>
    <div class="footer-widget">
      <h4>Directory</h4>
      <?php wp_nav_menu(['theme_location' => 'footer', 'container' => false,
        'fallback_cb' => function() { ?>
          <ul>
            <li><a href="<?php echo home_url('/tools'); ?>">AI Tools</a></li>
            <li><a href="<?php echo home_url('/products'); ?>">Products</a></li>
            <li><a href="<?php echo home_url('/games'); ?>">Games</a></li>
            <li><a href="<?php echo home_url('/guides'); ?>">Guides</a></li>
          </ul>
        <?php } ]); ?>
    </div>
    <div class="footer-widget">
      <h4>Company</h4>
      <ul>
        <li><a href="<?php echo home_url('/about'); ?>">About</a></li>
        <li><a href="<?php echo home_url('/contact'); ?>">Contact</a></li>
        <li><a href="<?php echo home_url('/submit-product'); ?>">Submit Product</a></li>
      </ul>
    </div>
    <div class="footer-widget">
      <h4>Legal</h4>
      <ul>
        <li><a href="<?php echo home_url('/privacy-policy'); ?>">Privacy Policy</a></li>
        <li><a href="<?php echo home_url('/terms'); ?>">Terms &amp; Conditions</a></li>
        <li><a href="<?php echo home_url('/disclaimer'); ?>">Disclaimer</a></li>
        <li><a href="<?php echo home_url('/affiliate-disclosure'); ?>">Affiliate Disclosure</a></li>
      </ul>
    </div>
  </div>
  <p class="site-info">
    &copy; <?php echo $year; ?> Waris Digital Hub. All rights reserved. &nbsp;|&nbsp;
    Built with WordPress + Supabase
  </p>
</footer>

<?php wp_footer(); ?>
</body>
</html>
