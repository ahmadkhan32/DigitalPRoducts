<?php
/**
 * Theme Name:  Waris Digital Hub
 * Theme URI:   https://httpswarisalidigitalhub.com/
 * Description: Digital Tools & Technology Resource Directory theme with dark design, Supabase integration, and React-powered catalogue.
 * Version:     1.0.0
 * Author:      Ahmad Khan
 * Author URI:  https://github.com/ahmadkhan32
 * License:     MIT
 * Text Domain: waris-digital-hub
 */

if ( ! defined( 'ABSPATH' ) ) exit;

// ── Constants ────────────────────────────────────────────────────────────────
define( 'WDH_VERSION',   '1.0.0' );
define( 'WDH_THEME_DIR', get_template_directory() );
define( 'WDH_THEME_URI', get_template_directory_uri() );

// ── Theme Setup ───────────────────────────────────────────────────────────────
function wdh_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', [ 'search-form', 'comment-form', 'gallery', 'caption', 'style', 'script' ] );
    add_theme_support( 'custom-logo', [
        'height'      => 48,
        'width'       => 200,
        'flex-width'  => true,
        'flex-height' => true,
    ] );
    add_theme_support( 'menus' );

    register_nav_menus( [
        'primary' => __( 'Primary Navigation', 'waris-digital-hub' ),
        'footer'  => __( 'Footer Navigation',  'waris-digital-hub' ),
    ] );
}
add_action( 'after_setup_theme', 'wdh_setup' );

// ── Enqueue Scripts & Styles ─────────────────────────────────────────────────
function wdh_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style(
        'wdh-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap',
        [],
        null
    );

    // Main stylesheet
    wp_enqueue_style(
        'wdh-style',
        get_stylesheet_uri(),
        [ 'wdh-fonts' ],
        WDH_VERSION
    );

    // Theme JS
    wp_enqueue_script(
        'wdh-main',
        WDH_THEME_URI . '/assets/js/main.js',
        [],
        WDH_VERSION,
        true
    );

    // Pass Supabase config to JS
    wp_localize_script( 'wdh-main', 'wdhConfig', [
        'supabaseUrl'     => get_option( 'wdh_supabase_url', '' ),
        'supabaseAnonKey' => get_option( 'wdh_supabase_anon_key', '' ),
        'ajaxUrl'         => admin_url( 'admin-ajax.php' ),
        'nonce'           => wp_create_nonce( 'wdh_nonce' ),
    ] );
}
add_action( 'wp_enqueue_scripts', 'wdh_enqueue_assets' );

// ── Custom Post Types ─────────────────────────────────────────────────────────
function wdh_register_post_types() {
    // Digital Tool CPT
    register_post_type( 'wdh_tool', [
        'labels'      => [
            'name'          => __( 'Tools',       'waris-digital-hub' ),
            'singular_name' => __( 'Tool',        'waris-digital-hub' ),
            'add_new_item'  => __( 'Add New Tool','waris-digital-hub' ),
        ],
        'public'      => true,
        'has_archive' => true,
        'rewrite'     => [ 'slug' => 'tools' ],
        'supports'    => [ 'title', 'editor', 'thumbnail', 'custom-fields' ],
        'show_in_rest'=> true,
        'menu_icon'   => 'dashicons-hammer',
    ] );

    // Product CPT
    register_post_type( 'wdh_product', [
        'labels'      => [
            'name'          => __( 'Products',           'waris-digital-hub' ),
            'singular_name' => __( 'Product',            'waris-digital-hub' ),
            'add_new_item'  => __( 'Add New Product',    'waris-digital-hub' ),
        ],
        'public'      => true,
        'has_archive' => true,
        'rewrite'     => [ 'slug' => 'products' ],
        'supports'    => [ 'title', 'editor', 'thumbnail', 'custom-fields' ],
        'show_in_rest'=> true,
        'menu_icon'   => 'dashicons-cart',
    ] );

    // Game CPT
    register_post_type( 'wdh_game', [
        'labels'      => [
            'name'          => __( 'Games',          'waris-digital-hub' ),
            'singular_name' => __( 'Game',           'waris-digital-hub' ),
            'add_new_item'  => __( 'Add New Game',   'waris-digital-hub' ),
        ],
        'public'      => true,
        'has_archive' => true,
        'rewrite'     => [ 'slug' => 'games' ],
        'supports'    => [ 'title', 'editor', 'thumbnail', 'custom-fields' ],
        'show_in_rest'=> true,
        'menu_icon'   => 'dashicons-games',
    ] );
}
add_action( 'init', 'wdh_register_post_types' );

// ── Taxonomies ────────────────────────────────────────────────────────────────
function wdh_register_taxonomies() {
    register_taxonomy( 'wdh_category', [ 'wdh_tool', 'wdh_product', 'wdh_game' ], [
        'labels'       => [
            'name'          => __( 'Categories',      'waris-digital-hub' ),
            'singular_name' => __( 'Category',        'waris-digital-hub' ),
        ],
        'public'       => true,
        'hierarchical' => true,
        'show_in_rest' => true,
        'rewrite'      => [ 'slug' => 'tool-category' ],
    ] );

    register_taxonomy( 'wdh_tag', [ 'wdh_tool', 'wdh_product' ], [
        'labels'       => [
            'name'          => __( 'Tags', 'waris-digital-hub' ),
            'singular_name' => __( 'Tag',  'waris-digital-hub' ),
        ],
        'public'       => true,
        'hierarchical' => false,
        'show_in_rest' => true,
        'rewrite'      => [ 'slug' => 'tool-tag' ],
    ] );
}
add_action( 'init', 'wdh_register_taxonomies' );

