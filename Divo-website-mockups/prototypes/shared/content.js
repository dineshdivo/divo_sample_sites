/* Divo website prototypes: shared content.
   Every line comes from the Divo documents unless marked draft:true (written for the mock-up).
   Image paths are relative to a variant folder (glass/, clay/, editorial/). */
window.DIVO = {
  assets: {
    logo: "../assets/divo/divo-wordmark.png",            // red wordmark, transparent, works on light and dark
    warnerBlack: "../assets/divo/warner-music-india-black.png", // black on transparent; invert with CSS on dark
    photos: {
      studio1: "../assets/photos/studio-bts-1.jpg",
      studio2: "../assets/photos/studio-bts-2.jpg",
      team: "../assets/photos/team-at-work.jpg",
      community: "../assets/photos/creator-community.jpg"
    }
  },

  nav: [
    { label: "Home", href: "index.html" },
    { label: "Brands", href: "brands.html" },
    { label: "Creators", href: "creators.html" },
    { label: "Work", href: "case-study.html" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#contact" }
  ],
  cta: { brands: "Let's Build a Campaign", creators: "Join Divo Creators", talk: "Talk to our team" },

  /* ---------- HOME ---------- */
  home: {
    tag: "A Warner Music India company",
    headline: "One Divo. Two ways to grow.",                          // draft:true (deck: "One Divo. Two clear propositions.")
    sub: "Divo is a digital-first content and influencer marketing company. We build creator-led campaigns for brands, and we help creators build channels, grow audiences and unlock revenue.", // assembled from both docs
    paths: [
      { key: "brands", label: "For Brands", title: "Divo for Brands",
        line: "Strategy. Creators. Content. Campaigns built around your brand.",
        body: "A creative and creator-led growth partner for brands, from strategy and campaign ideas to creator partnerships, content, amplification and measurement.",
        cta: "Let's Build a Campaign", href: "brands.html" },
      { key: "creators", label: "For Creators", title: "Divo Creators",
        line: "Create. Grow. Monetise.",
        body: "A growth and monetisation ecosystem for creators, helping talent build channels, grow audiences, unlock revenue and access relevant brand opportunities.",
        cta: "Join Divo Creators", href: "creators.html" }
    ],
    proof: [
      { value: "2014", label: "In digital entertainment since" },
      { value: "450+", label: "Creators in one campaign", note: "Lakmé Sun Expert" },
      { value: "60M+", label: "Views in three months", note: "Sprite Joke in a Bottle" },
      { value: "12.8M+", label: "Views over three months", note: "Lakmé Sun Expert" },
      { value: "100+", label: "Brands creators can work with" }
    ],
    whatWeDo: [
      { title: "Strategy", body: "Brand, audience, category and platform insights turned into campaign strategies and ideas." },
      { title: "Creator campaigns", body: "The right creators for the campaign, audience and market, found and managed end to end." },
      { title: "Content", body: "Creator-led campaigns, branded content and content properties for brands." },
      { title: "Monetisation", body: "A core strength since 2016: helping creators unlock YouTube revenue and keep monetisation healthy." },
      { title: "Growth", body: "Channel development, content direction, optimisation and performance analytics." }
    ],
    whyDivo: [
      { title: "Early in the creator economy", body: "Among the first agencies in South India to work closely with creators on YouTube." },
      { title: "Regional understanding", body: "Campaigns shaped around local languages, culture and audience behaviour, particularly across South India." },
      { title: "End to end", body: "From the first brief through to measurement, with one team bringing creators, content and partners together." },
      { title: "Part of Warner Music Group", body: "A digital-first content and influencer marketing company within Warner Music Group." }
    ]
  },

  /* ---------- BRANDS ---------- */
  brands: {
    tag: "Divo for Brands",
    headline: "Strategy. Creators. Content. Campaigns built around your brand.",
    altHeadline: "Turn brand stories into cultural conversations",
    sub: "Divo Brands helps businesses turn brand challenges into creator-led campaigns and content. We bring together research, strategy, creative ideas, creator partnerships and campaign delivery, from the first brief through to measurement.",
    ctas: ["Explore our work", "Start a conversation"],
    more: {
      title: "More than creator selection",
      body: ["We begin by understanding what the brand needs to achieve. Then we develop the campaign idea, find the right creators, manage content and delivery, and review the results.",
             "Our teams work across YouTube, Instagram and other digital platforms, with experience across national and regional markets."]
    },
    howItWorks: ["Brand challenge", "Audience insight", "Strategy and idea", "Creator mix", "Campaign delivery", "Results"],
    capabilities: [
      { title: "Brand strategy and research", status: "now", body: "We study the brand, audience, category, competitors and market to understand the challenge and shape a campaign plan." },
      { title: "Creative ideas and campaign concepts", status: "now", body: "We turn research and strategy into campaign ideas, content plans, scripts and concepts that fit the brand and the platform." },
      { title: "Creator and influencer campaigns", status: "now", body: "We find and manage creators who fit the campaign's audience, objectives, location and budget." },
      { title: "Exclusive talent management", status: "now", body: "We work with exclusive creators to develop their content and connect them with suitable brand opportunities." },
      { title: "Regional and language-based campaigns", status: "now", body: "We build creator campaigns for different regions, using local languages and content that reflects the audience and culture." },
      { title: "YouTube Creator Partnership Ads and paid amplification", status: "now", body: "We help brands connect creator content with YouTube media campaigns, bringing together creator storytelling, paid reach and campaign measurement." },
      { title: "Campaign execution and measurement", status: "now", body: "We manage creator coordination, content production, approvals, publishing and campaign tracking. We review performance against the campaign objectives." },
      { title: "Affiliate marketing", status: "dev", body: "We are developing creator-led affiliate campaigns that connect content with product discovery and purchases." },
      { title: "Digital IP, shows and branded content", status: "dev", body: "We develop branded content ideas and digital formats, including shows, series and other content properties. Current areas of development include microdramas, cooking shows and content created for brands." }
    ],
    statusLabels: { now: "Available now", dev: "In development" },
    servicePages: ["Influencer Marketing", "Branded Content", "Creator-led Digital IP"],
    platforms: {
      title: "Platform Partnerships and Insights",
      body: "Divo's platform partnerships and experience give us a strong understanding of how each platform's creators, formats and audiences work. We bring platform insights, tools and campaign opportunities into our planning.",
      list: ["Google", "YouTube", "Meta", "Snapchat", "ShareChat", "Spotify", "Amazon Prime Video", "Amazon Music", "Gaana"]
    },
    partners: "We work directly with brands, and collaborate with media agencies and creator agencies on campaign opportunities for their clients.",
    showreels: [
      { title: "Creator Campaigns", body: "A selection of creator-led campaigns across brands, categories and platforms.", cta: "Watch the creator campaigns showreel" },
      { title: "Branded Content and Digital IP", body: "Entertainment-led brand integrations and developing formats such as shows, series, music and other digital content.", cta: "Watch the branded content showreel" }
    ],
    closing: { title: "Let's build something for your brand", body: "Tell us about your brand challenge, campaign or content idea. Our team will get in touch.", email: "brands@divo.in" },
    form: { title: "Let's Talk", intro: "Tell us what you're looking for, and our team will get in touch.",
            fields: ["Name", "Work email", "Brand or company", "What would you like help with?"], submit: "Send enquiry" }
  },

  /* Logo wall: category -> parent company -> brands. Logo files may be missing: fall back to the name as text. */
  logoWall: [
    { category: "Personal Care and Beauty", groups: [
      { parent: "HUL", brands: ["Lakmé", "Dove", "Lux", "Fiama", "Vivel"] },
      { parent: null, brands: ["Himalaya", "Mamaearth", "mCaffeine", "Plum", "WOW Skin Science", "Renee"] } ] },
    { category: "FMCG and Food", groups: [
      { parent: "HUL", brands: ["Horlicks", "Knorr", "Brooke Bond Red Label", "3 Roses"] },
      { parent: "ITC", brands: ["Aashirvaad"] } ] },
    { category: "Homecare", groups: [
      { parent: "HUL", brands: ["Surf Excel", "Rin", "Active Wheel", "Comfort"] } ] }
  ],
  headlineBrands: ["Hindustan Unilever", "ITC", "Samsung", "OPPO", "Himalaya", "Mamaearth", "Tata Motors", "Hyundai"],
  /* slug used for ../assets/brands/<slug>.jpg */
  brandSlug: function (name) {
    return name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  },

  /* ---------- WORK ---------- */
  work: {
    intro: "Explore selected campaigns developed with brands and creators across categories, platforms and regions. Each campaign starts with a brand objective and brings together the right idea, creators, content and delivery plan.",
    filters: ["All", "Brands", "Creators"],
    campaigns: [
      { slug: "lakme-sun-expert", brand: "Lakmé", title: "Lakmé Sun Expert", category: "Beauty, Skincare and Personal Care", platform: "YouTube", side: "Brands",
        card: "A YouTube-first campaign showing everyday sunscreen use through more than 450 creators.",
        objective: "Present sunscreen as part of an everyday skincare routine and show its relevance across skin tones and types.",
        campaign: "More than 450 creators shared their own sunscreen routines in a YouTube-first campaign over three months.",
        result: "12.8 million+ views", resultShort: "12.8M+", resultLabel: "views over three months" },
      { slug: "hamam-pongal-anthem", brand: "Hamam", title: "Hamam Pongal Anthem", category: "Beauty, Skincare and Personal Care", platform: "YouTube", side: "Brands",
        card: "A music-led Pongal campaign connecting with audiences through culture, music and a message of positive change.",
        objective: "Connect Hamam with Pongal through a culturally relevant campaign.",
        campaign: "A music-led anthem featuring Arivu brought together festive storytelling and a message of positive change.",
        result: "8.3 million+ views", resultShort: "8.3M+", resultLabel: "YouTube views" },
      { slug: "sprite-joke-in-a-bottle", brand: "Sprite", title: "Sprite: Joke in a Bottle", category: "FMCG and Food", platform: "YouTube", side: "Brands",
        card: "A game-show format combining influencers and entertainment through long-form episodes and YouTube Shorts.",
        objective: "Bring the brand into entertainment-led digital content.",
        campaign: "A game-show format combined influencers and entertainment through long-form episodes and YouTube Shorts.",
        result: "60 million+ views in three months", resultShort: "60M+", resultLabel: "views in three months" },
      { slug: "oosingo", brand: "Sundaram Finance", title: "Oosingo: Sundaram Finance", category: "Healthcare and BFSI", platform: "YouTube", side: "Brands",
        card: "A music-led COVID-19 vaccination awareness campaign featuring Anirudh Ravichander and Arivu.",
        objective: "Make a COVID-19 vaccination message memorable and relevant to younger audiences.",
        campaign: "An energetic, music-led awareness video featuring Anirudh Ravichander and Arivu.",
        result: "4 million+ views", resultShort: "4M+", resultLabel: "YouTube views" },
      { slug: "ramraj-cotton", brand: "Ramraj Cotton", title: "Ramraj Cotton", category: "Fashion, Homecare and Quick Commerce", platform: "YouTube", side: "Brands",
        card: "A campaign that presented traditional wear as confident, stylish and relevant to a younger audience.",
        objective: "Present traditional wear as a confident, stylish choice for a younger audience.",
        campaign: "A film featuring Yash connected the dhoti and shirt with personal values, cultural pride and important occasions.",
        result: "626,000+ views", resultShort: "626K+", resultLabel: "YouTube views" }
    ],
    categories: [
      { title: "Beauty, Skincare and Personal Care", brands: ["Mamaearth", "Himalaya"], body: "Campaigns that help brands build awareness and trust through creator routines, product use, ingredient education and relevant storytelling." },
      { title: "FMCG and Food", brands: ["Horlicks", "Oreo", "Tang"], body: "Creator campaigns that connect brands with everyday choices through recipes, household routines, regional content and cultural moments." },
      { title: "Healthcare and BFSI", brands: ["Acko", "Star Health", "Stable Money"], body: "Campaigns designed to explain services, build trust and encourage audiences to take the next step." },
      { title: "Consumer Technology and Durables", brands: ["Croma", "Poorvika", "Sangeetha Mobiles"], body: "Creator content that helps people understand products through reviews, demonstrations, comparisons and real-life use." },
      { title: "Automotive", brands: ["Tata Motors", "Hyundai", "Mahindra"], body: "Campaigns that connect vehicles with the needs, interests and lifestyles of different audiences through creator stories and product experiences." },
      { title: "OTT and Entertainment", brands: ["JioHotstar", "Prime Video", "Netflix"], body: "Creator-led campaigns and branded content that build interest around entertainment, launches and digital content formats." },
      { title: "Fashion, Homecare and Quick Commerce", brands: ["Swiggy", "BigBasket"], body: "Campaigns that bring products into relevant style, home and shopping moments, using creators and content suited to the audience and platform." }
    ]
  },

  /* ---------- CASE STUDY (Lakmé Sun Expert) ---------- */
  caseStudy: {
    slug: "lakme-sun-expert", brand: "Lakmé", parent: "HUL", title: "Lakmé Sun Expert",
    category: "Beauty, Skincare and Personal Care", platform: "YouTube", period: "Three months", format: "Creator-led routines",
    summary: "A YouTube-first campaign showing everyday sunscreen use through more than 450 creators.",
    stats: [ { value: "12.8M+", label: "Views" }, { value: "450+", label: "Creators" }, { value: "3", label: "Months" } ],
    steps: [
      { step: "Brand challenge", body: "Present sunscreen as part of an everyday skincare routine and show its relevance across skin tones and types." },
      { step: "Audience insight", body: "Sunscreen is often treated as an occasional product rather than a daily one. People are more likely to adopt it when they see someone like them using it." }, // draft:true
      { step: "Strategy and idea", body: "Let creators show their own routines. Hundreds of real, everyday uses make sunscreen feel normal across skin tones and types." },                           // draft:true
      { step: "Creator mix", body: "More than 450 creators, chosen to reflect a wide range of skin tones, skin types and audiences." },                                                                // draft:true (count from doc)
      { step: "Campaign delivery", body: "A YouTube-first campaign, with creators sharing their own sunscreen routines over three months." },
      { step: "Results", body: "12.8 million+ views over three months." }
    ],
    next: { title: "Hamam Pongal Anthem", href: "#" }
  },

  /* ---------- CREATORS ---------- */
  creators: {
    tag: "The Divo Creators story",
    headline: "Building the Creator Economy in South India",
    tagline: "Create. Grow. Monetise.",
    sub: "Divo's journey in the digital entertainment ecosystem began in 2014, with a growing understanding of content, audiences and the opportunities offered by emerging digital platforms. In 2016, we expanded our focus into creator monetisation, helping content creators unlock revenue opportunities through YouTube.",
    timeline: [
      { year: "2014", title: "Divo's beginnings", body: "Digital entertainment, content and audience experience." },
      { year: "2016", title: "Creator monetisation", body: "Supporting creators in unlocking YouTube revenue opportunities." }
    ],
    sections: [
      { key: "beginnings", tag: "Our beginnings", title: "Experience before the creator boom",
        body: "Recognising the potential of the emerging creator economy early on, we began building a dedicated ecosystem to support independent creators in South India. Our experience across news, music distribution and movie clients helped us understand the demands of digital content and the importance of building long-term platform opportunities." },
      { key: "pioneering", tag: "Pioneering the creator ecosystem", title: "Helping creators build their presence",
        body: "At a time when independent digital creators were just beginning to establish themselves, Divo was among the first agencies in South India to work closely with creators and help them build their presence on YouTube. From setting up YouTube channels to guiding creators through the platform's evolving ecosystem, we played an early role in shaping the region's creator landscape. We focused on helping creators move beyond content uploads to build sustainable digital identities and long-term opportunities.",
        creators: ["Micset", "Nakkalites"] },
      { key: "studios", tag: "Creating spaces for content and creativity", title: "A place to create. A platform to grow.",
        body: "As the creator ecosystem evolved, we recognised that creators needed more than channel support to produce and scale their content. Divo was among the first to establish dedicated studio facilities for creators in South India, providing a professional environment to explore new formats and develop content.",
        photos: ["studio1", "studio2"], caption: "Divo Studio, behind the scenes",
        creators: ["Parithabangal", "VJ Siddhu Vlogs", "Irfan's View", "Media Masons"] },
      { key: "growth", tag: "Beyond monetisation", title: "Supporting every stage of creator growth",
        body: "We believe creator growth goes beyond subscriber counts and video views. Every creator has a distinct identity, audience and content strategy. Through growth consulting, we help creators understand their performance, identify opportunities, explore new content formats and make informed decisions to strengthen their audience connection and channel presence.",
        flow: ["Strategy", "Content", "Optimisation", "Growth"], photos: ["team"] },
      { key: "monetisation", tag: "Unlocking revenue and brand opportunities", title: "Making creativity commercially sustainable",
        body: "Monetisation has been one of Divo's core strengths since 2016. With years of experience in YouTube monetisation, we support creators in understanding revenue opportunities, maintaining monetisation health and maximising the value of their content. Through brand partnership opportunities and our Brand Deals Marketplace initiative, we aim to connect creators with relevant brands.",
        badge: "Brand Deals Marketplace: in development" },
      { key: "analytics", tag: "Turning performance data into growth", title: "Insights that inform better decisions",
        body: "Through performance analytics, Divo helps creators evaluate channel performance, audience behaviour, content trends and growth opportunities. Our approach goes beyond presenting numbers; we focus on translating data into actionable insights.",
        creators: ["Gobinath"] }
    ],
    services: [
      { title: "Monetisation", body: "YouTube revenue, monetisation health and the value of your content.", status: "now" },
      { title: "Brand Deals Marketplace", body: "Relevant brand opportunities that fit your content, audience and creative identity.", status: "dev" },
      { title: "Growth Consulting", body: "Strategic guidance, content suggestions and channel optimisation.", status: "now" },
      { title: "Performance Analytics", body: "Channel performance, audience behaviour and trends turned into decisions.", status: "now" }
    ],
    roster: [
      { name: "Parithabangal", img: "../assets/creators/parithabangal.jpg" },
      { name: "Nakkalites", img: "../assets/creators/nakkalites.jpg" },
      { name: "VJ Siddhu Vlogs", img: "../assets/creators/vj-siddhu-vlogs.jpg" },
      { name: "Irfan's View", img: "../assets/creators/irfans-view.jpg" },
      { name: "Media Masons", img: "../assets/creators/media-masons.jpg" },
      { name: "Gobinath", img: "../assets/creators/gobinath.jpg" },
      { name: "Micset", img: "../assets/creators/micset.jpg" }          // file may be missing: fall back to initials
    ],
    join: {
      tag: "Your next chapter starts with Divo", title: "Create. Grow. Monetise.",
      body: "Whether you are an emerging creator looking to establish your digital presence or an established creator exploring new opportunities, Divo brings experience, an ecosystem and expertise to support your journey.",
      cta: "Apply / Join Divo", photo: "community", caption: "Creator community"
    },
    form: { title: "Join Divo's Exclusive Creator Network",
            intro: "Join our network and get access to opportunities to work with 100+ brands. Share your details and social profiles, and our team will get in touch.",
            fields: ["Name", "Email or phone number", "Main content platform and profile link", "Content category", "City and language"],
            choiceLabel: "What are you interested in?", choices: ["Exclusive creator management", "Brand campaign opportunities", "Both"], submit: "Send enquiry" }
  },

  footer: {
    company: "Divo TV Private Limited",
    line: "A Warner Music India company",
    address: "8th Floor, North West Wing, Shyamala Towers, 136 Arcot Road, Saligramam, Chennai 600093",
    emails: ["brands@divo.in", "info@divo.in"],
    links: ["Brands", "Creators", "Work", "About", "Awards", "Insights", "Contact", "Privacy"]
  }
};
