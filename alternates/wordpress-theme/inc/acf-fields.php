<?php
/**
 * ACF — Página de Opções "Conteúdo do Site" e grupos de campos.
 * Todo o conteúdo editável do site fica aqui, com o texto atual como padrão.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Helper: lê um campo da página de opções, com fallback para o texto padrão.
 * Assim, se o ACF for desativado ou o campo ficar vazio, o site continua exibindo o texto original.
 */
function facilite_get( $name, $default = '' ) {
	if ( function_exists( 'get_field' ) ) {
		$v = get_field( $name, 'option' );
		if ( $v !== null && $v !== '' && ! ( is_array( $v ) && empty( $v ) ) ) {
			return $v;
		}
	}
	return $default;
}

/**
 * Página de opções no painel (menu "Conteúdo do Site").
 */
add_action( 'acf/init', 'facilite_acf_register' );
function facilite_acf_register() {

	if ( function_exists( 'acf_add_options_page' ) ) {
		acf_add_options_page(
			array(
				'page_title' => 'Conteúdo do Site',
				'menu_title' => 'Conteúdo do Site',
				'menu_slug'  => 'facilite-conteudo',
				'capability' => 'edit_posts',
				'redirect'   => false,
				'icon_url'   => 'dashicons-edit-large',
				'position'   => 2,
			)
		);
	}

	/* ─────────── CONTATO / RODAPÉ ─────────── */
	acf_add_local_field_group(
		array(
			'key'      => 'group_facilite_contato',
			'title'    => 'Contato e Rodapé',
			'fields'   => array(
				array(
					'key'           => 'field_wa_numero',
					'label'         => 'Número do WhatsApp (com DDI 55)',
					'name'          => 'whatsapp_numero',
					'type'          => 'text',
					'instructions'  => 'Só números. Ex: 5511997332100 (55 = Brasil, 11 = DDD).',
					'default_value' => '5511997332100',
				),
				array(
					'key'           => 'field_tel_display',
					'label'         => 'Telefone (como aparece)',
					'name'          => 'telefone_display',
					'type'          => 'text',
					'default_value' => '(11) 9 9733-2100',
				),
				array(
					'key'           => 'field_email',
					'label'         => 'E-mail de contato',
					'name'          => 'email_contato',
					'type'          => 'text',
					'default_value' => 'contato@facilitecontabil.com.br',
				),
				array(
					'key'           => 'field_horario_1',
					'label'         => 'Horário — linha 1',
					'name'          => 'horario_1',
					'type'          => 'text',
					'default_value' => 'Segunda à quinta, 08h às 18h',
				),
				array(
					'key'           => 'field_horario_2',
					'label'         => 'Horário — linha 2',
					'name'          => 'horario_2',
					'type'          => 'text',
					'default_value' => 'Sexta, 08h às 17h',
				),
				array(
					'key'           => 'field_endereco',
					'label'         => 'Endereço',
					'name'          => 'endereco',
					'type'          => 'textarea',
					'new_lines'     => 'br',
					'rows'          => 2,
					'default_value' => "Rua Vigário João José Rodrigues, 694\nCentro, Jundiaí/SP.",
				),
				array(
					'key'           => 'field_footer_tagline',
					'label'         => 'Frase do rodapé (ao lado da logo)',
					'name'          => 'footer_tagline',
					'type'          => 'textarea',
					'rows'          => 2,
					'default_value' => 'Contabilidade para empresas que precisam de decisão, não só de guia paga.',
				),
				array(
					'key'           => 'field_copyright',
					'label'         => 'Texto de copyright',
					'name'          => 'copyright',
					'type'          => 'text',
					'default_value' => '© 2026 Facilite Contábil. Todos os direitos reservados.',
				),
			),
			'location' => array(
				array(
					array(
						'param'    => 'options_page',
						'operator' => '==',
						'value'    => 'facilite-conteudo',
					),
				),
			),
			'menu_order' => 0,
		)
	);

	/* ─────────── AVALIAÇÃO (CPT) ─────────── */
	acf_add_local_field_group( array(
		'key'    => 'group_facilite_avaliacao',
		'title'  => 'Avaliação',
		'fields' => array(
			array(
				'key'          => 'field_avaliacao_texto',
				'label'        => 'Texto da avaliação',
				'name'         => 'avaliacao_texto',
				'type'         => 'textarea',
				'rows'         => 4,
				'instructions' => 'O nome do cliente é o "Título" acima.',
			),
		),
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'facilite_avaliacao' ) ) ),
		'menu_order' => 0,
	) );

	/* ─────────── CASE (CPT) ─────────── */
	acf_add_local_field_group( array(
		'key'    => 'group_facilite_case',
		'title'  => 'Case / Resultado',
		'fields' => array(
			array( 'key' => 'field_case_depoimento', 'label' => 'Depoimento (entre aspas)', 'name' => 'case_depoimento', 'type' => 'textarea', 'rows' => 3, 'instructions' => 'O segmento/local do cliente é o "Título" acima.' ),
			array( 'key' => 'field_case_resultado', 'label' => 'Resultado (Após diagnóstico: ...)', 'name' => 'case_resultado', 'type' => 'textarea', 'rows' => 2 ),
			array( 'key' => 'field_case_metrica_num', 'label' => 'Número da métrica', 'name' => 'case_metrica_num', 'type' => 'text', 'instructions' => 'Ex: + R$ 120 mil, R$ 0, 100%' ),
			array( 'key' => 'field_case_metrica_desc', 'label' => 'Descrição da métrica', 'name' => 'case_metrica_desc', 'type' => 'textarea', 'rows' => 2 ),
		),
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'facilite_case' ) ) ),
		'menu_order' => 0,
	) );

	/* ─────────── SERVIÇO (CPT) ─────────── */
	acf_add_local_field_group( array(
		'key'    => 'group_facilite_servico',
		'title'  => 'Serviço',
		'fields' => array(
			array( 'key' => 'field_servico_numero', 'label' => 'Número (01, 02, ...)', 'name' => 'servico_numero', 'type' => 'text' ),
			array( 'key' => 'field_servico_descricao', 'label' => 'Descrição', 'name' => 'servico_descricao', 'type' => 'textarea', 'rows' => 3, 'instructions' => 'O nome do serviço é o "Título" acima.' ),
		),
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'facilite_servico' ) ) ),
		'menu_order' => 0,
	) );

	/* ─────────── FAQ (CPT) ─────────── */
	acf_add_local_field_group( array(
		'key'    => 'group_facilite_faq',
		'title'  => 'Pergunta e Resposta',
		'fields' => array(
			array( 'key' => 'field_faq_resposta', 'label' => 'Resposta', 'name' => 'faq_resposta', 'type' => 'textarea', 'rows' => 4, 'instructions' => 'A pergunta é o "Título" acima.' ),
		),
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'facilite_faq' ) ) ),
		'menu_order' => 0,
	) );

	/* ─────────── TEXTOS DAS SEÇÕES ─────────── */
	acf_add_local_field_group( array(
		'key' => 'group_facilite_textos',
		'title' => 'Textos das Seções',
		'fields' => array(
			array( 'key' => 'field_txt_titulo_8', 'label' => 'Tecnologia — Título', 'name' => 'titulo_8', 'type' => 'textarea', 'default_value' => 'Um software criado por quem entende do problema, disponível para nossos clientes.' ),
			array( 'key' => 'field_txt_hero_titulo', 'label' => 'Hero — Título', 'name' => 'hero_titulo', 'type' => 'textarea', 'default_value' => 'Estar em dia com o Fisco não é o mesmo<br>que estar <em>protegido.</em>' ),
			array( 'key' => 'field_txt_hero_eyebrow', 'label' => 'Hero — Rótulo (eyebrow)', 'name' => 'hero_eyebrow', 'type' => 'text', 'default_value' => 'Escritório de Contabilidade, Jundiaí/SP' ),
			array( 'key' => 'field_txt_hero_subtitle', 'label' => 'Hero — Subtítulo', 'name' => 'hero_subtitle', 'type' => 'textarea', 'default_value' => 'A maioria dos empresários toca o negócio acreditando que estar em dia com o Fisco é o suficiente. Não é. Existe uma distância enorme entre conformidade e proteção, e é exatamente nesse intervalo que as empresas perdem dinheiro, acumulam passivo e expõem patrimônio. A Facilite existe para fechar esse intervalo antes que ele vire processo.' ),
			array( 'key' => 'field_txt_form_titulo', 'label' => 'Formulário — Título', 'name' => 'form_titulo', 'type' => 'text', 'default_value' => 'Diagnóstico inicial gratuito' ),
			array( 'key' => 'field_txt_form_sub', 'label' => 'Formulário — Subtítulo', 'name' => 'form_sub', 'type' => 'textarea', 'default_value' => 'Uma conversa franca sobre a situação real da sua empresa, para identificar riscos fiscais, estrutura inadequada ou pontos que sua contabilidade atual não está endereçando.' ),
			array( 'key' => 'field_txt_problema_titulo', 'label' => 'Seção: Risco em silêncio — Título', 'name' => 'problema_titulo', 'type' => 'textarea', 'default_value' => 'Enquanto você toca seu negócio, a sua empresa está<br>acumulando risco <em>em silêncio.</em>' ),
			array( 'key' => 'field_txt_problema_eyebrow', 'label' => 'Seção: Risco em silêncio — Rótulo (eyebrow)', 'name' => 'problema_eyebrow', 'type' => 'text', 'default_value' => 'O que ninguém te contou' ),
			array( 'key' => 'field_txt_problema_conclusao', 'label' => 'Seção: Risco em silêncio — Conclusão', 'name' => 'problema_conclusao', 'type' => 'textarea', 'default_value' => 'Isso não é descuido seu. É o resultado de uma contabilidade que entrega conformidade, mas não entrega proteção.' ),
			array( 'key' => 'field_txt_problema_destaque', 'label' => 'Seção: Risco em silêncio — Destaque', 'name' => 'problema_destaque', 'type' => 'textarea', 'default_value' => 'Conformidade não é proteção. São coisas diferentes.<br>E a maioria dos contadores só entrega uma.' ),
			array( 'key' => 'field_txt_jogo_titulo', 'label' => 'Seção: Receita Federal — Título', 'name' => 'jogo_titulo', 'type' => 'textarea', 'default_value' => 'O que acontece quando a Receita Federal<br>bate na sua porta e você não estava pronto?' ),
			array( 'key' => 'field_txt_jogo_conclusao', 'label' => 'Seção: Receita Federal — Conclusão', 'name' => 'jogo_conclusao', 'type' => 'textarea', 'default_value' => 'Empresários competentes, honestos e trabalhadores perdem tudo por isso. Não por desonestidade, por desorganização contábil que ninguém identificou a tempo.' ),
			array( 'key' => 'field_txt_jogo_destaque', 'label' => 'Seção: Receita Federal — Destaque', 'name' => 'jogo_destaque', 'type' => 'textarea', 'default_value' => 'Você não precisa cometer crime fiscal para sofrer as consequências dele.<br>Basta não ter quem te avise.' ),
			array( 'key' => 'field_txt_vanessa_titulo', 'label' => 'Seção: Vanessa — Título', 'name' => 'vanessa_titulo', 'type' => 'textarea', 'default_value' => 'Poucas pessoas no Brasil têm essa combinação. E menos ainda usam isso para proteger empresas como a sua.' ),
			array( 'key' => 'field_txt_vanessa_eyebrow', 'label' => 'Seção: Vanessa — Rótulo (eyebrow)', 'name' => 'vanessa_eyebrow', 'type' => 'text', 'default_value' => 'Por que a Facilite é diferente' ),
			array( 'key' => 'field_txt_muda_titulo', 'label' => 'Seção: Diferença real — Título', 'name' => 'muda_titulo', 'type' => 'textarea', 'default_value' => 'Outros escritórios te mantêm em dia com o Fisco.<br>Nós te mantemos <em>protegido</em> do que você ainda não enxerga.' ),
			array( 'key' => 'field_txt_muda_lead', 'label' => 'Seção: Diferença real — Texto', 'name' => 'muda_lead', 'type' => 'textarea', 'default_value' => 'Conformidade e proteção não são a mesma coisa. Entregar guia no prazo é o mínimo. O que a maioria dos empresários nunca teve, e precisa, é de alguém que conecta os pontos antes que eles virem processo.' ),
			array( 'key' => 'field_txt_muda_eyebrow', 'label' => 'Seção: Diferença real — Rótulo (eyebrow)', 'name' => 'muda_eyebrow', 'type' => 'text', 'default_value' => 'A diferença real' ),
			array( 'key' => 'field_txt_metodologia_titulo', 'label' => 'Metodologia — Título', 'name' => 'metodologia_titulo', 'type' => 'textarea', 'default_value' => 'Antes de entregar qualquer relatório, precisamos<br>entender onde você está <em>exposto.</em>' ),
			array( 'key' => 'field_txt_metodologia_eyebrow', 'label' => 'Metodologia — Rótulo (eyebrow)', 'name' => 'metodologia_eyebrow', 'type' => 'text', 'default_value' => 'Nossa metodologia' ),
			array( 'key' => 'field_txt_met_quote', 'label' => 'Metodologia — Citação', 'name' => 'met_quote', 'type' => 'textarea', 'default_value' => 'A pergunta que fazemos antes de qualquer outra: o que pode dar errado, e você ainda não sabe?' ),
			array( 'key' => 'field_txt_tech_eyebrow', 'label' => 'Tecnologia — Rótulo (eyebrow)', 'name' => 'tech_eyebrow', 'type' => 'text', 'default_value' => 'Tecnologia desenvolvida pela Facilite' ),
			array( 'key' => 'field_txt_tech_lead', 'label' => 'Tecnologia — Texto', 'name' => 'tech_lead', 'type' => 'textarea', 'default_value' => 'Cansamos de ver empresários tomando decisão com base em planilha desatualizada e relatório que ninguém sabe interpretar. Por isso desenvolvemos nossas próprias ferramentas, e as disponibilizamos para quem é nosso cliente.' ),
			array( 'key' => 'field_txt_tech_quote', 'label' => 'Tecnologia — Citação', 'name' => 'tech_quote', 'type' => 'textarea', 'default_value' => 'Não prometemos resultados, apresentamos ferramentas. O que fazemos com elas, juntos, é o que diferencia quem está organizado de quem ainda está correndo atrás.' ),
			array( 'key' => 'field_txt_services_titulo', 'label' => 'Serviços (cabeçalho) — Título', 'name' => 'services_titulo', 'type' => 'textarea', 'default_value' => 'Somos especialistas em contabilidade<br>para <em>empresas</em>' ),
			array( 'key' => 'field_txt_services_lead', 'label' => 'Serviços (cabeçalho) — Texto', 'name' => 'services_lead', 'type' => 'textarea', 'default_value' => 'Cada serviço abaixo existe para resolver um problema real que a maioria dos empresários carrega sem saber.' ),
			array( 'key' => 'field_txt_services_eyebrow', 'label' => 'Serviços (cabeçalho) — Rótulo (eyebrow)', 'name' => 'services_eyebrow', 'type' => 'text', 'default_value' => 'Especialidades' ),
			array( 'key' => 'field_txt_pain_eyebrow', 'label' => 'Para quem é — Rótulo (eyebrow)', 'name' => 'pain_eyebrow', 'type' => 'text', 'default_value' => 'Para quem é a Facilite' ),
			array( 'key' => 'field_txt_pain_titulo', 'label' => 'Para quem é — Título', 'name' => 'pain_titulo', 'type' => 'textarea', 'default_value' => 'Você está no lugar certo se alguma dessas frases soou <em>familiar:</em>' ),
			array( 'key' => 'field_txt_pain_sub', 'label' => 'Para quem é — Subtítulo', 'name' => 'pain_sub', 'type' => 'textarea', 'default_value' => 'Se você sentiu qualquer coisa lendo isso, o problema já existe. A diferença é você descobrir agora ou quando a Receita descobrir por você.' ),
			array( 'key' => 'field_txt_cases_titulo', 'label' => 'Cases (cabeçalho) — Título', 'name' => 'cases_titulo', 'type' => 'textarea', 'default_value' => 'Não vendemos promessa. Mostramos o que muda quando a empresa finalmente tem a contabilidade que merece.' ),
			array( 'key' => 'field_txt_cases_eyebrow', 'label' => 'Cases (cabeçalho) — Rótulo (eyebrow)', 'name' => 'cases_eyebrow', 'type' => 'text', 'default_value' => 'Isso acontece quando você para de ignorar o risco' ),
			array( 'key' => 'field_txt_reviews_eyebrow', 'label' => 'Avaliações (cabeçalho) — Rótulo (eyebrow)', 'name' => 'reviews_eyebrow', 'type' => 'textarea', 'default_value' => 'O que nossos clientes dizem quando percebem o que estavam perdendo:' ),
			array( 'key' => 'field_txt_faq_titulo', 'label' => 'FAQ (cabeçalho) — Título', 'name' => 'faq_titulo', 'type' => 'textarea', 'default_value' => 'Perguntas que empresários fazem<br>quando percebem que precisam mudar' ),
			array( 'key' => 'field_txt_faq_eyebrow', 'label' => 'FAQ (cabeçalho) — Rótulo (eyebrow)', 'name' => 'faq_eyebrow', 'type' => 'text', 'default_value' => 'FAQ' ),
			array( 'key' => 'field_txt_cta_titulo', 'label' => 'CTA Final — Título', 'name' => 'cta_titulo', 'type' => 'textarea', 'default_value' => 'O maior risco que um empresário pode correr é achar que está em dia, <em>sem ter certeza.</em>' ),
			array( 'key' => 'field_txt_cta_eyebrow', 'label' => 'CTA Final — Rótulo (eyebrow)', 'name' => 'cta_eyebrow', 'type' => 'text', 'default_value' => 'Próximo Passo' ),
			array( 'key' => 'field_txt_cta_sub', 'label' => 'CTA Final — Subtítulo', 'name' => 'cta_sub', 'type' => 'textarea', 'default_value' => 'Uma conversa direta. Sem compromisso. Com quem realmente entende o que está em jogo.' ),
		),
		'location' => array( array( array( 'param' => 'options_page', 'operator' => '==', 'value' => 'facilite-conteudo' ) ) ),
		'menu_order' => 1,
	) );
}
