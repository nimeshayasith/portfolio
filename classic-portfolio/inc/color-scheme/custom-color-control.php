<?php

  $classic_portfolio_first_color = get_theme_mod('classic_portfolio_first_color');
  $classic_portfolio_color_scheme_css = '';

/*------------------ Global First Color -----------*/

if ($classic_portfolio_first_color) {
  $classic_portfolio_color_scheme_css .= ':root {';
  $classic_portfolio_color_scheme_css .= '--first-theme-color: ' . esc_attr($classic_portfolio_first_color) . ' !important;';
  $classic_portfolio_color_scheme_css .= '} ';
}

// Sticky Header
$classic_portfolio_resp_stickyheader = get_theme_mod( 'classic_portfolio_sticky_header',false);
if($classic_portfolio_resp_stickyheader != true){
    $classic_portfolio_color_scheme_css .='.header-fixed{';
        $classic_portfolio_color_scheme_css .='position:static;';
    $classic_portfolio_color_scheme_css .='} ';
}
if($classic_portfolio_resp_stickyheader == true){
    $classic_portfolio_color_scheme_css .='@media screen and (max-width:575px) {';
    $classic_portfolio_color_scheme_css .='.header-fixed{';
        $classic_portfolio_color_scheme_css .='position:fixed;';
    $classic_portfolio_color_scheme_css .='} }';
}else if($classic_portfolio_resp_stickyheader == false){
    $classic_portfolio_color_scheme_css .='@media screen and (max-width:575px){';
    $classic_portfolio_color_scheme_css .='.header-fixed{';
        $classic_portfolio_color_scheme_css .='position:static;';
    $classic_portfolio_color_scheme_css .='} }';
}

//---------------------------------Logo-Max-height--------- 
  $classic_portfolio_logo_width = get_theme_mod('classic_portfolio_logo_width');

  if($classic_portfolio_logo_width != false){

    $classic_portfolio_color_scheme_css .='.classic-portfolio-logo img{';

      $classic_portfolio_color_scheme_css .='width: '.esc_html($classic_portfolio_logo_width).'px;';

    $classic_portfolio_color_scheme_css .='}';
  }

// by default header
$classic_portfolio_slider = get_theme_mod('classic_portfolio_slider');

if($classic_portfolio_slider != true){

$classic_portfolio_color_scheme_css .='.page-template-template-home-page .mainhead{';

  $classic_portfolio_color_scheme_css .='position: static; background-color: #111111;';

$classic_portfolio_color_scheme_css .='}';
}

 /*--------------------------- Scroll to top positions -------------------*/

 $classic_portfolio_scroll_position = get_theme_mod( 'classic_portfolio_scroll_position','Right');
 if($classic_portfolio_scroll_position == 'Right'){
     $classic_portfolio_color_scheme_css .='#button{';
         $classic_portfolio_color_scheme_css .='right: 20px;';
     $classic_portfolio_color_scheme_css .='}';
 }else if($classic_portfolio_scroll_position == 'Left'){
     $classic_portfolio_color_scheme_css .='#button{';
         $classic_portfolio_color_scheme_css .='left: 20px;';
     $classic_portfolio_color_scheme_css .='}';
 }else if($classic_portfolio_scroll_position == 'Center'){
     $classic_portfolio_color_scheme_css .='#button{';
         $classic_portfolio_color_scheme_css .='right: 50%;left: 50%;';
     $classic_portfolio_color_scheme_css .='}';
 }

/*--------------------------- Woocommerce Product Sale Position -------------------*/    

$classic_portfolio_product_sale_position = get_theme_mod( 'classic_portfolio_product_sale_position','Left');
if($classic_portfolio_product_sale_position == 'Right'){
    $classic_portfolio_color_scheme_css .='.woocommerce ul.products li.product .onsale{';
        $classic_portfolio_color_scheme_css .='left:auto !important; right:.5em !important;';
    $classic_portfolio_color_scheme_css .='}';
}else if($classic_portfolio_product_sale_position == 'Left'){
    $classic_portfolio_color_scheme_css .='.woocommerce ul.products li.product .onsale {';
        $classic_portfolio_color_scheme_css .='right:auto !important; left:.5em !important;';
    $classic_portfolio_color_scheme_css .='}';
}   

/*--------------------------- Woocommerce Shop page pagination -------------------*/

$classic_portfolio_wooproducts_nav = get_theme_mod('classic_portfolio_wooproducts_nav', 'Yes');
if($classic_portfolio_wooproducts_nav == 'No'){
  $classic_portfolio_color_scheme_css .='.woocommerce nav.woocommerce-pagination{';
    $classic_portfolio_color_scheme_css .='display: none;';
  $classic_portfolio_color_scheme_css .='}';
}

/*--------------------------- Woocommerce Related Product -------------------*/

