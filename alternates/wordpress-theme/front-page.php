<?php get_header(); ?>


<!-- ══════════ HERO ══════════ -->
<section class="hero" id="inicio">
  <div class="hero-glow"></div>
  <div class="hero-glow-2"></div>
  <div class="hero-glow-3"></div>

  <div class="hero-inner">
    <div>
      <div class="hero-eyebrow">
        <div class="hero-eyebrow-line"></div>
        <span><?php echo esc_html( facilite_get( 'hero_eyebrow', 'Escritório de Contabilidade, Jundiaí/SP' ) ); ?></span>
      </div>
      <h1><?php echo wp_kses_post( facilite_get( 'hero_titulo', 'Estar em dia com o Fisco não é o mesmo<br>que estar <em>protegido.</em>' ) ); ?></h1>
      <p class="hero-subtitle"><?php echo esc_html( facilite_get( 'hero_subtitle', 'A maioria dos empresários toca o negócio acreditando que estar em dia com o Fisco é o suficiente. Não é. Existe uma distância enorme entre conformidade e proteção, e é exatamente nesse intervalo que as empresas perdem dinheiro, acumulam passivo e expõem patrimônio. A Facilite existe para fechar esse intervalo antes que ele vire processo.' ) ); ?></p>
    </div>
    <div class="hero-form-wrapper">
      <div class="form-title"><?php echo esc_html( facilite_get( 'form_titulo', 'Diagnóstico inicial gratuito' ) ); ?></div>
      <div class="form-sub"><?php echo esc_html( facilite_get( 'form_sub', 'Uma conversa franca sobre a situação real da sua empresa, para identificar riscos fiscais, estrutura inadequada ou pontos que sua contabilidade atual não está endereçando.' ) ); ?></div>
      <form id="contact-form">
        <div class="form-row">
          <div class="form-group">
            <label>Nome</label>
            <input type="text" name="nome" placeholder="Insira seu Nome" required>
          </div>
          <div class="form-group">
            <label>Telefone</label>
            <input type="tel" name="telefone" placeholder="Digite seu Telefone">
          </div>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="Digite seu E-mail" required>
        </div>
        <div class="form-group">
          <label>Mensagem</label>
          <textarea name="mensagem" placeholder="Digite sua Mensagem"></textarea>
        </div>
        <button type="submit" class="btn-submit">Enviar Contato</button>
      </form>
    </div>
  </div>
</section>

<!-- ══════════ CREDIBILITY STRIP ══════════ -->
<div class="cred-strip">
  <div class="cred-strip-inner">
    <div class="cred-item">
      <div class="cred-num" data-count="13" data-suffix="+">13+</div>
      <div class="cred-text">Anos no mercado empresarial</div>
    </div>
    <div class="cred-divider"></div>
    <div class="cred-item">
      <div class="cred-num" data-count="100" data-suffix="%">100%</div>
      <div class="cred-text">Atendimento digital estruturado</div>
    </div>
    <div class="cred-divider"></div>
    <div class="cred-item">
      <div class="cred-num" data-type="text" data-text="BR">BR</div>
      <div class="cred-text">Atendemos empresas em todo o Brasil</div>
    </div>
    <div class="cred-divider"></div>
    <div class="cred-item">
      <div class="cred-num" data-count="0" data-from="3">0</div>
      <div class="cred-text">Cobranças ocultas ou surpresas no contrato</div>
    </div>
    <div class="cred-divider"></div>
    <div class="cred-item">
      <div class="cred-num" data-count="9" data-suffix="+">9+</div>
      <div class="cred-text">Soluções contábeis e tributárias integradas</div>
    </div>
  </div>
</div>

