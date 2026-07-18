<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Atuamos além da escrituração. Organizamos números, identificamos riscos fiscais e apoiamos decisões empresariais com clareza e segurança.">
  <link rel="icon" type="image/png" href="<?php echo esc_url( get_template_directory_uri() . '/assets/favicon.png' ); ?>">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<!-- ══════════ NAVBAR ══════════ -->
<nav class="navbar" id="navbar">
  <div class="navbar-inner">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="navbar-wordmark"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/logo.png' ); ?>" alt="Facilite Contábil" class="navbar-logo"></a>
    <a href="<?php echo esc_url( facilite_wa_link( 'Olá, quero falar com um especialista para avaliar a estrutura da minha empresa.' ) ); ?>" target="_blank" rel="noopener" class="navbar-cta">
      Analisar minha contabilidade
    </a>
  </div>
</nav>
