import type { GalleryItem, Product, Settings } from './types';
/** Shown only while Supabase is not connected, so a demo is never empty. */
export const SAMPLE_SETTINGS: Settings = {
 "whatsapp_number": "917837716100",
 "accepting_orders": true,
 "booked_until": "2026-12-14",
 "lead_days": 2,
 "delivery_fee": 100,
 "open_hour": 10,
 "close_hour": 19,
 "notice": "Its our Birthday Month"
};
export const SAMPLE_PRODUCTS: Product[] = [
 {
  "id": "a983940b-ba31-4762-b0b5-c65c55c202f3",
  "slug": "red-rose-engagement-cake",
  "name": "Red Rose Engagement Cake",
  "description": "Two white tiers with gold-edged layers, fresh red roses and your initials in gold. Made for engagements and anniversaries.",
  "ingredients": "Flour, sugar, butter, fresh cream, milk, vanilla. Fresh flowers are for decoration only. Contains wheat and milk.",
  "category": "cakes",
  "images": [
   "/photos/red-rose-tier.webp",
   "/photos/red-rose-detail.webp"
  ],
  "sizes": [
   {
    "label": "2 kg",
    "price": 4200
   },
   {
    "label": "3 kg",
    "price": 6000
   },
   {
    "label": "4 kg",
    "price": 7800
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Red velvet",
   "Butterscotch"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 10
 },
 {
  "id": "4871a8e4-b5d6-4455-a54a-472a1bf78879",
  "slug": "ivory-bloom-cake",
  "name": "Ivory Bloom Cake",
  "description": "A single oversized ivory flower wrapped around a smooth white cake, finished with gold candles.",
  "ingredients": "Flour, sugar, butter, fresh cream, white chocolate, milk. Contains wheat and milk.",
  "category": "cakes",
  "images": [
   "/photos/ivory-bloom.webp",
   "/photos/ivory-bloom-2.webp"
  ],
  "sizes": [
   {
    "label": "1 kg",
    "price": 2200
   },
   {
    "label": "1.5 kg",
    "price": 3000
   },
   {
    "label": "2 kg",
    "price": 3800
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Pineapple",
   "Butterscotch"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 20
 },
 {
  "id": "dcc83df0-b6cc-42b7-8e48-c9c0e2c7b765",
  "slug": "white-roses-cake",
  "name": "White Roses Cake",
  "description": "A full cloud of handmade white roses with slim twisted candles. Simple, soft and made to be looked at.",
  "ingredients": "Flour, sugar, butter, fresh cream, milk, vanilla. Contains wheat and milk.",
  "category": "cakes",
  "images": [
   "/photos/white-roses.webp",
   "/photos/white-roses-detail.webp"
  ],
  "sizes": [
   {
    "label": "1 kg",
    "price": 2400
   },
   {
    "label": "1.5 kg",
    "price": 3300
   },
   {
    "label": "2 kg",
    "price": 4200
   }
  ],
  "flavours": [
   "Vanilla",
   "Rose",
   "Chocolate truffle"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 30
 },
 {
  "id": "acb16ec6-610d-435b-9288-d4914479511d",
  "slug": "royal-gown-wedding-cake",
  "name": "Royal Gown Wedding Cake",
  "description": "A bride in a red gown sculpted down two white tiers, with gold butterflies and white flowers.",
  "ingredients": "Flour, sugar, butter, fresh cream, fondant, milk. Contains wheat and milk.",
  "category": "special",
  "images": [
   "/photos/royal-gown.webp",
   "/photos/royal-gown-detail.webp"
  ],
  "sizes": [
   {
    "label": "3 kg",
    "price": 7500
   },
   {
    "label": "4 kg",
    "price": 9500
   },
   {
    "label": "5 kg",
    "price": 11500
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Red velvet"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 40
 },
 {
  "id": "232a5046-6cff-4a9b-9478-cce82e3dd5b7",
  "slug": "vintage-wedding-cake",
  "name": "Vintage Wedding Cake",
  "description": "Three tiers of piped swags and borders, in the old-fashioned style. A showpiece for the big day.",
  "ingredients": "Flour, sugar, butter, buttercream, milk, vanilla. Contains wheat and milk.",
  "category": "special",
  "images": [
   "/photos/vintage-wedding.webp"
  ],
  "sizes": [
   {
    "label": "4 kg",
    "price": 9000
   },
   {
    "label": "6 kg",
    "price": 13000
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Butterscotch"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 50
 },
 {
  "id": "7a1f74f2-7815-4a54-a7d8-0c2d37ddf6f2",
  "slug": "first-birthday-cake",
  "name": "Little Bear First Birthday Cake",
  "description": "A teddy, a party hat and bunting on a white cake, with the name and age of your little one.",
  "ingredients": "Flour, sugar, butter, fresh cream, fondant, milk. Contains wheat and milk.",
  "category": "cakes",
  "images": [
   "/photos/first-birthday.webp",
   "/photos/first-birthday-detail.webp"
  ],
  "sizes": [
   {
    "label": "1.5 kg",
    "price": 3400
   },
   {
    "label": "2 kg",
    "price": 4200
   },
   {
    "label": "3 kg",
    "price": 5800
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Pineapple"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 60
 },
 {
  "id": "5dd19ceb-0051-4b4e-9f1e-96cbcb8e60bc",
  "slug": "character-birthday-cake",
  "name": "Character Birthday Cake",
  "description": "Their favourite character with a bow, hearts and their name. Tell us who it should be in the instructions.",
  "ingredients": "Flour, sugar, butter, fresh cream, fondant, milk. Contains wheat and milk.",
  "category": "cakes",
  "images": [
   "/photos/character-birthday.webp"
  ],
  "sizes": [
   {
    "label": "1 kg",
    "price": 2600
   },
   {
    "label": "1.5 kg",
    "price": 3500
   },
   {
    "label": "2 kg",
    "price": 4300
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate truffle",
   "Strawberry"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 70
 },
 {
  "id": "073dcd25-86db-48da-b37b-cef7aa8e43fe",
  "slug": "favour-hamper",
  "name": "Birthday Favour Hamper",
  "description": "Return gifts packed in a basket: panjeri, Teekha Meetha Mix, cranberry granola, wholewheat shakkar cake and a rose and cranberry chocolate bar.",
  "ingredients": "Contains wheat, milk and nuts. Ask us for the full list.",
  "category": "special",
  "images": [
   "/photos/favour-hampers.webp",
   "/photos/favour-box.webp"
  ],
  "sizes": [
   {
    "label": "Pack of 10",
    "price": 8500
   },
   {
    "label": "Pack of 25",
    "price": 20000
   }
  ],
  "flavours": [],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": true,
  "sort_order": 80
 },
 {
  "id": "81259a5b-efbe-4868-a6fb-6d278a0b418f",
  "slug": "strawberry-cream-pastry",
  "name": "Strawberry Cream Pastry",
  "description": "Soft sponge, fresh cream and strawberry in a single slice.",
  "ingredients": "Flour, sugar, fresh cream, strawberry, milk. Contains wheat and milk.",
  "category": "pastries",
  "images": [],
  "sizes": [
   {
    "label": "1 piece",
    "price": 110
   },
   {
    "label": "Box of 4",
    "price": 420
   }
  ],
  "flavours": [],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 90
 },
 {
  "id": "0a38299c-60ab-44f0-8695-e7d718eba39c",
  "slug": "fudge-brownie",
  "name": "Fudge Brownie",
  "description": "Dense, dark and fudgy with a crackled top.",
  "ingredients": "Flour, sugar, butter, dark chocolate, cocoa, milk. Contains wheat and milk.",
  "category": "brownies",
  "images": [],
  "sizes": [
   {
    "label": "Box of 4",
    "price": 360
   },
   {
    "label": "Box of 9",
    "price": 760
   }
  ],
  "flavours": [
   "Classic",
   "Walnut",
   "Choco chip"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 100
 },
 {
  "id": "cfa52851-f908-4a8f-8328-9225372728c0",
  "slug": "swirl-cupcakes",
  "name": "Swirl Cupcakes",
  "description": "Cupcakes with a swirl of cream. Plain, or topped with berries.",
  "ingredients": "Flour, sugar, butter, fresh cream, milk. Contains wheat and milk.",
  "category": "cupcakes",
  "images": [
   "/photos/berry-cupcakes.webp",
   "/photos/swirl-cupcakes.webp"
  ],
  "sizes": [
   {
    "label": "Box of 4",
    "price": 320
   },
   {
    "label": "Box of 6",
    "price": 460
   },
   {
    "label": "Box of 12",
    "price": 880
   }
  ],
  "flavours": [
   "Vanilla",
   "Chocolate",
   "Red velvet"
  ],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 110
 },
 {
  "id": "51ad9490-7b11-4849-a60e-445692e7cc26",
  "slug": "macaron-box",
  "name": "Macaron Box",
  "description": "Crisp shells, soft centres and a mix of colours in every box.",
  "ingredients": "Almond flour, sugar, cream. Contains nuts and milk.",
  "category": "special",
  "images": [],
  "sizes": [
   {
    "label": "Box of 6",
    "price": 480
   },
   {
    "label": "Box of 12",
    "price": 900
   }
  ],
  "flavours": [],
  "egg_option": "eggless",
  "is_available": true,
  "is_sold_out": false,
  "is_featured": false,
  "sort_order": 120
 }
];
export const SAMPLE_GALLERY: GalleryItem[] = [
 {
  "id": "268f9a28-247c-4354-8492-06a95b7c96d1",
  "title": "Royal gown wedding cake",
  "occasion": "wedding",
  "kind": "photo",
  "src": "/photos/royal-gown.webp",
  "poster": "",
  "product_slug": "royal-gown-wedding-cake",
  "is_visible": true,
  "sort_order": 10,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "32fd5f2c-b9d1-4193-a50f-417f2b9bdcc5",
  "title": "Blue rose engagement cake",
  "occasion": "engagement",
  "kind": "video",
  "src": "/videos/blue-rose.mp4",
  "poster": "/videos/blue-rose.webp",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 20,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "d1389ac2-978b-4de0-94b4-a826403c62dd",
  "title": "Red rose engagement cake",
  "occasion": "engagement",
  "kind": "photo",
  "src": "/photos/red-rose-tier.webp",
  "poster": "",
  "product_slug": "red-rose-engagement-cake",
  "is_visible": true,
  "sort_order": 30,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "069f8a34-6a85-46de-9977-c00bfe7134d3",
  "title": "Minnie birthday cake",
  "occasion": "birthday",
  "kind": "video",
  "src": "/videos/minnie.mp4",
  "poster": "/videos/minnie.webp",
  "product_slug": "character-birthday-cake",
  "is_visible": true,
  "sort_order": 40,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "91f899c5-7fbe-41de-be63-21be601fdf35",
  "title": "Vintage wedding cake",
  "occasion": "wedding",
  "kind": "video",
  "src": "/videos/vintage.mp4",
  "poster": "/videos/vintage.webp",
  "product_slug": "vintage-wedding-cake",
  "is_visible": true,
  "sort_order": 50,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "678b6520-c610-403e-99c7-957a43f8a994",
  "title": "White roses cake",
  "occasion": "flowers",
  "kind": "photo",
  "src": "/photos/white-roses.webp",
  "poster": "",
  "product_slug": "white-roses-cake",
  "is_visible": true,
  "sort_order": 60,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "732409a6-46a8-4a9f-8b1a-5fc0e0b05a51",
  "title": "Teddy chandelier cake",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/bear-chandelier-full.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 70,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "b0bf6ebe-1f69-48a9-aa82-a9e85e553009",
  "title": "Ivory bloom cake",
  "occasion": "flowers",
  "kind": "video",
  "src": "/videos/ivory-bloom.mp4",
  "poster": "/videos/ivory-bloom.webp",
  "product_slug": "ivory-bloom-cake",
  "is_visible": true,
  "sort_order": 80,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "3c1d7a49-f134-4f45-bb32-979419b3e0f1",
  "title": "Little bear first birthday",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/first-birthday.webp",
  "poster": "",
  "product_slug": "first-birthday-cake",
  "is_visible": true,
  "sort_order": 90,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "2e0c7e80-70ec-416a-a384-e1002f78d855",
  "title": "Packing a favour hamper",
  "occasion": "hamper",
  "kind": "video",
  "src": "/videos/hamper.mp4",
  "poster": "/photos/favour-hampers.webp",
  "product_slug": "favour-hamper",
  "is_visible": true,
  "sort_order": 100,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "7d3692a9-ff1b-49c3-b431-0d340c89eb04",
  "title": "Red gown, up close",
  "occasion": "wedding",
  "kind": "photo",
  "src": "/photos/royal-gown-detail.webp",
  "poster": "",
  "product_slug": "royal-gown-wedding-cake",
  "is_visible": true,
  "sort_order": 110,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "60d190ac-33e4-459d-a4d0-13da9eaa8167",
  "title": "Berry cupcake",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/berry-cupcakes.webp",
  "poster": "",
  "product_slug": "swirl-cupcakes",
  "is_visible": true,
  "sort_order": 120,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "1b7b5886-70c3-445b-b21f-87d35727ff39",
  "title": "Stacking the blue rose cake",
  "occasion": "kitchen",
  "kind": "video",
  "src": "/videos/chef-film.mp4",
  "poster": "/videos/chef-film.webp",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 130,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "c2de9fde-b37a-4474-aa2f-c4a27f3b9f03",
  "title": "Fresh roses and gold initials",
  "occasion": "engagement",
  "kind": "photo",
  "src": "/photos/red-rose-detail.webp",
  "poster": "",
  "product_slug": "red-rose-engagement-cake",
  "is_visible": true,
  "sort_order": 140,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "23fddd32-dd43-4ca0-9c56-0dbdb4a509c3",
  "title": "White roses in motion",
  "occasion": "flowers",
  "kind": "video",
  "src": "/videos/white-roses.mp4",
  "poster": "/videos/white-roses.webp",
  "product_slug": "white-roses-cake",
  "is_visible": true,
  "sort_order": 150,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "4147ab8e-974b-4b44-950a-eccbeefc4b26",
  "title": "Minnie cake in sunlight",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/character-birthday.webp",
  "poster": "",
  "product_slug": "character-birthday-cake",
  "is_visible": true,
  "sort_order": 160,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "28e3537e-6250-4bfb-a7f6-b944c057321b",
  "title": "Vintage piping",
  "occasion": "wedding",
  "kind": "photo",
  "src": "/photos/vintage-wedding.webp",
  "poster": "",
  "product_slug": "vintage-wedding-cake",
  "is_visible": true,
  "sort_order": 170,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "ddd6d100-e304-4a44-bbd4-ddc5189be75d",
  "title": "Teddy chandelier cake, moving",
  "occasion": "birthday",
  "kind": "video",
  "src": "/videos/bear.mp4",
  "poster": "/videos/bear.webp",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 180,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "947c48dc-1dbe-4cbc-8f95-ab7e8d33fe85",
  "title": "Blue roses and lights",
  "occasion": "engagement",
  "kind": "photo",
  "src": "/photos/blue-rose-detail.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 190,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "6954347a-9efa-4b24-9acf-a60dadd97cf3",
  "title": "Ivory bloom on walnut",
  "occasion": "flowers",
  "kind": "photo",
  "src": "/photos/ivory-bloom.webp",
  "poster": "",
  "product_slug": "ivory-bloom-cake",
  "is_visible": true,
  "sort_order": 200,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "548a166d-82bf-4846-a2f5-b25a298ba904",
  "title": "Little bear, up close",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/first-birthday-detail.webp",
  "poster": "",
  "product_slug": "first-birthday-cake",
  "is_visible": true,
  "sort_order": 210,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "0525076d-6d2c-4b00-88d3-e48f2366a7ff",
  "title": "Setting up at the venue",
  "occasion": "kitchen",
  "kind": "video",
  "src": "/videos/vintage-setup.mp4",
  "poster": "/videos/vintage-setup.webp",
  "product_slug": "vintage-wedding-cake",
  "is_visible": true,
  "sort_order": 220,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "901344c8-9482-4e95-9bb0-bf912d43db9e",
  "title": "Favour hamper",
  "occasion": "hamper",
  "kind": "photo",
  "src": "/photos/favour-hampers.webp",
  "poster": "",
  "product_slug": "favour-hamper",
  "is_visible": true,
  "sort_order": 230,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "3030e32c-591c-4707-a2b4-d3201f99fee2",
  "title": "White rose petals",
  "occasion": "flowers",
  "kind": "photo",
  "src": "/photos/white-roses-detail.webp",
  "poster": "",
  "product_slug": "white-roses-cake",
  "is_visible": true,
  "sort_order": 240,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "86518914-997c-46a5-bdb2-29d6990ba9ea",
  "title": "Chef Vaishali Rana",
  "occasion": "kitchen",
  "kind": "photo",
  "src": "/photos/chef.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 250,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "b4df28a1-53ee-47b5-bbe8-b283a858a0cf",
  "title": "Ivory bloom, slow look",
  "occasion": "flowers",
  "kind": "video",
  "src": "/videos/ivory-bloom-2.mp4",
  "poster": "/videos/ivory-bloom-2.webp",
  "product_slug": "ivory-bloom-cake",
  "is_visible": true,
  "sort_order": 260,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "5ec5f943-4916-435c-a9ad-dd82b8dda92a",
  "title": "Blue rose engagement cake, whole",
  "occasion": "engagement",
  "kind": "photo",
  "src": "/photos/blue-rose-cake.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 270,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "9f073ec0-487f-4654-9024-f364c2c9f7e9",
  "title": "Swirl cupcake",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/swirl-cupcakes.webp",
  "poster": "",
  "product_slug": "swirl-cupcakes",
  "is_visible": true,
  "sort_order": 280,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "ae6891c7-9f54-4401-b5b3-59c21d866e6a",
  "title": "Teddies and crystal drops",
  "occasion": "birthday",
  "kind": "photo",
  "src": "/photos/bear-chandelier.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 290,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "29b3d77d-ca50-4240-9d42-b8ba114aa971",
  "title": "Chocolate favour box",
  "occasion": "hamper",
  "kind": "photo",
  "src": "/photos/favour-box.webp",
  "poster": "",
  "product_slug": "favour-hamper",
  "is_visible": true,
  "sort_order": 300,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "c773c06f-7fcf-4771-8de5-981949abe4b6",
  "title": "Ivory petals",
  "occasion": "flowers",
  "kind": "photo",
  "src": "/photos/ivory-bloom-2.webp",
  "poster": "",
  "product_slug": "ivory-bloom-cake",
  "is_visible": true,
  "sort_order": 310,
  "created_at": "2026-12-01T00:00:00Z"
 },
 {
  "id": "b40ce5f1-78df-4d74-b5d9-98038e51863b",
  "title": "Placing the first roses",
  "occasion": "kitchen",
  "kind": "photo",
  "src": "/photos/chef-stacking.webp",
  "poster": "",
  "product_slug": null,
  "is_visible": true,
  "sort_order": 320,
  "created_at": "2026-12-01T00:00:00Z"
 }
];
