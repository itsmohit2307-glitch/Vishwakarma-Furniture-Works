const SHOP = {
  name: 'Vishwakarma Furniture Works',
  address: 'Mungari, Karchhana, Prayagraj',
  phone1: '7905944168',
  phone2: '9793918010'
};

const FABRICS = [
  { id: 'cream', label: 'Cream Linen', color: '#E8DFD1' },
  { id: 'rust', label: 'Terracotta', color: '#C2674A' },
  { id: 'teal', label: 'Royal Teal', color: '#3B6E6C' },
  { id: 'grey', label: 'Warm Grey', color: '#9C968F' },
  { id: 'maroon', label: 'Maroon Velvet', color: '#7A2E3A' }
];

const DESIGNS = [
{
    id: 'solid-wood-bed',
    name: 'Solid Wood Fluted Bed',
    category: 'Bed',
    trueColorVariants: true,
    price: 'From ₹45,999',
    basePriceNum: 45999,
    sizeOptions: [
      { id: 'king', label: 'King 6×6.5 ft', short: '6 × 6.5 ft', addPrice: 14999, dimsText: '212 × 185 × 112 cm' },
      { id: 'queen', label: 'Queen 5×6.5 ft', short: '5 × 6.5 ft', addPrice: 0, dimsText: '212 × 155 × 112 cm' }
    ],
    storageOptions: [
      { id: 'hydraulic', label: 'Hydraulic Storage', addPrice: 9001 },
      { id: 'non-storage', label: 'Non Storage', addPrice: 0 }
    ],
    quickSpecs: [
      'Seasoned Hardwood Frame',
      'Fluted Headboard & Footboard',
      'Optional Hydraulic Gas-Lift Storage'
    ],
    line: 'Solid wood bed with finely fluted headboard and footboard panels, available in Danish Walnut or Amber Walnut with hydraulic storage or elevated frame.',
    image: 'assets/beds/solid-wood-bed/danish-hyd-hero.webp',
    openImage: 'assets/beds/solid-wood-bed/danish-hyd-open.webp',
    stickerSrc: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
    roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'danish-walnut',
        label: 'Danish Walnut',
        color: '#6B5444',
        filter: 'none',
        image: 'assets/beds/solid-wood-bed/danish-hyd-hero.webp',
        openImage: 'assets/beds/solid-wood-bed/danish-hyd-open.webp',
        sticker: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
        gallery: [
          { src: 'assets/beds/solid-wood-bed/danish-hyd-hero.webp', label: 'Bedroom View' },
          { src: 'assets/beds/solid-wood-bed/danish-hyd-mattress.webp', label: 'Studio 3/4 View' },
          { src: 'assets/beds/solid-wood-bed/danish-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
          { src: 'assets/beds/solid-wood-bed/danish-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
          { src: 'assets/beds/solid-wood-bed/danish-detail.webp', label: 'Fluted Grain Detail' },
          { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
        ],
        storageVariants: {
          'hydraulic': {
            image: 'assets/beds/solid-wood-bed/danish-hyd-hero.webp',
            openImage: 'assets/beds/solid-wood-bed/danish-hyd-open.webp',
            sticker: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-danish-hyd.png',
            gallery: [
              { src: 'assets/beds/solid-wood-bed/danish-hyd-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/solid-wood-bed/danish-hyd-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/solid-wood-bed/danish-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
              { src: 'assets/beds/solid-wood-bed/danish-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
              { src: 'assets/beds/solid-wood-bed/danish-detail.webp', label: 'Fluted Grain Detail' },
              { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
            ]
          },
          'non-storage': {
            image: 'assets/beds/solid-wood-bed/danish-non-hero.webp',
            openImage: null,
            sticker: 'assets/beds/solid-wood-bed/sticker-danish-non.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-danish-non.png',
            gallery: [
              { src: 'assets/beds/solid-wood-bed/danish-non-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/solid-wood-bed/danish-non-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/solid-wood-bed/danish-non-frame.webp', label: 'Elevated Frame' },
              { src: 'assets/beds/solid-wood-bed/danish-detail.webp', label: 'Fluted Grain Detail' },
              { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
            ]
          }
        }
      },
      {
        id: 'amber-walnut',
        label: 'Amber Walnut',
        color: '#9C5E35',
        filter: 'none',
        image: 'assets/beds/solid-wood-bed/amber-non-hero.webp',
        openImage: 'assets/beds/solid-wood-bed/danish-hyd-open.webp',
        sticker: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
        gallery: [
          { src: 'assets/beds/solid-wood-bed/amber-non-hero.webp', label: 'Bedroom View' },
          { src: 'assets/beds/solid-wood-bed/amber-non-front.webp', label: 'Front View' },
          { src: 'assets/beds/solid-wood-bed/amber-non-mattress.webp', label: 'Studio 3/4 View' },
          { src: 'assets/beds/solid-wood-bed/amber-non-frame.webp', label: 'Opposite 3/4 Frame' },
          { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
        ],
        storageVariants: {
          'hydraulic': {
            image: 'assets/beds/solid-wood-bed/amber-non-hero.webp',
            openImage: 'assets/beds/solid-wood-bed/danish-hyd-open.webp',
            sticker: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
            gallery: [
              { src: 'assets/beds/solid-wood-bed/amber-non-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/solid-wood-bed/amber-non-front.webp', label: 'Front View' },
              { src: 'assets/beds/solid-wood-bed/amber-non-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/solid-wood-bed/danish-hyd-open.webp', label: 'Hydraulic Open Preview', isOpenView: true },
              { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
            ]
          },
          'non-storage': {
            image: 'assets/beds/solid-wood-bed/amber-non-hero.webp',
            openImage: null,
            sticker: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
        roomPreviewImg: 'assets/beds/solid-wood-bed/sticker-amber-non.png',
            gallery: [
              { src: 'assets/beds/solid-wood-bed/amber-non-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/solid-wood-bed/amber-non-front.webp', label: 'Front View' },
              { src: 'assets/beds/solid-wood-bed/amber-non-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/solid-wood-bed/amber-non-frame.webp', label: 'Opposite 3/4 Frame' },
              { src: 'assets/beds/solid-wood-bed/dimensions.webp', label: 'Dimensions' }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'cane-fabric-hydraulic-bed',
    name: 'Solid Wood Cane & Fabric Bed',
    category: 'Bed',
    trueColorVariants: true,
    price: 'From ₹54,999',
    basePriceNum: 54999,
    sizeOptions: [
      { id: 'king', label: 'King 6×6.5 ft', short: '6 × 6.5 ft', addPrice: 5000, dimsText: '208 × 191 × 117 cm' },
      { id: 'queen', label: 'Queen 5×6.5 ft', short: '5 × 6.5 ft', addPrice: 0, dimsText: '208 × 161 × 117 cm' }
    ],
    storageOptions: [
      { id: 'hydraulic', label: 'Hydraulic Storage', addPrice: 25000 },
      { id: 'non-storage', label: 'Non Storage', addPrice: 0 }
    ],
    quickSpecs: [
      'Handwoven Rattan Cane Panels',
      'Vertical Pleated Cushion Headboard',
      'Hydraulic Lift & Elevated Options'
    ],
    line: 'Solid wood bed blending breathable natural rattan cane inlays with vertical-pleated upholstered headboard in hydraulic or open-frame builds.',
    image: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-hero.webp',
    openImage: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-open.webp',
    stickerSrc: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
    roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'amber-beige',
        label: 'Amber Walnut • Oatmeal Beige',
        color: '#B58969',
        filter: 'none',
        image: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-hero.webp',
        openImage: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-open.webp',
        sticker: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
        roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
        gallery: [
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-hero.webp', label: 'Bedroom View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-mattress.webp', label: 'Studio 3/4 View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/dimensions.webp', label: 'Dimensions' }
        ],
        storageVariants: {
          'hydraulic': {
            image: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-hero.webp',
            openImage: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-open.webp',
            sticker: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
        roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-hyd.png',
            gallery: [
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/dimensions.webp', label: 'Dimensions' }
            ]
          },
          'non-storage': {
            image: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-non-hero.webp',
            openImage: null,
            sticker: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-non.png',
        roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-beige-non.png',
            gallery: [
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-non-hero.webp', label: 'Bedroom View' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-non-front.webp', label: 'Front View' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-non-mattress.webp', label: 'Studio 3/4 View' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-beige-non-frame.webp', label: 'Elevated Frame' },
              { src: 'assets/beds/cane-fabric-hydraulic-bed/dimensions.webp', label: 'Dimensions' }
            ]
          }
        }
      },
      {
        id: 'danish-olive',
        label: 'Danish Walnut • Olive Green',
        color: '#4F5E42',
        filter: 'none',
        image: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-hero.webp',
        openImage: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-open.webp',
        sticker: 'assets/beds/cane-fabric-hydraulic-bed/sticker-danish-olive-hyd.png',
        roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-danish-olive-hyd.png',
        gallery: [
          { src: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-hero.webp', label: 'Bedroom View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-mattress.webp', label: 'Studio 3/4 View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/danish-olive-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/dimensions.webp', label: 'Dimensions' }
        ]
      },
      {
        id: 'amber-slate',
        label: 'Amber Walnut • Slate Blue',
        color: '#4C5E74',
        filter: 'none',
        image: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-hero.webp',
        openImage: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-open.webp',
        sticker: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-blue-hyd.png',
        roomPreviewImg: 'assets/beds/cane-fabric-hydraulic-bed/sticker-amber-blue-hyd.png',
        gallery: [
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-hero.webp', label: 'Bedroom View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-front.webp', label: 'Front View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-mattress.webp', label: 'Studio 3/4 View' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-frame.webp', label: 'Opposite 3/4 Frame' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-detail.webp', label: 'Cane & Velvet Detail' },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/amber-blue-hyd-open.webp', label: 'Hydraulic Open', isOpenView: true },
          { src: 'assets/beds/cane-fabric-hydraulic-bed/dimensions.webp', label: 'Dimensions' }
        ]
      }
    ]
  },
  {
    "id": "peckham-oyster-sofa-bed",
    "name": "Peckham 3 Seater Click Clack Sofa Cum Bed",
    "variantTag": "Oyster Beige",
    "category": "Sofa",
    "trueColorVariants": true,
    "price": "₹59,999",
    "basePriceNum": 59999,
    "quickSpecs": [
      "Click-Clack Sofa Bed",
      "Hidden Storage Ottoman",
      "Woven Upholstery • Solid Wood Frame"
    ],
    "line": "3-seater click-clack sofa cum bed in Oyster Beige woven fabric with storage ottoman & quick flat-bed conversion.",
    "image": "assets/sofas/click-clack-sofa-bed/oyster-hero.webp",
    "frontImage": "assets/sofas/click-clack-sofa-bed/oyster-front.webp",
    "openImage": "assets/sofas/click-clack-sofa-bed/oyster-open.webp",
    "stickerSrc": "assets/sofas/click-clack-sofa-bed/sticker-oyster.png",
    "openLabel": "Open Sofa",
    "closeLabel": "Close Sofa",
    "hotspot": {
      "left": "52%",
      "top": "62%"
    },
    "desc": "Plush grid-tufted 3-seater click-clack sofa cum bed built with seasoned solid wood frame, smooth fold-flat sleeper backrest, and storage chaise ottoman.",
    "shades": [
      {
        "id": "oyster",
        "label": "Oyster Beige",
        "color": "#D8CFC2",
        "filter": "none",
        "image": "assets/sofas/click-clack-sofa-bed/oyster-hero.webp",
        "frontImage": "assets/sofas/click-clack-sofa-bed/oyster-front.webp",
        "openImage": "assets/sofas/click-clack-sofa-bed/oyster-open.webp",
        "sticker": "assets/sofas/click-clack-sofa-bed/sticker-oyster.png",
        "gallery": [
          {
            "src": "assets/sofas/click-clack-sofa-bed/oyster-hero.webp",
            "label": "Oyster Beige Room View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/oyster-front.webp",
            "label": "Front Studio View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/oyster-open.webp",
            "label": "Click-Clack Bed Open",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/oyster-storage.webp",
            "label": "Storage Ottoman Open",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/oyster-detail.webp",
            "label": "Weave & Stitching",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "ocean",
        "label": "Ocean Weave",
        "color": "#4F7B8E",
        "filter": "none",
        "image": "assets/sofas/click-clack-sofa-bed/ocean-hero.webp",
        "frontImage": "assets/sofas/click-clack-sofa-bed/ocean-front.webp",
        "openImage": "assets/sofas/click-clack-sofa-bed/ocean-open.webp",
        "sticker": "assets/sofas/click-clack-sofa-bed/sticker-ocean.png",
        "gallery": [
          {
            "src": "assets/sofas/click-clack-sofa-bed/ocean-hero.webp",
            "label": "Ocean Weave Room View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/ocean-front.webp",
            "label": "Front Studio View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/ocean-open.webp",
            "label": "Click-Clack Bed Open",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/ocean-storage.webp",
            "label": "Storage Ottoman Open",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/ocean-detail.webp",
            "label": "Weave & Stitching",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "granite",
        "label": "Granite Weave",
        "color": "#686663",
        "filter": "none",
        "image": "assets/sofas/click-clack-sofa-bed/granite-hero.webp",
        "frontImage": "assets/sofas/click-clack-sofa-bed/granite-front.webp",
        "openImage": "assets/sofas/click-clack-sofa-bed/granite-open.webp",
        "sticker": "assets/sofas/click-clack-sofa-bed/sticker-granite.png",
        "gallery": [
          {
            "src": "assets/sofas/click-clack-sofa-bed/granite-hero.webp",
            "label": "Granite Weave Room View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/granite-front.webp",
            "label": "Front Studio View",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/granite-open.webp",
            "label": "Click-Clack Bed Open",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/granite-storage.webp",
            "label": "Storage Ottoman Open",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/granite-detail.webp",
            "label": "Weave & Stitching",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/click-clack-sofa-bed/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      }
    ]
  },
  {
    "id": "kowloon-sectional-sofa-bed",
    "name": "Kowloon Sectional Pull Out Sofa Cum Bed with Storage",
    "variantTag": "Baltic Blue",
    "category": "Sofa",
    "trueColorVariants": true,
    "interactiveOpenStages": true,
    "price": "₹49,999",
    "basePriceNum": 49999,
    "quickSpecs": [
      "Pull-Out Double Bed",
      "Lifted Chaise Storage",
      "Baltic Blue Chenille • Arm Pockets"
    ],
    "line": "L-shape sectional pull-out sofa cum bed in Baltic Blue chenille with smooth glide bed & lifted chaise storage compartment.",
    "image": "assets/sofas/sectional-pullout-sofa/blue-hero.webp",
    "frontImage": "assets/sofas/sectional-pullout-sofa/blue-front.webp",
    "openImage": "assets/sofas/sectional-pullout-sofa/blue-pullout.webp",
    "stickerSrc": "assets/sofas/sectional-pullout-sofa/sticker-blue.png",
    "openLabel": "Open Sofa",
    "closeLabel": "Close Sofa",
    "hotspot": {
      "left": "48%",
      "top": "68%"
    },
    "desc": "Convertible sectional sofa cum bed with easy-glide pull-out bed base, gas-lifted under-chaise storage compartment, and magazine side-arm pockets.",
    "shades": [
      {
        "id": "blue",
        "label": "Baltic Blue",
        "color": "#3E5C76",
        "filter": "none",
        "image": "assets/sofas/sectional-pullout-sofa/blue-hero.webp",
        "frontImage": "assets/sofas/sectional-pullout-sofa/blue-front.webp",
        "openImage": "assets/sofas/sectional-pullout-sofa/blue-pullout.webp",
        "chaiseImage": "assets/sofas/sectional-pullout-sofa/blue-chaise.webp",
        "sidePulloutImage": "assets/sofas/sectional-pullout-sofa/blue-side-pullout.webp",
        "sticker": "assets/sofas/sectional-pullout-sofa/sticker-blue.png",
        "openStages": [
          {
            "id": "closed",
            "label": "Closed Sofa",
            "src": "assets/sofas/sectional-pullout-sofa/blue-front.webp",
            "caption": "Compact 3-seater L-shape sectional with side arm pocket"
          },
          {
            "id": "pullout",
            "label": "Pull-Out Bed",
            "src": "assets/sofas/sectional-pullout-sofa/blue-pullout.webp",
            "caption": "Glide-out trundle base converts smoothly into a full double bed"
          },
          {
            "id": "chaise",
            "label": "Lifted Chaise Storage",
            "src": "assets/sofas/sectional-pullout-sofa/blue-chaise.webp",
            "caption": "Gas-assisted chaise lifts cleanly to reveal deep blanket & pillow storage"
          }
        ],
        "gallery": [
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-hero.webp",
            "label": "Baltic Blue Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-front.webp",
            "label": "Closed Sectional",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-pullout.webp",
            "label": "Pull-Out Bed Extended",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-chaise.webp",
            "label": "Lifted Chaise Storage",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-side-pullout.webp",
            "label": "Pull-Out Opposite Angle",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/blue-detail.webp",
            "label": "Side Pocket & Chenille",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "grey",
        "label": "Urban Grey",
        "color": "#6A6E73",
        "filter": "none",
        "image": "assets/sofas/sectional-pullout-sofa/grey-hero.webp",
        "frontImage": "assets/sofas/sectional-pullout-sofa/grey-front.webp",
        "openImage": "assets/sofas/sectional-pullout-sofa/grey-pullout.webp",
        "chaiseImage": "assets/sofas/sectional-pullout-sofa/grey-chaise.webp",
        "sidePulloutImage": "assets/sofas/sectional-pullout-sofa/grey-side-pullout.webp",
        "sticker": "assets/sofas/sectional-pullout-sofa/sticker-grey.png",
        "openStages": [
          {
            "id": "closed",
            "label": "Closed Sofa",
            "src": "assets/sofas/sectional-pullout-sofa/grey-front.webp",
            "caption": "Compact 3-seater L-shape sectional with side arm pocket"
          },
          {
            "id": "pullout",
            "label": "Pull-Out Bed",
            "src": "assets/sofas/sectional-pullout-sofa/grey-pullout.webp",
            "caption": "Glide-out trundle base converts smoothly into a full double bed"
          },
          {
            "id": "chaise",
            "label": "Lifted Chaise Storage",
            "src": "assets/sofas/sectional-pullout-sofa/grey-chaise.webp",
            "caption": "Gas-assisted chaise lifts cleanly to reveal deep blanket & pillow storage"
          }
        ],
        "gallery": [
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-hero.webp",
            "label": "Urban Grey Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-front.webp",
            "label": "Closed Sectional",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-pullout.webp",
            "label": "Pull-Out Bed Extended",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-chaise.webp",
            "label": "Lifted Chaise Storage",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-side-pullout.webp",
            "label": "Pull-Out Opposite Angle",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/grey-detail.webp",
            "label": "Side Pocket & Chenille",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "brown",
        "label": "Daschund Brown",
        "color": "#6F4B37",
        "filter": "none",
        "image": "assets/sofas/sectional-pullout-sofa/brown-hero.webp",
        "frontImage": "assets/sofas/sectional-pullout-sofa/brown-front.webp",
        "openImage": "assets/sofas/sectional-pullout-sofa/brown-pullout.webp",
        "chaiseImage": "assets/sofas/sectional-pullout-sofa/brown-chaise.webp",
        "sidePulloutImage": "assets/sofas/sectional-pullout-sofa/brown-side-pullout.webp",
        "sticker": "assets/sofas/sectional-pullout-sofa/sticker-brown.png",
        "openStages": [
          {
            "id": "closed",
            "label": "Closed Sofa",
            "src": "assets/sofas/sectional-pullout-sofa/brown-front.webp",
            "caption": "Compact 3-seater L-shape sectional with side arm pocket"
          },
          {
            "id": "pullout",
            "label": "Pull-Out Bed",
            "src": "assets/sofas/sectional-pullout-sofa/brown-pullout.webp",
            "caption": "Glide-out trundle base converts smoothly into a full double bed"
          },
          {
            "id": "chaise",
            "label": "Lifted Chaise Storage",
            "src": "assets/sofas/sectional-pullout-sofa/brown-chaise.webp",
            "caption": "Gas-assisted chaise lifts cleanly to reveal deep blanket & pillow storage"
          }
        ],
        "gallery": [
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-hero.webp",
            "label": "Daschund Brown Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-front.webp",
            "label": "Closed Sectional",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-pullout.webp",
            "label": "Pull-Out Bed Extended",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-chaise.webp",
            "label": "Lifted Chaise Storage",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-side-pullout.webp",
            "label": "Pull-Out Opposite Angle",
            "isOpenView": true
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/brown-detail.webp",
            "label": "Side Pocket & Chenille",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/sectional-pullout-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      }
    ]
  },
  {
    "id": "taran-teak-sofa",
    "name": "Taran Teak Wood Sofa",
    "variantTag": "Deep Olive Velvet",
    "category": "Sofa",
    "trueColorVariants": true,
    "woodMaskVariants": true,
    "hasVideoTab": true,
    "price": "₹64,999",
    "basePriceNum": 64999,
    "quickSpecs": [
      "Seasoned Solid Teak",
      "Woven Cane & Brass Ferrules",
      "Showcase Video + Custom Polish"
    ],
    "line": "Handcrafted solid teak wood 3-seater sofa featuring woven rattan cane arms, brushed brass leg caps & rich velvet or woven cushions.",
    "image": "assets/sofas/teak-wood-sofa/olive-hero.webp",
    "frontImage": "assets/sofas/teak-wood-sofa/olive-front.webp",
    "stickerSrc": "assets/sofas/teak-wood-sofa/sticker-olive.png",
    "videoSrc": "assets/sofas/teak-wood-sofa/olive-showcase.mp4",
    "desc": "Solid seasoned teak wood frame with spindle cane-webbed armrests, brass ferrule leg tips, real Wood Polish customization, showcase video, and interactive View in Your Room.",
    "woodFinishes": [
      {
        "id": "sienna-teak",
        "label": "Sienna Teak",
        "color": "#8E5734",
        "filter": "none",
        "factor": [
          0.56,
          0.34,
          0.2,
          1
        ]
      },
      {
        "id": "natural-teak",
        "label": "Honey Teak",
        "color": "#C68E53",
        "filter": "sepia(0.32) saturate(1.22) brightness(1.22)",
        "factor": [
          0.78,
          0.56,
          0.32,
          1
        ]
      },
      {
        "id": "walnut",
        "label": "Warm Walnut",
        "color": "#5D3A24",
        "filter": "brightness(0.84) contrast(1.12) saturate(1.06)",
        "factor": [
          0.38,
          0.23,
          0.14,
          1
        ]
      },
      {
        "id": "espresso",
        "label": "Dark Espresso",
        "color": "#3E261B",
        "filter": "brightness(0.68) contrast(1.22) saturate(0.85)",
        "factor": [
          0.24,
          0.15,
          0.11,
          1
        ]
      }
    ],
    "shades": [
      {
        "id": "olive",
        "label": "Deep Olive Velvet",
        "color": "#566144",
        "filter": "none",
        "image": "assets/sofas/teak-wood-sofa/olive-hero.webp",
        "frontImage": "assets/sofas/teak-wood-sofa/olive-front.webp",
        "woodMask": "assets/sofas/teak-wood-sofa/olive-woodmask.png",
        "maskW": 1000,
        "maskH": 1000,
        "sticker": "assets/sofas/teak-wood-sofa/sticker-olive.png",
        "glb": "assets/sofas/teak-wood-sofa/olive-model.glb",
        "gallery": [
          {
            "src": "assets/sofas/teak-wood-sofa/olive-hero.webp",
            "label": "Deep Olive Velvet Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/olive-front.webp",
            "label": "Front Studio (Wood Polish Live)",
            "isOpenView": false,
            "supportsWoodMask": true
          },
          {
            "src": "assets/sofas/teak-wood-sofa/olive-angle.webp",
            "label": "3/4 Studio Angle",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/olive-cane.webp",
            "label": "Teak Slat & Cane Webbing",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/olive-fabric.webp",
            "label": "Deep Olive Velvet Texture",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ],
        "videoSrc": "assets/sofas/teak-wood-sofa/olive-showcase.mp4"
      },
      {
        "id": "herringbone",
        "label": "Natural Herringbone",
        "color": "#C6BBA9",
        "filter": "none",
        "image": "assets/sofas/teak-wood-sofa/herringbone-hero.webp",
        "frontImage": "assets/sofas/teak-wood-sofa/herringbone-front.webp",
        "woodMask": "assets/sofas/teak-wood-sofa/herringbone-woodmask.png",
        "maskW": 1000,
        "maskH": 1000,
        "sticker": "assets/sofas/teak-wood-sofa/sticker-herringbone.png",
        "glb": "assets/sofas/teak-wood-sofa/herringbone-model.glb",
        "gallery": [
          {
            "src": "assets/sofas/teak-wood-sofa/herringbone-hero.webp",
            "label": "Natural Herringbone Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/herringbone-front.webp",
            "label": "Front Studio (Wood Polish Live)",
            "isOpenView": false,
            "supportsWoodMask": true
          },
          {
            "src": "assets/sofas/teak-wood-sofa/herringbone-angle.webp",
            "label": "3/4 Studio Angle",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/herringbone-cane.webp",
            "label": "Teak Slat & Cane Webbing",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/herringbone-fabric.webp",
            "label": "Natural Herringbone Texture",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "ikat",
        "label": "Sunset Ikat Stripes",
        "color": "#B86B43",
        "filter": "none",
        "image": "assets/sofas/teak-wood-sofa/ikat-hero.webp",
        "frontImage": "assets/sofas/teak-wood-sofa/ikat-front.webp",
        "woodMask": "assets/sofas/teak-wood-sofa/ikat-woodmask.png",
        "maskW": 1000,
        "maskH": 1000,
        "sticker": "assets/sofas/teak-wood-sofa/sticker-ikat.png",
        "glb": "assets/sofas/teak-wood-sofa/ikat-model.glb",
        "gallery": [
          {
            "src": "assets/sofas/teak-wood-sofa/ikat-hero.webp",
            "label": "Sunset Ikat Stripes Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/ikat-front.webp",
            "label": "Front Studio (Wood Polish Live)",
            "isOpenView": false,
            "supportsWoodMask": true
          },
          {
            "src": "assets/sofas/teak-wood-sofa/ikat-angle.webp",
            "label": "3/4 Studio Angle",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/ikat-cane.webp",
            "label": "Teak Slat & Cane Webbing",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/ikat-fabric.webp",
            "label": "Sunset Ikat Stripes Texture",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ]
      },
      {
        "id": "truffle",
        "label": "Truffle Beige Velvet",
        "color": "#B59E88",
        "filter": "none",
        "image": "assets/sofas/teak-wood-sofa/truffle-hero.webp",
        "frontImage": "assets/sofas/teak-wood-sofa/truffle-front.webp",
        "woodMask": "assets/sofas/teak-wood-sofa/truffle-woodmask.png",
        "maskW": 1000,
        "maskH": 1000,
        "sticker": "assets/sofas/teak-wood-sofa/sticker-truffle.png",
        "glb": "assets/sofas/teak-wood-sofa/truffle-model.glb",
        "gallery": [
          {
            "src": "assets/sofas/teak-wood-sofa/truffle-hero.webp",
            "label": "Truffle Beige Velvet Living Room",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/truffle-front.webp",
            "label": "Front Studio (Wood Polish Live)",
            "isOpenView": false,
            "supportsWoodMask": true
          },
          {
            "src": "assets/sofas/teak-wood-sofa/truffle-angle.webp",
            "label": "3/4 Studio Angle",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/truffle-cane.webp",
            "label": "Teak Slat & Cane Webbing",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/truffle-fabric.webp",
            "label": "Truffle Beige Velvet Texture",
            "isOpenView": false
          },
          {
            "src": "assets/sofas/teak-wood-sofa/dimensions.webp",
            "label": "Dimensions Guide",
            "isOpenView": false
          }
        ],
        "videoSrc": "assets/sofas/teak-wood-sofa/truffle-showcase.mp4"
      }
    ]
  },
  {
    id: 'royal-box-bed',
    name: 'Royal Tufted Box Bed',
    category: 'Bed',
    trueColorVariants: true,
    price: 'From ₹42,000',
    basePriceNum: 42000,
    sizeOptions: [
      { id: 'king', label: 'King 6×6.5 ft', short: '6 × 6.5 ft', addPrice: 4000, dimsText: '78 × 72 × 42 in' },
      { id: 'queen', label: 'Queen 5×6.5 ft', short: '5 × 6.5 ft', addPrice: 0, dimsText: '78 × 60 × 42 in' }
    ],
    storageOptions: [
      { id: 'box', label: 'Box Storage', addPrice: 0 },
      { id: 'hydraulic', label: 'Hydraulic Storage', addPrice: 4500 }
    ],
    quickSpecs: [
      'Glossy Sagwan Finish',
      'Diamond-Tufted Cushioned Headboard',
      'V-Inlay Footboard & Under-Bed Box Storage'
    ],
    line: 'Our workshop special glossy dark-wood box bed with white diamond-tufted headboard & spacious storage.',
    image: 'assets/beds/royal-tufted-bed/closed.webp',
    openImage: 'assets/beds/royal-tufted-bed/open.webp',
    stickerSrc: 'assets/beds/royal-tufted-bed/sticker-closed.png',
    roomPreviewImg: 'assets/beds/royal-tufted-bed/sticker-closed.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'gloss-brown',
        label: 'Glossy Espresso & Cream Tuft',
        color: '#4A3123',
        filter: 'none',
        image: 'assets/beds/royal-tufted-bed/closed.webp',
        openImage: 'assets/beds/royal-tufted-bed/open.webp',
        sticker: 'assets/beds/royal-tufted-bed/sticker-closed.png',
        roomPreviewImg: 'assets/beds/royal-tufted-bed/sticker-closed.png',
        gallery: [
          { src: 'assets/beds/royal-tufted-bed/closed.webp', label: 'Closed Bed View' },
          { src: 'assets/beds/royal-tufted-bed/open.webp', label: 'Box Storage Open', isOpenView: true }
        ]
      }
    ]
  },
{
    id: 'study-desk',
    name: 'Home Study Table',
    category: 'Table & Storage',
    price: 'From ₹24,000',
    line: 'Clean wooden writing table with 3 smooth drawers and matching chair.',
    stickerSrc: 'assets/study-desk-sticker.png',
    image: 'data:image/jpeg;base64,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',
    shades: [
      { id: 'walnut', label: 'Walnut Brown', color: '#5E3F2E', filter: 'none' },
      { id: 'teak', label: 'Golden Teak', color: '#A37043', filter: 'brightness(1.12) saturate(1.14)' },
      { id: 'espresso', label: 'Dark Espresso', color: '#2F2520', filter: 'brightness(0.75) contrast(1.12)' }
    ]
  },
{
    id: 'wooden-cabinet',
    name: 'Designer Sideboard',
    category: 'Table & Storage',
    price: 'From ₹38,000',
    line: 'Trendy wooden storage cabinet for living room TV unit or dining hall.',
    stickerSrc: 'assets/wooden-cabinet-sticker.png',
    image: 'data:image/jpeg;base64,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',
    shades: [
      { id: 'teak', label: 'Natural Teak', color: '#9E663A', filter: 'none' },
      { id: 'smoke', label: 'Smoked Wood', color: '#765B46', filter: 'brightness(0.9) saturate(0.78)' },
      { id: 'dark', label: 'Dark Polish', color: '#3E2A1F', filter: 'brightness(0.78) contrast(1.1)' }
    ]
  },
  {
    id: 'louvered-mirror-dressing',
    name: '2-Door Mirror & Glass Dressing Table',
    category: 'Dressing Table',
    trueColorVariants: true,
    price: '₹26,999',
    basePriceNum: 26999,
    quickSpecs: [
      '70 × 30 × 17 in • Seasoned Sheesham Wood',
      'Full-Length Mirror + Slatted Frosted Glass Door',
      '4 Internal Shelves & 3 Smooth Drawers'
    ],
    line: 'Solid Sheesham wood 2-door dressing table featuring a full-length mirror door, slatted frosted glass storage cabinet & 3 spacious bottom drawers.',
    image: 'assets/dressing-tables/louvered-mirror-dressing/honey-hero-4x3.webp',
    openImage: 'assets/dressing-tables/louvered-mirror-dressing/honey-open-4x3.webp',
    stickerSrc: 'assets/dressing-tables/louvered-mirror-dressing/sticker-honey.png',
    openSticker: 'assets/dressing-tables/louvered-mirror-dressing/sticker-honey-open.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'honey',
        label: 'Honey Finish',
        color: '#A96838',
        priceNum: 26999,
        filter: 'none',
        image: 'assets/dressing-tables/louvered-mirror-dressing/honey-hero-4x3.webp',
        openImage: 'assets/dressing-tables/louvered-mirror-dressing/honey-open-4x3.webp',
        sticker: 'assets/dressing-tables/louvered-mirror-dressing/sticker-honey.png',
        openSticker: 'assets/dressing-tables/louvered-mirror-dressing/sticker-honey-open.png',
        gallery: [
          { src: 'assets/dressing-tables/louvered-mirror-dressing/honey-hero-4x3.webp', label: 'Bedroom View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/honey-front.webp', label: 'Front View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/honey-side-right.webp', label: '3/4 Studio View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/honey-open-4x3.webp', label: 'Doors & Drawers Open', isOpenView: true },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/honey-dimensions.webp', label: 'Dimensions' }
        ]
      },
      {
        id: 'walnut',
        label: 'Walnut Finish',
        color: '#4C3022',
        priceNum: 26999,
        filter: 'none',
        image: 'assets/dressing-tables/louvered-mirror-dressing/walnut-hero-4x3.webp',
        openImage: 'assets/dressing-tables/louvered-mirror-dressing/walnut-open-4x3.webp',
        sticker: 'assets/dressing-tables/louvered-mirror-dressing/sticker-walnut.png',
        openSticker: 'assets/dressing-tables/louvered-mirror-dressing/sticker-walnut-open.png',
        gallery: [
          { src: 'assets/dressing-tables/louvered-mirror-dressing/walnut-hero-4x3.webp', label: 'Bedroom View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/walnut-front.webp', label: 'Front View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/walnut-side-right.webp', label: '3/4 Studio View' },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/walnut-open-4x3.webp', label: 'Doors & Drawers Open', isOpenView: true },
          { src: 'assets/dressing-tables/louvered-mirror-dressing/walnut-dimensions.webp', label: 'Dimensions' }
        ]
      }
    ]
  },
  {
    id: 'carved-cabinet-dressing',
    name: 'Carved Mirror-Cabinet Dressing Table',
    category: 'Dressing Table',
    trueColorVariants: true,
    price: 'From ₹25,999',
    basePriceNum: 25999,
    quickSpecs: [
      '72 × 30 × 17 in • Hand-Carved Solid Wood',
      'Full Mirror + 3 Cabinet Doors & 3 Drawers',
      'Honey & Walnut Finishes'
    ],
    line: 'Handcrafted solid wood vanity featuring basketweave carved doors, tall full-length mirror, 3 side storage cabinets & 3 smooth-pull drawers.',
    image: 'assets/dressing-tables/carved-cabinet-dressing/honey-hero-4x3.webp',
    openImage: 'assets/dressing-tables/carved-cabinet-dressing/honey-open-4x3.webp',
    stickerSrc: 'assets/dressing-tables/carved-cabinet-dressing/sticker-honey.png',
    openSticker: 'assets/dressing-tables/carved-cabinet-dressing/sticker-honey-open.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'honey',
        label: 'Honey Finish',
        color: '#B06B3A',
        priceNum: 25999,
        filter: 'none',
        image: 'assets/dressing-tables/carved-cabinet-dressing/honey-hero-4x3.webp',
        openImage: 'assets/dressing-tables/carved-cabinet-dressing/honey-open-4x3.webp',
        sticker: 'assets/dressing-tables/carved-cabinet-dressing/sticker-honey.png',
        openSticker: 'assets/dressing-tables/carved-cabinet-dressing/sticker-honey-open.png',
        gallery: [
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-hero-4x3.webp', label: 'Bedroom View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-front.webp', label: 'Front View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-side-right.webp', label: '3/4 Studio View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-open-4x3.webp', label: 'Doors & Drawers Open', isOpenView: true },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-back.webp', label: 'Back Panel Finish' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/honey-dimensions.webp', label: 'Dimensions' }
        ]
      },
      {
        id: 'walnut',
        label: 'Walnut Finish',
        color: '#462C20',
        priceNum: 26999,
        filter: 'none',
        image: 'assets/dressing-tables/carved-cabinet-dressing/walnut-hero-4x3.webp',
        openImage: 'assets/dressing-tables/carved-cabinet-dressing/walnut-open-4x3.webp',
        sticker: 'assets/dressing-tables/carved-cabinet-dressing/sticker-walnut.png',
        openSticker: 'assets/dressing-tables/carved-cabinet-dressing/sticker-walnut-open.png',
        gallery: [
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-hero-4x3.webp', label: 'Bedroom View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-front.webp', label: 'Front View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-side-right.webp', label: '3/4 Studio View' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-open-4x3.webp', label: 'Doors & Drawers Open', isOpenView: true },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-back.webp', label: 'Back Panel Finish' },
          { src: 'assets/dressing-tables/carved-cabinet-dressing/walnut-dimensions.webp', label: 'Dimensions' }
        ]
      }
    ]
  },
{
    id: 'temple-shubh-labh-mandir',
    name: 'Shubh-Labh LED Glass Mandir',
    category: 'Temple',
    trueColorVariants: true,
    price: '₹28,499',
    basePriceNum: 28499,
    quickSpecs: [
      'Natural Teak Grain • Tough Glass Doors',
      'Backlit Om Panel & Warm Spotlights',
      'Bhog Tray, 2 Drawers & 2-Door Cabinet'
    ],
    line: 'Freestanding tall pooja mandir with Shubh-Labh cornice detail, backlit Om centerpiece, toughened glass doors, sliding bhog tray & spacious cabinet storage.',
    image: 'assets/temples/shubh-labh-led-mandir/hero-4x3.webp',
    openImage: 'assets/temples/shubh-labh-led-mandir/open-storage-4x3.webp',
    stickerSrc: 'assets/temples/shubh-labh-led-mandir/sticker-front.png',
    openLabel: 'Open Storage',
    closeLabel: 'Close Storage',
    shades: [
      {
        id: 'natural-teak-oak',
        label: 'Natural Teak Oak',
        color: '#C2A483',
        filter: 'none',
        image: 'assets/temples/shubh-labh-led-mandir/hero-4x3.webp',
        openImage: 'assets/temples/shubh-labh-led-mandir/open-storage-4x3.webp',
        sticker: 'assets/temples/shubh-labh-led-mandir/sticker-front.png',
        gallery: [
          { src: 'assets/temples/shubh-labh-led-mandir/hero-4x3.webp', label: 'Living Room Showcase' },
          { src: 'assets/temples/shubh-labh-led-mandir/front.webp', label: 'Closed Front View' },
          { src: 'assets/temples/shubh-labh-led-mandir/side-34.webp', label: '3/4 Perspective' },
          { src: 'assets/temples/shubh-labh-led-mandir/half-open.webp', label: 'Glass Doors Ajar' },
          { src: 'assets/temples/shubh-labh-led-mandir/open-doors.webp', label: 'Doors Full Open' },
          { src: 'assets/temples/shubh-labh-led-mandir/open-drawers.webp', label: 'Bhog Tray & Drawers' },
          { src: 'assets/temples/shubh-labh-led-mandir/open-storage-4x3.webp', label: 'Full Open Storage', isOpenView: true }
        ]
      }
    ]
  },
  {
    id: 'temple-walnut-cabinet-mandir',
    name: 'Walnut Ambient LED Cabinet Mandir',
    category: 'Temple',
    trueColorVariants: true,
    price: '₹15,990',
    basePriceNum: 15990,
    quickSpecs: [
      '60 × 35.5 × 144.5 cm • Ambient Om LED',
      'Frosted Bell-Inlay Doors',
      'Drawer & 2-Door Bottom Cabinet'
    ],
    line: 'Rich walnut-finish pooja cabinet featuring laser-cut brass bell frost panels, warm backlit Om mandir interior, smooth bhog drawer & raised metal legs.',
    image: 'assets/temples/walnut-cabinet-mandir/closed-4x3.webp',
    openImage: 'assets/temples/walnut-cabinet-mandir/open-4x3.webp',
    stickerSrc: 'assets/temples/walnut-cabinet-mandir/sticker-walnut.png',
    openSticker: 'assets/temples/walnut-cabinet-mandir/sticker-walnut-open.png',
    openLabel: 'Open Doors',
    closeLabel: 'Close Doors',
    shades: [
      {
        id: 'walnut-finish',
        label: 'Walnut Finish',
        color: '#5B3826',
        filter: 'none',
        image: 'assets/temples/walnut-cabinet-mandir/closed-4x3.webp',
        openImage: 'assets/temples/walnut-cabinet-mandir/open-4x3.webp',
        sticker: 'assets/temples/walnut-cabinet-mandir/sticker-walnut.png',
        openSticker: 'assets/temples/walnut-cabinet-mandir/sticker-walnut-open.png',
        gallery: [
          { src: 'assets/temples/walnut-cabinet-mandir/closed-4x3.webp', label: 'Closed Doors in Room' },
          { src: 'assets/temples/walnut-cabinet-mandir/closed-34.webp', label: 'Studio 3/4 Closed' },
          { src: 'assets/temples/walnut-cabinet-mandir/open-4x3.webp', label: 'Open Doors Front', isOpenView: true },
          { src: 'assets/temples/walnut-cabinet-mandir/open-room.webp', label: 'Decorated Open View' }
        ]
      },
      {
        id: 'pearl-white',
        label: 'Pearl White',
        color: '#EAE9E4',
        filter: 'none',
        image: 'assets/temples/pearl-white-mandir/closed-4x3.webp',
        openImage: 'assets/temples/pearl-white-mandir/open-4x3.webp',
        sticker: 'assets/temples/pearl-white-mandir/sticker-white.png',
        openSticker: 'assets/temples/pearl-white-mandir/sticker-white-open.png',
        gallery: [
          { src: 'assets/temples/pearl-white-mandir/closed-4x3.webp', label: 'Closed Doors in Room' },
          { src: 'assets/temples/pearl-white-mandir/closed-front.webp', label: 'Closed Front View' },
          { src: 'assets/temples/pearl-white-mandir/open-4x3.webp', label: 'Open Doors Front', isOpenView: true },
          { src: 'assets/temples/pearl-white-mandir/open-right-34.webp', label: 'Open 3/4 Right' },
          { src: 'assets/temples/pearl-white-mandir/open-left-34.webp', label: 'Open 3/4 Left' },
          { src: 'assets/temples/pearl-white-mandir/open-room.webp', label: 'Decorated Open View' }
        ]
      }
    ]
  },
  {
    id: 'temple-pearl-white-mandir',
    name: 'Pearl White Ambient LED Mandir',
    category: 'Temple',
    trueColorVariants: true,
    price: '₹15,990',
    basePriceNum: 15990,
    quickSpecs: [
      '60 × 35.5 × 144.5 cm • Ambient Om LED',
      'Frosted Bell-Inlay Doors',
      'Drawer & 2-Door Bottom Cabinet'
    ],
    line: 'Serene pearl-white pooja mandir cabinet with carved bell-motif shutters, warm amber backlit Om wall panel, jali toran arch & raised metal legs.',
    image: 'assets/temples/pearl-white-mandir/closed-4x3.webp',
    openImage: 'assets/temples/pearl-white-mandir/open-4x3.webp',
    stickerSrc: 'assets/temples/pearl-white-mandir/sticker-white.png',
    openSticker: 'assets/temples/pearl-white-mandir/sticker-white-open.png',
    openLabel: 'Open Doors',
    closeLabel: 'Close Doors',
    shades: [
      {
        id: 'pearl-white',
        label: 'Pearl White',
        color: '#EAE9E4',
        filter: 'none',
        image: 'assets/temples/pearl-white-mandir/closed-4x3.webp',
        openImage: 'assets/temples/pearl-white-mandir/open-4x3.webp',
        sticker: 'assets/temples/pearl-white-mandir/sticker-white.png',
        openSticker: 'assets/temples/pearl-white-mandir/sticker-white-open.png',
        gallery: [
          { src: 'assets/temples/pearl-white-mandir/closed-4x3.webp', label: 'Closed Doors in Room' },
          { src: 'assets/temples/pearl-white-mandir/closed-front.webp', label: 'Closed Front View' },
          { src: 'assets/temples/pearl-white-mandir/open-4x3.webp', label: 'Open Doors Front', isOpenView: true },
          { src: 'assets/temples/pearl-white-mandir/open-right-34.webp', label: 'Open 3/4 Right' },
          { src: 'assets/temples/pearl-white-mandir/open-left-34.webp', label: 'Open 3/4 Left' },
          { src: 'assets/temples/pearl-white-mandir/open-room.webp', label: 'Decorated Open View' }
        ]
      },
      {
        id: 'walnut-finish',
        label: 'Walnut Finish',
        color: '#5B3826',
        filter: 'none',
        image: 'assets/temples/walnut-cabinet-mandir/closed-4x3.webp',
        openImage: 'assets/temples/walnut-cabinet-mandir/open-4x3.webp',
        sticker: 'assets/temples/walnut-cabinet-mandir/sticker-walnut.png',
        openSticker: 'assets/temples/walnut-cabinet-mandir/sticker-walnut-open.png',
        gallery: [
          { src: 'assets/temples/walnut-cabinet-mandir/closed-4x3.webp', label: 'Closed Doors in Room' },
          { src: 'assets/temples/walnut-cabinet-mandir/closed-34.webp', label: 'Studio 3/4 Closed' },
          { src: 'assets/temples/walnut-cabinet-mandir/open-4x3.webp', label: 'Open Doors Front', isOpenView: true },
          { src: 'assets/temples/walnut-cabinet-mandir/open-room.webp', label: 'Decorated Open View' }
        ]
      }
    ]
  }
];

const ROOM_SIZES = [
  { id: '10x10', label: '10 × 10 ft', sub: 'Small Room', w: 10, h: 10 },
  { id: '12x12', label: '12 × 12 ft', sub: 'Standard', w: 12, h: 12 },
  { id: '15x12', label: '15 × 12 ft', sub: 'Large Hall', w: 15, h: 12 }
];

const FIT_ITEMS = [
  { id: 'king-bed', label: 'King Bed', type: 'bed', w: 6, h: 6.5 },
  { id: 'queen-bed', label: 'Queen Bed', type: 'bed', w: 5.5, h: 6.5 },
  { id: 'dressing-table', label: 'Dressing Table', type: 'dressing', w: 3, h: 2 },
  { id: 'wardrobe-3', label: '3-Door Wardrobe', type: 'wardrobe', w: 4.5, h: 2 },
  { id: 'side-table', label: 'Side Table', type: 'side-table', w: 1.5, h: 1.5 },
  { id: 'sofa-3', label: '3-Seater Sofa', type: 'sofa', w: 7, h: 3 },
  { id: 'coffee-table', label: 'Coffee Table', type: 'coffee-table', w: 3.5, h: 2 }
];

const CATEGORIES = ['All', 'Bed', 'Sofa', 'Dressing Table', 'Temple', 'Table & Storage'];
const SHOW_EDIT_NUMBERS = false;
