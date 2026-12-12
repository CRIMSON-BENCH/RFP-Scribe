<?php
/**
 * Plugin Name: RFPScribe
 * Description: Embed RFPScribe capture tools and a call-to-action on your WordPress site. Use [rfpscribe_cta] for a button and [rfpscribe_radar] to embed the opportunity radar.
 * Version: 0.1.0
 * Author: Crimson Bench
 * License: GPL-2.0-or-later
 */

if (!defined('ABSPATH')) {
    exit; // No direct access.
}

define('RFPSCRIBE_APP_URL', 'https://rfpscribe.com');

/**
 * [rfpscribe_cta text="Score your next bid" tool="win-probability"]
 * Renders a button linking to a RFPScribe tool.
 */
function rfpscribe_cta_shortcode($atts)
{
    $a = shortcode_atts(
        array('text' => 'Win your next contract with RFPScribe', 'tool' => 'win-probability'),
        $atts,
        'rfpscribe_cta'
    );
    $tool = preg_replace('/[^a-z0-9\-]/', '', strtolower($a['tool']));
    $url = esc_url(RFPSCRIBE_APP_URL . '/studio/' . $tool);
    $label = esc_html($a['text']);
    return '<a href="' . $url . '" target="_blank" rel="noopener" class="rfpscribe-cta" '
        . 'style="display:inline-block;background:#0b2545;color:#fff;text-decoration:none;'
        . 'border-radius:8px;padding:12px 20px;font-weight:600">' . $label . '</a>';
}
add_shortcode('rfpscribe_cta', 'rfpscribe_cta_shortcode');

/**
 * [rfpscribe_radar height="720"]
 * Embeds the free opportunity radar in an iframe.
 */
function rfpscribe_radar_shortcode($atts)
{
    $a = shortcode_atts(array('height' => '720'), $atts, 'rfpscribe_radar');
    $h = (int) $a['height'];
    $src = esc_url(RFPSCRIBE_APP_URL . '/radar');
    return '<iframe src="' . $src . '" style="width:100%;border:0;min-height:' . $h . 'px" '
        . 'title="RFPScribe Opportunity Radar" loading="lazy"></iframe>';
}
add_shortcode('rfpscribe_radar', 'rfpscribe_radar_shortcode');
