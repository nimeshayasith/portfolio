<?php
/**
 * The template for displaying 404 pages (Not Found).
 *
 * @package Classic Portfolio
 */

get_header(); ?>

<div class="container">
    <div id="content" class="contentsecwrap">
        <section class="site-main page-not-found">
            <header class="page-header">
                <h1 class="entry-title">
                    <?php echo esc_html(get_theme_mod('classic_portfolio_page_not_found_heading',__('404 Not Found','classic-portfolio')));?>
                </h1>
            </header>
            <div class="page-content">
                <p>
                    <?php echo esc_html(get_theme_mod('classic_portfolio_page_not_found_content',__( 'Looks like you have taken a wrong turn.....Don\'t worry... it happens to the best of us.', 'classic-portfolio' ))); ?>
                </p>
                <?php if( get_theme_mod('classic_portfolio_page_not_found_btn','Homepage') != ''){ ?>
                    <div class="not-found-btn mt-3 mb-4 mx-0">
                        <a href="<?php echo esc_url( home_url() ); ?>" class="button py-2 px-3"><?php echo esc_html(get_theme_mod('classic_portfolio_page_not_found_btn',__('Homepage','classic-portfolio')));?><span class="screen-reader-text"><?php echo esc_html(get_theme_mod('classic_portfolio_page_not_found_btn',__('Homepage','classic-portfolio')));?></span></a>
                    </div>
                <?php } ?>
            </div>
        </section>
        <div class="clear"></div>
    </div>
</div>

<?php get_footer(); ?>