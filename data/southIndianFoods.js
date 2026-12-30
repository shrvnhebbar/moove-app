// Vegetarian South Indian dishes, stored as recipes so calories always follow from
// the ingredients. `ingredients` are uncooked grams for one batch, `yield` is the
// cooked weight of that batch, and `portions` are cooked grams per serving size.
// Recipes, cooked weights and portion sizes are estimates - adjust them freely.
// `fried: true` means the oil listed is what the food absorbs, not what it is fried in.
export const SOUTH_INDIAN_CATEGORY = "South Indian";

export const SOUTH_INDIAN_FOODS = [
  // Idli
  {
    id: "si-idli", name: "Idli", yield: 240, defaultPortion: 1,
    portions: [{ label: "Small", grams: 30 }, { label: "Medium", grams: 40 }, { label: "Large", grams: 60 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25]],
  },
  {
    id: "si-mini-idli", name: "Mini idli", yield: 240, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 15 }, { label: "10 pieces", grams: 150 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25]],
  },
  {
    id: "si-thatte-idli", name: "Thatte idli", yield: 240, defaultPortion: 1,
    portions: [{ label: "Small", grams: 80 }, { label: "Medium", grams: 100 }, { label: "Large", grams: 130 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25]],
  },
  {
    id: "si-rava-idli", name: "Rava idli", yield: 250, defaultPortion: 1,
    portions: [{ label: "Small", grams: 45 }, { label: "Medium", grams: 60 }, { label: "Large", grams: 80 }],
    ingredients: [["sooji", 80], ["curd", 60], ["oil", 6], ["chana_dal", 3], ["cashew", 3], ["carrot", 10]],
  },
  {
    id: "si-ragi-idli", name: "Ragi idli", yield: 240, defaultPortion: 1,
    portions: [{ label: "Small", grams: 35 }, { label: "Medium", grams: 50 }, { label: "Large", grams: 65 }],
    ingredients: [["ragi", 50], ["rice_parboiled", 25], ["urad_dal", 25]],
  },
  {
    id: "si-kanchipuram-idli", name: "Kanchipuram idli", yield: 250, defaultPortion: 1,
    portions: [{ label: "Small", grams: 50 }, { label: "Medium", grams: 80 }, { label: "Large", grams: 100 }],
    ingredients: [["rice_parboiled", 70], ["urad_dal", 30], ["ghee", 8], ["cumin", 2], ["pepper", 2], ["cashew", 5]],
  },
  {
    id: "si-ghee-podi-idli", name: "Ghee podi idli", yield: 270, defaultPortion: 0,
    portions: [{ label: "1 idli", grams: 45 }, { label: "2 idlis", grams: 90 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["ghee", 14], ["chana_dal", 8], ["urad_dal", 6], ["red_chilli", 3]],
  },
  // Dosa
  {
    id: "si-plain-dosa", name: "Plain dosa", yield: 200, defaultPortion: 1,
    portions: [{ label: "Small", grams: 55 }, { label: "Medium", grams: 80 }, { label: "Large", grams: 120 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 5]],
  },
  {
    id: "si-set-dosa", name: "Set dosa", yield: 220, defaultPortion: 1,
    portions: [{ label: "Small", grams: 35 }, { label: "Medium", grams: 50 }, { label: "Large", grams: 65 }],
    ingredients: [["rice_parboiled", 70], ["urad_dal", 20], ["poha", 10], ["oil", 4]],
  },
  {
    id: "si-paper-dosa", name: "Paper dosa", yield: 180, defaultPortion: 1,
    portions: [{ label: "Small", grams: 50 }, { label: "Medium", grams: 70 }, { label: "Large", grams: 100 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 7]],
  },
  {
    id: "si-onion-dosa", name: "Onion dosa", yield: 235, defaultPortion: 1,
    portions: [{ label: "Small", grams: 70 }, { label: "Medium", grams: 100 }, { label: "Large", grams: 140 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 7], ["onion", 35]],
  },
  {
    id: "si-masala-dosa", name: "Masala dosa", yield: 345, defaultPortion: 1,
    portions: [{ label: "Small", grams: 120 }, { label: "Medium", grams: 170 }, { label: "Large", grams: 230 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 14], ["potato", 90], ["onion", 40]],
  },
  {
    id: "si-ghee-roast-dosa", name: "Ghee roast dosa", yield: 200, defaultPortion: 1,
    portions: [{ label: "Small", grams: 70 }, { label: "Medium", grams: 100 }, { label: "Large", grams: 140 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["ghee", 14]],
  },
  {
    id: "si-benne-butter-dose", name: "Benne (butter) dose", yield: 220, defaultPortion: 1,
    portions: [{ label: "Small", grams: 80 }, { label: "Medium", grams: 110 }, { label: "Large", grams: 140 }],
    ingredients: [["rice_parboiled", 70], ["urad_dal", 20], ["poha", 10], ["ghee", 14]],
  },
  {
    id: "si-rava-dosa", name: "Rava dosa", yield: 250, defaultPortion: 1,
    portions: [{ label: "Small", grams: 55 }, { label: "Medium", grams: 80 }, { label: "Large", grams: 110 }],
    ingredients: [["sooji", 40], ["rice_raw", 40], ["maida", 20], ["oil", 14], ["onion", 10]],
  },
  {
    id: "si-ragi-dosa", name: "Ragi dosa", yield: 230, defaultPortion: 1,
    portions: [{ label: "Small", grams: 50 }, { label: "Medium", grams: 70 }, { label: "Large", grams: 100 }],
    ingredients: [["ragi", 60], ["rice_parboiled", 20], ["urad_dal", 20], ["oil", 8]],
  },
  {
    id: "si-pesarattu", name: "Pesarattu", yield: 240, defaultPortion: 1,
    portions: [{ label: "Small", grams: 60 }, { label: "Medium", grams: 90 }, { label: "Large", grams: 120 }],
    ingredients: [["green_gram", 90], ["rice_raw", 10], ["oil", 8], ["onion", 20]],
  },
  {
    id: "si-adai", name: "Adai", yield: 230, defaultPortion: 1,
    portions: [{ label: "Small", grams: 60 }, { label: "Medium", grams: 80 }, { label: "Large", grams: 110 }],
    ingredients: [["rice_parboiled", 40], ["toor_dal", 20], ["chana_dal", 25], ["urad_dal", 15], ["oil", 10]],
  },
  {
    id: "si-neer-dosa", name: "Neer dosa", yield: 260, defaultPortion: 1,
    portions: [{ label: "Small", grams: 30 }, { label: "Medium", grams: 45 }, { label: "Large", grams: 60 }],
    ingredients: [["rice_raw", 90], ["coconut_fresh", 10], ["oil", 3]],
  },
  // Uttapam, appam and roti
  {
    id: "si-uttapam", name: "Uttapam", yield: 220, defaultPortion: 1,
    portions: [{ label: "Small", grams: 90 }, { label: "Medium", grams: 120 }, { label: "Large", grams: 160 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 8]],
  },
  {
    id: "si-onion-tomato-uttapam", name: "Onion tomato uttapam", yield: 290, defaultPortion: 1,
    portions: [{ label: "Small", grams: 100 }, { label: "Medium", grams: 140 }, { label: "Large", grams: 180 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 8], ["onion", 40], ["tomato", 30]],
  },
  {
    id: "si-paniyaram-paddu", name: "Paniyaram / paddu", yield: 225, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 20 }, { label: "6 pieces", grams: 120 }],
    ingredients: [["rice_parboiled", 75], ["urad_dal", 25], ["oil", 10], ["onion", 15]],
  },
  {
    id: "si-appam", name: "Appam", yield: 240, defaultPortion: 1,
    portions: [{ label: "Small", grams: 40 }, { label: "Medium", grams: 60 }, { label: "Large", grams: 80 }],
    ingredients: [["rice_raw", 90], ["coconut_fresh", 25], ["sugar", 5]],
  },
  {
    id: "si-idiyappam", name: "Idiyappam", yield: 280, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 35 }, { label: "3 pieces", grams: 105 }],
    ingredients: [["rice_raw", 100]],
  },
  {
    id: "si-puttu-rice", name: "Puttu (rice)", yield: 215, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 100 }, { label: "2 pieces", grams: 200 }],
    ingredients: [["rice_raw", 85], ["coconut_fresh", 20]],
  },
  {
    id: "si-akki-roti", name: "Akki roti", yield: 190, defaultPortion: 1,
    portions: [{ label: "Small", grams: 55 }, { label: "Medium", grams: 75 }, { label: "Large", grams: 100 }],
    ingredients: [["rice_raw", 80], ["onion", 30], ["coconut_fresh", 10], ["oil", 8]],
  },
  {
    id: "si-ragi-roti", name: "Ragi roti", yield: 190, defaultPortion: 1,
    portions: [{ label: "Small", grams: 55 }, { label: "Medium", grams: 75 }, { label: "Large", grams: 100 }],
    ingredients: [["ragi", 80], ["onion", 30], ["oil", 7]],
  },
  {
    id: "si-ragi-mudde", name: "Ragi mudde", yield: 290, defaultPortion: 1,
    portions: [{ label: "Small", grams: 100 }, { label: "Medium", grams: 150 }, { label: "Large", grams: 200 }],
    ingredients: [["ragi", 100]],
  },
  // Upma, pongal and poha
  {
    id: "si-upma-sooji", name: "Upma (sooji)", yield: 400, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["sooji", 100], ["oil", 14], ["onion", 40], ["urad_dal", 5], ["chana_dal", 5], ["peanut", 5]],
  },
  {
    id: "si-khara-bath", name: "Khara bath", yield: 450, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["sooji", 100], ["oil", 18], ["onion", 30], ["tomato", 30], ["carrot", 20], ["beans", 20]],
  },
  {
    id: "si-vermicelli-upma", name: "Vermicelli upma", yield: 380, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["vermicelli", 100], ["oil", 13], ["onion", 40], ["carrot", 20], ["peanut", 8]],
  },
  {
    id: "si-poha-avalakki", name: "Poha / avalakki", yield: 330, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["poha", 100], ["oil", 14], ["onion", 40], ["peanut", 12], ["potato", 30]],
  },
  {
    id: "si-ven-pongal", name: "Ven pongal", yield: 460, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["rice_raw", 70], ["moong_dal", 30], ["ghee", 18], ["cashew", 5], ["pepper", 2], ["cumin", 2]],
  },
  {
    id: "si-kesari-bath", name: "Kesari bath", yield: 350, defaultPortion: 0,
    portions: [{ label: "1 small cup", grams: 80 }, { label: "1 katori", grams: 150 }],
    ingredients: [["sooji", 80], ["sugar", 75], ["ghee", 35], ["cashew", 6]],
  },
  {
    id: "si-sweet-pongal", name: "Sweet pongal", yield: 420, defaultPortion: 0,
    portions: [{ label: "1 small cup", grams: 80 }, { label: "1 katori", grams: 150 }],
    ingredients: [["rice_raw", 60], ["moong_dal", 20], ["jaggery", 90], ["ghee", 25], ["cashew", 8], ["milk", 50]],
  },
  // Rice dishes
  {
    id: "si-puliyogare-tamarind-rice", name: "Puliyogare (tamarind rice)", yield: 320, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["oil", 14], ["tamarind", 15], ["peanut", 10], ["chana_dal", 5], ["urad_dal", 3], ["jaggery", 6], ["red_chilli", 3], ["sesame", 3]],
  },
  {
    id: "si-lemon-rice-chitranna", name: "Lemon rice (chitranna)", yield: 320, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["oil", 13], ["peanut", 10], ["chana_dal", 5], ["urad_dal", 3]],
  },
  {
    id: "si-curd-rice", name: "Curd rice", yield: 410, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 70], ["curd", 150], ["milk", 40], ["oil", 4]],
  },
  {
    id: "si-tomato-rice", name: "Tomato rice", yield: 380, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["oil", 13], ["tomato", 80], ["onion", 40]],
  },
  {
    id: "si-coconut-rice", name: "Coconut rice", yield: 350, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["coconut_fresh", 40], ["oil", 10], ["peanut", 8], ["chana_dal", 4]],
  },
  {
    id: "si-vangi-bath", name: "Vangi bath", yield: 410, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["brinjal", 80], ["oil", 15], ["peanut", 10], ["onion", 20], ["coconut_dry", 5]],
  },
  {
    id: "si-bisi-bele-bath", name: "Bisi bele bath", yield: 560, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 300 }],
    ingredients: [["rice_raw", 60], ["toor_dal", 40], ["oil", 8], ["ghee", 8], ["carrot", 30], ["beans", 30], ["onion", 20], ["coconut_dry", 8], ["tamarind", 10], ["peanut", 8]],
  },
  {
    id: "si-vegetable-pulao-rice-bath", name: "Vegetable pulao / rice bath", yield: 420, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["oil", 13], ["carrot", 30], ["beans", 30], ["onion", 30]],
  },
  {
    id: "si-sesame-rice", name: "Sesame rice", yield: 320, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 250 }],
    ingredients: [["rice_parboiled", 100], ["sesame", 15], ["oil", 10], ["urad_dal", 4], ["red_chilli", 3]],
  },
  {
    id: "si-sambar-rice", name: "Sambar rice", yield: 460, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 300 }],
    ingredients: [["rice_parboiled", 60], ["toor_dal", 30], ["oil", 9], ["carrot", 25], ["drumstick", 25], ["onion", 20], ["tomato", 30], ["tamarind", 8]],
  },
  {
    id: "si-rasam-rice", name: "Rasam rice", yield: 380, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }, { label: "1 plate", grams: 300 }],
    ingredients: [["rice_parboiled", 70], ["toor_dal", 8], ["oil", 3], ["tomato", 30]],
  },
  // Sambar, rasam and curries
  {
    id: "si-sambar", name: "Sambar", yield: 500, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 40], ["oil", 5], ["onion", 30], ["tomato", 30], ["drumstick", 30], ["brinjal", 30], ["carrot", 20], ["tamarind", 8], ["coconut_fresh", 8]],
  },
  {
    id: "si-tiffin-sambar-idli-sambar", name: "Tiffin sambar (idli sambar)", yield: 520, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 25], ["moong_dal", 15], ["oil", 5], ["onion", 30], ["tomato", 40], ["tamarind", 5], ["jaggery", 4]],
  },
  {
    id: "si-rasam", name: "Rasam", yield: 600, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 10], ["tomato", 80], ["tamarind", 8], ["oil", 4], ["pepper", 2], ["cumin", 2]],
  },
  {
    id: "si-lemon-rasam", name: "Lemon rasam", yield: 600, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 15], ["tomato", 40], ["oil", 4], ["pepper", 2]],
  },
  {
    id: "si-pappu-plain-dal", name: "Pappu (plain dal)", yield: 250, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 50], ["oil", 6], ["onion", 10], ["tomato", 20]],
  },
  {
    id: "si-greens-dal-soppu-keerai", name: "Greens dal (soppu / keerai)", yield: 350, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["toor_dal", 35], ["spinach", 150], ["oil", 6], ["onion", 20]],
  },
  {
    id: "si-majjige-huli-mor-kuzhambu", name: "Majjige huli / mor kuzhambu", yield: 380, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["curd", 150], ["coconut_fresh", 30], ["chana_dal", 8], ["ash_gourd", 100], ["oil", 5]],
  },
  {
    id: "si-kootu", name: "Kootu", yield: 350, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["moong_dal", 30], ["ash_gourd", 150], ["coconut_fresh", 25], ["oil", 5]],
  },
  {
    id: "si-vegetable-sagu", name: "Vegetable sagu", yield: 350, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["potato", 80], ["carrot", 40], ["beans", 40], ["coconut_fresh", 30], ["chana_dal", 8], ["oil", 8], ["onion", 30]],
  },
  {
    id: "si-vegetable-stew-coconut-milk", name: "Vegetable stew (coconut milk)", yield: 380, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["potato", 80], ["carrot", 40], ["beans", 40], ["onion", 30], ["coconut_fresh", 45], ["oil", 5]],
  },
  {
    id: "si-avial", name: "Avial", yield: 330, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["carrot", 50], ["beans", 50], ["drumstick", 50], ["ash_gourd", 50], ["potato", 40], ["coconut_fresh", 40], ["curd", 40], ["oil", 8]],
  },
  {
    id: "si-gojju-tamarind-gravy", name: "Gojju (tamarind gravy)", yield: 270, defaultPortion: 0,
    portions: [{ label: "2 tbsp", grams: 40 }, { label: "1 katori", grams: 150 }],
    ingredients: [["okra", 100], ["tamarind", 20], ["jaggery", 15], ["oil", 12], ["sesame", 6], ["onion", 30]],
  },
  {
    id: "si-ennegayi-stuffed-brinjal", name: "Ennegayi (stuffed brinjal)", yield: 320, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["brinjal", 200], ["peanut", 20], ["sesame", 8], ["coconut_dry", 10], ["oil", 18], ["onion", 40], ["tamarind", 8]],
  },
  {
    id: "si-kadala-curry", name: "Kadala curry", yield: 300, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 150 }],
    ingredients: [["chickpea", 50], ["coconut_fresh", 25], ["oil", 8], ["onion", 40], ["tomato", 30]],
  },
  // Palya and salads
  {
    id: "si-beans-palya", name: "Beans palya", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["beans", 150], ["oil", 6], ["urad_dal", 3], ["coconut_fresh", 10]],
  },
  {
    id: "si-cabbage-palya", name: "Cabbage palya", yield: 160, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["cabbage", 180], ["oil", 6], ["urad_dal", 3], ["coconut_fresh", 10]],
  },
  {
    id: "si-carrot-palya", name: "Carrot palya", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["carrot", 150], ["oil", 6], ["urad_dal", 3], ["coconut_fresh", 10]],
  },
  {
    id: "si-beetroot-palya", name: "Beetroot palya", yield: 145, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["beetroot", 150], ["oil", 6], ["urad_dal", 3], ["coconut_fresh", 10]],
  },
  {
    id: "si-greens-palya", name: "Greens palya", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["spinach", 250], ["onion", 20], ["oil", 6], ["urad_dal", 3], ["coconut_fresh", 10]],
  },
  {
    id: "si-potato-palya-dosa-filling", name: "Potato palya (dosa filling)", yield: 195, defaultPortion: 0,
    portions: [{ label: "2 tbsp", grams: 40 }, { label: "1 katori", grams: 100 }],
    ingredients: [["potato", 150], ["onion", 50], ["oil", 7], ["chana_dal", 3]],
  },
  {
    id: "si-okra-fry", name: "Okra fry", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["okra", 200], ["onion", 30], ["oil", 10]],
  },
  {
    id: "si-kosambari", name: "Kosambari", yield: 190, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["moong_dal", 30], ["carrot", 80], ["coconut_fresh", 15], ["oil", 2]],
  },
  {
    id: "si-sundal-chickpea", name: "Sundal (chickpea)", yield: 135, defaultPortion: 0,
    portions: [{ label: "1 katori", grams: 100 }],
    ingredients: [["chickpea", 50], ["coconut_fresh", 12], ["oil", 4]],
  },
  // Chutneys and podi
  {
    id: "si-coconut-chutney", name: "Coconut chutney", yield: 180, defaultPortion: 0,
    portions: [{ label: "1 tbsp", grams: 15 }],
    ingredients: [["coconut_fresh", 80], ["chana_dal", 12], ["oil", 4], ["green_chilli", 5]],
  },
  {
    id: "si-peanut-chutney", name: "Peanut chutney", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 tbsp", grams: 15 }],
    ingredients: [["peanut", 50], ["coconut_fresh", 15], ["oil", 4], ["red_chilli", 3]],
  },
  {
    id: "si-tomato-chutney", name: "Tomato chutney", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 tbsp", grams: 15 }],
    ingredients: [["tomato", 200], ["onion", 40], ["oil", 10], ["urad_dal", 5], ["red_chilli", 4]],
  },
  {
    id: "si-onion-chutney", name: "Onion chutney", yield: 140, defaultPortion: 0,
    portions: [{ label: "1 tbsp", grams: 15 }],
    ingredients: [["onion", 150], ["oil", 10], ["urad_dal", 6], ["red_chilli", 6], ["tamarind", 5], ["jaggery", 4]],
  },
  {
    id: "si-mint-coriander-chutney", name: "Mint coriander chutney", yield: 160, defaultPortion: 0,
    portions: [{ label: "1 tbsp", grams: 15 }],
    ingredients: [["mint", 40], ["coriander_leaves", 40], ["coconut_fresh", 30], ["green_chilli", 6], ["chana_dal", 8], ["oil", 3]],
  },
  {
    id: "si-gunpowder-idli-podi-dry", name: "Gunpowder / idli podi (dry)", yield: 95, defaultPortion: 0,
    portions: [{ label: "1 tsp", grams: 5 }, { label: "1 tbsp", grams: 12 }],
    ingredients: [["chana_dal", 40], ["urad_dal", 35], ["sesame", 15], ["red_chilli", 10]],
  },
  // Vada, bonda and snacks
  {
    id: "si-medu-vada", name: "Medu vada", yield: 230, defaultPortion: 1, fried: true,
    portions: [{ label: "Small", grams: 35 }, { label: "Medium", grams: 45 }, { label: "Large", grams: 60 }],
    ingredients: [["urad_dal", 100], ["oil", 30], ["onion", 10]],
  },
  {
    id: "si-masala-vada-ambode", name: "Masala vada / ambode", yield: 250, defaultPortion: 1, fried: true,
    portions: [{ label: "Small", grams: 25 }, { label: "Medium", grams: 35 }, { label: "Large", grams: 45 }],
    ingredients: [["chana_dal", 100], ["oil", 28], ["onion", 40]],
  },
  {
    id: "si-maddur-vada", name: "Maddur vada", yield: 190, defaultPortion: 1, fried: true,
    portions: [{ label: "Small", grams: 30 }, { label: "Medium", grams: 40 }, { label: "Large", grams: 55 }],
    ingredients: [["sooji", 40], ["rice_raw", 30], ["maida", 30], ["onion", 60], ["oil", 30]],
  },
  {
    id: "si-mysore-bonda-goli-baje", name: "Mysore bonda (goli baje)", yield: 210, defaultPortion: 0, fried: true,
    portions: [{ label: "1 piece", grams: 25 }, { label: "4 pieces", grams: 100 }],
    ingredients: [["maida", 80], ["rice_raw", 20], ["curd", 80], ["oil", 28]],
  },
  {
    id: "si-potato-aloo-bonda", name: "Potato (aloo) bonda", yield: 230, defaultPortion: 1, fried: true,
    portions: [{ label: "Small", grams: 40 }, { label: "Medium", grams: 55 }, { label: "Large", grams: 75 }],
    ingredients: [["potato", 120], ["chana_dal", 40], ["onion", 20], ["oil", 20]],
  },
  {
    id: "si-onion-bajji-pakoda", name: "Onion bajji / pakoda", yield: 185, defaultPortion: 0, fried: true,
    portions: [{ label: "1 piece", grams: 25 }, { label: "4 pieces", grams: 100 }],
    ingredients: [["chana_dal", 60], ["rice_raw", 10], ["onion", 100], ["oil", 28]],
  },
  {
    id: "si-raw-banana-bajji", name: "Raw banana bajji", yield: 200, defaultPortion: 0, fried: true,
    portions: [{ label: "1 piece", grams: 45 }, { label: "3 pieces", grams: 135 }],
    ingredients: [["chana_dal", 60], ["rice_raw", 10], ["raw_banana", 100], ["oil", 25]],
  },
  {
    id: "si-murukku-chakli", name: "Murukku / chakli", yield: 128, defaultPortion: 0, fried: true,
    portions: [{ label: "1 piece", grams: 15 }, { label: "3 pieces", grams: 45 }],
    ingredients: [["rice_raw", 80], ["urad_dal", 20], ["sesame", 4], ["oil", 28]],
  },
  {
    id: "si-kodubale", name: "Kodubale", yield: 125, defaultPortion: 0, fried: true,
    portions: [{ label: "1 piece", grams: 12 }, { label: "4 pieces", grams: 48 }],
    ingredients: [["rice_raw", 70], ["maida", 20], ["coconut_dry", 10], ["oil", 28]],
  },
  // Sweets
  {
    id: "si-rava-ladoo", name: "Rava ladoo", yield: 245, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 35 }],
    ingredients: [["sooji", 100], ["sugar", 80], ["ghee", 30], ["coconut_dry", 15], ["cashew", 8], ["milk", 30]],
  },
  {
    id: "si-mysore-pak", name: "Mysore pak", yield: 440, defaultPortion: 0,
    portions: [{ label: "1 small piece", grams: 25 }, { label: "1 large piece", grams: 45 }],
    ingredients: [["chana_dal", 100], ["sugar", 200], ["ghee", 170]],
  },
  {
    id: "si-holige-obbattu", name: "Holige / obbattu", yield: 225, defaultPortion: 0,
    portions: [{ label: "1 medium", grams: 70 }, { label: "1 large", grams: 90 }],
    ingredients: [["maida", 50], ["chana_dal", 50], ["jaggery", 50], ["ghee", 12], ["oil", 12], ["coconut_fresh", 10]],
  },
  {
    id: "si-vermicelli-payasam", name: "Vermicelli payasam", yield: 430, defaultPortion: 0,
    portions: [{ label: "1 small cup", grams: 100 }, { label: "1 katori", grams: 150 }],
    ingredients: [["vermicelli", 40], ["milk", 400], ["sugar", 50], ["ghee", 8], ["cashew", 6]],
  },
  {
    id: "si-moong-dal-payasam", name: "Moong dal payasam", yield: 450, defaultPortion: 0,
    portions: [{ label: "1 small cup", grams: 100 }, { label: "1 katori", grams: 150 }],
    ingredients: [["moong_dal", 60], ["jaggery", 80], ["coconut_fresh", 60], ["ghee", 10], ["cashew", 5]],
  },
  {
    id: "si-coconut-burfi", name: "Coconut burfi", yield: 190, defaultPortion: 0,
    portions: [{ label: "1 piece", grams: 30 }],
    ingredients: [["coconut_fresh", 100], ["sugar", 100], ["ghee", 10], ["milk", 30]],
  },
  // Drinks and dairy
  {
    id: "si-filter-coffee-with-sugar", name: "Filter coffee (with sugar)", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 tumbler", grams: 150 }],
    ingredients: [["milk", 75], ["sugar", 8]],
  },
  {
    id: "si-filter-coffee-no-sugar", name: "Filter coffee (no sugar)", yield: 150, defaultPortion: 0,
    portions: [{ label: "1 tumbler", grams: 150 }],
    ingredients: [["milk", 75]],
  },
  {
    id: "si-buttermilk-majjige", name: "Buttermilk (majjige)", yield: 250, defaultPortion: 0,
    portions: [{ label: "1 glass", grams: 250 }],
    ingredients: [["curd", 50]],
  },
  {
    id: "si-ragi-malt-ambali-with-milk", name: "Ragi malt / ambali (with milk)", yield: 250, defaultPortion: 0,
    portions: [{ label: "1 glass", grams: 250 }],
    ingredients: [["ragi", 20], ["milk", 100], ["jaggery", 12]],
  },
];

export const SOUTH_INDIAN_BY_ID = Object.fromEntries(SOUTH_INDIAN_FOODS.map((f) => [f.id, f]));
