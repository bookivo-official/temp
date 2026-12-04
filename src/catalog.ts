export const disciplines = [
  {
    slug: "podcasts",
    label: "Podcasters",
    title: "Give listeners a front row seat",
    creator: 1,
    parts: [
      "Know your listeners",
      "Reach your audience",
      "Earn with every episode",
    ],
  },
  {
    slug: "video",
    label: "Video creators",
    title: "Go beyond the final cut",
    creator: 3,
    parts: ["Share the rough cut", "Find your audience", "Fund the next film"],
  },
  {
    slug: "music",
    label: "Musicians",
    title: "Bring fans into the session",
    creator: 2,
    parts: ["Share your music", "Release the extras", "Get paid for your work"],
  },
  {
    slug: "visualartists",
    label: "Artists",
    title: "Give your art more room",
    creator: 0,
    parts: [
      "Earn from your art",
      "Show your process",
      "Build an art community",
    ],
  },
  {
    slug: "gaming",
    label: "Game developers",
    title: "Build worlds with your players",
    creator: 4,
    parts: [
      "Fund development",
      "Share a playable build",
      "Find your playtesters",
    ],
  },
];
export const products = [
  {
    slug: "create",
    label: "Create on your terms",
    feature: "publishing",
    parts: ["Getting started", "Make it yours", "Showcase your work"],
  },
  {
    slug: "online-community",
    label: "Build real community",
    feature: "community",
    parts: ["Deliver your posts", "Stay close", "Know your fans"],
  },
  {
    slug: "grow",
    label: "Expand your reach",
    feature: "growth",
    parts: ["Find new fans", "Grow your audience", "Connect your channels"],
  },
  {
    slug: "newsletter",
    label: "Send newsletters",
    feature: "letters",
    parts: ["Your writing space", "Send a studio letter", "Build an archive"],
  },
  {
    slug: "manage-business",
    label: "Get business support",
    feature: "memberships",
    parts: ["Manage benefits", "Get support", "Plan your payments"],
  },
  {
    slug: "digital-products",
    label: "Sell digital products",
    feature: "collections",
    parts: ["Curate a collection", "Show a preview", "Set up shop"],
  },
  {
    slug: "paid-membership",
    label: "Run a membership",
    feature: "memberships",
    parts: ["Set your tiers", "Offer member extras", "Plan a release"],
  },
];
export type Column = { label: string; url: string; links?: [string, string][] };
export const menus: { label: string; columns: Column[] }[] = [
  {
    label: "Creators",
    columns: [
      {
        label: "Podcasters",
        url: "/creators/podcasts",
        links: [
          [
            "Get to know your listeners",
            "/creators/podcasts#get-to-know-your-listeners",
          ],
          ["Cut through the noise", "/creators/podcasts#cut-through-the-noise"],
          ["More ways to get paid", "/creators/podcasts#more-ways-to-get-paid"],
          [
            "Other podcasters on Patreon",
            "/creators/podcasts#meet-other-podcasters",
          ],
        ],
      },
      {
        label: "Video creators",
        url: "/creators/video",
        links: [
          [
            "Turn your viewers into your people",
            "/creators/video#turn-your-viewers-into-your-people",
          ],
          [
            "Reach every fan, every time",
            "/creators/video#reach-every-fan-every-time",
          ],
          ["More ways to get paid", "/creators/video#more-ways-to-get-paid"],
          [
            "Other video creators on Patreon",
            "/creators/video#meet-other-video-creators",
          ],
        ],
      },
      {
        label: "Musicians",
        url: "/creators/music",
        links: [
          [
            "From your mind to their ears",
            "/creators/music#from-your-mind-to-their-ears",
          ],
          ["Share more than music", "/creators/music#share-more-than-music"],
          ["More ways to get paid", "/creators/music#more-ways-to-get-paid"],
          [
            "Other musicians on Patreon",
            "/creators/music#meet-other-musicians",
          ],
        ],
      },
      {
        label: "Artists",
        url: "/creators/visualartists",
        links: [
          ["Earning made easy", "/creators/visualartists#earning-made-easy"],
          [
            "Create what inspires you",
            "/creators/visualartists#create-what-inspires-you",
          ],
          [
            "Build community around your art",
            "/creators/visualartists#build-community-around-your-art",
          ],
          [
            "Other artists on Patreon",
            "/creators/visualartists#meet-other-artists",
          ],
        ],
      },
      {
        label: "Game devs",
        url: "/creators/gaming",
        links: [
          ["A safe way to get paid", "/creators/gaming#a-safe-way-to-get-paid"],
          ["Selling made simple", "/creators/gaming#selling-made-simple"],
          [
            "Where real community thrives",
            "/creators/gaming#where-real-community-thrives",
          ],
          [
            "Other game devs on Patreon",
            "/creators/gaming#meet-other-game-creators",
          ],
        ],
      },
    ],
  },
  {
    label: "Features",
    columns: [
      {
        label: "Create on your terms",
        url: "/product/create",
        links: [
          [
            "Getting started on Patreon",
            "/product/create#getting-started-on-patreon",
          ],
          ["Make it your own", "/product/create#make-it-your-own"],
          [
            "Reach every fan, every time",
            "/product/create#reach-every-fan-every-time",
          ],
          ["Showcase your work", "/product/create#showcase-your-work"],
        ],
      },
      {
        label: "Build real community",
        url: "/product/online-community",
        links: [
          [
            "Every post, every time",
            "/product/online-community#every-post-every-time",
          ],
          [
            "More ways to stay close",
            "/product/online-community#more-ways-to-stay-close",
          ],
          [
            "Get to know your fans",
            "/product/online-community#get-to-know-your-fans",
          ],
        ],
      },
      {
        label: "Expand your reach",
        url: "/product/grow",
        links: [
          ["Bring in new fans", "/product/grow#expand-reach"],
          ["Unlock growth", "/product/grow#unlock-growth"],
          ["App integrations", "/product/grow#meet-your-fans-where-they-are"],
        ],
      },
      {
        label: "Send newsletters",
        url: "/product/newsletter",
        links: [],
      },
      {
        label: "Get business support",
        url: "/product/manage-business",
        links: [
          [
            "Help when you need it",
            "/product/manage-business#help-when-you-need-it",
          ],
          [
            "Policies to protect you",
            "/product/manage-business#policies-to-protect-you",
          ],
          [
            "Payments powered by Patreon",
            "/product/manage-business#payments-powered-by-patreon",
          ],
        ],
      },
      {
        label: "Earning made easy",
        url: "/product/digital-products",
        links: [
          ["Run a membership", "/product/paid-membership"],
          ["Sell digital products", "/product/digital-products"],
        ],
      },
    ],
  },
  {
    label: "Pricing",
    columns: [
      {
        label: "Starting a Patreon is free",
        url: "/pricing",
        links: [
          ["Powerful core features", "/pricing#powerful-core-features"],
          ["Earning made easy", "/pricing#earning-made-easy"],
          ["Paid membership", "/pricing#paid-membership"],
          ["Commerce", "/pricing#commerce"],
          [
            "Payments powered by Patreon",
            "/pricing#payments-powered-by-patreon",
          ],
        ],
      },
    ],
  },
  {
    label: "Resources",
    columns: [
      {
        label: "Patreon for Creators",
        url: "/cw/PatreonforCreators",
        links: [
          ["Resources to get started", "/collection/1489797"],
          ["Grow your membership", "/collection/1334102"],
          ["Connect with creators", "https://patreoncommunity.com/"],
        ],
      },
      {
        label: "Newsroom",
        url: "https://news.patreon.com/",
        links: [
          ["Patreon HQ", "https://news.patreon.com/?filter=patreon-hq"],
          [
            "Read latest policy updates",
            "https://news.patreon.com/?filter=policy",
          ],
          [
            "Explore product updates",
            "https://news.patreon.com/?filter=product",
          ],
        ],
      },
      {
        label: "Help Center",
        url: "/help",
        links: [
          [
            "Getting started",
            "https://support.patreon.com/hc/en-us/sections/360011948772-Starting-Your-Patreon",
          ],
          [
            "Patreon payments",
            "https://support.patreon.com/hc/en-us/sections/360012038951-Payments",
          ],
          [
            "Member management",
            "https://support.patreon.com/hc/en-us/sections/360011948692-Managing-Your-Community",
          ],
          [
            "Content & engagement",
            "https://support.patreon.com/hc/en-us/sections/4483630774797-Hosting-your-work-on-Patreon",
          ],
        ],
      },
      {
        label: "Partners & integrations",
        url: "/apps",
        links: [
          ["Featured integrations", "/apps#featured-integrations"],
          ["Full app directory", "/apps#full-app-directory"],
        ],
      },
      {
        label: "Mobile",
        url: "/mobile",
        links: [["Download the app", "/mobile#download-app"]],
      },
    ],
  },
];
