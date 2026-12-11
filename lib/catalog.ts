import {
  ChefHat,
  Coffee,
  Cookie,
  Flame,
  PawPrint,
  Shirt,
  SprayCan,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';

// Categories, trial-size products and guides. All names are generic. No prices, no cart.

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  { slug: 'coffee-tea', name: 'Coffee & Tea', blurb: 'Taste-test new roasts and blends before buying a full bag.', icon: Coffee },
  { slug: 'pantry-snacks', name: 'Pantry & Snacks', blurb: 'Try new pantry staples and snacks in small packs.', icon: Cookie },
  { slug: 'cleaning', name: 'Cleaning', blurb: "Test a cleaner's scent and formula in your own space.", icon: SprayCan },
  { slug: 'laundry', name: 'Laundry', blurb: 'Try a detergent or scent booster for a few loads first.', icon: Shirt },
  { slug: 'dish-care', name: 'Dish Care', blurb: 'See how a dish soap or pod works in your own kitchen.', icon: UtensilsCrossed },
  { slug: 'home-fragrance', name: 'Home Fragrance', blurb: 'Live with a candle or diffuser scent before committing.', icon: Flame },
  { slug: 'kitchen-basics', name: 'Kitchen Basics', blurb: 'Try spice blends and storage basics in trial sizes.', icon: ChefHat },
  { slug: 'pet-care', name: 'Pet Care', blurb: 'Small portions to see what your pet likes.', icon: PawPrint },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export type HowToTry = 'Sample-size set' | 'Travel size' | 'Mail-in sample' | 'Mini size' | 'In-store sample' | 'Trial size';

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  size: string;
  howToTry: HowToTry;
  note: string;
  guideSlug: string;
};

export const products: Product[] = [
  { slug: 'medium-roast-coffee-sampler', name: 'Medium Roast Coffee Sampler', categorySlug: 'coffee-tea', size: '3 x 1.5 oz bags', howToTry: 'Sample-size set', note: 'Brew each one the same way to compare.', guideSlug: 'coffee-taste-test' },
  { slug: 'herbal-tea-discovery-box', name: 'Herbal Tea Discovery Box', categorySlug: 'coffee-tea', size: '8 tea bags', howToTry: 'Sample-size set', note: 'Try a different blend each evening.', guideSlug: 'coffee-taste-test' },
  { slug: 'trail-mix-snack-pack', name: 'Trail Mix Snack Pack', categorySlug: 'pantry-snacks', size: '1 oz pack', howToTry: 'Mail-in sample', note: 'A single pack to judge the mix and crunch.', guideSlug: 'pantry-taste-test' },
  { slug: 'olive-oil-tasting-trio', name: 'Olive Oil Tasting Trio', categorySlug: 'pantry-snacks', size: '3 x 50 ml', howToTry: 'Sample-size set', note: 'Taste them side by side on bread.', guideSlug: 'pantry-taste-test' },
  { slug: 'all-purpose-cleaner-concentrate', name: 'All-Purpose Cleaner Concentrate', categorySlug: 'cleaning', size: '2 oz trial bottle', howToTry: 'Trial size', note: 'Try the scent and finish on one surface first.', guideSlug: 'try-a-new-cleaner' },
  { slug: 'multi-surface-wipes', name: 'Multi-Surface Wipes', categorySlug: 'cleaning', size: '10-count travel pack', howToTry: 'Travel size', note: 'Test how they handle everyday counter spills.', guideSlug: 'try-a-new-cleaner' },
  { slug: 'liquid-detergent-trial-bottle', name: 'Liquid Detergent Trial Bottle', categorySlug: 'laundry', size: '10 oz', howToTry: 'Trial size', note: 'Enough for a few loads to judge scent and feel.', guideSlug: 'test-a-laundry-scent' },
  { slug: 'laundry-scent-booster', name: 'Laundry Scent Booster', categorySlug: 'laundry', size: '2 oz pouch', howToTry: 'Mail-in sample', note: 'Add a little to one load and see how long it lasts.', guideSlug: 'test-a-laundry-scent' },
  { slug: 'dish-soap-mini', name: 'Dish Soap Mini', categorySlug: 'dish-care', size: '3 oz', howToTry: 'Mini size', note: 'Try the lather and scent for a week of dishes.', guideSlug: 'try-a-new-cleaner' },
  { slug: 'dishwasher-pods-sample', name: 'Dishwasher Pods Sample', categorySlug: 'dish-care', size: '3-count', howToTry: 'Mail-in sample', note: 'Run a few loads before buying a full tub.', guideSlug: 'try-a-new-cleaner' },
  { slug: 'candle-votive-sampler', name: 'Candle Votive Sampler', categorySlug: 'home-fragrance', size: '3 x 2 oz votives', howToTry: 'Sample-size set', note: 'Burn each scent in a different room.', guideSlug: 'home-fragrance-samples' },
  { slug: 'reed-diffuser-mini', name: 'Reed Diffuser Mini', categorySlug: 'home-fragrance', size: '30 ml', howToTry: 'Mini size', note: 'Live with a scent for a couple of weeks first.', guideSlug: 'home-fragrance-samples' },
  { slug: 'spice-blend-sampler', name: 'Spice Blend Sampler', categorySlug: 'kitchen-basics', size: '4 x 0.5 oz', howToTry: 'Sample-size set', note: 'Try each blend in one weeknight dinner.', guideSlug: 'pantry-taste-test' },
  { slug: 'reusable-storage-bags', name: 'Reusable Storage Bags', categorySlug: 'kitchen-basics', size: '2-pack trial', howToTry: 'Trial size', note: 'Check the seal and size before a full box.', guideSlug: 'pantry-taste-test' },
  { slug: 'dry-dog-food-sample', name: 'Dry Dog Food Sample', categorySlug: 'pet-care', size: '3 oz bag', howToTry: 'In-store sample', note: 'A small portion to see if your dog likes it.', guideSlug: 'pet-food-samples' },
  { slug: 'cat-snack-sample-pouch', name: 'Cat Snack Sample Pouch', categorySlug: 'pet-care', size: '1 oz', howToTry: 'Mail-in sample', note: 'See what your cat enjoys before a full bag.', guideSlug: 'pet-food-samples' },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

// The four products shown in "Popular trial sizes" on the home page.
export const featuredProductSlugs = [
  'medium-roast-coffee-sampler',
  'all-purpose-cleaner-concentrate',
  'liquid-detergent-trial-bottle',
  'candle-votive-sampler',
];

export type GuideSection = { heading: string; paragraphs: string[] };

export type Guide = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  blurb: string;
  sections: GuideSection[];
  relatedProductSlugs: string[];
};

