import type { Schema, Struct } from '@strapi/strapi';

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    displayName: 'Call to action';
    icon: 'arrowRight';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
  };
}

export interface SharedFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_items';
  info: {
    displayName: '\u529F\u80FD\u9879';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
      }>;
    icon: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface SharedFeatureList extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_lists';
  info: {
    displayName: '\u529F\u80FD\u5217\u8868';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    items: Schema.Attribute.Component<'shared.feature-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 12;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_slides';
  info: {
    description: 'A homepage carousel slide with an optional call to action.';
    displayName: 'Hero slide';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    linkLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    linkUrl: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface SharedHomeAdvantageItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_advantage_items';
  info: {
    displayName: '\u9996\u9875\u516C\u53F8\u4F18\u52BF';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 600;
      }>;
    icon: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    iconAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface SharedHomeAnimatedCounter extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_animated_counters';
  info: {
    description: '\u5C55\u793A\u516C\u53F8\u6307\u6807\uFF0C\u6570\u5B57\u8FDB\u5165\u89C6\u53E3\u65F6\u4ECE\u96F6\u8BA1\u6570\u3002';
    displayName: '\u9996\u9875\u6570\u5B57\u8BA1\u6570';
    icon: 'chartBubble';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
    items: Schema.Attribute.Component<'shared.home-counter-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface SharedHomeArticleCategoryGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_article_category_groups';
  info: {
    displayName: '\u9996\u9875\u6587\u7AE0\u5206\u7C7B\u7EC4';
    icon: 'folder';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'manyToMany', 'api::article.article'>;
    category: Schema.Attribute.Relation<'manyToOne', 'api::category.category'> &
      Schema.Attribute.Required;
    label: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface SharedHomeArticleShowcase extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_article_showcases';
  info: {
    displayName: '\u9996\u9875\u6587\u7AE0\u5206\u7C7B\u5C55\u793A';
    icon: 'newspaper';
  };
  attributes: {
    groups: Schema.Attribute.Component<
      'shared.home-article-category-group',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeArticles extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_articles';
  info: {
    displayName: '\u9996\u9875\u6587\u7AE0';
    icon: 'file';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'manyToMany', 'api::article.article'>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeCases extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_cases';
  info: {
    displayName: '\u9996\u9875\u5BA2\u6237\u6848\u4F8B';
    icon: 'chartBubble';
  };
  attributes: {
    cases: Schema.Attribute.Relation<
      'manyToMany',
      'api::case-study.case-study'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeCompanyShowcase extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_company_showcases';
  info: {
    displayName: '\u9996\u9875\u516C\u53F8\u5C55\u793A';
    icon: 'building';
  };
  attributes: {
    article: Schema.Attribute.Relation<'manyToOne', 'api::article.article'>;
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1200;
      }>;
    highlights: Schema.Attribute.Component<
      'shared.home-showcase-highlight',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 1;
        },
        number
      >;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeCounterItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_counter_items';
  info: {
    displayName: '\u6570\u5B57\u6307\u6807';
  };
  attributes: {
    decimalPlaces: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
          min: 0;
        },
        number
      >;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    prefix: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
      }>;
    suffix: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
      }>;
    value: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 99999999.99;
          min: -99999999.99;
        },
        number
      >;
  };
}

export interface SharedHomeFaqs extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_faqs';
  info: {
    displayName: '\u9996\u9875\u5E38\u89C1\u95EE\u9898';
    icon: 'question';
  };
  attributes: {
    faqs: Schema.Attribute.Relation<'manyToMany', 'api::faq.faq'>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_feature_cards';
  info: {
    displayName: '\u9996\u9875\u529F\u80FD\u5361\u7247';
    icon: 'star';
  };
  attributes: {
    article: Schema.Attribute.Relation<'manyToOne', 'api::article.article'>;
    case: Schema.Attribute.Relation<'manyToOne', 'api::case-study.case-study'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    image: Schema.Attribute.Media<'images'>;
    product: Schema.Attribute.Relation<'manyToOne', 'api::product.product'>;
    scenario: Schema.Attribute.Relation<'manyToOne', 'api::scenario.scenario'>;
    solution: Schema.Attribute.Relation<'manyToOne', 'api::solution.solution'>;
    targetType: Schema.Attribute.Enumeration<
      ['product', 'article', 'solution', 'scenario', 'case']
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeFeatureCards extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_feature_cards_sections';
  info: {
    displayName: '\u9996\u9875\u529F\u80FD\u5361\u7247';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.home-feature-card', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_heroes';
  info: {
    displayName: '\u9996\u9875\u8F6E\u64AD';
    icon: 'picture';
  };
  attributes: {
    slides: Schema.Attribute.Component<'shared.hero-slide', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
  };
}

export interface SharedHomePartnerItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_partner_items';
  info: {
    displayName: '\u5408\u4F5C\u4F19\u4F34';
    icon: 'picture';
  };
  attributes: {
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedHomePartners extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_partners';
  info: {
    displayName: '\u9996\u9875\u5408\u4F5C\u4F19\u4F34';
    icon: 'handHeart';
  };
  attributes: {
    partners: Schema.Attribute.Component<'shared.home-partner-item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeProductCategory extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_product_categories';
  info: {
    displayName: '\u9996\u9875\u4EA7\u54C1\u5206\u7C7B';
    icon: 'folder';
  };
  attributes: {
    category: Schema.Attribute.Relation<
      'oneToOne',
      'api::product-category.product-category'
    >;
    label: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    products: Schema.Attribute.Relation<'manyToMany', 'api::product.product'>;
  };
}

export interface SharedHomeProducts extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_products';
  info: {
    displayName: '\u9996\u9875\u4EA7\u54C1';
    icon: 'cube';
  };
  attributes: {
    categories: Schema.Attribute.Component<
      'shared.home-product-category',
      true
    >;
    products: Schema.Attribute.Relation<'manyToMany', 'api::product.product'>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeScenarios extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_scenarios';
  info: {
    displayName: '\u9996\u9875\u5E94\u7528\u573A\u666F';
    icon: 'apps';
  };
  attributes: {
    scenarios: Schema.Attribute.Relation<
      'manyToMany',
      'api::scenario.scenario'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeShowcaseHighlight extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_showcase_highlights';
  info: {
    displayName: '\u9996\u9875\u4EAE\u70B9';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 220;
      }>;
  };
}

export interface SharedHomeSolutionEntry extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_solution_entries';
  info: {
    displayName: '\u9996\u9875\u65B9\u6848\u6761\u76EE';
    icon: 'layers';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    category: Schema.Attribute.Relation<
      'manyToOne',
      'api::solution-category.solution-category'
    > &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 600;
      }>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    solutions: Schema.Attribute.Relation<
      'manyToMany',
      'api::solution.solution'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeSolutions extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_solutions';
  info: {
    displayName: '\u9996\u9875\u89E3\u51B3\u65B9\u6848';
    icon: 'briefcase';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    entries: Schema.Attribute.Component<'shared.home-solution-entry', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
        },
        number
      >;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    solutions: Schema.Attribute.Relation<
      'manyToMany',
      'api::solution.solution'
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedHomeVideos extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_videos';
  info: {
    displayName: '\u9996\u9875\u89C6\u9891\u4E2D\u5FC3';
    icon: 'video';
  };
  attributes: {
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    videos: Schema.Attribute.Relation<'manyToMany', 'api::video.video'>;
  };
}

export interface SharedHomeWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_why_choose_us';
  info: {
    displayName: '\u9996\u9875\u4E3A\u4EC0\u4E48\u9009\u62E9\u6211\u4EEC';
    icon: 'question';
  };
  attributes: {
    advantages: Schema.Attribute.Component<'shared.home-advantage-item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMediaGallery extends Struct.ComponentSchema {
  collectionName: 'components_shared_media_galleries';
  info: {
    displayName: '\u5A92\u4F53\u753B\u5ECA';
    icon: 'landscape';
  };
  attributes: {
    altText: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    images: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 20;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedNavigationItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_navigation_items';
  info: {
    displayName: 'Navigation item';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    listingBackground: Schema.Attribute.Media<'images'>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
  };
}

export interface SharedProductVideo extends Struct.ComponentSchema {
  collectionName: 'components_shared_product_videos';
  info: {
    description: 'A titled video shown on a product detail page.';
    displayName: '\u4EA7\u54C1\u89C6\u9891';
    icon: 'play';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    kind: Schema.Attribute.Enumeration<
      ['promotional', 'operation', 'maintenance', 'other']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'promotional'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    video: Schema.Attribute.Media<'videos'> & Schema.Attribute.Required;
  };
}

export interface SharedPromoBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_promo_banners';
  info: {
    description: '\u663E\u793A\u5728\u7F51\u7AD9\u9875\u7709\u4E0B\u65B9\u7684\u4FC3\u9500\u6216\u91CD\u70B9\u4EA7\u54C1\u5165\u53E3\u3002';
    displayName: '\u9996\u9875\u4FC3\u9500\u6A2A\u5E45';
    icon: 'tag';
  };
  attributes: {
    actionLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    backgroundImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 240;
      }>;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    linkUrl: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    productCategory: Schema.Attribute.Relation<
      'manyToOne',
      'api::product-category.product-category'
    >;
    searchKeyword: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
    shareImageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social link';
    icon: 'share';
  };
  attributes: {
    platform: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
  };
}

export interface SharedSpecification extends Struct.ComponentSchema {
  collectionName: 'components_shared_specifications';
  info: {
    displayName: 'Specification';
    icon: 'dashboard';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    value: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
  };
}

export interface SharedTimelineItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_timeline_items';
  info: {
    displayName: 'Timeline item';
    icon: 'clock';
  };
  attributes: {
    date: Schema.Attribute.Date & Schema.Attribute.Required;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.cta': SharedCta;
      'shared.feature-item': SharedFeatureItem;
      'shared.feature-list': SharedFeatureList;
      'shared.hero-slide': SharedHeroSlide;
      'shared.home-advantage-item': SharedHomeAdvantageItem;
      'shared.home-animated-counter': SharedHomeAnimatedCounter;
      'shared.home-article-category-group': SharedHomeArticleCategoryGroup;
      'shared.home-article-showcase': SharedHomeArticleShowcase;
      'shared.home-articles': SharedHomeArticles;
      'shared.home-cases': SharedHomeCases;
      'shared.home-company-showcase': SharedHomeCompanyShowcase;
      'shared.home-counter-item': SharedHomeCounterItem;
      'shared.home-faqs': SharedHomeFaqs;
      'shared.home-feature-card': SharedHomeFeatureCard;
      'shared.home-feature-cards': SharedHomeFeatureCards;
      'shared.home-hero': SharedHomeHero;
      'shared.home-partner-item': SharedHomePartnerItem;
      'shared.home-partners': SharedHomePartners;
      'shared.home-product-category': SharedHomeProductCategory;
      'shared.home-products': SharedHomeProducts;
      'shared.home-scenarios': SharedHomeScenarios;
      'shared.home-showcase-highlight': SharedHomeShowcaseHighlight;
      'shared.home-solution-entry': SharedHomeSolutionEntry;
      'shared.home-solutions': SharedHomeSolutions;
      'shared.home-videos': SharedHomeVideos;
      'shared.home-why-choose-us': SharedHomeWhyChooseUs;
      'shared.media': SharedMedia;
      'shared.media-gallery': SharedMediaGallery;
      'shared.navigation-item': SharedNavigationItem;
      'shared.product-video': SharedProductVideo;
      'shared.promo-banner': SharedPromoBanner;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.social-link': SharedSocialLink;
      'shared.specification': SharedSpecification;
      'shared.timeline-item': SharedTimelineItem;
    }
  }
}
