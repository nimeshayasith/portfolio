<?php
/*
 * @package Classic Portfolio
 */


 function classic_portfolio_admin_enqueue_scripts() {
    wp_enqueue_style( 'classic-portfolio-admin-style', esc_url( get_template_directory_uri() ).'/css/addon.css' );

    // Admin notice code START
	wp_register_script('classic-portfolio-notice', esc_url(get_template_directory_uri()) . '/js/notice.js', array('jquery'), time(), true);
	wp_enqueue_script('classic-portfolio-notice');
	// Admin notice code END

}
add_action( 'admin_enqueue_scripts', 'classic_portfolio_admin_enqueue_scripts' );

function classic_portfolio_theme_info_menu_link() {

    $classic_portfolio_theme = wp_get_theme();
    add_theme_page(
        /* translators: 1: Theme name. */
        sprintf( esc_html__( 'Welcome to %1$s', 'classic-portfolio' ), $classic_portfolio_theme->get( 'Name' )),
        esc_html__( 'Theme Demo Import', 'classic-portfolio' ),
        'edit_theme_options',
        'classic-portfolio',
        'classic_portfolio_theme_info_page'
    );
}
add_action( 'admin_menu', 'classic_portfolio_theme_info_menu_link' );

function classic_portfolio_theme_info_page() {

    $classic_portfolio_theme = wp_get_theme();
    ?>
<div class="wrap theme-info-wrap">
    <h1><?php printf( esc_html__( 'Welcome to %1$s', 'classic-portfolio' ), esc_html($classic_portfolio_theme->get( 'Name' ))); ?>
    </h1>
    <p class="theme-description">
    <?php esc_html_e( 'Do you want to configure this theme? Look no further, our easy-to-follow theme documentation will walk you through it.', 'classic-portfolio' ); ?>
    </p>
    <div class="columns-wrapper clearfix theme-demo">
        <div class="column column-quarter clearfix start-box"> 
            <div class="demo-import">
                <div class="theme-name">
                    <h2><?php echo esc_html( $classic_portfolio_theme->get( 'Name' ) ); ?></h2>
                    <p class="version"><?php esc_html_e( 'Version', 'classic-portfolio' ); ?>: <?php echo esc_html( wp_get_theme()->get( 'Version' ) ); ?></p>	
                </div>
                <?php
                    $classic_portfolio_demo_content_file = apply_filters(
                        'classic_portfolio_demo_content_path',
                        get_parent_theme_file_path( '/inc/demo-content.php' )
                    );
                    require $classic_portfolio_demo_content_file;             
                ?>               
                <div id="demo-import-loader">
                    <img src="<?php echo esc_url(get_template_directory_uri() . '/images/status.gif'); ?>" alt="<?php echo esc_attr( 'Loading...', 'classic-portfolio'); ?>" />
                </div>
            </div>
        </div>
        <div class="column column-half clearfix">
            <div class="important-link">
                <div class="main-box columns-wrapper clearfix">

                    <div class="themelink column column-half column-border clearfix">
                        <p><strong><?php esc_html_e( 'Free Theme Documentation', 'classic-portfolio' ); ?></strong></p>
                        <p><?php esc_html_e( 'Need more details? Please check our full documentation for detailed theme setup.', 'classic-portfolio' ); ?></p>
                        <a href="<?php echo esc_url( CLASSIC_PORTFOLIO_THEME_DOCUMENTATION ); ?>" target="_blank">
                        <?php esc_html_e( 'Documentation', 'classic-portfolio' ); ?>
                        </a>
                    </div>

                    <div class="themelink column column-half column-padding clearfix">
                        <p><strong><?php esc_html_e( 'Need Help?', 'classic-portfolio' ); ?></strong></p>
                        <p><?php esc_html_e( 'Go to our support forum to help you out in case of queries and doubts regarding our theme.', 'classic-portfolio' ); ?></p>
                        <a href="<?php echo esc_url( CLASSIC_PORTFOLIO_SUPPORT ); ?>" target="_blank">
                        <?php esc_html_e( 'Contact Us', 'classic-portfolio' ); ?>
                        </a>
                    </div>
                </div>
                <hr>
                <div class="main-box columns-wrapper clearfix">

                    <div class="themelink column column-half column-border clearfix">
                        <p><strong><?php esc_html_e( 'Pro version of our theme', 'classic-portfolio' ); ?></strong></p>
                        <p><?php esc_html_e( 'Are you excited for our theme? Then we will proceed for pro version of theme.', 'classic-portfolio' ); ?></p>
                        <a class="get-premium" href="<?php echo esc_url( CLASSIC_PORTFOLIO_PREMIUM_PAGE ); ?>" target="_blank">
                        <?php esc_html_e( 'Get Premium', 'classic-portfolio' ); ?>
                        </a>
                    </div>

                    <div class="themelink column column-half column-padding clearfix">
                        <p><strong><?php esc_html_e( 'Leave us a review', 'classic-portfolio' ); ?></strong></p>
                        <p><?php esc_html_e( 'Are you enjoying our theme? We would love to hear your feedback.', 'classic-portfolio' ); ?></p>
                        <a href="<?php echo esc_url( CLASSIC_PORTFOLIO_REVIEW ); ?>" target="_blank">
                        <?php esc_html_e( 'Rate This Theme', 'classic-portfolio' ); ?>
                        </a>
                    </div>

                </div>
            </div>
        </div>
        <div class="column column-quarter clearfix start-box"> 
            <div class="bundle-info">
                <img src="<?php echo esc_url( get_template_directory_uri().'/images/bundle.png'); ?>" alt="<?php echo esc_attr( 'screenshot', 'classic-portfolio'); ?>" class="bundle-image"/>
                <div class="bundle-content themelink">
                    <h3><?php esc_html_e( 'WordPress Theme Bundle', 'classic-portfolio' ); ?></h3>
                    <small><b><?php esc_html_e( 'Get access to a collection of 100+ stunning WordPress themes for just $99 — featuring designs for every business niche!', 'classic-portfolio' ); ?></small></b>
                    <a class="get-premium" href="<?php echo esc_url( CLASSIC_PORTFOLIO_BUNDLE_PAGE ); ?>" target="_blank">
                    <?php esc_html_e( 'Get Bundle at 20% OFF', 'classic-portfolio' ); ?>
                    </a>
                </div>
            </div>
        </div>
    </div>
    <div id="getting-started">
        <div class="section">
            <h3><?php 
            /* translators: %s: Theme name. */
            printf( esc_html__( 'Getting started with %s', 'classic-portfolio' ),
            esc_html($classic_portfolio_theme->get( 'Name' ))); ?></h3>
            <div class="columns-wrapper clearfix">
                <div class="column column-half clearfix">
                    <div class="section themelink">
                        <div class="">
                            <a class="" href="<?php echo esc_url( CLASSIC_PORTFOLIO_PREMIUM_PAGE ); ?>" target="_blank"><?php esc_html_e( 'Get Premium', 'classic-portfolio' ); ?></a>
                            <a href="<?php echo esc_url( CLASSIC_PORTFOLIO_PRO_DEMO ); ?>" target="_blank"><?php esc_html_e( 'View Demo', 'classic-portfolio' ); ?></a>
                            <a class="get-premium" href="<?php echo esc_url( CLASSIC_PORTFOLIO_BUNDLE_PAGE ); ?>" target="_blank"><?php esc_html_e( 'Bundle of 100+ Themes at $99', 'classic-portfolio' ); ?></a>
                        </div>
                        <div class="theme-description-1"><?php echo esc_html($classic_portfolio_theme->get( 'Description' )); ?></div>
                    </div>
                </div>
                <div class="column column-half clearfix">
                    <img src="<?php echo esc_url( $classic_portfolio_theme->get_screenshot() ); ?>" alt="<?php echo esc_attr( 'screenshot', 'classic-portfolio'); ?>"/>
                </div>
            </div>
        </div>
    </div>
    <hr>
    <div id="theme-author">
      <p><?php
        /* translators: 1: Theme name, 2: Author name, 3: Call to action text. */
        printf( esc_html__( '%1$s is proudly brought to you by %2$s. If you like this theme, %3$s :)', 'classic-portfolio' ),
            esc_html($classic_portfolio_theme->get( 'Name' )),
            '<a target="_blank" href="' . esc_url( 'https://www.theclassictemplates.com/', 'classic-portfolio' ) . '">classictemplate</a>',
            '<a target="_blank" href="' . esc_url(CLASSIC_PORTFOLIO_REVIEW ) . '" title="' . esc_attr__( 'Rate it', 'classic-portfolio' ) . '">' . esc_html_x( 'rate it', 'If you like this theme, rate it', 'classic-portfolio' ) . '</a>'
        );
        ?></p>
    </div>
</div>
<?php
}
?>