$classic_portfolio_related_product_enable = get_theme_mod('classic_portfolio_related_product_enable',true);
if($classic_portfolio_related_product_enable == false){
  $classic_portfolio_color_scheme_css .='.related.products{';
    $classic_portfolio_color_scheme_css .='display: none;';
  $classic_portfolio_color_scheme_css .='}';
}    

/*--------------------------- Woocommerce Product Image Border Radius -------------------*/

$classic_portfolio_woo_product_img_border_radius = get_theme_mod('classic_portfolio_woo_product_img_border_radius');
  if($classic_portfolio_woo_product_img_border_radius != false){
    $classic_portfolio_color_scheme_css .='.woocommerce ul.products li.product a img{';
    $classic_portfolio_color_scheme_css .='border-radius: '.esc_attr($classic_portfolio_woo_product_img_border_radius).'px;';
    $classic_portfolio_color_scheme_css .='}';
}

/*--------------------------- Footer background image -------------------*/

$classic_portfolio_footer_bg_image = get_theme_mod('classic_portfolio_footer_bg_image');
if($classic_portfolio_footer_bg_image != false){
    $classic_portfolio_color_scheme_css .='#footer{';
        $classic_portfolio_color_scheme_css .='background: url('.esc_attr($classic_portfolio_footer_bg_image).');';
        $classic_portfolio_color_scheme_css .= 'background-size: cover;';  
    $classic_portfolio_color_scheme_css .='}';
}

/*--------------------------- Footer image position -------------------*/

$classic_portfolio_footer_img_position = get_theme_mod('classic_portfolio_footer_img_position','center center');
if($classic_portfolio_footer_img_position != false){
    $classic_portfolio_color_scheme_css .='#footer{';
        $classic_portfolio_color_scheme_css .='background-position: '.esc_attr($classic_portfolio_footer_img_position).';';
    $classic_portfolio_color_scheme_css .='}';
}	

/*--------------------------- Scroll to Top Button Shape -------------------*/

$classic_portfolio_scroll_top_shape = get_theme_mod('classic_portfolio_scroll_top_shape', 'circle');
if($classic_portfolio_scroll_top_shape == 'box' ){
  $classic_portfolio_color_scheme_css .='#button{';
    $classic_portfolio_color_scheme_css .=' border-radius: 0%';
  $classic_portfolio_color_scheme_css .='}';
}elseif($classic_portfolio_scroll_top_shape == 'curved' ){
  $classic_portfolio_color_scheme_css .='#button{';
    $classic_portfolio_color_scheme_css .=' border-radius: 20%';
  $classic_portfolio_color_scheme_css .='}';
}elseif($classic_portfolio_scroll_top_shape == 'circle' ){
  $classic_portfolio_color_scheme_css .='#button{';
    $classic_portfolio_color_scheme_css .=' border-radius: 50%;';
  $classic_portfolio_color_scheme_css .='}';
}

/*--------------------------- Menu Typography -------------------*/

$classic_portfolio_theme_lay = get_theme_mod( 'classic_portfolio_menu_text_transform','Capitalize');
if($classic_portfolio_theme_lay == 'Uppercase'){
    $classic_portfolio_color_scheme_css .='.main-nav a{';
        $classic_portfolio_color_scheme_css .='text-transform: uppercase;';
    $classic_portfolio_color_scheme_css .='}';
}else if($classic_portfolio_theme_lay == 'Lowercase'){
    $classic_portfolio_color_scheme_css .='.main-nav a{';
        $classic_portfolio_color_scheme_css .='text-transform: lowercase;';
    $classic_portfolio_color_scheme_css .='}';
}
else if($classic_portfolio_theme_lay == 'Capitalize'){
    $classic_portfolio_color_scheme_css .='.main-nav a{';
        $classic_portfolio_color_scheme_css .='text-transform: capitalize;';
    $classic_portfolio_color_scheme_css .='}';
}

/*--------------------------- Post Layout -------------------*/

$classic_portfolio_blog_layouts = get_theme_mod('classic_portfolio_blog_layout_option_setting', 'Left');
if ($classic_portfolio_blog_layouts == 'Left') {
    $classic_portfolio_color_scheme_css .= '.postsec-list .listarticle{';
    $classic_portfolio_color_scheme_css .= 'text-align:left;';
    $classic_portfolio_color_scheme_css .= '}';
} elseif ($classic_portfolio_blog_layouts == 'Center') {
    $classic_portfolio_color_scheme_css .= '.postsec-list .listarticle{';
    $classic_portfolio_color_scheme_css .= 'text-align:center;';
    $classic_portfolio_color_scheme_css .= '}';
} elseif ($classic_portfolio_blog_layouts == 'Right') {
    $classic_portfolio_color_scheme_css .= '.postsec-list .listarticle{';
    $classic_portfolio_color_scheme_css .= 'text-align:right;';
    $classic_portfolio_color_scheme_css .= '}';
}