<!-- ══════════ O PROBLEMA REAL ══════════ -->
<section class="section problema" id="problema">
  <div class="container">
    <div class="problema-inner fade-up">
      <div class="problema-header">
        <div class="eyebrow">
          <div class="eyebrow-line"></div>
          <span><?php echo esc_html( facilite_get( 'problema_eyebrow', 'O que ninguém te contou' ) ); ?></span>
        </div>
        <h2 class="display-title navy"><?php echo wp_kses_post( facilite_get( 'problema_titulo', 'Enquanto você toca seu negócio, a sua empresa está<br>acumulando risco <em>em silêncio.</em>' ) ); ?></h2>
      </div>
      <div class="problema-grid">
        <div class="problema-card"><p>Passivo trabalhista que cresce sem aparecer no relatório mensal.</p></div>
        <div class="problema-card"><p>Regime tributário errado que você paga há anos sem saber que existe opção melhor.</p></div>
        <div class="problema-card"><p>Notas fiscais emitidas de um jeito que a Receita Federal não gosta.</p></div>
        <div class="problema-card"><p>Pró-labore estruturado de forma que expõe seu nome físico a dívidas da empresa.</p></div>
        <div class="problema-card"><p>Créditos tributários que você tinha direito, e simplesmente perderam o prazo.</p></div>
      </div>
      <p class="problema-conclusao"><?php echo wp_kses_post( facilite_get( 'problema_conclusao', 'Isso não é descuido seu. É o resultado de uma contabilidade que entrega conformidade, mas não entrega proteção.' ) ); ?></p>
      <div class="problema-destaque"><?php echo wp_kses_post( facilite_get( 'problema_destaque', 'Conformidade não é proteção. São coisas diferentes.<br>E a maioria dos contadores só entrega uma.' ) ); ?></div>
    </div>
  </div>
</section>

<!-- ══════════ O QUE ESTÁ EM JOGO ══════════ -->
<section class="section jogo" id="risco">
  <div class="container">
    <div class="jogo-inner fade-up">
      <h2 class="display-title white"><?php echo wp_kses_post( facilite_get( 'jogo_titulo', 'O que acontece quando a Receita Federal<br>bate na sua porta e você não estava pronto?' ) ); ?></h2>
      <div class="jogo-grid">
        <div class="jogo-card"><p>Não é uma multa e acabou.</p></div>
        <div class="jogo-card"><p>É autuação com juros retroativos.</p></div>
        <div class="jogo-card"><p>É passivo trabalhista convertido em processo judicial.</p></div>
        <div class="jogo-card"><p>É desconsideração da personalidade jurídica, e seu CPF respondendo pelo que era do CNPJ.</p></div>
        <div class="jogo-card"><p>É conta bancária bloqueada porque o CNPJ entrou em malha.</p></div>
        <div class="jogo-card"><p>É anos de construção virando dívida ativa.</p></div>
      </div>
      <p class="jogo-conclusao"><?php echo wp_kses_post( facilite_get( 'jogo_conclusao', 'Empresários competentes, honestos e trabalhadores perdem tudo por isso. Não por desonestidade, por desorganização contábil que ninguém identificou a tempo.' ) ); ?></p>
      <div class="jogo-destaque"><?php echo wp_kses_post( facilite_get( 'jogo_destaque', 'Você não precisa cometer crime fiscal para sofrer as consequências dele.<br>Basta não ter quem te avise.' ) ); ?></div>
    </div>
  </div>
</section>

