<?php
/**
 * Facilite Contábil – funções do tema
 */

// ─── Número de WhatsApp centralizado (editável em um só lugar) ───
if ( ! defined( 'FACILITE_WA_NUMBER' ) ) {
	define( 'FACILITE_WA_NUMBER', '5511997332100' );
}

/**
 * Monta um link wa.me com mensagem opcional.
 * Uso: facilite_wa_link( 'Olá, quero um diagnóstico.' )
 */
function facilite_wa_link( $message = '' ) {
	$number = function_exists( 'facilite_get' ) ? facilite_get( 'whatsapp_numero', FACILITE_WA_NUMBER ) : FACILITE_WA_NUMBER;
	$url    = 'https://wa.me/' . preg_replace( '/\D/', '', $number );
	if ( $message ) {
		$url .= '?text=' . rawurlencode( $message );
	}
	return $url;
}

// Tipos de post, campos ACF, helpers e seed do conteúdo.
require_once get_template_directory() . '/inc/helpers.php';
require_once get_template_directory() . '/inc/post-types.php';
require_once get_template_directory() . '/inc/acf-fields.php';
require_once get_template_directory() . '/inc/seed.php';

// ─── Assets (fontes + estilo) ───
function facilite_enqueue_assets() {
	wp_enqueue_style(
		'google-fonts',
		'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Lora:wght@500;600&family=Inter:wght@400;500;600;700;800&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'facilite-style',
		get_stylesheet_uri(),
		array( 'google-fonts' ),
		'2.0'
	);
}
add_action( 'wp_enqueue_scripts', 'facilite_enqueue_assets' );

// ─── Suporte do tema ───
function facilite_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'style', 'script', 'navigation-widgets' ) );
}
add_action( 'after_setup_theme', 'facilite_setup' );
