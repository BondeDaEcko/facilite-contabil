<?php
/**
 * Popula os tipos de post com o conteúdo atual na primeira ativação,
 * para o site nunca aparecer vazio. Roda uma única vez.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'facilite_maybe_seed', 20 );
function facilite_maybe_seed() {
	if ( get_option( 'facilite_seeded' ) ) {
		return;
	}
	if ( ! function_exists( 'update_field' ) ) {
		return; // espera o ACF estar ativo
	}

	$file = get_template_directory() . '/inc/seed-data.json';
	if ( ! file_exists( $file ) ) {
		return;
	}
	$d = json_decode( file_get_contents( $file ), true );
	if ( empty( $d ) ) {
		return;
	}

	// Avaliações
	foreach ( (array) ( $d['reviews'] ?? array() ) as $i => $r ) {
		$pid = wp_insert_post( array(
			'post_type'   => 'facilite_avaliacao',
			'post_status' => 'publish',
			'post_title'  => $r['name'],
			'menu_order'  => $i,
		) );
		if ( $pid && ! is_wp_error( $pid ) ) {
			update_field( 'avaliacao_texto', $r['text'], $pid );
		}
	}

	// Cases
	foreach ( (array) ( $d['cases'] ?? array() ) as $i => $c ) {
		$pid = wp_insert_post( array(
			'post_type'   => 'facilite_case',
			'post_status' => 'publish',
			'post_title'  => $c['label'],
			'menu_order'  => $i,
		) );
		if ( $pid && ! is_wp_error( $pid ) ) {
			update_field( 'case_depoimento', $c['quote'], $pid );
			update_field( 'case_resultado', $c['result'], $pid );
			update_field( 'case_metrica_num', $c['num'], $pid );
			update_field( 'case_metrica_desc', $c['desc'], $pid );
		}
	}

	// Serviços
	foreach ( (array) ( $d['services'] ?? array() ) as $i => $s ) {
		$pid = wp_insert_post( array(
			'post_type'   => 'facilite_servico',
			'post_status' => 'publish',
			'post_title'  => $s['title'],
			'menu_order'  => $i,
		) );
		if ( $pid && ! is_wp_error( $pid ) ) {
			update_field( 'servico_numero', $s['num'], $pid );
			update_field( 'servico_descricao', $s['text'], $pid );
		}
	}

	// FAQ
	foreach ( (array) ( $d['faqs'] ?? array() ) as $i => $f ) {
		$pid = wp_insert_post( array(
			'post_type'   => 'facilite_faq',
			'post_status' => 'publish',
			'post_title'  => $f['q'],
			'menu_order'  => $i,
		) );
		if ( $pid && ! is_wp_error( $pid ) ) {
			update_field( 'faq_resposta', $f['a'], $pid );
		}
	}

	update_option( 'facilite_seeded', 1 );
}

/**
 * Aviso no painel se o ACF não estiver ativo (necessário para edição).
 */
add_action( 'admin_notices', 'facilite_acf_notice' );
function facilite_acf_notice() {
	if ( function_exists( 'acf_add_local_field_group' ) ) {
		return;
	}
	echo '<div class="notice notice-warning"><p><strong>Facilite:</strong> instale e ative o plugin gratuito <em>Advanced Custom Fields (ACF)</em> para editar o conteúdo do site pelo painel.</p></div>';
}