<!-- ══════════ QUEM É VANESSA ══════════ -->
<section class="section vanessa" id="sobre">
  <div class="container">
    <div class="vanessa-inner fade-up">

      <div class="vanessa-photo-col">
        <div class="vanessa-logo-box"><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/logo.png' ); ?>" alt="Facilite Contábil"></div>
        <div class="vanessa-badges">
          <div class="v-badge">OAB/SP 510.279</div>
          <div class="v-badge">CRC/SP 1SP290792/O-2</div>
          <div class="v-badge">Mestranda em Direito Tributário, Universidade Portucalense</div>
          <div class="v-badge">Especialista em Direito Penal Econômico e Empresarial</div>
          <div class="v-badge">13+ anos no mercado empresarial</div>
        </div>
      </div>

      <div class="vanessa-copy-col">
        <div class="eyebrow">
          <div class="eyebrow-line"></div>
          <span><?php echo esc_html( facilite_get( 'vanessa_eyebrow', 'Por que a Facilite é diferente' ) ); ?></span>
        </div>
        <h2 class="display-title navy"><?php echo wp_kses_post( facilite_get( 'vanessa_titulo', 'Poucas pessoas no Brasil têm essa combinação. E menos ainda usam isso para proteger empresas como a sua.' ) ); ?></h2>
        <p>Meu nome é <strong>Vanessa Leal Castro</strong>. Sou advogada (OAB/SP 510.279), contadora (CRC/SP 1SP290792/O-2) e mestranda em Direito Tributário.</p>
        <p>Essa dupla habilitação não é detalhe de currículo. É o que me permite enxergar o que um contador sem formação jurídica não consegue, e o que um advogado sem CRC também não consegue.</p>
        <p>Atuo em uma área que poucos dominam: <strong>criminologia contábil e compliance fiscal</strong>. Conheço os mecanismos que configuram crime tributário, os padrões que acionam fiscalização da Receita Federal e as estruturas que expõem o patrimônio pessoal dos sócios. Não espero o problema aparecer. Identifico o risco antes que ele vire processo.</p>
        <p>Mais de 13 anos acompanhando empresas em abertura, crescimento, crise e reestruturação, em Direito Empresarial, Tributário, Trabalhista e Penal Econômico.</p>
      </div>

    </div>
  </div>
</section>

<!-- ══════════ O QUE MUDA ══════════ -->
<section class="section muda" id="diferenciais">
  <div class="container">
    <div class="muda-header fade-up">
      <div class="eyebrow" style="justify-content:center">
        <div class="eyebrow-line"></div>
        <span style="font-size:1.2rem"><?php echo esc_html( facilite_get( 'muda_eyebrow', 'A diferença real' ) ); ?></span>
      </div>
      <h2 class="display-title navy center"><?php echo wp_kses_post( facilite_get( 'muda_titulo', 'Outros escritórios te mantêm em dia com o Fisco.<br>Nós te mantemos <em>protegido</em> do que você ainda não enxerga.' ) ); ?></h2>
      <p class="section-lead center"><?php echo esc_html( facilite_get( 'muda_lead', 'Conformidade e proteção não são a mesma coisa. Entregar guia no prazo é o mínimo. O que a maioria dos empresários nunca teve, e precisa, é de alguém que conecta os pontos antes que eles virem processo.' ) ); ?></p>
    </div>
    <div class="muda-grid fade-up">

      <div class="muda-card">
        <div class="muda-card-title">De "estou em dia" para "estou protegido"</div>
        <p>Guias pagas não significam empresa segura. Mapeamos o que não aparece no relatório mensal: regime tributário inadequado para o seu momento, estrutura societária que expõe patrimônio pessoal, passivos acumulando em silêncio. Você sabe o que está em dia. Nós te dizemos o que está em risco.</p>
      </div>

      <div class="muda-card">
        <div class="muda-card-title">De contador que informa para especialista que antecipa</div>
        <p>Você não deveria descobrir que está no regime errado quando a Receita Federal já descobriu. Nossa função é chegar antes, mapear, ajustar, estruturar. O problema que não foi antecipado é o problema que vira autuação.</p>
      </div>

      <div class="muda-card">
        <div class="muda-card-title">De relatório para decisão</div>
        <p>Balanço não serve para guardar em pasta. Serve para você decidir se contrata, se expande, se distribui lucro ou se reestrutura. Traduzimos número em informação que move empresa, não em arquivo PDF que ninguém abre.</p>
      </div>

      <div class="muda-card">
        <div class="muda-card-title">De duas especialidades separadas para uma visão integrada</div>
        <p>Quando o problema contábil vira problema jurídico, e acontece, você não precisa explicar a situação inteira para um advogado que não conhece seus números. Aqui os dois lados já estão na mesma mesa: OAB + CRC. Você não perde tempo. Não perde contexto. Não perde proteção.</p>
      </div>

      <div class="muda-card">
        <div class="muda-card-title">De vulnerabilidade para blindagem do patrimônio</div>
        <p>A maioria dos empresários não sabe que está exposto até receber a autuação. Estruturamos a separação entre CNPJ e CPF de forma que uma crise na empresa não destrói o que você construiu fora dela.</p>
      </div>

      <div class="muda-card">
        <div class="muda-card-title">De risco invisível para clareza fiscal</div>
        <p>Criminologia contábil é a capacidade de identificar padrões que configuram exposição fiscal e crime tributário antes que qualquer fiscal os identifique. Esse conhecimento existe aqui para proteger quem está construindo, não para processar quem já errou.</p>
      </div>

    </div>
    <div class="muda-cta fade-up">
      <a href="https://wa.me/5511997332100?text=Olá,%20quero%20entender%20onde%20minha%20empresa%20está%20exposta." target="_blank" rel="noopener" class="btn-wa">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Quero entender onde minha empresa está exposta
      </a>
    </div>
  </div>
