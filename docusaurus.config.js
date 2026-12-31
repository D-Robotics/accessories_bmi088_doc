// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config
import "dotenv/config";
import { createRequire } from "module";
import { themes as prismThemes } from "prism-react-renderer";

const require = createRequire(import.meta.url);
import remarkDirective from "remark-directive";
import remarkDocScope from "./src/remark/remark-doc-scope.js";
import remarkWrapTables from "./src/remark/remark-wrap-tables.js";
import rehypeWrapTables from "./src/rehype/rehype-wrap-tables.js";

const guajiAssistantOrigin = process.env.GUAJI_ASSISTANT_ORIGIN?.trim();

const isDev = process.env.NODE_ENV !== "production";
const resolvedBaseUrl =
  process.env.DOCS_BASE_URL?.trim() || (isDev ? "/" : "/accessories_bmi088_doc/");
const resolvedSiteUrl = process.env.DOCS_SITE_URL?.trim() || "http://localhost:3000";
const buildProduct = process.env.DOC_BUILD_PRODUCT?.trim() || "";
const buildVersion = process.env.DOC_BUILD_VERSION?.trim() || "";
// 英文站静态资源挂在 /en/ 子路径下，埋点脚本 src 需带 locale 前缀，否则英文站 404
const localePrefix = process.env.DOCUSAURUS_CURRENT_LOCALE === "en" ? "/en" : "";