export const guides: Guide[] = [
  {
    slug: 'pantry-taste-test',
    title: 'Building a Pantry Taste-Test at Home',
    category: 'Pantry & Snacks',
    readTime: '4 min read',
    blurb: 'Compare snack and pantry samples side by side so you know which one earns a spot on your shelf.',
    sections: [
      {
        heading: 'Why small packs make sense',
        paragraphs: [
          'A full-size bag or jar is a big commitment for something you have only tasted once. A small pack or sample-size set lets you find out whether you like the flavor and texture before you bring home more.',
          'Sample packs also make it easy to compare several options in one sitting instead of buying them one at a time.',
        ],
      },
      {
        heading: 'Pick a theme',
        paragraphs: [
          'Choose one kind of item to compare, such as three snack mixes, three oils or three spice blends. Comparing things that are alike makes the differences easier to notice.',
          'Keep the number small. Three or four samples are plenty for one tasting.',
        ],
      },
      {
        heading: 'Set the table the same way for each sample',
        paragraphs: [
          'Put each sample on its own plate or in its own small bowl and label it with a sticky note. Serve everything with the same plain base, such as bread or crackers, so the base does not steal the show.',
          'Keep a glass of water nearby and take a sip between samples to reset your palate.',
        ],
      },
      {
        heading: 'Taste in order and take notes',
        paragraphs: [
          'Start with the mildest sample and work toward the boldest. Notice the aroma, the first flavor, the texture and the aftertaste.',
          'Jot down a few words for each one. A short note like "crunchy, a little salty, would pick again" is enough to remind you later.',
        ],
      },
      {
        heading: 'Read the label and decide',
        paragraphs: [
          'Check the label for storage directions before you open or store any sample, and follow the maker\'s directions.',
          'When one sample stands out, you know which full size to look for. If none do, you have only spent a few minutes.',
        ],
      },
    ],
    relatedProductSlugs: ['trail-mix-snack-pack', 'olive-oil-tasting-trio', 'spice-blend-sampler'],
  },
  {
    slug: 'coffee-taste-test',
    title: 'How to Run a Coffee Taste-Test at Home',
    category: 'Coffee & Tea',
    readTime: '5 min read',
    blurb: 'Brew samples the same way, taste them in order and take notes before you commit to a full bag.',
    sections: [
      {
        heading: 'Start with a sampler',
        paragraphs: [
          'A sampler set of small bags lets you try several roasts or blends without buying a full bag of each. Pick samples that are close in style so you can notice the differences.',
          'Tea works the same way. A discovery box with a few different blends gives you something new to try each evening.',
        ],
      },
      {
        heading: 'Brew every sample the same way',
        paragraphs: [
          'Use the same method, the same amount and the same water for each one. If you change several things at once, you will not know whether you are tasting the coffee or the brewing.',
          'Follow the brewing directions on each package as a starting point, and keep them consistent from sample to sample.',
        ],
      },
      {
        heading: 'Taste in order',
        paragraphs: [
          'Begin with the lightest sample and move toward the boldest. Smell each cup before you sip it, then take a small sip and let it sit for a moment.',
          'Sip some water between cups so one flavor does not carry over into the next.',
        ],
      },
      {
        heading: 'Take notes as you go',
        paragraphs: [
          'Write down the name of each sample and a few words about the aroma, the flavor and how it finished. Notes make the choice much easier a week later.',
          'Try the same samples again on another day. Your favorite on a slow weekend may not be the one you reach for on a busy weekday morning.',
        ],
      },
      {
        heading: 'Choose your full size',
        paragraphs: [
          'Once a favorite stands out, look for the full size and check the label for storage directions. Keep your notes to compare against the next one you try.',
        ],
      },
    ],
    relatedProductSlugs: ['medium-roast-coffee-sampler', 'herbal-tea-discovery-box'],
  },
  {
    slug: 'try-a-new-cleaner',
    title: 'How to Try a New Cleaner the Smart Way',
    category: 'Cleaning',
    readTime: '4 min read',
    blurb: 'Follow the label, test a small hidden spot first and see how a new cleaner fits your home.',
    sections: [
      {
        heading: 'Start with a trial size',
        paragraphs: [
          'A small bottle or a travel pack is a low-commitment way to find out whether you like a cleaner\'s scent and how it feels to use. You can try it for a couple of weeks before you pick a full size.',
        ],
      },
      {
        heading: 'Read and follow the label',
        paragraphs: [
          'Every product comes with directions for how to use it, which surfaces it is meant for and any warnings. Read them before you start and follow them exactly.',
          'If the label says to wear gloves or use the product in a certain way, do that. The label is always the final word.',
        ],
      },
      {
        heading: 'Test a small, hidden spot first',
        paragraphs: [
          'Before you use a new product on a whole counter, table or floor, try it on a small spot that is out of sight. Let it dry and look at the result before you go any further.',
          'This is especially helpful on surfaces you care about, since you will see how the finish looks before you commit.',
        ],
      },
      {
        heading: 'Never mix products',
        paragraphs: [
          'Use one product at a time. Do not combine cleaners, and do not use a new product right on top of another one unless the label says you can.',
        ],
      },
      {
        heading: 'Keep the area aired out',
        paragraphs: [
          'Open a window or turn on a fan while you work, and store the container closed, where the label says to keep it.',
          'The same approach works for dish soap and dishwasher pods. Run a few loads, notice the scent and how the dishes look, and write down what you think.',
        ],
      },
    ],
    relatedProductSlugs: ['all-purpose-cleaner-concentrate', 'multi-surface-wipes', 'dish-soap-mini'],
  },
  {
    slug: 'test-a-laundry-scent',
    title: 'Testing a New Laundry Scent',
    category: 'Laundry',
    readTime: '4 min read',
    blurb: 'Use one load, compare line-dry and dryer, and see how long a scent lasts before you pick a big jug.',
    sections: [
      {
        heading: 'Why a scent deserves a test',
        paragraphs: [
          'A scent in the store aisle can smell very different once it is on fabric. A trial bottle or a small pouch lets you find out how you feel about it in your own home.',
        ],
      },
      {
        heading: 'Start with one load',
        paragraphs: [
          'Wash a normal load with the new product, following the amount and directions on the label. Keep everything else the same, including the water setting and the kind of items in the load.',
        ],
      },
      {
        heading: 'Compare line-dry and dryer',
        paragraphs: [
          'If you can, dry half of the load on a line or rack and half in the dryer. Scent often comes across differently depending on how fabric dries.',
          'Smell both batches once they are dry and make a note of which you prefer.',
        ],
      },
      {
        heading: 'See how long the scent lasts',
        paragraphs: [
          'Check the laundry again the next day and a few days later in the drawer or closet. Notice whether the scent is still there and whether it is still one you enjoy.',
          'A scent booster works the same way. Add a little to one load, following the label, and compare it with a load washed without it.',
        ],
      },
      {
        heading: 'Decide after a few loads',
        paragraphs: [
          'One load tells you about the scent. A few loads tell you how you like living with it. When you are happy, pick the full size, and keep your notes for the next time you want to try something new.',
        ],
      },
    ],
    relatedProductSlugs: ['liquid-detergent-trial-bottle', 'laundry-scent-booster'],
  },
  {
    slug: 'home-fragrance-samples',
    title: 'Choosing a Home Fragrance with Samples',
    category: 'Home Fragrance',
    readTime: '5 min read',
    blurb: 'Try one scent per room, follow candle label directions and never leave a candle burning unattended.',
    sections: [
      {
        heading: 'Why samples help',
        paragraphs: [
          'A scent that seems lovely for ten seconds in a store can feel very different after an evening at home. A votive sampler or a mini diffuser lets you live with a scent first.',
        ],
      },
      {
        heading: 'One scent per room',
        paragraphs: [
          'Try one scent in each room instead of mixing several in the same space. A bedroom, a kitchen and a living room all feel different, and a scent may suit one better than another.',
          'Give each scent a few days so you can tell how you feel about it over time.',
        ],
      },
      {
        heading: 'Follow the label for candles',
        paragraphs: [
          'Candles come with directions printed on the label or the bottom of the container. Read them and follow them, including advice on how long to burn and how to trim the wick.',
          'Place a candle on a steady, heat-resistant surface, away from anything that could catch fire.',
        ],
      },
      {
        heading: 'Never leave a candle burning unattended',
        paragraphs: [
          'Put a candle out when you leave the room or go to sleep. A small votive is easy to enjoy for an evening and then snuff out.',
        ],
      },
      {
        heading: 'Try a diffuser the slow way',
        paragraphs: [
          'A reed diffuser works quietly in the background. Set it up following the directions that come with it and notice how the scent changes over a couple of weeks.',
          'Make a note of the rooms where you liked each scent. That helps you pick a full size with confidence.',
        ],
      },
    ],
    relatedProductSlugs: ['candle-votive-sampler', 'reed-diffuser-mini'],
  },
  {
    slug: 'pet-food-samples',
    title: 'Trying a New Pet Food in Small Portions',
    category: 'Pet Care',
    readTime: '4 min read',
    blurb: 'Introduce new food gradually, follow the label and ask your veterinarian before changing your pet\'s food.',
    sections: [
      {
        heading: 'Why a small portion first',
        paragraphs: [
          'A small sample bag or pouch lets you see whether your pet is interested in a new food before you buy a full bag. It also keeps you from stocking up on something that does not get eaten.',
        ],
      },
      {
        heading: 'Ask your veterinarian first',
        paragraphs: [
          'Before you change your pet\'s food, ask your veterinarian. They know your pet and can tell you what is right for them. This guide is general information only.',
        ],
      },
      {
        heading: 'Follow the label',
        paragraphs: [
          'The package includes feeding directions and storage information. Read it and follow it. Keep the sample in its original package or a closed container as the label directs.',
        ],
      },
      {
        heading: 'Introduce it gradually',
        paragraphs: [
          'Rather than switching all at once, many owners offer a small amount of the new food alongside the usual food and adjust over several days. Ask your veterinarian what pace suits your pet.',
        ],
      },
      {
        heading: 'Keep notes',
        paragraphs: [
          'Write down what you offered, how much and how your pet responded. Those notes are useful when you talk with your veterinarian and when you decide whether to look for a full size.',
          'The same approach applies to pet snacks. Offer a small amount, follow the label and see what your pet enjoys.',
        ],
      },
    ],
    relatedProductSlugs: ['dry-dog-food-sample', 'cat-snack-sample-pouch'],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
