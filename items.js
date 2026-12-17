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
    pinterest: "https://www.pinterest.com/denanddenim/", // change to your real Pinterest profile link
    tiktok: "https://www.tiktok.com/@denanddenim",        // change to your real TikTok profile link
    email: ""                                           // optional: a contact email for the About page
  },

  items: [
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
    }
  ]
};