// ── Settings Page (Admin) ─────────────────────────────────────────────────────
function wdh_add_settings_page() {
    add_options_page(
        __( 'Waris Digital Hub Settings', 'waris-digital-hub' ),
        __( 'WDH Settings',               'waris-digital-hub' ),
        'manage_options',
        'wdh-settings',
        'wdh_settings_page_html'
    );
}
add_action( 'admin_menu', 'wdh_add_settings_page' );

function wdh_settings_page_html() {
    if ( isset( $_POST['wdh_save'] ) ) {
        check_admin_referer( 'wdh_settings' );
        update_option( 'wdh_supabase_url',      sanitize_url( $_POST['wdh_supabase_url'] ?? '' ) );
        update_option( 'wdh_supabase_anon_key', sanitize_text_field( $_POST['wdh_supabase_anon_key'] ?? '' ) );
        echo '<div class="notice notice-success"><p>Settings saved!</p></div>';
    }
    ?>
    <div class="wrap">
        <h1>⚡ Waris Digital Hub — Settings</h1>
        <form method="post">
            <?php wp_nonce_field( 'wdh_settings' ); ?>
            <table class="form-table">
                <tr>
                    <th scope="row"><label for="wdh_supabase_url">Supabase URL</label></th>
                    <td>
                        <input id="wdh_supabase_url" name="wdh_supabase_url" type="url"
                            class="regular-text" value="<?php echo esc_attr( get_option('wdh_supabase_url') ); ?>" />
                        <p class="description">Your Supabase project URL (e.g. https://xyz.supabase.co)</p>
                    </td>
                </tr>
                <tr>
                    <th scope="row"><label for="wdh_supabase_anon_key">Supabase Anon Key</label></th>
                    <td>
                        <input id="wdh_supabase_anon_key" name="wdh_supabase_anon_key" type="text"
                            class="large-text" value="<?php echo esc_attr( get_option('wdh_supabase_anon_key') ); ?>" />
                        <p class="description">Your Supabase public anon key</p>
                    </td>
                </tr>
            </table>
            <p><input type="submit" name="wdh_save" class="button button-primary" value="Save Settings" /></p>
        </form>
    </div>
    <?php
}

// ── AJAX: Fetch tools from Supabase via PHP ───────────────────────────────────
function wdh_ajax_fetch_tools() {
    check_ajax_referer( 'wdh_nonce', 'nonce' );

    $supabase_url = get_option( 'wdh_supabase_url' );
    $anon_key     = get_option( 'wdh_supabase_anon_key' );

    if ( empty( $supabase_url ) || empty( $anon_key ) ) {
        wp_send_json_error( 'Supabase not configured' );
    }

    $type     = sanitize_text_field( $_GET['type']     ?? '' );
    $category = sanitize_text_field( $_GET['category'] ?? '' );
    $search   = sanitize_text_field( $_GET['search']   ?? '' );

    $endpoint = trailingslashit( $supabase_url ) . 'rest/v1/records?select=*&order=scraped_at.desc';
    if ( $type )     $endpoint .= '&record_type=eq.' . urlencode( $type );
    if ( $category ) $endpoint .= '&category=eq.'   . urlencode( $category );
    if ( $search )   $endpoint .= '&name=ilike.*'   . urlencode( $search ) . '*';

    $response = wp_remote_get( $endpoint, [
        'headers' => [
            'apikey'        => $anon_key,
            'Authorization' => 'Bearer ' . $anon_key,
            'Content-Type'  => 'application/json',
        ],
        'timeout' => 15,
    ] );

    if ( is_wp_error( $response ) ) {
        wp_send_json_error( $response->get_error_message() );
    }

    $body = wp_remote_retrieve_body( $response );
    $data = json_decode( $body, true );

    wp_send_json_success( $data );
}
add_action( 'wp_ajax_wdh_fetch_tools',        'wdh_ajax_fetch_tools' );
add_action( 'wp_ajax_nopriv_wdh_fetch_tools', 'wdh_ajax_fetch_tools' );

// ── Widget: Featured Tools ────────────────────────────────────────────────────
class WDH_Tools_Widget extends WP_Widget {
    public function __construct() {
        parent::__construct( 'wdh_tools_widget', __( 'WDH Featured Tools', 'waris-digital-hub' ) );
    }
    public function widget( $args, $instance ) {
        echo $args['before_widget'];
        echo $args['before_title'] . 'Featured Tools' . $args['after_title'];
        echo '<div id="wdh-widget-tools" data-limit="5"></div>';
        echo $args['after_widget'];
    }
}
function wdh_register_widgets() {
    register_widget( 'WDH_Tools_Widget' );
}
add_action( 'widgets_init', 'wdh_register_widgets' );

// ── Shortcodes ────────────────────────────────────────────────────────────────
// [wdh_tools type="tool" category="AI Tools" limit="6"]
function wdh_tools_shortcode( $atts ) {
    $atts = shortcode_atts( [
        'type'     => 'tool',
        'category' => '',
        'limit'    => 6,
    ], $atts );

    $id = 'wdh-sc-' . uniqid();
    return sprintf(
        '<div id="%s" class="wdh-catalogue" data-type="%s" data-category="%s" data-limit="%d"><div class="wdh-loading">Loading…</div></div>',
        esc_attr( $id ),
        esc_attr( $atts['type'] ),
        esc_attr( $atts['category'] ),
        (int) $atts['limit']
    );
}
add_shortcode( 'wdh_tools', 'wdh_tools_shortcode' );