</section>

<!-- ══════════ COMO TRABALHAMOS ══════════ -->
<section class="section metodologia" id="metodologia">
  <div class="container">
    <div class="met-header fade-up">
      <div class="eyebrow on-dark" style="justify-content:center">
        <div class="eyebrow-line"></div>
        <span><?php echo esc_html( facilite_get( 'metodologia_eyebrow', 'Nossa metodologia' ) ); ?></span>
      </div>
      <h2 class="display-title white center"><?php echo wp_kses_post( facilite_get( 'metodologia_titulo', 'Antes de entregar qualquer relatório, precisamos<br>entender onde você está <em>exposto.</em>' ) ); ?></h2>
    </div>
    <div class="met-grid fade-up">

      <div class="met-card">
        <div class="met-card-title">Diagnóstico de Exposição</div>
        <p>Mapeamos onde sua empresa está vulnerável hoje: regime tributário, estrutura societária, passivos ocultos e conformidade trabalhista, sempre com análise técnica e nunca com achismo.</p>
      </div>

      <div class="met-card">
        <div class="met-card-title">Reorganização Estratégica</div>
        <p>Estruturamos o que precisa ser corrigido, com prioridade no que gera maior exposição e maior economia para você, com plano claro e execução acompanhada.</p>
      </div>

      <div class="met-card">
        <div class="met-card-title">Acompanhamento Ativo</div>
        <p>Não desaparecemos após o onboarding: você tem resposta quando precisa, revisão periódica e alerta sempre que o cenário fiscal muda e afeta sua empresa.</p>
      </div>

      <div class="met-card">
        <div class="met-card-title">Blindagem Continuada</div>
        <p>Monitoramos obrigações, prazos, alterações na legislação e oportunidades de recuperação de crédito para você: proteção não é um evento, e sim um processo contínuo.</p>
      </div>

    </div>
    <div class="met-quote fade-up"><?php echo wp_kses_post( facilite_get( 'met_quote', 'A pergunta que fazemos antes de qualquer outra: o que pode dar errado, e você ainda não sabe?' ) ); ?></div>
  </div>
</section>

