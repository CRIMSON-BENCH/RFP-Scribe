<?php
/**
 * Plugin Name: RFPScribe Opportunities
 * Description: Embed a live SAM.gov opportunity feed from RFPScribe with the [rfpscribe_opportunities] shortcode.
 * Version: 1.0.0
 * Author: Crimson Bench
 * License: UNLICENSED
 */

if (!defined('ABSPATH')) {
    exit;
}

define('RFPSCRIBE_API', 'https://www.rfpscribe.com/api/v1');

/* ---- Settings: store the API key ---- */
add_action('admin_menu', function () {
    add_options_page('RFPScribe', 'RFPScribe', 'manage_options', 'rfpscribe', 'rfpscribe_settings_page');
});

add_action('admin_init', function () {
    register_setting('rfpscribe', 'rfpscribe_api_key');
});

function rfpscribe_settings_page() {
    ?>
    <div class="wrap">
      <h1>RFPScribe</h1>
      <form method="post" action="options.php">
        <?php settings_fields('rfpscribe'); ?>
        <table class="form-table">
          <tr>
            <th scope="row"><label for="rfpscribe_api_key">API key</label></th>
            <td>
              <input type="password" id="rfpscribe_api_key" name="rfpscribe_api_key"
                     value="<?php echo esc_attr(get_option('rfpscribe_api_key')); ?>" class="regular-text" />
              <p class="description">Create one at <a href="https://www.rfpscribe.com/account" target="_blank">rfpscribe.com/account</a>.</p>
            </td>
          </tr>
        </table>
        <?php submit_button(); ?>
      </form>
      <p>Use <code>[rfpscribe_opportunities q="cloud" naics="541512" limit="10"]</code> in any post or page.</p>
    </div>
    <?php
}

/* ---- Shortcode: render a live opportunity feed ---- */
add_shortcode('rfpscribe_opportunities', function ($atts) {
    $a = shortcode_atts(array('q' => '', 'naics' => '', 'limit' => '10'), $atts);
    $key = get_option('rfpscribe_api_key');
    if (!$key) {
        return '<p>RFPScribe: set your API key in Settings → RFPScribe.</p>';
    }

    $url = add_query_arg(array(
        'q'     => $a['q'],
        'naics' => $a['naics'],
        'limit' => $a['limit'],
    ), RFPSCRIBE_API . '/opportunities');

    $res = wp_remote_get($url, array(
        'headers' => array('Authorization' => 'Bearer ' . $key),
        'timeout' => 15,
    ));
    if (is_wp_error($res)) {
        return '<p>RFPScribe: ' . esc_html($res->get_error_message()) . '</p>';
    }
    $body = json_decode(wp_remote_retrieve_body($res), true);
    if (empty($body['opportunities'])) {
        return '<p>No opportunities found.</p>';
    }

    $out = '<ul class="rfpscribe-opps">';
    foreach ($body['opportunities'] as $o) {
        $out .= '<li><a href="' . esc_url($o['url']) . '" target="_blank" rel="noopener">'
             . esc_html($o['title']) . '</a><br><small>'
             . esc_html($o['agency']) . ' · NAICS ' . esc_html($o['naics'])
             . ' · due ' . esc_html($o['deadline']) . '</small></li>';
    }
    $out .= '</ul>';
    return $out;
});
