<?php
/**
 * Tipos de post editáveis pelo menu do WordPress:
 * Avaliações, Cases, Serviços e FAQ.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function facilite_register_post_types() {

	$common = array(
		'public'             => false,
		'publicly_queryable' => false,
		'show_ui'            => true,
		'show_in_menu'       => true,
		'show_in_rest'       => true,
		'supports'           => array( 'title', 'page-attributes' ),
		'has_archive'        => false,
		'rewrite'            => false,
		'menu_position'      => 5,
	);

	register_post_type( 'facilite_avaliacao', array_merge( $common, array(
		'labels'    => facilite_pt_labels( 'Avaliação', 'Avaliações' ),
		'menu_icon' => 'dashicons-star-filled',
	) ) );

	register_post_type( 'facilite_case', array_merge( $common, array(
		'labels'    => facilite_pt_labels( 'Case', 'Cases / Resultados' ),
		'menu_icon' => 'dashicons-chart-bar',
	) ) );

	register_post_type( 'facilite_servico', array_merge( $common, array(
		'labels'    => facilite_pt_labels( 'Serviço', 'Serviços' ),
		'menu_icon' => 'dashicons-portfolio',
	) ) );

	register_post_type( 'facilite_faq', array_merge( $common, array(
		'labels'    => facilite_pt_labels( 'Pergunta (FAQ)', 'FAQ' ),
		'menu_icon' => 'dashicons-editor-help',
	) ) );
}
add_action( 'init', 'facilite_register_post_types' );

/**
 * Gera os rótulos em português para um tipo de post.
 */
function facilite_pt_labels( $singular, $plural ) {
	return array(
		'name'               => $plural,
		'singular_name'      => $singular,
		'menu_name'          => $plural,
		'add_new'            => 'Adicionar',
		'add_new_item'       => 'Adicionar ' . $singular,
		'edit_item'          => 'Editar ' . $singular,
		'new_item'           => 'Novo ' . $singular,
		'view_item'          => 'Ver ' . $singular,
		'search_items'       => 'Buscar ' . $plural,
		'not_found'          => 'Nenhum item encontrado',
		'not_found_in_trash' => 'Nenhum item na lixeira',
		'all_items'          => $plural,
	);
}

/**
 * Busca itens de um tipo de post, na ordem definida (menu_order).
 */
function facilite_get_items( $post_type, $limit = -1 ) {
	return get_posts( array(
		'post_type'      => $post_type,
		'posts_per_page' => $limit,
		'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
		'order'          => 'ASC',
		'no_found_rows'  => true,
	) );
}
