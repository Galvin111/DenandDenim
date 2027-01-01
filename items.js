/*
  DEN & DENIM: THE LIST OF FINDS ON THE WEBSITE
  This is the only file you need to change to add finds. Every page reads from it.

  To add a find:
    1. Put the photo in the "img" folder. Use your own photo, 4:5 (1080 x 1350), face out of frame.
       Name it with dashes, like  mushroom-lamp-desk.jpg
    2. Copy one block in "items" below (from { to },) and paste it at the top of the list.
    3. Change the values:
       id     short name with dashes, no spaces. Must be different from every other id.
       name   the item name people see.
       cat    "fits" for outfits, "room" for room decor.
       piece  the small label on the photo: "Top", "Bottoms", "Shoes", "Extras", "Lighting", "Shelf"...
       photo  "img/your-photo.jpg", or "" if there is no photo yet.
       alt    what the photo shows, in a sentence (helps Google and people using screen readers).
       note   one honest line: what you can see, how it is styled. No prices, no ratings, no review counts.
       link   your Amazon SiteStripe link (amzn.to/... or amazon.com/...?tag=...). "" until you have it.
       link2, link3, link4  optional: more Amazon links for other pieces in the same photo (like the pants).
       label, label2, label3, label4  optional: which piece each link is for, like "tee" and "jeans".
              The buttons then read "View tee on Amazon" and "View jeans on Amazon".
       added  today's date as "YYYY-MM-DD". Newest finds show first.
       look   the id of an outfit in "looks" that this piece is part of, or "".
    4. Save, then in Terminal run:  git add .  then  git commit -m "Add new find"  then  git push
       Netlify updates the live site by itself about a minute later.

  Keep the quotes and commas exactly as they are in the other blocks.
*/
window.DEN_DENIM = {
  site: {
    pinterest: "https://www.pinterest.com/garoudesu/",   // your Pinterest profile link
    tiktok: "https://www.tiktok.com/@denanddenim",        // change to your real TikTok profile link
    email: ""                                           // optional: a contact email for the About page
  },

  items: [
    {
      id: "vinyl-listening-room",
      name: "Vinyl listening corner: orange glass lamp + turntable + record cabinet",
      cat: "room",
      piece: "Lamp + Turntable + Cabinet",
      photo: "img/vinyl-listening-room.jpg",
      alt: "Full room: wood record cabinet on black legs with a turntable, two bookshelf speakers and a glowing orange lamp, a green corduroy sofa, walnut coffee table and red patterned rug",
      note: "A turntable, two bookshelf speakers and a glowing orange lamp on a wood record cabinet, in warm afternoon light.",
      link: "https://link.amazon/B0hPdQDf2",
      label: "lamp",
      added: "2026-12-29",
      look: "vinyl-listening-room"
    },
    {
      id: "burnt-orange-music-loft",
      name: "Burnt Orange Music Loft: orange swivel chair + silver CD player + black CD rack",
      cat: "room",
      piece: "Chair + Player + Rack + Rug",
      photo: "img/burnt-orange-music-loft.jpg",
      alt: "Full room: orange swivel chair, silver CD player, black CD rack and brown geometric rug",
      note: "Orange swivel chair, silver CD player, black CD rack and brown geometric rug, styled together in one room.",
      link: "https://link.amazon/B00CWIKBv",
      label: "chair",
      link2: "https://link.amazon/B0dwNvi2r",
      label2: "player",
      link3: "https://link.amazon/B005kW56M",
      label3: "rack",
      link4: "https://link.amazon/B09PKLpzd",
      label4: "rug",
      added: "2026-12-30",
      look: "burnt-orange-music-loft"
    },
    {
      id: "chrome-bachelor-den",
      name: "Chrome Bachelor Den: silver arc floor lamp + black faux leather lounge chair + silver side table",
      cat: "room",
      piece: "Lamp + Chair + Table + Rug",
      photo: "img/chrome-bachelor-den.jpg",
      alt: "Full room: silver arc floor lamp, black faux leather lounge chair, silver side table and grey shag rug",
      note: "Silver arc floor lamp, black faux leather lounge chair, silver side table and grey shag rug, styled together in one room.",
      link: "https://link.amazon/B09ILGaZd",
      label: "lamp",
      link2: "https://link.amazon/B07VM2vnD",
      label2: "chair",
      link3: "https://link.amazon/B01EFYH2A",
      label3: "table",
      link4: "https://link.amazon/B0bfzan3m",
      label4: "rug",
      added: "2026-12-30",
      look: "chrome-bachelor-den"
    },
    {
      id: "midnight-reading-corner",
      name: "Midnight Reading Corner: brown accent chair + black floor lamp + walnut side table",
      cat: "room",
      piece: "Chair + Lamp + Table + Blanket",
      photo: "img/midnight-reading-corner.jpg",
      alt: "Full room: brown accent chair, black floor lamp, walnut side table and grey throw blanket",
      note: "Brown accent chair, black floor lamp, walnut side table and grey throw blanket, styled together in one room.",
      link: "https://link.amazon/B09GFstUy",
      label: "chair",
      link2: "https://link.amazon/B06yg80bv",
      label2: "lamp",
      link3: "https://link.amazon/B047XrZKi",
      label3: "table",
      link4: "https://link.amazon/B0eRIukzt",
      label4: "blanket",
      added: "2026-12-30",
      look: "midnight-reading-corner"
    },
    {
      id: "pit-lane-princess",
      name: "Pit Lane Princess: white cami top + grey pleated skirt + black leg warmers + black platform boots",
      cat: "fits",
      piece: "Top + Skirt + Warmers + Boots",
      photo: "img/pit-lane-princess.jpg",
      alt: "Full outfit: white cami top, grey pleated skirt, black leg warmers and black platform boots",
      note: "White cami top, grey pleated skirt, black leg warmers and black platform boots, worn together.",
      link: "https://link.amazon/B0hOG859c",
      label: "top",
      link2: "https://link.amazon/B00zSSo9G",
      label2: "skirt",
      link3: "https://link.amazon/B02f4bJe6",
      label3: "warmers",
      link4: "https://link.amazon/B09TQoN9y",
      label4: "boots",
      added: "2026-12-30",
      look: "pit-lane-princess"
    },
    {
      id: "warm-minimal-studio",
      name: "Warm Minimal Studio: black platform bed + rust duvet cover + white paper lantern + beige jute rug",
      cat: "room",
      piece: "Bed + Cover + Lantern + Rug",
      photo: "img/warm-minimal-studio.jpg",
      alt: "Full room: black platform bed, rust duvet cover, white paper lantern and beige jute rug",
      note: "Black platform bed, rust duvet cover, white paper lantern and beige jute rug, styled together in one room.",
      link: "https://link.amazon/B0ecmwZlC",
      label: "bed",
      link2: "https://link.amazon/B00zp0NlF",
      label2: "cover",
      link3: "https://link.amazon/B0f88RIMB",
      label3: "lantern",
      link4: "https://link.amazon/B0cYI8ZGJ",
      label4: "rug",
      added: "2026-12-30",
      look: "warm-minimal-studio"
    },
    {
      id: "tennis-club-weekend",
      name: "Tennis Club Weekend: cream cricket sweater + white polo shirt + white pleated shorts",
      cat: "fits",
      piece: "Sweater + Shirt + Shorts + Sneakers",
      photo: "img/tennis-club-weekend.jpg",
      alt: "Full outfit: cream cricket sweater, white polo shirt, white pleated shorts and white leather sneakers",
      note: "Cream cricket sweater, white polo shirt, white pleated shorts and white leather sneakers, worn together.",
      link: "https://link.amazon/B01NGuvsH",
      label: "sweater",
      link2: "https://link.amazon/B0eCrLccH",
      label2: "shirt",
      link3: "https://link.amazon/B07tCUJ6r",
      label3: "shorts",
      link4: "https://link.amazon/B0g4y3l4g",
      label4: "sneakers",
      added: "2026-12-24",
      look: "tennis-club-weekend"
    },
    {
      id: "private-library-afternoon",
      name: "Private Library Afternoon: brown herringbone blazer + cream turtleneck + charcoal trousers",
      cat: "fits",
      piece: "Blazer + Turtleneck + Trousers + Loafers + Watch",
      photo: "img/private-library-afternoon.jpg",
      alt: "Full outfit: brown herringbone blazer, cream turtleneck, charcoal trousers, dark brown loafers and brown leather watch",
      note: "Brown herringbone blazer, cream turtleneck, charcoal trousers, dark brown loafers and brown leather watch, worn together.",
      link: "https://link.amazon/B0fM56NCp",
      label: "blazer",
      link2: "https://link.amazon/B043jQOWV",
      label2: "turtleneck",
      link3: "https://link.amazon/B0gN0CHQx",
      label3: "trousers",
      link4: "https://link.amazon/B099hEReK",
      label4: "loafers",
      added: "2026-12-24",
      look: "private-library-afternoon"
    },
    {
      id: "harbor-morning-polish",
      name: "Harbor Morning Polish: navy cable knit sweater + white oxford shirt + stone chinos",
      cat: "fits",
      piece: "Sweater + Shirt + Chinos + Shoes",
      photo: "img/harbor-morning-polish.jpg",
      alt: "Full outfit: navy cable knit sweater, white oxford shirt, stone chinos and brown boat shoes",
      note: "Navy cable knit sweater, white oxford shirt, stone chinos and brown boat shoes, worn together.",
      link: "https://link.amazon/B0a9SlK4P",
      label: "sweater",
      link2: "https://link.amazon/B033lnK0q",
      label2: "shirt",
      link3: "https://link.amazon/B01ncapBY",
      label3: "chinos",
      link4: "https://link.amazon/B0b65XNGQ",
      label4: "shoes",
      added: "2026-12-24",
      look: "harbor-morning-polish"
    },
    {
      id: "midnight-zip-up",
      name: "Midnight Zip-Up: black rhinestone hoodie + dark grey baggy jeans + black studded belt",
      cat: "fits",
      piece: "Hoodie + Jeans + Belt + Necklace",
      photo: "img/midnight-zip-up.jpg",
      alt: "Full outfit: black rhinestone hoodie, dark grey baggy jeans, black studded belt and silver chain necklace",
      note: "Black rhinestone hoodie, dark grey baggy jeans, black studded belt and silver chain necklace, worn together.",
      link: "https://link.amazon/B0aoB9p9q",
      label: "hoodie",
      link2: "https://link.amazon/B09anYaxw",
      label2: "jeans",
      link3: "https://link.amazon/B0iAg5jOn",
      label3: "belt",
      link4: "https://link.amazon/B039c3N5S",
      label4: "necklace",
      added: "2026-12-24",
      look: "midnight-zip-up"
    },
    {
      id: "skate-lot-throwback",
      name: "Skate Lot Throwback: red graphic tee + white long-sleeve tee + baggy denim jorts",
      cat: "fits",
      piece: "Tee + Tee + Jorts + Shoes + Socks",
      photo: "img/skate-lot-throwback.jpg",
      alt: "Full outfit: red graphic tee, white long-sleeve tee, baggy denim jorts, black skate shoes and white crew socks",
      note: "Red graphic tee, white long-sleeve tee, baggy denim jorts, black skate shoes and white crew socks, worn together.",
      link: "https://link.amazon/B06pRWsKw",
      label: "tee",
      link2: "https://link.amazon/B0i3Z3xpm",
      label2: "tee",
      link3: "https://link.amazon/B033wFhrv",
      label3: "jorts",
      link4: "https://link.amazon/B0febCdeH",
      label4: "shoes",
      added: "2026-12-24",
      look: "skate-lot-throwback"
    },
    {
      id: "coastal-morning-blues",
      name: "Coastal Morning Blues: light blue linen shirt + white crewneck tee + beige drawstring pants",
      cat: "fits",
      piece: "Shirt + Tee + Pants + Loafers",
      photo: "img/coastal-morning-blues.jpg",
      alt: "Full outfit: light blue linen shirt, white crewneck tee, beige drawstring pants and tan suede loafers",
      note: "Light blue linen shirt, white crewneck tee, beige drawstring pants and tan suede loafers, worn together.",
      link: "https://link.amazon/B0gafNocA",
      label: "shirt",
      link2: "https://link.amazon/B023L1t32",
      label2: "tee",
      link3: "https://link.amazon/B031I6DO2",
      label3: "pants",
      link4: "https://link.amazon/B0fRNUEl8",
      label4: "loafers",
      added: "2026-12-22",
      look: "coastal-morning-blues"
    },
    {
      id: "midnight-arcade-cargo",
      name: "Midnight Arcade Cargo: black baby tee + olive cargo pants + white chunky sneakers",
      cat: "fits",
      piece: "Tee + Pants + Sneakers + Belt",
      photo: "img/midnight-arcade-cargo.jpg",
      alt: "Full outfit: black baby tee, olive cargo pants, white chunky sneakers and silver chain belt",
      note: "Black baby tee, olive cargo pants, white chunky sneakers and silver chain belt, worn together.",
      link: "https://link.amazon/B090VHcv1",
      label: "tee",
      link2: "https://link.amazon/B03xdh7pk",
      label2: "pants",
      link3: "https://link.amazon/B03zMgp0K",
      label3: "sneakers",
      link4: "https://link.amazon/B05AwxTx0",
      label4: "belt",
      added: "2026-12-22",
      look: "midnight-arcade-cargo"
    },
    {
      id: "black-tee-dark-wash-jeans",
      name: "Black tee + dark-wash baggy jeans + wheat boots",
      cat: "fits",
      piece: "Tee + Jeans + Boots",
      photo: "img/black-tee-leopard-belt-fit.jpg",
      alt: "Faded black tee tucked into dark-wash baggy jeans with a leopard print belt, a gold chain, a gold bracelet and wheat work boots",
      note: "Faded black tee with short sleeves, front-tucked into dark-wash baggy jeans with fading at the thighs. The wide legs stack over wheat work boots.",
      link: "https://link.amazon/B09cWsjNB",
      label: "tee",
      link2: "https://link.amazon/B05vLKjoL",
      label2: "jeans",
      link3: "https://link.amazon/B056omIWg",
      label3: "boots",
      added: "2026-12-21",
      look: "leopard-belt-fit"
    },
    {
      id: "black-shirt-black-trousers",
      name: "Black button-up shirt + black straight-leg trousers",
      cat: "fits",
      piece: "Shirt + Trousers",
      photo: "img/all-black-loafers-fit.jpg",
      alt: "Black button-up shirt worn open at the collar, tucked into black straight-leg trousers with a black leather belt and black penny loafers, with a gold pendant and a gold watch",
      note: "Black button-up with a chest pocket, worn open at the collar. Tucked into black straight-leg trousers with a pressed crease that break over black loafers.",
      link: "https://link.amazon/B0bASLBG3",
      label: "shirt",
      link2: "https://link.amazon/B0deM7gHk",
      label2: "trousers",
      added: "2026-12-21",
      look: "all-black-loafers-fit"
    },
    {
      id: "black-tank-blue-sweatpants",
      name: "Black ribbed tank + royal blue wide-leg sweatpants",
      cat: "fits",
      piece: "Tank + Sweatpants",
      photo: "img/blue-sweatpants-tank-fit.jpg",
      alt: "Black ribbed tank top worn with royal blue wide-leg sweatpants, white low-top sneakers, a silver chain and a silver watch",
      note: "Black ribbed tank with a scoop neck. Royal blue wide-leg sweatpants with a drawstring waist that fall straight to white low-top sneakers.",
      link: "https://link.amazon/B082CofgB",
      label: "tank",
      link2: "https://link.amazon/B07UeqGO9",
      label2: "sweatpants",
      added: "2026-12-21",
      look: "blue-sweatpants-fit"
    },
    {
      id: "steve-rogers-fit",
      name: "Steve Rogers fit: fitted cream tee + khaki chinos",
      cat: "fits",
      piece: "Tee + Pants",
      photo: "img/steve-rogers-pin.jpg",
      alt: "Fitted cream crewneck tee worn with relaxed khaki chinos and dark brown leather boots, a black leather jacket carried over one arm",
      note: "Steve Rogers off duty. A fitted cream tee that hugs the shoulders and arms, over relaxed khaki chinos that break over brown boots.",
      link: "https://link.amazon/B02AvMhps",
      label: "tee",
      link2: "https://link.amazon/B02cy9blM",
      label2: "pants",
      added: "2026-12-20",
      look: "steve-rogers-fit"
    },
    {
      id: "wolverine-fit",
      name: "Wolverine fit: leather jacket + white tee + straight jeans",
      cat: "fits",
      piece: "Jacket + Tee + Jeans",
      photo: "img/wolverine-pin.jpg",
      alt: "Black leather cafe racer jacket over a white crewneck tee, worn with dark-wash straight jeans, a black leather belt and black lace-up boots",
      note: "Logan's go-to. A black leather jacket worn open over a plain white tee, with dark-wash straight jeans and black lace-up boots.",
      link: "https://link.amazon/B01BvSbtO",
      label: "jacket",
      link2: "https://link.amazon/B0eDFGVrV",
      label2: "tee",
      link3: "https://link.amazon/B01ZYhB0Z",
      label3: "jeans",
      added: "2026-12-20",
      look: "wolverine-fit"
    },
    {
      id: "rogue-fit",
      name: "Rogue fit: brown leather jacket + mustard tank + olive mini skirt",
      cat: "fits",
      piece: "Jacket + Top + Skirt + Belt",
      photo: "img/rogue-pin.jpg",
      alt: "Oversized brown leather jacket over a mustard tank, worn with an olive mini skirt, a black double-grommet belt, sheer black tights, yellow gloves, a camo NY cap and black combat boots",
      note: "Retro Rogue in street form. An oversized brown leather jacket over a mustard top, an olive mini skirt with a double-grommet belt, sheer tights and combat boots.",
      link: "https://link.amazon/B0hJI3OIq",
      label: "jacket",
      link2: "https://link.amazon/B06GAgAU7",
      label2: "top",
      link3: "https://link.amazon/B07lg2W8l",
      label3: "skirt",
      link4: "https://link.amazon/B02EAbqvN",
      label4: "belt",
      added: "2026-12-20",
      look: "rogue-fit"
    },
    {
      id: "cyclops-fit",
      name: "Cyclops fit: red shades + leather jacket + red tee + black baggy jeans",
      cat: "fits",
      piece: "Shades + Jacket + Tee + Jeans",
      photo: "img/cyclops-pin.jpg",
      alt: "Red-lens wraparound sunglasses, a black leather collared jacket over a red tee, washed black baggy jeans and red suede sneakers with white stripes",
      note: "Cyclops without the visor. Red-lens shades, a black leather jacket over a deep red tee, and washed black baggy jeans with red sneakers.",
      link: "https://link.amazon/B0dmLbofV",
      label: "shades",
      link2: "https://link.amazon/B01BvSbtO",
      label2: "jacket",
      link3: "https://link.amazon/B03M4ZlGX",
      label3: "tee",
      link4: "https://link.amazon/B0fDe2QTg",
      label4: "jeans",
      added: "2026-12-20",
      look: "cyclops-fit"
    },
    {
      id: "loki-fit",
      name: "Loki fit: cream shirt + rust tie + brown pleated trousers",
      cat: "fits",
      piece: "Shirt + Tie + Trousers",
      photo: "img/loki-pin.jpg",
      alt: "Cream button-up shirt with a rust knit tie under a tan canvas jacket, worn with brown pleated wide-leg trousers, a black belt, brown boots and a cream and navy NY cap",
      note: "Loki at the TVA, made casual. A cream shirt and rust tie under a tan jacket, with deep brown pleated wide-legs that pool over brown boots.",
      link: "https://link.amazon/B0iudWaQO",
      label: "shirt",
      link2: "https://link.amazon/B06teOHNZ",
      label2: "tie",
      link3: "https://link.amazon/B08nrrDpw",
      label3: "trousers",
      added: "2026-12-20",
      look: "loki-fit"
    },
    {
      id: "black-tee-pink-sweatpants",
      name: "Black crewneck tee + pink wide-leg sweatpants",
      cat: "fits",
      piece: "Tee + Sweatpants",
      photo: "img/pink-sweatpants-fit.jpg",
      alt: "Black crewneck tee worn with pink wide-leg sweatpants with a cream drawstring, a white paisley bandana and grey and white chunky sneakers",
      note: "Plain black crewneck tee with a slim fit through the chest. Washed pink wide-leg sweatpants with a cream drawstring and a small star print at the pocket.",
      link: "https://link.amazon/B01EAdNLX",
      label: "tee",
      link2: "https://link.amazon/B0cYcaEjO",
      label2: "sweatpants",
      added: "2026-12-19",
      look: "pink-sweatpants-fit"
    },
    {
      id: "acid-wash-tank-grey-sweatpants",
      name: "Acid-wash sleeveless tee + grey wide-leg sweatpants + wheat boots",
      cat: "fits",
      piece: "Tank + Sweatpants + Boots",
      photo: "img/sleeveless-tank-fit.jpg",
      alt: "Brown acid-wash sleeveless tee worn with heather grey wide-leg sweatpants, wheat work boots, a black paisley bandana, black sunglasses and a silver chain",
      note: "Brown acid-wash sleeveless tee with a loose cut and raw armholes. Heather grey wide-leg sweatpants that stack over wheat work boots. The tank comes in a 4-pack.",
      link: "https://link.amazon/B0esBpdRe",
      label: "tank",
      link2: "https://link.amazon/B09yaiJNO",
      label2: "sweatpants",
      link3: "https://link.amazon/B0hAX5myD",
      label3: "boots",
      added: "2026-12-19",
      look: "sleeveless-tank-fit"
    },
    {
      id: "white-tee-baggy-jeans",
      name: "White tee + vintage-wash baggy jeans + wheat boots",
      cat: "fits",
      piece: "Tee + Jeans + Boots",
      photo: "img/white-tee-baggy-jeans-fit.jpg",
      alt: "Plain white tee tucked into vintage-wash baggy jeans with whiskering, a black belt, a silver chain, a silver watch and wheat work boots",
      note: "Plain white tee, front-tucked into baggy jeans with a dirty vintage wash and heavy whiskering. The wide legs stack over wheat work boots.",
      link: "https://link.amazon/B08RzLvOw",
      label: "tee",
      link2: "https://link.amazon/B06nEM8d0",
      label2: "jeans",
      link3: "https://link.amazon/B0f7z0EK4",
      label3: "boots",
      added: "2026-12-19",
      look: "white-tee-jeans-fit"
    },
    {
      id: "black-tee-spider-jorts",
      name: "Black fitted tee + spider-web jorts",
      cat: "fits",
      piece: "Tee + Jorts",
      photo: "img/spider-jorts-fit.jpg",
      alt: "Black fitted tee worn with faded dark-wash baggy jorts printed with a spider and web, a black oval-buckle belt, a wallet chain, white socks and black sneakers",
      note: "Black fitted tee with short sleeves. Faded dark-wash baggy jorts with a spider and web print down the legs, long enough to sit below the knee.",
      link: "https://link.amazon/B0dsWB2Jh",
      label: "tee",
      link2: "https://link.amazon/B06Kb8UjM",
      label2: "jorts",
      added: "2026-12-19",
      look: "spider-jorts-fit"
    },
    {
      id: "red-ny-cap-grey-crewneck",
      name: "Red NY cap + grey oversized crewneck",
      cat: "fits",
      piece: "Cap + Crewneck",
      photo: "img/grey-crewneck-fit.jpg",
      alt: "Red NY baseball cap with a white logo, worn with a heather grey oversized crewneck sweatshirt, black long shorts, white crew socks and black high-top canvas sneakers",
      note: "Red NY cap with a white embroidered logo. Heather grey oversized crewneck with dropped shoulders, over black long shorts and white socks.",
      link: "https://link.amazon/B0fADFcyF",
      label: "cap",
      link2: "https://link.amazon/B00jShOqi",
      label2: "crewneck",
      added: "2026-12-19",
      look: "grey-crewneck-fit"
    },
    {
      id: "black-shirt-pleated-trousers",
      name: "Black button-up shirt + black pleated wide-leg trousers",
      cat: "fits",
      piece: "Shirt + Trousers",
      photo: "img/black-shirt-pleated-fit.jpg",
      alt: "Black button-up shirt worn open at the collar with sleeves rolled, tucked into high-waisted black pleated wide-leg trousers with a black leather belt and black shoes",
      note: "Black button-up with a soft drape, worn open at the collar with rolled sleeves. Tucked into high-waisted black pleated wide-legs that fall straight to the shoes.",
      link: "https://link.amazon/B0a5nwiGb",
      label: "shirt",
      link2: "https://link.amazon/B0gEZEtqC",
      label2: "trousers",
      added: "2026-12-18",
      look: "black-shirt-fit"
    },
    {
      id: "sneaker-wall-room",
      name: "Pipe clothing rack + LED sneaker shelves + sneaker boxes + digital clock",
      cat: "room",
      piece: "Rack + Shelves + Storage + Clock",
      photo: "img/sneaker-wall-room.jpg",
      alt: "Bedroom with a black pipe clothing rack and shelf holding black and grey tees, clear LED wall shelves displaying sneakers beside a tall mirror, six clear drop-front sneaker boxes stacked three over three and a digital clock on a black dresser",
      note: "Black pipe clothing rack with a shelf on top for plants and figures. Clear wall shelves light up each pair, six clear sneaker boxes stack three over three on the floor and a digital clock sits on the dresser.",
      link: "https://link.amazon/B076fprBs",
      label: "rack",
      link2: "https://link.amazon/B02dtlEcy",
      label2: "shelves",
      link3: "https://link.amazon/B0cK5WfOG",
      label3: "sneaker boxes",
      link4: "https://link.amazon/B03BwoO3r",
      label4: "clock",
      added: "2026-12-18",
      look: "sneaker-wall-room"
    },
    {
      id: "black-cable-knit-quarter-zip",
      name: "Black cable-knit quarter-zip + grey sweatpants",
      cat: "fits",
      piece: "Sweater + Sweatpants",
      photo: "img/cable-knit-zip-fit.jpg",
      alt: "Black cable-knit quarter-zip sweater over a white tee, worn with heather grey straight-leg sweatpants, a dark green cap and white leather sneakers",
      note: "Black cable-knit quarter-zip with a stand collar and ribbed hem, over a white tee. Heather grey straight-leg sweatpants with a drawstring, long enough to break over white sneakers.",
      link: "https://link.amazon/B05oUT3Il",
      label: "sweater",
      link2: "https://link.amazon/B02vXNx9j",
      label2: "sweatpants",
      added: "2026-12-18",
      look: "cable-knit-fit"
    },
    {
      id: "black-white-den",
      name: "8-ball rug + mushroom lamp + checker throw + street sign",
      cat: "room",
      piece: "Rug + Lamp + Throw + Sign",
      photo: "img/black-white-den-room.jpg",
      alt: "Small dark bedroom with a round black 8-ball rug, a glowing orange mushroom lamp on a black side table, a black and white checkered throw on a black bed and green street signs above framed posters",
      note: "Round black 8-ball rug at the foot of the bed, a glowing mushroom lamp on the side table, a checkered throw over black bedding and green street signs over the desk. The lamp and throw are close matches.",
      link: "https://link.amazon/B02K3bJb",
      label: "rug",
      link2: "https://link.amazon/B0hPdQDf2",
      label2: "lamp",
      link3: "https://link.amazon/B0auqmUFF",
      label3: "throw",
      link4: "https://link.amazon/B01tD3hHN",
      label4: "street sign",
      added: "2026-12-18",
      look: "black-white-den"
    },
    {
      id: "black-ny-cap",
      name: "Black NY fitted cap",
      cat: "fits",
      piece: "Cap",
      photo: "img/ny-cap-fit.jpg",
      alt: "Black fitted cap with a white NY logo, worn with a faded maroon distressed tee over a purple plaid shirt, vintage-wash baggy jeans and grey canvas sneakers",
      note: "Black fitted cap with a white embroidered NY logo and a flat brim, worn low. Finishes a faded maroon tee and vintage-wash baggy jeans.",
      link: "https://link.amazon/B08gk2yKT",
      label: "cap",
      added: "2026-12-17",
      look: "ny-cap-fit"
    },
    {
      id: "black-leather-jacket",
      name: "Black leather bomber jacket",
      cat: "fits",
      piece: "Jacket",
      photo: "img/leather-jacket-fit.jpg",
      alt: "Black leather bomber jacket with a pointed collar, worn open over a white ribbed tank with charcoal pleated wide-leg trousers and chunky black loafers",
      note: "Black leather bomber with a pointed collar, contrast stitching and ribbed cuffs and hem. Worn open over a white ribbed tank with charcoal pleated wide-legs.",
      link: "https://link.amazon/B0dzkDqAh",
      label: "jacket",
      added: "2026-12-17",
      look: "leather-jacket-fit"
    },
    {
      id: "black-fleece-jacket",
      name: "Black fleece jacket + tie + wide-leg jeans",
      cat: "fits",
      piece: "Jacket + Tie + Jeans",
      photo: "img/fleece-tie-fit.jpg",
      alt: "Black full-zip fleece jacket over a white button-up shirt and black tie, worn with washed black wide-leg jeans, a black belt and black leather shoes",
      note: "Black full-zip fleece with a stand collar, worn open over a white shirt and a black tie. Washed black wide-leg jeans with a long hem that pools over black leather shoes.",
      link: "https://link.amazon/B05otSGe2",
      label: "jacket",
      link2: "https://link.amazon/B0hUlGFus",
      label2: "tie",
      link3: "https://link.amazon/B0gobNWfO",
      label3: "jeans",
      added: "2026-12-16",
      look: "fleece-tie-fit"
    },
    {
      id: "carhartt-jacket",
      name: "Carhartt sherpa-hood jacket + cream pleated pants",
      cat: "fits",
      piece: "Jacket + Pants + Chain",
      photo: "img/carhartt-jacket-fit.jpg",
      alt: "Brown Carhartt canvas jacket with a sherpa-lined hood over a white tee, worn with cream pleated wide-leg pants, a layered silver star chain and black sneakers",
      note: "Brown duck-canvas Carhartt with a sherpa-lined hood and snap chest pockets, worn over a white tee. Cream pleated wide-legs with a three-layer silver star chain at the hip.",
      link: "https://link.amazon/B0eUG256m",
      label: "jacket",
      link2: "https://link.amazon/B07tPrp3k",
      label2: "pants",
      link3: "https://link.amazon/B0ezCFVgC",
      label3: "chain",
      added: "2026-12-16",
      look: "carhartt-fit"
    },
    {
      id: "graffiti-tee",
      name: "Oversized graffiti tee + baggy jeans",
      cat: "fits",
      piece: "Top + Bottoms",
      photo: "img/graffiti-tee-fit.jpg",
      alt: "Black oversized tee with a Japanese text and photo print, worn with light-wash baggy jeans and olive sneakers",
      note: "Black oversized tee with a Japanese text and photo print, dropped shoulders and a boxy cut. Paired with light-wash baggy jeans that stack over the sneakers.",
      link: "https://link.amazon/B0aupfR1P",
      label: "tee",
      link2: "https://link.amazon/B08ubuSle",
      label2: "jeans",
      added: "2026-12-14",
      look: "graffiti-fit"
    },
    {
      id: "skeleton-waffle-long-sleeve",
      name: "Skeleton graphic waffle long sleeve",
      cat: "fits",
      piece: "Top",
      photo: "img/skeleton-waffle-fit.jpg",
      alt: "Cream waffle-knit long sleeve with a black X-ray skeleton print, worn with washed black wide-leg jeans and wheat work boots",
      note: "Cream waffle knit with an X-ray skeleton print across the chest and down both sleeves. Boxy fit that sits at the belt.",
      link: "https://link.amazon/B03ZhjwQk",
      added: "2026-12-14",
      look: "skeleton-fit"
    }
  ],

  /*
    LOOKS: one full outfit, for the "Shop the look" pages.
    Pins that show several pieces link to  look.html#the-look-id
    In "pieces", use  item: "an-item-id"  for a find from the list above,
    or  name: "..." for a piece that is only there to show the styling (no button).
    Add  link: "..."  to such a piece only if you start selling it too.
  */
  looks: [
    {
      id: "burnt-orange-music-loft",
      title: "Burnt Orange Music Loft: orange swivel chair + silver CD player + black CD rack",
      photo: "img/burnt-orange-music-loft.jpg",
      alt: "Full room: orange swivel chair, silver CD player, black CD rack and brown geometric rug",
      intro: "Orange swivel chair, silver CD player, black CD rack and brown geometric rug, styled together in one room.",
      pieces: [
        { piece: "Chair", name: "Orange swivel chair", link: "https://link.amazon/B00CWIKBv" },
        { piece: "Player", name: "Silver CD player", link: "https://link.amazon/B0dwNvi2r" },
        { piece: "Rack", name: "Black CD rack", link: "https://link.amazon/B005kW56M" },
        { piece: "Rug", name: "Brown geometric rug", link: "https://link.amazon/B09PKLpzd" }
      ]
    },
    {
      id: "chrome-bachelor-den",
      title: "Chrome Bachelor Den: silver arc floor lamp + black faux leather lounge chair + silver side table",
      photo: "img/chrome-bachelor-den.jpg",
      alt: "Full room: silver arc floor lamp, black faux leather lounge chair, silver side table and grey shag rug",
      intro: "Silver arc floor lamp, black faux leather lounge chair, silver side table and grey shag rug, styled together in one room.",
      pieces: [
        { piece: "Lamp", name: "Silver arc floor lamp", link: "https://link.amazon/B09ILGaZd" },
        { piece: "Chair", name: "Black faux leather lounge chair", link: "https://link.amazon/B07VM2vnD" },
        { piece: "Table", name: "Silver side table", link: "https://link.amazon/B01EFYH2A" },
        { piece: "Rug", name: "Grey shag rug", link: "https://link.amazon/B0bfzan3m" }
      ]
    },
    {
      id: "midnight-reading-corner",
      title: "Midnight Reading Corner: brown accent chair + black floor lamp + walnut side table",
      photo: "img/midnight-reading-corner.jpg",
      alt: "Full room: brown accent chair, black floor lamp, walnut side table and grey throw blanket",
      intro: "Brown accent chair, black floor lamp, walnut side table and grey throw blanket, styled together in one room.",
      pieces: [
        { piece: "Chair", name: "Brown accent chair", link: "https://link.amazon/B09GFstUy" },
        { piece: "Lamp", name: "Black floor lamp", link: "https://link.amazon/B06yg80bv" },
        { piece: "Table", name: "Walnut side table", link: "https://link.amazon/B047XrZKi" },
        { piece: "Blanket", name: "Grey throw blanket", link: "https://link.amazon/B0eRIukzt" }
      ]
    },
    {
      id: "pit-lane-princess",
      title: "Pit Lane Princess: white cami top + grey pleated skirt + black leg warmers + black platform boots",
      photo: "img/pit-lane-princess.jpg",
      alt: "Full outfit: white cami top, grey pleated skirt, black leg warmers and black platform boots",
      intro: "White cami top, grey pleated skirt, black leg warmers and black platform boots, worn together.",
      pieces: [
        { piece: "Top", name: "White cami top", link: "https://link.amazon/B0hOG859c" },
        { piece: "Skirt", name: "Grey pleated skirt", link: "https://link.amazon/B00zSSo9G" },
        { piece: "Warmers", name: "Black leg warmers", link: "https://link.amazon/B02f4bJe6" },
        { piece: "Boots", name: "Black platform boots", link: "https://link.amazon/B09TQoN9y" }
      ]
    },
    {
      id: "warm-minimal-studio",
      title: "Warm Minimal Studio: black platform bed + rust duvet cover + white paper lantern + beige jute rug",
      photo: "img/warm-minimal-studio.jpg",
      alt: "Full room: black platform bed, rust duvet cover, white paper lantern and beige jute rug",
      intro: "Black platform bed, rust duvet cover, white paper lantern and beige jute rug, styled together in one room.",
      pieces: [
        { piece: "Bed", name: "Black platform bed", link: "https://link.amazon/B0ecmwZlC" },
        { piece: "Cover", name: "Rust duvet cover", link: "https://link.amazon/B00zp0NlF" },
        { piece: "Lantern", name: "White paper lantern", link: "https://link.amazon/B0f88RIMB" },
        { piece: "Rug", name: "Beige jute rug", link: "https://link.amazon/B0cYI8ZGJ" }
      ]
    },
    {
      id: "tennis-club-weekend",
      title: "Tennis Club Weekend: cream cricket sweater + white polo shirt + white pleated shorts",
      photo: "img/tennis-club-weekend.jpg",
      alt: "Full outfit: cream cricket sweater, white polo shirt, white pleated shorts and white leather sneakers",
      intro: "Cream cricket sweater, white polo shirt, white pleated shorts and white leather sneakers, worn together.",
      pieces: [
        { piece: "Sweater", name: "Cream cricket sweater", link: "https://link.amazon/B01NGuvsH" },
        { piece: "Shirt", name: "White polo shirt", link: "https://link.amazon/B0eCrLccH" },
        { piece: "Shorts", name: "White pleated shorts", link: "https://link.amazon/B07tCUJ6r" },
        { piece: "Sneakers", name: "White leather sneakers", link: "https://link.amazon/B0g4y3l4g" }
      ]
    },
    {
      id: "private-library-afternoon",
      title: "Private Library Afternoon: brown herringbone blazer + cream turtleneck + charcoal trousers",
      photo: "img/private-library-afternoon.jpg",
      alt: "Full outfit: brown herringbone blazer, cream turtleneck, charcoal trousers, dark brown loafers and brown leather watch",
      intro: "Brown herringbone blazer, cream turtleneck, charcoal trousers, dark brown loafers and brown leather watch, worn together.",
      pieces: [
        { piece: "Blazer", name: "Brown herringbone blazer", link: "https://link.amazon/B0fM56NCp" },
        { piece: "Turtleneck", name: "Cream turtleneck", link: "https://link.amazon/B043jQOWV" },
        { piece: "Trousers", name: "Charcoal trousers", link: "https://link.amazon/B0gN0CHQx" },
        { piece: "Loafers", name: "Dark brown loafers", link: "https://link.amazon/B099hEReK" },
        { piece: "Watch", name: "Brown leather watch", link: "https://link.amazon/B0iqvE2Ot" }
      ]
    },
    {
      id: "harbor-morning-polish",
      title: "Harbor Morning Polish: navy cable knit sweater + white oxford shirt + stone chinos",
      photo: "img/harbor-morning-polish.jpg",
      alt: "Full outfit: navy cable knit sweater, white oxford shirt, stone chinos and brown boat shoes",
      intro: "Navy cable knit sweater, white oxford shirt, stone chinos and brown boat shoes, worn together.",
      pieces: [
        { piece: "Sweater", name: "Navy cable knit sweater", link: "https://link.amazon/B0a9SlK4P" },
        { piece: "Shirt", name: "White oxford shirt", link: "https://link.amazon/B033lnK0q" },
        { piece: "Chinos", name: "Stone chinos", link: "https://link.amazon/B01ncapBY" },
        { piece: "Shoes", name: "Brown boat shoes", link: "https://link.amazon/B0b65XNGQ" }
      ]
    },
    {
      id: "midnight-zip-up",
      title: "Midnight Zip-Up: black rhinestone hoodie + dark grey baggy jeans + black studded belt",
      photo: "img/midnight-zip-up.jpg",
      alt: "Full outfit: black rhinestone hoodie, dark grey baggy jeans, black studded belt and silver chain necklace",
      intro: "Black rhinestone hoodie, dark grey baggy jeans, black studded belt and silver chain necklace, worn together.",
      pieces: [
        { piece: "Hoodie", name: "Black rhinestone hoodie", link: "https://link.amazon/B0aoB9p9q" },
        { piece: "Jeans", name: "Dark grey baggy jeans", link: "https://link.amazon/B09anYaxw" },
        { piece: "Belt", name: "Black studded belt", link: "https://link.amazon/B0iAg5jOn" },
        { piece: "Necklace", name: "Silver chain necklace", link: "https://link.amazon/B039c3N5S" }
      ]
    },
    {
      id: "skate-lot-throwback",
      title: "Skate Lot Throwback: red graphic tee + white long-sleeve tee + baggy denim jorts",
      photo: "img/skate-lot-throwback.jpg",
      alt: "Full outfit: red graphic tee, white long-sleeve tee, baggy denim jorts, black skate shoes and white crew socks",
      intro: "Red graphic tee, white long-sleeve tee, baggy denim jorts, black skate shoes and white crew socks, worn together.",
      pieces: [
        { piece: "Tee", name: "Red graphic tee", link: "https://link.amazon/B06pRWsKw" },
        { piece: "Tee", name: "White long-sleeve tee", link: "https://link.amazon/B0i3Z3xpm" },
        { piece: "Jorts", name: "Baggy denim jorts", link: "https://link.amazon/B033wFhrv" },
        { piece: "Shoes", name: "Black skate shoes", link: "https://link.amazon/B0febCdeH" },
        { piece: "Socks", name: "White crew socks", link: "https://link.amazon/B0febCdeH" }
      ]
    },
    {
      id: "coastal-morning-blues",
      title: "Coastal Morning Blues: light blue linen shirt + white crewneck tee + beige drawstring pants",
      photo: "img/coastal-morning-blues.jpg",
      alt: "Full outfit: light blue linen shirt, white crewneck tee, beige drawstring pants and tan suede loafers",
      intro: "Light blue linen shirt, white crewneck tee, beige drawstring pants and tan suede loafers, worn together.",
      pieces: [
        { piece: "Shirt", name: "Light blue linen shirt", link: "https://link.amazon/B0gafNocA" },
        { piece: "Tee", name: "White crewneck tee", link: "https://link.amazon/B023L1t32" },
        { piece: "Pants", name: "Beige drawstring pants", link: "https://link.amazon/B031I6DO2" },
        { piece: "Loafers", name: "Tan suede loafers", link: "https://link.amazon/B0fRNUEl8" }
      ]
    },
    {
      id: "midnight-arcade-cargo",
      title: "Midnight Arcade Cargo: black baby tee + olive cargo pants + white chunky sneakers",
      photo: "img/midnight-arcade-cargo.jpg",
      alt: "Full outfit: black baby tee, olive cargo pants, white chunky sneakers and silver chain belt",
      intro: "Black baby tee, olive cargo pants, white chunky sneakers and silver chain belt, worn together.",
      pieces: [
        { piece: "Tee", name: "Black baby tee", link: "https://link.amazon/B090VHcv1" },
        { piece: "Pants", name: "Olive cargo pants", link: "https://link.amazon/B03xdh7pk" },
        { piece: "Sneakers", name: "White chunky sneakers", link: "https://link.amazon/B03zMgp0K" },
        { piece: "Belt", name: "Silver chain belt", link: "https://link.amazon/B05AwxTx0" }
      ]
    },
    {
      id: "leopard-belt-fit",
      title: "Black tee + dark-wash jeans + leopard belt",
      photo: "img/black-tee-leopard-belt-fit.jpg",
      alt: "Full outfit: faded black tee, gold chain and bracelet, leopard print belt with a silver star buckle, dark-wash baggy jeans and wheat work boots",
      intro: "Black tee, dark denim and wheat boots, with a leopard print belt doing all the talking.",
      pieces: [
        { piece: "Top", item: "black-tee-dark-wash-jeans", name: "Faded black tee" },
        { piece: "Bottoms", name: "Dark-wash baggy jeans", link: "https://link.amazon/B05vLKjoL" },
        { piece: "Shoes", name: "Wheat work boots", link: "https://link.amazon/B056omIWg" },
        { piece: "Belt", name: "Leopard print belt with a silver star buckle" },
        { piece: "Extras", name: "Gold chain and gold bracelet" }
      ]
    },
    {
      id: "all-black-loafers-fit",
      title: "Black shirt + black trousers + loafers",
      photo: "img/all-black-loafers-fit.jpg",
      alt: "Full outfit: black button-up shirt open at the collar, gold pendant, gold watch, black leather belt, black straight-leg trousers and black penny loafers",
      intro: "All black, dressed up. An open-collar button-up tucked into creased trousers, black loafers and gold accents.",
      pieces: [
        { piece: "Top", item: "black-shirt-black-trousers", name: "Black button-up shirt" },
        { piece: "Bottoms", name: "Black straight-leg trousers", link: "https://link.amazon/B0deM7gHk" },
        { piece: "Belt", name: "Black leather belt" },
        { piece: "Shoes", name: "Black penny loafers" },
        { piece: "Extras", name: "Gold pendant, gold ring and gold watch" }
      ]
    },
    {
      id: "blue-sweatpants-fit",
      title: "Black tank + royal blue sweatpants",
      photo: "img/blue-sweatpants-tank-fit.jpg",
      alt: "Full outfit: silver chain, black ribbed tank top, silver watch, royal blue wide-leg sweatpants and white low-top sneakers",
      intro: "Night out, easy mode. A black ribbed tank, bright blue wide-leg sweats and clean white sneakers.",
      pieces: [
        { piece: "Top", item: "black-tank-blue-sweatpants", name: "Black ribbed tank" },
        { piece: "Bottoms", name: "Royal blue wide-leg sweatpants", link: "https://link.amazon/B07UeqGO9" },
        { piece: "Shoes", name: "White low-top sneakers" },
        { piece: "Extras", name: "Silver chain and silver watch" }
      ]
    },
    {
      id: "steve-rogers-fit",
      title: "Steve Rogers: cream tee + khaki chinos",
      photo: "img/steve-rogers-pin.jpg",
      alt: "Full outfit: fitted cream crewneck tee, relaxed khaki chinos, dark brown leather boots and a black leather jacket carried over the arm",
      intro: "Captain America on his day off. A fitted cream tee and worn-in khakis, with brown boots and a leather jacket for later.",
      pieces: [
        { piece: "Top", item: "steve-rogers-fit", name: "Fitted cream crewneck tee" },
        { piece: "Bottoms", name: "Relaxed khaki chinos", link: "https://link.amazon/B02cy9blM" },
        { piece: "Jacket", name: "Black leather jacket" },
        { piece: "Shoes", name: "Dark brown leather boots" }
      ]
    },
    {
      id: "wolverine-fit",
      title: "Wolverine: leather jacket + white tee + jeans",
      photo: "img/wolverine-pin.jpg",
      alt: "Full outfit: black leather cafe racer jacket, white crewneck tee, black leather belt, dark-wash straight jeans and black lace-up boots",
      intro: "Logan never needed more than this. Black leather, a white tee, dark denim and boots that can take a beating.",
      pieces: [
        { piece: "Jacket", item: "wolverine-fit", name: "Black leather jacket" },
        { piece: "Top", name: "White crewneck tee", link: "https://link.amazon/B0eDFGVrV" },
        { piece: "Bottoms", name: "Dark-wash straight jeans", link: "https://link.amazon/B01ZYhB0Z" },
        { piece: "Belt", name: "Black leather belt" },
        { piece: "Shoes", name: "Black lace-up boots" }
      ]
    },
    {
      id: "rogue-fit",
      title: "Retro Rogue: leather jacket + olive mini skirt",
      photo: "img/rogue-pin.jpg",
      alt: "Full outfit: camo NY cap, layered silver necklaces, oversized brown leather jacket, mustard tank, black double-grommet belt, olive mini skirt, cream shoulder bag, yellow gloves, sheer black tights and black combat boots",
      intro: "Rogue's green and gold, worn for the street. A brown leather jacket, mustard top and olive mini, with yellow gloves as the nod to the comics.",
      pieces: [
        { piece: "Jacket", item: "rogue-fit", name: "Oversized brown leather jacket" },
        { piece: "Top", name: "Mustard fitted top", link: "https://link.amazon/B06GAgAU7" },
        { piece: "Bottoms", name: "Olive mini skirt", link: "https://link.amazon/B07lg2W8l" },
        { piece: "Belt", name: "Black double-grommet belt", link: "https://link.amazon/B02EAbqvN" },
        { piece: "Shoes", name: "Black combat boots with sheer black tights" },
        { piece: "Extras", name: "Camo NY cap, yellow gloves, layered silver necklaces and cream shoulder bag" }
      ]
    },
    {
      id: "cyclops-fit",
      title: "Cyclops: red shades + leather + black denim",
      photo: "img/cyclops-pin.jpg",
      alt: "Full outfit: red-lens wraparound sunglasses, black leather collared jacket, red tee, washed black baggy jeans and red suede sneakers with white stripes",
      intro: "Scott Summers in red and black. Red-lens shades and a red tee under black leather, with black baggy jeans and red sneakers.",
      pieces: [
        { piece: "Shades", item: "cyclops-fit", name: "Red-lens wraparound sunglasses" },
        { piece: "Jacket", name: "Black leather jacket", link: "https://link.amazon/B01BvSbtO" },
        { piece: "Top", name: "Red tee", link: "https://link.amazon/B03M4ZlGX" },
        { piece: "Bottoms", name: "Washed black baggy jeans", link: "https://link.amazon/B0fDe2QTg" },
        { piece: "Shoes", name: "Red suede sneakers with white stripes" }
      ]
    },
    {
      id: "loki-fit",
      title: "Loki: shirt + tie + brown pleated trousers",
      photo: "img/loki-pin.jpg",
      alt: "Full outfit: cream and navy NY cap, tan canvas jacket, cream button-up shirt, rust knit tie, black belt, brown pleated wide-leg trousers, black knit tote and brown boots",
      intro: "Loki's TVA browns, made wearable. A cream shirt and rust tie under a tan jacket, with deep brown pleated wide-legs and brown boots.",
      pieces: [
        { piece: "Shirt", item: "loki-fit", name: "Cream button-up shirt" },
        { piece: "Tie", name: "Rust tie", link: "https://link.amazon/B06teOHNZ" },
        { piece: "Bottoms", name: "Brown pleated wide-leg trousers", link: "https://link.amazon/B08nrrDpw" },
        { piece: "Jacket", name: "Tan canvas jacket" },
        { piece: "Shoes", name: "Brown boots" },
        { piece: "Extras", name: "Cream and navy NY cap, black belt and black knit tote" }
      ]
    },
    {
      id: "pink-sweatpants-fit",
      title: "Black tee + pink sweatpants",
      photo: "img/pink-sweatpants-fit.jpg",
      alt: "Full outfit: white paisley bandana, black crewneck tee, silver watch, pink wide-leg sweatpants with a cream drawstring and grey and white chunky sneakers",
      intro: "One loud piece, everything else quiet. Pink wide-leg sweatpants carry the fit; a plain black tee and a white bandana keep it easy.",
      pieces: [
        { piece: "Top", item: "black-tee-pink-sweatpants", name: "Black crewneck tee" },
        { piece: "Bottoms", name: "Pink wide-leg sweatpants", link: "https://link.amazon/B0cYcaEjO" },
        { piece: "Head", name: "White paisley bandana" },
        { piece: "Shoes", name: "Grey and white chunky sneakers" },
        { piece: "Extras", name: "Silver watch" }
      ]
    },
    {
      id: "sleeveless-tank-fit",
      title: "Acid-wash tank + grey sweatpants",
      photo: "img/sleeveless-tank-fit.jpg",
      alt: "Full outfit: black paisley bandana, black sunglasses, silver chain with pendants, brown acid-wash sleeveless tee, heather grey wide-leg sweatpants, silver bracelet and rings, and wheat work boots",
      intro: "Summer comfy. A washed brown tank over wide grey sweatpants, with wheat boots and a black bandana to toughen it up.",
      pieces: [
        { piece: "Top", item: "acid-wash-tank-grey-sweatpants", name: "Brown acid-wash sleeveless tee" },
        { piece: "Bottoms", name: "Heather grey wide-leg sweatpants", link: "https://link.amazon/B09yaiJNO" },
        { piece: "Shoes", name: "Wheat work boots", link: "https://link.amazon/B0hAX5myD" },
        { piece: "Head", name: "Black paisley bandana" },
        { piece: "Extras", name: "Black sunglasses, silver chain with pendants, silver bracelet and rings" }
      ]
    },
    {
      id: "white-tee-jeans-fit",
      title: "White tee + vintage baggy jeans",
      photo: "img/white-tee-baggy-jeans-fit.jpg",
      alt: "Full outfit: plain white tee, silver chain, silver watch, black belt, vintage-wash baggy jeans with whiskering and wheat work boots",
      intro: "The classic. A clean white tee, the baggiest vintage-wash jeans you can find and wheat boots. Nothing else needed.",
      pieces: [
        { piece: "Top", item: "white-tee-baggy-jeans", name: "Plain white tee" },
        { piece: "Bottoms", name: "Vintage-wash baggy jeans", link: "https://link.amazon/B06nEM8d0" },
        { piece: "Shoes", name: "Wheat work boots", link: "https://link.amazon/B0f7z0EK4" },
        { piece: "Belt", name: "Black leather belt" },
        { piece: "Extras", name: "Silver chain and silver watch" }
      ]
    },
    {
      id: "spider-jorts-fit",
      title: "Black tee + spider-web jorts",
      photo: "img/spider-jorts-fit.jpg",
      alt: "Full outfit: black beanie, layered silver chains, black fitted tee, black oval-buckle belt, silver wallet chain, faded spider-web print jorts, white socks and black sneakers",
      intro: "Y2K summer. A fitted black tee over long spider-web jorts, with a wallet chain, white socks and all-black sneakers.",
      pieces: [
        { piece: "Top", item: "black-tee-spider-jorts", name: "Black fitted tee" },
        { piece: "Bottoms", name: "Spider-web print baggy jorts", link: "https://link.amazon/B06Kb8UjM" },
        { piece: "Head", name: "Black beanie" },
        { piece: "Belt", name: "Black belt with an oval silver buckle" },
        { piece: "Shoes", name: "Black sneakers with white crew socks" },
        { piece: "Extras", name: "Layered silver chains, wallet chain and silver watch" }
      ]
    },
    {
      id: "grey-crewneck-fit",
      title: "Red NY cap + grey crewneck + long shorts",
      photo: "img/grey-crewneck-fit.jpg",
      alt: "Full outfit: red NY baseball cap, black glasses, heather grey oversized crewneck sweatshirt, black long shorts, white crew socks and black high-top canvas sneakers",
      intro: "Grey, black and one hit of red. An oversized crewneck over long black shorts, high-tops with white socks pulled up and a red NY cap.",
      pieces: [
        { piece: "Cap", item: "red-ny-cap-grey-crewneck", name: "Red NY baseball cap" },
        { piece: "Top", name: "Heather grey oversized crewneck", link: "https://link.amazon/B00jShOqi" },
        { piece: "Bottoms", name: "Black long shorts" },
        { piece: "Shoes", name: "Black high-top canvas sneakers with white crew socks" },
        { piece: "Extras", name: "Black glasses" }
      ]
    },
    {
      id: "black-shirt-fit",
      title: "All-black shirt + pleated wide-legs",
      photo: "img/black-shirt-pleated-fit.jpg",
      alt: "Full outfit: black button-up shirt with rolled sleeves, gold pendant necklace, black leather belt, high-waisted black pleated wide-leg trousers, silver watch, gold bracelets and black shoes",
      intro: "All black, all clean. A loose black shirt tucked into high-waisted pleated wide-legs, with gold and silver jewellery to break it up.",
      pieces: [
        { piece: "Shirt", item: "black-shirt-pleated-trousers", name: "Black button-up shirt" },
        { piece: "Bottoms", name: "Black pleated wide-leg trousers", link: "https://link.amazon/B0gEZEtqC" },
        { piece: "Belt", name: "Black leather belt" },
        { piece: "Shoes", name: "Black leather shoes" },
        { piece: "Extras", name: "Gold pendant necklace, gold bracelets, rings and silver watch" }
      ]
    },
    {
      id: "cable-knit-fit",
      title: "Cable-knit quarter-zip + grey sweatpants",
      photo: "img/cable-knit-zip-fit.jpg",
      alt: "Full outfit: dark green cap, black cable-knit quarter-zip sweater, white tee, heather grey straight-leg sweatpants, silver watch and white leather sneakers",
      intro: "Old-money comfort. A black cable-knit quarter-zip dresses up heather grey sweatpants; a dark green cap and clean white sneakers finish it.",
      pieces: [
        { piece: "Sweater", item: "black-cable-knit-quarter-zip", name: "Black cable-knit quarter-zip sweater" },
        { piece: "Bottoms", name: "Heather grey straight-leg sweatpants", link: "https://link.amazon/B02vXNx9j" },
        { piece: "Top", name: "White tee" },
        { piece: "Cap", name: "Dark green baseball cap" },
        { piece: "Shoes", name: "White leather sneakers" },
        { piece: "Extras", name: "Silver watch" }
      ]
    },
    {
      id: "ny-cap-fit",
      title: "NY cap + faded tee + baggy denim",
      photo: "img/ny-cap-fit.jpg",
      alt: "Full outfit: black NY fitted cap, faded maroon distressed tee, purple plaid shirt underneath, silver dog tag chain, brown leather belt, vintage-wash baggy jeans and grey canvas sneakers",
      intro: "Y2K skater energy. A black NY cap up top, a faded maroon tee over a plaid layer and vintage-wash baggy jeans stacked over canvas sneakers.",
      pieces: [
        { piece: "Cap", item: "black-ny-cap", name: "Black NY fitted cap" },
        { piece: "Top", name: "Faded maroon distressed tee" },
        { piece: "Layer", name: "Purple plaid shirt" },
        { piece: "Bottoms", name: "Vintage-wash baggy jeans" },
        { piece: "Shoes", name: "Grey canvas high-top sneakers" },
        { piece: "Extras", name: "Silver dog tag chain, brown leather belt and silver watch" }
      ]
    },
    {
      id: "leather-jacket-fit",
      title: "Leather bomber + charcoal pleated trousers",
      photo: "img/leather-jacket-fit.jpg",
      alt: "Full outfit: black leather bomber jacket, white ribbed tank, gold cross necklace, charcoal pleated wide-leg trousers and chunky black loafers",
      intro: "A dressed-up city fit. The black leather bomber does the work; a white tank and charcoal pleated wide-legs keep it clean.",
      pieces: [
        { piece: "Jacket", item: "black-leather-jacket", name: "Black leather bomber jacket" },
        { piece: "Top", name: "White ribbed tank" },
        { piece: "Bottoms", name: "Charcoal pleated wide-leg trousers" },
        { piece: "Shoes", name: "Chunky black leather loafers" },
        { piece: "Extras", name: "Gold cross necklace, rings and watch" }
      ]
    },
    {
      id: "fleece-tie-fit",
      title: "Shirt and tie + black wide-leg denim",
      photo: "img/fleece-tie-fit.jpg",
      alt: "Full outfit: black full-zip fleece jacket, white button-up shirt, black tie, black belt with a silver buckle, washed black wide-leg jeans and black leather shoes",
      intro: "Office-core with a street edge. A white shirt and black tie under a zip fleece, grounded by washed black wide-leg denim.",
      pieces: [
        { piece: "Jacket", item: "black-fleece-jacket", name: "Black full-zip fleece jacket" },
        { piece: "Shirt", name: "White button-up shirt" },
        { piece: "Tie", name: "Black tie", link: "https://link.amazon/B0hUlGFus" },
        { piece: "Bottoms", name: "Washed black wide-leg jeans", link: "https://link.amazon/B0gobNWfO" },
        { piece: "Shoes", name: "Black leather shoes" },
        { piece: "Extras", name: "Black belt with a silver buckle" }
      ]
    },
    {
      id: "carhartt-fit",
      title: "Carhartt jacket + cream pleated pants",
      photo: "img/carhartt-jacket-fit.jpg",
      alt: "Full outfit: brown Carhartt canvas jacket with a sherpa-lined hood, white graphic tee, chunky silver chain necklace, cream pleated wide-leg pants, layered silver star chain and black sneakers",
      intro: "A cold-weather workwear fit. The brown canvas jacket carries it; cream pleated wide-legs and a layered star chain keep it light.",
      pieces: [
        { piece: "Jacket", item: "carhartt-jacket", name: "Carhartt Bartlett jacket with sherpa hood" },
        { piece: "Top", name: "White graphic tee" },
        { piece: "Bottoms", name: "Cream pleated wide-leg pants", link: "https://link.amazon/B07tPrp3k" },
        { piece: "Chain", name: "Three-layer silver star pants chain", link: "https://link.amazon/B0ezCFVgC" },
        { piece: "Shoes", name: "Black sneakers" },
        { piece: "Extras", name: "Chunky silver chain necklace and silver watch" }
      ]
    },
    {
      id: "graffiti-fit",
      title: "Graphic tee + baggy denim",
      photo: "img/graffiti-tee-fit.jpg",
      alt: "Full outfit: black oversized graphic tee, light-wash baggy jeans, olive sneakers, pearl cross necklace and gold rings",
      intro: "An easy summer-to-fall streetwear fit. The oversized graphic tee carries it; light-wash baggy jeans keep it relaxed.",
      pieces: [
        { piece: "Top", item: "graffiti-tee", name: "Oversized graffiti graphic tee" },
        { piece: "Bottoms", name: "Light-wash baggy jeans", link: "https://link.amazon/B08ubuSle" },
        { piece: "Shoes", name: "Olive high-top sneakers" },
        { piece: "Extras", name: "Pearl cross necklace and gold rings" }
      ]
    },
    {
      id: "skeleton-fit",
      title: "Skeleton long sleeve + black wide-legs",
      photo: "img/skeleton-waffle-fit.jpg",
      alt: "Full outfit: cream skeleton-print waffle long sleeve, washed black wide-leg jeans, black belt with carabiner clip and wheat work boots",
      intro: "A grunge-leaning fit for cooler days: the skeleton print up top, washed black wide-legs and wheat work boots.",
      pieces: [
        { piece: "Top", item: "skeleton-waffle-long-sleeve" },
        { piece: "Bottoms", name: "Washed black wide-leg jeans" },
        { piece: "Shoes", name: "Wheat work boots" },
        { piece: "Extras", name: "Black belt with carabiner clip" }
      ]
    },
    {
      id: "vinyl-listening-room",
      title: "Mid-century vinyl listening room",
      photo: "img/vinyl-listening-room.jpg",
      alt: "Full room: wood record cabinet on black legs with a turntable, two bookshelf speakers and a glowing orange lamp, a green corduroy sofa, walnut coffee table and red patterned rug",
      intro: "A corner made for playing records. The cabinet holds the vinyl, the turntable and speakers sit on top, and one orange lamp warms up the whole room.",
      // To add a button to a piece below, put  link: "https://link.amazon/..."  after its name.
      pieces: [
        { piece: "Lamp", name: "Glowing orange lamp (close match)", link: "https://link.amazon/B0hPdQDf2" },
        { piece: "Turntable", name: "Wood turntable with a clear lid" },
        { piece: "Speakers", name: "Wood bookshelf speakers, set of two" },
        { piece: "Cabinet", name: "Mid-century record cabinet on black legs" },
        { piece: "Rug", name: "Red patterned vintage-style rug" },
        { piece: "Table", name: "Oval walnut coffee table" },
        { piece: "Extras", name: "Green corduroy sofa, rust cushion, cream throw and a tall potted plant" }
      ]
    },
    {
      id: "black-white-den",
      title: "Black and white den",
      photo: "img/black-white-den-room.jpg",
      alt: "Full room: round black 8-ball rug, glowing orange mushroom lamp, black and white checkered throw on a black bed, green street signs, framed black and white posters and a wood desk with white drawers",
      intro: "A moody black and white room with warm light. The 8-ball rug and checker throw carry the pattern; the mushroom lamp and street signs add colour.",
      pieces: [
        { piece: "Rug", item: "black-white-den", name: "Round black 8-ball rug" },
        { piece: "Lamp", name: "Glowing mushroom lamp (close match)", link: "https://link.amazon/B0hPdQDf2" },
        { piece: "Throw", name: "Graphic throw blanket (close match)", link: "https://link.amazon/B0auqmUFF" },
        { piece: "Wall", name: "Green street sign", link: "https://link.amazon/B01tD3hHN" },
        { piece: "Extras", name: "Framed black and white posters, floating shelf and plants" }
      ]
    },
    {
      id: "sneaker-wall-room",
      title: "Sneaker wall + open closet",
      photo: "img/sneaker-wall-room.jpg",
      alt: "Full room: black pipe clothing rack with a top shelf, black and grey tees on wooden hangers, clear LED sneaker shelves beside a black framed mirror, six clear sneaker boxes, a black dresser with a digital clock and a mushroom lamp, plants and black figures",
      intro: "A collector's room. Sneakers go on lit wall shelves and in clear stacked boxes, and the tees hang on an open pipe rack instead of hiding in a closet.",
      pieces: [
        { piece: "Rack", item: "sneaker-wall-room", name: "Black pipe clothing rack with top shelf" },
        { piece: "Shelves", name: "Clear LED sneaker display shelves", link: "https://link.amazon/B02dtlEcy" },
        { piece: "Storage", name: "Clear drop-front sneaker boxes, 6 stacked 3 over 3", link: "https://link.amazon/B0cK5WfOG" },
        { piece: "Clock", name: "Digital clock with temperature and date", link: "https://link.amazon/B03BwoO3r" },
        { piece: "Extras", name: "Black dresser, tall black mirror, plants and black figures" }
      ]
    }
  ]
};