<!-- ══════════ TECNOLOGIA ══════════ -->
<section class="section tech" id="tecnologia">
  <div class="container">
    <div class="tech-inner fade-up">

      <div class="tech-copy">
        <div class="eyebrow on-dark">
          <div class="eyebrow-line"></div>
          <span><?php echo esc_html( facilite_get( 'tech_eyebrow', 'Tecnologia desenvolvida pela Facilite' ) ); ?></span>
        </div>
        <h2 class="display-title white"><?php echo wp_kses_post( facilite_get( 'titulo_8', 'Um software criado por quem entende do problema, disponível para nossos clientes.' ) ); ?></h2>
        <p class="tech-lead"><?php echo esc_html( facilite_get( 'tech_lead', 'Cansamos de ver empresários tomando decisão com base em planilha desatualizada e relatório que ninguém sabe interpretar. Por isso desenvolvemos nossas próprias ferramentas, e as disponibilizamos para quem é nosso cliente.' ) ); ?></p>
        <p>São dois sistemas integrados à nossa contabilidade, pensados para dar ao empresário o que a contabilidade tradicional raramente entrega: <strong>visibilidade e controle em tempo real.</strong></p>
        <ul class="tech-features">
          <li><span class="tech-feat-icon">◆</span><span><strong>Plataforma de gestão empresarial</strong>, indicadores financeiros, posição tributária e painel de obrigações em um só lugar, atualizado com sua contabilidade</span></li>
          <li><span class="tech-feat-icon">◆</span><span><strong>DRE e fluxo de caixa em linguagem de gestão</strong>, não de contador. Você lê, entende e decide</span></li>
          <li><span class="tech-feat-icon">◆</span><span><strong>Módulo NR-1</strong>, software de controle e formalização dos requisitos da NR-1, que pode contribuir para a organização do ambiente de trabalho e para a redução de passivos trabalhistas ao longo do tempo</span></li>
          <li><span class="tech-feat-icon">◆</span><span><strong>Registro estruturado de documentos e evidências</strong>, um diferencial relevante em contextos de auditoria, fiscalização ou ação trabalhista</span></li>
          <li><span class="tech-feat-icon">◆</span><span><strong>Alertas e prazos automatizados</strong>, sem surpresa de vencimento, sem multa por esquecimento</span></li>
        </ul>
        <div class="tech-quote"><?php echo wp_kses_post( facilite_get( 'tech_quote', 'Não prometemos resultados, apresentamos ferramentas. O que fazemos com elas, juntos, é o que diferencia quem está organizado de quem ainda está correndo atrás.' ) ); ?></div>
        <a href="https://wa.me/5511997332100?text=Olá,%20quero%20saber%20mais%20sobre%20a%20plataforma%20de%20gestão%20da%20Facilite." target="_blank" rel="noopener" class="btn-tech">
          Quero conhecer as ferramentas →
        </a>
      </div>

      <div class="tech-visual">
        <div class="tech-mockup" id="tech-mockup">
          <div class="tech-mockup-bar"></div>
          <div class="tech-mockup-live">● AO VIVO</div>
          <div class="tech-mockup-row"><div class="tech-mockup-label">Posição Tributária</div><div class="tech-mockup-val mint"><span class="status-dot"></span>Atualizada</div></div>
          <div class="tech-mockup-row"><div class="tech-mockup-label">Próximo vencimento</div><div class="tech-mockup-val">DCTF, 5 dias</div></div>
          <div class="tech-mockup-row"><div class="tech-mockup-label">NR-1 Conformidade</div><div class="tech-mockup-val mint"><span class="status-dot"></span>Formalizada</div></div>
          <div class="tech-mockup-row"><div class="tech-mockup-label">Passivo trabalhista</div><div class="tech-mockup-val">Monitorado</div></div>
          <div class="tech-mockup-chart">
            <div class="tech-chart-bar" data-h="55%"></div>
            <div class="tech-chart-bar" data-h="70%"></div>
            <div class="tech-chart-bar" data-h="45%"></div>
            <div class="tech-chart-bar" data-h="80%"></div>
            <div class="tech-chart-bar active" data-h="65%"></div>
          </div>
          <div class="tech-mockup-caption">Gestão integrada, últimos 5 meses</div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ══════════ SERVIÇOS ══════════ -->
<section class="section services" id="solucoes">
  <div class="container">
    <div class="services-header">
      <div class="eyebrow">
        <div class="eyebrow-line"></div>
        <span style="font-size:1.2rem"><?php echo esc_html( facilite_get( 'services_eyebrow', 'Especialidades' ) ); ?></span>
      </div>
      <h2 class="display-title navy"><?php echo wp_kses_post( facilite_get( 'services_titulo', 'Somos especialistas em contabilidade<br>para <em>empresas</em>' ) ); ?></h2>
      <p class="section-lead" style="margin-top:32px;max-width:600px;font-size:1.32rem"><?php echo esc_html( facilite_get( 'services_lead', 'Cada serviço abaixo existe para resolver um problema real que a maioria dos empresários carrega sem saber.' ) ); ?></p>
    </div>
    <div class="services-grid">

      <?php foreach ( facilite_get_items( 'facilite_servico' ) as $srv ) : ?>
      <div class="service-card">
        <div class="service-num"><?php echo esc_html( get_field( 'servico_numero', $srv->ID ) ); ?></div>
        <h3><?php echo esc_html( get_the_title( $srv ) ); ?></h3>
        <p><?php echo esc_html( get_field( 'servico_descricao', $srv->ID ) ); ?></p>
      </div>
      <?php endforeach; ?>

    </div>
  </div>