const COPYRIGHT_START_YEAR = 2026;
const currentYear = new Date().getFullYear();
const copyrightYearLabel =
  currentYear > COPYRIGHT_START_YEAR
    ? `${COPYRIGHT_START_YEAR}-${currentYear}`
    : `${COPYRIGHT_START_YEAR}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title:
    process.env.DOCUSAURUS_CURRENT_LOCALE === "en"
      ? "RDK IMU Module User Manual"
      : "RDK IMU 模组用户手册",
  // tagline: 'Dinosaurs are cool',
  favicon: "img/logo.png",
  // trailingSlash: false,
  // Set the production url of your site here
  url: "https://developer.d-robotics.cc",
  // url: resolvedSiteUrl,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/accessories_bmi088_doc/",
  customFields: {
    // Locale being built. Docusaurus renders the catch-all 404 route with the
    // default-locale context, so the 404 page reads this value during SSG.
    buildLocale: process.env.DOCUSAURUS_CURRENT_LOCALE || "zh-Hans",
    docBuildScope:
      buildProduct && buildVersion
        ? {
            enabled: true,
            product: buildProduct,
            version: buildVersion,
          }
        : {
            enabled: false,
          },

          feedbackFloat: {
            enabled: false,
                questionnaireUrl: "https://horizonrobotics.feishu.cn/share/base/form/shrcnLQ9OfYQO03cebdkNfOmkCh",
                questionnaireUrlByLocale: {
                  "zh-Hans": "https://horizonrobotics.feishu.cn/share/base/form/shrcnLQ9OfYQO03cebdkNfOmkCh",
                  en: "https://horizonrobotics.feishu.cn/share/base/form/shrcnLQ9OfYQO03cebdkNfOmkCh",
            },
            // 站点内路径规则（基于 baseUrl 之后的路径）：
            // - "/" 精确匹配中文首页
            // - "/en" 精确匹配英文首页
            // - "/*" 匹配全部页面
            // - "/en/*" 匹配英文全部页面
            showOnPathRules: ["/*"],
            hideOnPathRules: [],
          },
  },

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "D-Robotics", // Usually your GitHub org/user name.
  projectName: "accessories_bmi088_doc", // Usually your repo name.

  // onBrokenLinks: 'throw',

  //add by xgs for build reduce bug
  onBrokenLinks: "warn", // 临时启用以检查失效链接（检查后改回 ignore）
  onBrokenMarkdownLinks: "warn",

  //add vy xgs for analysis
  scripts: [
    {
      src: "https://hm.baidu.com/hm.js?24dd63cad43b63889ea6bede5fd1ab9e",
      async: true,
    },
    {
      src: `/accessories_bmi088_doc${localePrefix}/js/umami-events.js`,
      defer: true,
    },
    // Dify 小助手暂时关闭：仅加载配置脚本；embed.min.js 在 body 就绪后由 dify-config.js 动态注入
    // {
    //   src: `${resolvedBaseUrl}js/dify-config.js`,
    // },
  ],
  headTags: [
    // Dify 小助手暂时关闭
    // {
    //   tagName: "script",
    //   attributes: {},
    //   innerHTML:
    //     "window.difyChatbotConfig=window.difyChatbotConfig||{token:'rJYrxmxmjOkjEx2c',baseUrl:'https://rdk.d-robotics.cc',inputs:{},systemVariables:{},userVariables:{},dynamicScript:true};",
    // },
    {
      tagName: "meta",
      attributes: {
        name: "algolia-site-verification",
        content: "7D2FA77E12885A7C",
      },
    },
    {
      tagName: "script",
      attributes: {
        defer: "defer",
        src: "https://cloud.umami.is/script.js",
        "data-website-id": "b0c771b8-947e-4fa4-8880-606ecab89c36",
      },
    },
  ],

  // add by xgs for translate
  i18n: {
    defaultLocale: "zh-Hans",
    locales: ["zh-Hans", "en"],
    localeConfigs: {
      en: {
        label: "EN",
        htmlLang: "en",
      },
      "zh-Hans": {
        label: "CN",
        htmlLang: "zh-Hans",
      },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: process.env.DOCS_OVERRIDE_DIR || "docs",
          routeBasePath: "/", // 修改默认文档路径
          sidebarPath: "./sidebars.js",
          showLastUpdateTime: false,
          remarkPlugins: [remarkDirective, remarkDocScope, remarkWrapTables],
          rehypePlugins: [rehypeWrapTables],

        },
        blog: { showReadingTime: true },
        pages: { exclude: ["/imager/**", "**/dl/**"] },
        theme: { customCss: "./src/css/custom.css" },
      }),
    ],
  ],
  plugins: [['@d-robotics/docusaurus-plugin-guaji', guajiAssistantOrigin ? { assistantOrigin: guajiAssistantOrigin } : {}],
    require.resolve("./src/plugins/sidebar-scope-config-plugin"),
    [
      "docusaurus-plugin-copy-page-button",
      {
        // Match the requested dropdown actions in screenshot.
        enabledActions: ["copy", "view", "claude"],
        // Static .md routes are incompatible with OSS "append /index.html" rules.
        generateMarkdownRoutes: false,
      },
    ],
    "docusaurus-plugin-image-zoom",
  ],
  markdown: {
    mermaid: true,
  },
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      zoom: {
        selector: ".markdown img",
        background: {
          light: "rgba(255, 255, 255, 0.95)",
          dark: "rgba(30, 30, 30, 0.95)",
        },
        config: {
          margin: 24,
          scrollOffset: 80,
        },
      },
      // ✅ 新增：支持 h2 ~ h5 add by xgs for table of contents
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
      navbar: {
        title: "D-Robotics",
        logo: {
          alt: "地瓜 logo",
          src: "img/logo.png",
          // href: "https://d-robotics.cc/", // 修改为文档根路径
        },
        items: [
          {
            href: (() => {
              if (process.env.DOCUSAURUS_CURRENT_LOCALE === "en") {
                return "https://developer.d-robotics.cc/en";
              }
              return "https://developer.d-robotics.cc/";
            })(),
            label: "Community",
            position: "left",
            className: "navbar-community-link",
          },

          {
            href: "https://github.com/D-Robotics",
            label: "GitHub",
            position: "right",
            className: "navbar-github-link",
          },
          // add by xgs for translate show
          {
            type: "localeDropdown",
            position: "right",
            className: "navbar-locale-switch",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "友情链接",
            items: [
              {
                label: "古月居",
                href: "https://www.guyuehome.com/",
              },
            ],
          },
          {
            title: "联系我们",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/D-Robotics",
              },
              {
                label: "Bilibili",
                href: (() => {
                  if (process.env.DOCUSAURUS_CURRENT_LOCALE === "en") {
                    return "https://www.youtube.com/@D-Robotics";
                  }
                  return "https://space.bilibili.com/437998606";
                })(),
              },
            ],
          },
        ],
        copyright: `Copyright © ${copyrightYearLabel} D-Robotics.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      algolia: {
        appId: process.env.ALGOLIA_APP_ID || "1VU781LYTV",
        apiKey: process.env.ALGOLIA_SEARCH_API_KEY || "fb65c6e54a52ce6fba0645bd2630e79b",
        indexName: process.env.ALGOLIA_INDEX_NAME || "accessories_bmi088_doc",
        contextualSearch: true,
        searchPagePath: "search",
        // 本站无结果时给一条「在全部手册中搜索」，落到资料中心（联邦索引覆盖 18 个站）。
        getMissingResultsUrl: ({ query }) => {
          const isEn =
            typeof window !== "undefined" &&
            /\/en(\/|$)/.test(window.location.pathname);
          const base = isEn ? "/rdk_doc_center/en/" : "/rdk_doc_center/";
          return `${base}?q=${encodeURIComponent(query || "")}`;
        },
      },
    }),
};

export default config;
