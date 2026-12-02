/* =========================================================
   D.S Pure Veg Family Restaurant – menu data
   Items & prices taken from the extracted menu.
   Every item is pure vegetarian (type: "veg").
   ========================================================= */

const menuItems = [
    /* ---------- Chinese ---------- */
    { id: 1,  name: "Veg Fried Rice",              category: "Chinese", price: 150, image: "assets/images/veg-fried-rice.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 2,  name: "Veg Schezwan Fried Rice",     category: "Chinese", price: 160, image: "assets/images/veg-schezwan-fried-rice.png",     type: "veg", popular: false, chefSpecial: false },
    { id: 3,  name: "Veg Hakka Noodles",           category: "Chinese", price: 160, image: "assets/images/veg-hakka-noodles.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 4,  name: "Schezwan Noodles",            category: "Chinese", price: 180, image: "assets/images/schezwan-noodles.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 5,  name: "Mongolian Hotch Poach",       category: "Chinese", price: 200, image: "assets/images/mongolian-hotch-poach.png",       type: "veg", popular: false, chefSpecial: false },

    /* ---------- Roti / Indian Breads ---------- */
    { id: 6,  name: "Tandoor Roti",                category: "Roti", price: 20,  image: "assets/images/tandoor-roti.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 7,  name: "Tandoor Butter Roti",         category: "Roti", price: 30,  image: "assets/images/tandoor-butter-roti.png",         type: "veg", popular: false, chefSpecial: false },
    { id: 8,  name: "Naan",                        category: "Roti", price: 50,  image: "assets/images/naan.png",                        type: "veg", popular: false, chefSpecial: false },
    { id: 9,  name: "Butter Naan",                 category: "Roti", price: 60,  image: "assets/images/butter-naan.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 10, name: "Laccha Paratha",              category: "Roti", price: 60,  image: "assets/images/laccha-paratha.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 11, name: "Butter Laccha Paratha",       category: "Roti", price: 70,  image: "assets/images/butter-laccha-paratha.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 12, name: "Garlic Naan",                 category: "Roti", price: 90,  image: "assets/images/garlic-naan.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 13, name: "Garlic Butter Naan",          category: "Roti", price: 100, image: "assets/images/garlic-butter-naan.png",          type: "veg", popular: false, chefSpecial: false },
    { id: 14, name: "Chapati",                     category: "Roti", price: 20,  image: "assets/images/chapati.png",                     type: "veg", popular: false, chefSpecial: false },
    { id: 15, name: "Tawa Paratha",                category: "Roti", price: 30,  image: "assets/images/tawa-paratha.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 16, name: "Jowar Roti",                  category: "Roti", price: 30,  image: "assets/images/jowar-roti.png",                  type: "veg", popular: false, chefSpecial: false },

    /* ---------- Rice Items & Biryani ---------- */
    { id: 17, name: "Veg Biryani",                 category: "Rice Items", price: 200, image: "assets/images/veg-biryani.png",                type: "veg", popular: true,  chefSpecial: false },
    { id: 18, name: "Veg Pulao",                   category: "Rice Items", price: 190, image: "assets/images/veg-pulao.png",                  type: "veg", popular: false, chefSpecial: false },
    { id: 19, name: "Paneer Pulao",                category: "Rice Items", price: 220, image: "assets/images/paneer-pulao.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 20, name: "Kaju Pulao",                  category: "Rice Items", price: 200, image: "assets/images/kaju-pulao.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 21, name: "Paneer Biryani",              category: "Rice Items", price: 220, image: "assets/images/paneer-biryani.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 22, name: "Masala Rice",                 category: "Rice Items", price: 140, image: "assets/images/masala-rice.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 23, name: "Curd Rice",                   category: "Rice Items", price: 140, image: "assets/images/curd-rice.png",                  type: "veg", popular: false, chefSpecial: false },
    { id: 24, name: "Lemon Rice",                  category: "Rice Items", price: 140, image: "assets/images/lemon-rice.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 25, name: "Jeera Rice – Half",           category: "Rice Items", price: 70,  image: "assets/images/jeera-rice-half.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 26, name: "Jeera Rice – Full",           category: "Rice Items", price: 140, image: "assets/images/jeera-rice-full.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 27, name: "Plain Rice – Half",           category: "Rice Items", price: 60,  image: "assets/images/plain-rice-half.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 28, name: "Plain Rice – Full",           category: "Rice Items", price: 110, image: "assets/images/plain-rice-full.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 29, name: "Garlic Jeera Rice – Half",    category: "Rice Items", price: 80,  image: "assets/images/garlic-jeera-rice-half.png",     type: "veg", popular: false, chefSpecial: false },
    { id: 30, name: "Garlic Jeera Rice – Full",    category: "Rice Items", price: 150, image: "assets/images/garlic-jeera-rice-full.png",     type: "veg", popular: false, chefSpecial: false },
    { id: 31, name: "Dal Khichdi (Rice Section)",  category: "Rice Items", price: 140, image: "assets/images/dal-khichdi.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 32, name: "Tadka Dal Khichdi",           category: "Rice Items", price: 160, image: "assets/images/tadka-dal-khichdi.png",          type: "veg", popular: false, chefSpecial: false },

    /* ---------- Main Course – Veg & Special Curries ---------- */
    { id: 33, name: "Mix Veg",                     category: "Main Course", price: 160, image: "assets/images/mix-veg.png",                    type: "veg", popular: false, chefSpecial: false },
    { id: 34, name: "Veg Kolhapuri",               category: "Main Course", price: 170, image: "assets/images/veg-kolhapuri.png",              type: "veg", popular: true,  chefSpecial: true  },
    { id: 35, name: "Kima Masala",                 category: "Main Course", price: 180, image: "assets/images/kima-masala.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 36, name: "Mushroom Curry",              category: "Main Course", price: 200, image: "assets/images/mushroom-curry.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 37, name: "Mushroom Masala",             category: "Main Course", price: 210, image: "assets/images/mushroom-masala.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 38, name: "Soya Chaap Curry",            category: "Main Course", price: 220, image: "assets/images/soya-chaap-curry.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 39, name: "Soya Chaap Masala",           category: "Main Course", price: 240, image: "assets/images/soya-chaap-masala.png",          type: "veg", popular: false, chefSpecial: false },
    { id: 40, name: "Kaju Curry",                  category: "Main Course", price: 190, image: "assets/images/kaju-curry.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 41, name: "Kaju Masala",                 category: "Main Course", price: 200, image: "assets/images/kaju-masala.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 42, name: "Methi Masala",                category: "Main Course", price: 160, image: "assets/images/methi-masala.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 43, name: "Malai Methi",                 category: "Main Course", price: 200, image: "assets/images/malai-methi.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 44, name: "Veg Korma",                   category: "Main Course", price: 180, image: "assets/images/veg-korma.png",                  type: "veg", popular: false, chefSpecial: false },
    { id: 45, name: "Veg Maratha",                 category: "Main Course", price: 160, image: "assets/images/veg-maratha.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 46, name: "Veg Kofta Curry",             category: "Main Course", price: 180, image: "assets/images/veg-kofta-curry.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 47, name: "Baingan Masala",              category: "Main Course", price: 160, image: "assets/images/baingan-masala.png",             type: "veg", popular: false, chefSpecial: false },

    /* ---------- Paneer Special ---------- */
    { id: 48, name: "Paneer Butter Masala",        category: "Paneer Special", price: 200, image: "assets/images/paneer-butter-masala.png",     type: "veg", popular: true,  chefSpecial: false },
    { id: 49, name: "Paneer Shahi Korma",          category: "Paneer Special", price: 220, image: "assets/images/paneer-shahi-korma.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 50, name: "Paneer Kofta Curry",          category: "Paneer Special", price: 220, image: "assets/images/paneer-kofta-curry.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 51, name: "Mutter Paneer",               category: "Paneer Special", price: 210, image: "assets/images/mutter-paneer.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 52, name: "Paneer Tikka Masala",         category: "Paneer Special", price: 240, image: "assets/images/paneer-tikka-masala.png",      type: "veg", popular: false, chefSpecial: false },
    { id: 53, name: "Paneer Angara",               category: "Paneer Special", price: 240, image: "assets/images/paneer-angara.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 54, name: "Paneer Pasanda",              category: "Paneer Special", price: 260, image: "assets/images/paneer-pasanda.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 55, name: "Paneer Lababdar",             category: "Paneer Special", price: 250, image: "assets/images/paneer-lababdar.png",          type: "veg", popular: false, chefSpecial: false },
    { id: 56, name: "Paneer D.S. Special",         category: "Paneer Special", price: 280, image: "assets/images/paneer-ds-special.png",        type: "veg", popular: true,  chefSpecial: true  },
    { id: 57, name: "Paneer Bhurji",               category: "Paneer Special", price: 260, image: "assets/images/paneer-bhurji.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 58, name: "Paneer Lachhedar",            category: "Paneer Special", price: 220, image: "assets/images/paneer-lachhedar.png",         type: "veg", popular: false, chefSpecial: false },
    { id: 59, name: "Paneer Kadai",                category: "Paneer Special", price: 200, image: "assets/images/paneer-kadai.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 60, name: "Paneer Khurchan",             category: "Paneer Special", price: 250, image: "assets/images/paneer-khurchan.png",          type: "veg", popular: false, chefSpecial: false },
    { id: 61, name: "Palak Paneer",                category: "Paneer Special", price: 200, image: "assets/images/palak-paneer.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 62, name: "Methi Malai Paneer",          category: "Paneer Special", price: 250, image: "assets/images/methi-malai-paneer.png",       type: "veg", popular: false, chefSpecial: false },

    /* ---------- Tandoori Starters ---------- */
    { id: 63, name: "Paneer Tikka",                category: "Tandoori Starters", price: 200, image: "assets/images/paneer-tikka.png",             type: "veg", popular: true,  chefSpecial: false },
    { id: 64, name: "Achari Paneer",               category: "Tandoori Starters", price: 210, image: "assets/images/achari-paneer.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 65, name: "Paneer Haryali",              category: "Tandoori Starters", price: 220, image: "assets/images/paneer-haryali.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 66, name: "Mushroom Nawabi Tikka",       category: "Tandoori Starters", price: 240, image: "assets/images/mushroom-nawabi-tikka.png",    type: "veg", popular: false, chefSpecial: false },
    { id: 67, name: "Hara Bhara Kabab",            category: "Tandoori Starters", price: 160, image: "assets/images/hara-bhara-kabab.png",         type: "veg", popular: false, chefSpecial: false },

    /* ---------- South Indian ---------- */
    { id: 68, name: "Idli",                        category: "South Indian", price: 40,  image: "assets/images/idli.png",                     type: "veg", popular: false, chefSpecial: false },
    { id: 69, name: "Vada",                        category: "South Indian", price: 50,  image: "assets/images/vada.png",                     type: "veg", popular: false, chefSpecial: false },
    { id: 70, name: "Shira",                       category: "South Indian", price: 50,  image: "assets/images/shira.png",                    type: "veg", popular: false, chefSpecial: false },
    { id: 71, name: "Upma",                        category: "South Indian", price: 40,  image: "assets/images/upma.png",                     type: "veg", popular: false, chefSpecial: false },
    { id: 72, name: "Dahi Poha",                   category: "South Indian", price: 30,  image: "assets/images/dahi-poha.png",                type: "veg", popular: false, chefSpecial: false },
    { id: 73, name: "Idli Vada Mix",               category: "South Indian", price: 50,  image: "assets/images/idli-vada-mix.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 74, name: "Plain Dosa",                  category: "South Indian", price: 50,  image: "assets/images/plain-dosa.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 75, name: "Masala Dosa",                 category: "South Indian", price: 60,  image: "assets/images/masala-dosa.png",              type: "veg", popular: true,  chefSpecial: false },
    { id: 76, name: "Cut Dosa",                    category: "South Indian", price: 60,  image: "assets/images/cut-dosa.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 77, name: "Paper Dosa",                  category: "South Indian", price: 80,  image: "assets/images/paper-dosa.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 78, name: "Butter Dosa",                 category: "South Indian", price: 70,  image: "assets/images/butter-dosa.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 79, name: "Butter Paneer Dosa",          category: "South Indian", price: 80,  image: "assets/images/butter-paneer-dosa.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 80, name: "Cheese Dosa Plain",           category: "South Indian", price: 70,  image: "assets/images/cheese-dosa-plain.png",        type: "veg", popular: false, chefSpecial: false },
    { id: 81, name: "Cheese Masala Dosa",          category: "South Indian", price: 80,  image: "assets/images/cheese-masala-dosa.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 82, name: "Plain Uttappa",               category: "South Indian", price: 50,  image: "assets/images/plain-uttappa.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 83, name: "Onion Uttappa",               category: "South Indian", price: 60,  image: "assets/images/onion-uttappa.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 84, name: "Paneer Uttappa",              category: "South Indian", price: 80,  image: "assets/images/paneer-uttappa.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 85, name: "Butter Plain Uttappa",        category: "South Indian", price: 70,  image: "assets/images/butter-plain-uttappa.png",     type: "veg", popular: false, chefSpecial: false },
    { id: 86, name: "Butter Masala Uttappa",       category: "South Indian", price: 80,  image: "assets/images/butter-masala-uttappa.png",    type: "veg", popular: false, chefSpecial: false },
    { id: 87, name: "Cheese Uttappa",              category: "South Indian", price: 80,  image: "assets/images/cheese-uttappa.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 88, name: "Tomato Onion Uttappa",        category: "South Indian", price: 70,  image: "assets/images/tomato-onion-uttappa.png",     type: "veg", popular: false, chefSpecial: false },
    { id: 89, name: "Shabudana Khichdi",           category: "South Indian", price: 50,  image: "assets/images/shabudana-khichdi.png",        type: "veg", popular: false, chefSpecial: false },
    { id: 90, name: "Shabudana Vada",              category: "South Indian", price: 50,  image: "assets/images/shabudana-vada.png",           type: "veg", popular: false, chefSpecial: false },

    /* ---------- Maharashtrian ---------- */
    { id: 91, name: "Chapati Rice Plate",          category: "Maharashtrian", price: 100, image: "assets/images/chapati-rice-plate.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 92, name: "Paratha Rice Plate",          category: "Maharashtrian", price: 120, image: "assets/images/paratha-rice-plate.png",       type: "veg", popular: false, chefSpecial: false },
    { id: 93, name: "Puri Rice Plate",             category: "Maharashtrian", price: 100, image: "assets/images/puri-rice-plate.png",          type: "veg", popular: false, chefSpecial: false },
    { id: 94, name: "Pithla Bhakar",               category: "Maharashtrian", price: 70,  image: "assets/images/pithla-bhakar.png",            type: "veg", popular: false, chefSpecial: false },
    { id: 95, name: "Dal Rice",                    category: "Maharashtrian", price: 50,  image: "assets/images/dal-rice.png",                 type: "veg", popular: false, chefSpecial: false },
    { id: 96, name: "Dal Khichdi (Maharashtrian)", category: "Maharashtrian", price: 50,  image: "assets/images/dal-khichdi-mh.png",           type: "veg", popular: false, chefSpecial: false },
    { id: 97, name: "Special Rice Plate",          category: "Maharashtrian", price: 150, image: "assets/images/special-rice-plate.png",       type: "veg", popular: true,  chefSpecial: true  },

    /* ---------- Paratha ---------- */
    { id: 98,  name: "Aloo Paratha",               category: "Paratha", price: 60,  image: "assets/images/aloo-paratha.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 99,  name: "Gobi Paratha",               category: "Paratha", price: 60,  image: "assets/images/gobi-paratha.png",               type: "veg", popular: false, chefSpecial: false },
    { id: 100, name: "Methi Paratha",              category: "Paratha", price: 60,  image: "assets/images/methi-paratha.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 101, name: "Paneer Paratha",             category: "Paratha", price: 100, image: "assets/images/paneer-paratha.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 102, name: "Cheese Paratha",             category: "Paratha", price: 100, image: "assets/images/cheese-paratha.png",             type: "veg", popular: false, chefSpecial: false },

    /* ---------- Dhapata ---------- */
    { id: 103, name: "Dahi Dhapata",               category: "Dhapata", price: 50, image: "assets/images/dahi-dhapata.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 104, name: "Methi Dhapata",              category: "Dhapata", price: 50, image: "assets/images/methi-dhapata.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 105, name: "Lasun Dhapata",              category: "Dhapata", price: 60, image: "assets/images/lasun-dhapata.png",             type: "veg", popular: false, chefSpecial: false },
    { id: 106, name: "Kadu Dhapata",               category: "Dhapata", price: 50, image: "assets/images/kadu-dhapata.png",              type: "veg", popular: false, chefSpecial: false },
    { id: 107, name: "Kakdi Dhapata",              category: "Dhapata", price: 50, image: "assets/images/kakdi-dhapata.png",             type: "veg", popular: false, chefSpecial: false },
];

/* Category buttons shown in the menu filter bar (order matters). */
const menuCategories = [
    "All Items",
    "Chinese",
    "Roti",
    "Rice Items",
    "Main Course",
    "Paneer Special",
    "Tandoori Starters",
    "South Indian",
    "Maharashtrian",
    "Paratha",
    "Dhapata"
];

/* "Our Specialities" cards. `category` is applied to the menu when clicked. */
const specialities = [
    { title: "Paneer D.S. Special", label: "Signature",   image: "assets/images/paneer-ds-special.png",  category: "Paneer Special",     price: 280 },
    { title: "Paneer Tikka",        label: "Tandoor",     image: "assets/images/paneer-tikka.png",       category: "Tandoori Starters",  price: 200 },
    { title: "Veg Kolhapuri",       label: "Main Course", image: "assets/images/veg-kolhapuri.png",      category: "Main Course",        price: 170 },
    { title: "Special Rice Plate",  label: "Maharashtrian", image: "assets/images/special-rice-plate.png", category: "Maharashtrian",   price: 150 },
    { title: "Masala Dosa",         label: "South Indian", image: "assets/images/masala-dosa.png",       category: "South Indian",       price: 60  },
    { title: "Veg Biryani",         label: "Rice",        image: "assets/images/veg-biryani.png",        category: "Rice Items",         price: 200 }
];

/* Contact details – fill these in. Leave empty ("") to show "Coming soon". */
const restaurantInfo = {
    address: "",
    phone: "",
    openingHours: "",
    mapsLink: "",
    whatsapp: "",
    social: { instagram: "", facebook: "", youtube: "" }
};