</section>


<!-- ══════════ PAIN / PARA QUEM ══════════ -->
<section class="section pain" id="para-quem">
  <div class="container">
    <div class="pain-inner">

      <div class="pain-left fade-up">
        <div class="pain-eyebrow">
          <div class="pain-eyebrow-line"></div>
          <span><?php echo esc_html( facilite_get( 'pain_eyebrow', 'Para quem é a Facilite' ) ); ?></span>
        </div>
        <h2 class="pain-title"><?php echo wp_kses_post( facilite_get( 'pain_titulo', 'Você está no lugar certo se alguma dessas frases soou <em>familiar:</em>' ) ); ?></h2>
        <p class="pain-sub"><?php echo esc_html( facilite_get( 'pain_sub', 'Se você sentiu qualquer coisa lendo isso, o problema já existe. A diferença é você descobrir agora ou quando a Receita descobrir por você.' ) ); ?></p>
        <div class="pain-cta-group">
          <a href="https://wa.me/5511997332100?text=Quero%20trocar%20de%20contador%20e%20avaliar%20a%20estrutura%20da%20minha%20empresa." target="_blank" rel="noopener" class="btn-pain-primary">Quero trocar de contador</a>
          <a href="https://wa.me/5511997332100?text=Olá,%20quero%20abrir%20minha%20empresa%20com%20estrutura%20correta." target="_blank" rel="noopener" class="btn-pain-secondary">Quero abrir minha empresa</a>
        </div>
      </div>

      <div class="pain-right fade-up">
        <div class="pain-list">
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Pago um salário pro meu contador e não consigo falar com ele quando preciso."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Nunca ninguém me explicou se o Simples Nacional ainda é a melhor opção pra mim."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Cresci, contratei, faturo bem, mas não sei se minha empresa está estruturada para suportar isso."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Já levei multa uma vez. Não quero que aconteça de novo."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Tenho medo do que a Receita pode encontrar se olhar minha contabilidade agora."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Quero saber se meu patrimônio pessoal está protegido se a empresa tiver um problema."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Tenho sócios. Nunca formalizamos como o dinheiro é distribuído corretamente."</em></p>
          </div>
          <div class="pain-item">
            <div class="pain-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg></div>
            <p class="pain-item-text"><em>"Quero trocar de contador mas temo que o processo seja um caos."</em></p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ══════════ CASES ══════════ -->
<section class="cases" id="cases">
  <div class="container fade-up">
    <div class="eyebrow on-dark" style="justify-content:center;margin-bottom:12px">
      <div class="eyebrow-line"></div>
      <span style="font-size:0.86rem"><?php echo esc_html( facilite_get( 'cases_eyebrow', 'Isso acontece quando você para de ignorar o risco' ) ); ?></span>
    </div>
    <h2 class="display-title white center"><?php echo wp_kses_post( facilite_get( 'cases_titulo', 'Não vendemos promessa. Mostramos o que muda quando a empresa finalmente tem a contabilidade que merece.' ) ); ?></h2>

    <div class="cases-grid fade-up">

      <?php foreach ( facilite_get_items( 'facilite_case' ) as $cs ) : ?>
      <div class="case-card">
        <div class="case-label"><?php echo esc_html( get_the_title( $cs ) ); ?></div>
        <div class="case-company"><?php echo esc_html( get_field( 'case_depoimento', $cs->ID ) ); ?></div>
        <p class="case-result"><?php echo esc_html( get_field( 'case_resultado', $cs->ID ) ); ?></p>
        <div class="case-metric">
          <span class="case-metric-num"><?php echo esc_html( get_field( 'case_metrica_num', $cs->ID ) ); ?></span>
          <span class="case-metric-desc"><?php echo esc_html( get_field( 'case_metrica_desc', $cs->ID ) ); ?></span>
        </div>
      </div>
      <?php endforeach; ?>

    </div>
  </div>
</section>

<!-- ══════════ AVALIAÇÕES ══════════ -->
<section class="section reviews" id="avaliacoes">
  <div class="container">
    <div class="reviews-header fade-up">
      <p class="reviews-eyebrow-text"><?php echo esc_html( facilite_get( 'reviews_eyebrow', 'O que nossos clientes dizem quando percebem o que estavam perdendo:' ) ); ?></p>
      <div class="reviews-badge">
        <!-- Google G icon -->
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span>Google Reviews</span>
      </div>
      <div class="reviews-rating">
        <div class="reviews-score">5,0</div>
        <div class="stars-row">
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        </div>
      </div>
      <p class="reviews-count">58 avaliações no Google</p>
    </div>

        <div class="reviews-carousel">
      <div class="reviews-track" id="reviews-track">
      <?php foreach ( facilite_get_items( 'facilite_avaliacao' ) as $av ) : ?>
      <div class="review-card">
        <div class="review-card-stars"><?php echo facilite_stars(); ?></div>
        <p class="review-card-text"><?php echo esc_html( get_field( 'avaliacao_texto', $av->ID ) ); ?></p>
        <div class="review-card-footer">
          <span class="review-card-name"><?php echo esc_html( get_the_title( $av ) ); ?></span>
          <div class="review-card-google"><?php echo facilite_google_mark(); ?></div>
        </div>
      </div>
      <?php endforeach; ?>
      </div>
    </div>
    <div class="reviews-dots" id="reviews-dots"></div>
  </div>
</section>

<!-- ══════════ FAQ ══════════ -->
<section class="section faq" id="faq">
  <div class="container">
    <div class="faq-header fade-up">
      <div class="eyebrow" style="justify-content:center">
        <div class="eyebrow-line"></div>
        <span style="font-size:1.2rem"><?php echo esc_html( facilite_get( 'faq_eyebrow', 'FAQ' ) ); ?></span>
      </div>
      <h2 class="display-title navy center"><?php echo wp_kses_post( facilite_get( 'faq_titulo', 'Perguntas que empresários fazem<br>quando percebem que precisam mudar' ) ); ?></h2>
    </div>
    <div class="faq-list">

      <?php foreach ( facilite_get_items( 'facilite_faq' ) as $fq ) : ?>
      <div class="faq-item">
        <div class="faq-question" onclick="toggleFaq(this)">
          <h3><?php echo esc_html( get_the_title( $fq ) ); ?></h3>
          <div class="faq-toggle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></div>
        </div>
        <div class="faq-answer"><p><?php echo esc_html( get_field( 'faq_resposta', $fq->ID ) ); ?></p></div>
      </div>
      <?php endforeach; ?>

    </div>
  </div>
</section>

<!-- ══════════ CTA FINAL ══════════ -->
<section class="cta-final">
  <div class="container">
    <div class="eyebrow on-dark" style="justify-content:center;margin-bottom:20px">
      <div class="eyebrow-line"></div>
      <span><?php echo esc_html( facilite_get( 'cta_eyebrow', 'Próximo Passo' ) ); ?></span>
    </div>
    <h2><?php echo wp_kses_post( facilite_get( 'cta_titulo', 'O maior risco que um empresário pode correr é achar que está em dia, <em>sem ter certeza.</em>' ) ); ?></h2>
    <p class="lead">Você construiu algo real. Trabalhou para isso. A contabilidade existe para proteger o que você construiu, não para processar boleto e sumir no resto do mês. Se você chegou até aqui, provavelmente já sabe que algo precisa mudar. Aqui, o problema aparece antes de virar processo.</p>
    <a href="https://wa.me/5511997332100?text=Olá,%20quero%20agendar%20um%20diagnóstico%20gratuito%20da%20Facilite." target="_blank" rel="noopener" class="btn-final">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Agendar Diagnóstico Gratuito →
    </a>
    <p class="cta-final-sub"><?php echo esc_html( facilite_get( 'cta_sub', 'Uma conversa direta. Sem compromisso. Com quem realmente entende o que está em jogo.' ) ); ?></p>
  </div>
</section>


<!-- ══════════ FOOTER ══════════ -->

<?php get_footer(); ?>
