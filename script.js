const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-quiz-btn");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");

let userAnswers = {};

startBtn.addEventListener("click", () => {
    welcomeScreen.hidden = true;
    quizScreen.hidden = false;
    showQuestion1();
});

const fragrances = [
    {
        name: "Eilish by Billie Eilish",
        type: "perfume",
        season: "fall",
        vibe: "gourmand",
        occasion: "everyday",
        startingPrice: 32,
        avoidTag: "avoid-sweet",
        sizes: "0.33, 1.0, 1.7, or 3.4 oz",
        pricing: "$32, $62, $72, or $82",
        top: "Sugar, Red Berries, Mandarin Orange",
        middle: "Vanilla, Cacao, Spice, Rose",
        base: "Tonka Bean, Amber, Musk, Woods",
        description: "Eilish by Billie Eilish is a warm and cozy fragrance that combines sweet, soft red berries with Tonka Bean, Spcies, and notes of the woods.",
        link: "https://www.ulta.com/p/eilish-eau-de-parfum-with-vanilla-musk-pimprod2030620?sku=2594570"
    },

    { name: "Cloud Pink by Ariana Grande",
        type: "perfume",
        season: "summer",
        vibe: "sweet",
        occasion: "everyday",
        startingPrice: 30,
        avoidTag: "avoid-sweet",
        sizes: "0.33, 1.0, or 3.4 oz",
        pricing: "$30, $54, or $75",
        top: "Pitahaya, Wild Berries, Pineapple",
        middle: "Coconut Water, Vanilla Orchid, Ambrette",
        base: "Praline, Musk, Amberwood, Moss",
        description: "Cloud Pink by Ariana Grande is a sweet and fruity fragrance that combines tropical fruits with a warm and cozy base.",
        link: "https://www.ulta.com/p/cloud-pink-eau-de-parfum-pimprod2040605?sku=2614010"
    },

    {
        name: "Good Girl Blush by Carolina Herrera",
        type: "perfume",
        season: "spring",
        vibe: "floral",
        occasion: "night-out",
        startingPrice: 39,
        avoidTag: "avoid-floral",
        sizes: "0.34, 1.0, 1.7, 2.7, or 5.1 oz",
        pricing: "$39, $107, $153, $184, or $205",
        top: "Bergamot and Bitter Almond",
        middle: "Peony and Ylang-Ylang",
        base: "Vanilla and Coumarin",
        description: "Good Girl Blush by Carolina Herrera is a sexy, floral fragrance that combines citrus notes with a captivating vanilla along with romantic peony petals.",
        link: "https://www.fragrantica.com/perfume/Carolina-Herrera/Good-Girl-Blush-78576.html"
    },

    {
        name: "TATE 01 by Tate McRae",
        type: "perfume",
        season: "fall",
        vibe: "spicy-woody",
        occasion: "everyday",
        startingPrice: 30,
        avoidTag: "none", 
        sizes: "0.33, 1.0, or 3.4 oz",
        pricing: "$30, $58, or $82",
        top: "Clary Sage and Bergamot",
        middle: "Orange Blossom, Iso E Super and Hedione",
        base: "Amber, Moss, Tonka Bean, Sandalwood, and Woods",
        description: "TATE 01 by Tate McRae is a warn amber smoothened by sandalwood, brightened with fresh bergamot and orange blossom",
        link: "https://www.ulta.com/p/tate-01-eau-de-parfum-pimprod2062206?sku=2663587"
    },

    {
        name: "Light Blue by Dolce & Gabbana",
        type: "perfume",
        season: "summer",
        vibe: "fresh",
        occasion: "everyday",
        startingPrice: 38,
        avoidTag: "avoid-sharp",
        sizes: "0.34, 1.0, 1.6, 3.3 or 6.7 oz",
        pricing: "$38, $98, $120, $150, or $198",
        top: "Sicilian Lemon, Granny Smith apple, Cedar, and Bellflower",
        middle: "Jasmine, Bamboo, and Rose",
        base: "Musk, Cedarwood, and Amber",
        description: "Light Blue by Dolce & Gabbana is a fresh and vibrant fragrance that combines crisp Sicilian lemon and green apple with fresh bamboo and clean sandalwood.",
        link: "https://www.ulta.com/p/light-blue-eau-de-toilette-with-lemon-apple-pimprod2051153?sku=2636289"
    },
    {
        name: "La Belle Paradise Garden by Jean Paul Gaultier",
        type: "perfume",
        season: "spring",
        vibe: "floral",
        occasion: "everyday",
        startingPrice: 36,
        avoidTag: "avoid-floral",
        sizes: "0.33, 1.0, 1.7, or 3.4 oz",
        pricing: "$36, $96, $137, or $166",
        top: "Blue Lotus",
        middle: "Iris",
        base: "Vanilla",
        description: "La Belle Paradise Garden by Jean Paul Gaultier is a airy blue lotus fragrance with a powdery iris resting on top of a soft, sweet vanilla base.",
        link: "https://www.ulta.com/p/la-belle-paradise-garden-eau-de-parfum-pimprod2050463?sku=2653338"
    },

    {
        name: "Acqua di Gioia by Giorgio Armani",
        type: "perfume",
        season: "summer",
        vibe: "fresh",
        occasion: "night-out",
        startingPrice: 120,
        avoidTag: "avoid-sharp",
        sizes: "1.7 or 3.4, oz",
        pricing:"$120-$148",
        top: "Amafi Lemon and Mint",
        middle: "Water Jasmine",
        base: "Virginia Cedar, Brown Sugar, and French Labdanum",
        description: "Acqua di Gioia by Giorgio Armani crushes garden mint and zest Amalfi lemon, cooled with water jasmine and a hint of sweet, brown sugar. ",
        link: "https://www.ulta.com/p/acqua-di-gioia-eau-de-parfum-xlsImpprod2570029?sku=2276065"
    },
    {
        name: "Mod Vanilla by Ariana Grande",
        type: "perfume",
        season: "winter",
        vibe: "warm-sweet",
        occasion: "everyday",
        startingPrice: 30,
        avoidTag: "avoid-sweet",
        sizes: "0.33, 1.0, or 3.4 oz",
        pricing: "$30, $54, or $75",
        top: "Musk, Plum, and Pink Freesia",
        middle: "Praline Orris Root",
        base: "Vanilla and Cacao Butter",
        description: "Mod Vanilla by Ariana Grande is a warm vanilla fragrance, with velety plum and pink freesia wrapped in rich cacao butter and praline.",
        link: "https://www.ulta.com/p/mod-vanilla-eau-de-parfum-spray-pimprod2036424?sku=2604557"
    },

    {
        name: "That Girl Viral Vanilla by Paul Reacts",
        type: "perfume", 
        season: "summer",
        vibe: "sweet",
        occasion: "everyday",
        startingPrice: 30,
        avoidTag: "avoid-sweet",
        sizes: "1.7 oz",
        pricing: "$36",
        top: "Caramel and Coconut Milk",
        middle: "Tonka Bean and Honey",
        base: "Vanilla, Marshmallow, White Musk, and Amber",
        description: "That Girl Viral Vanilla by Paul Reacts is a decadent melted caramel and coconut milk in a bottle, compiled with fluffy marshamllow and drizzled in honey and delicious vanilla.",
        link: "https://www.oakcha.com/products/that-girl-viral-vanilla"
    },

    {
        name: "Black Opium by Yves Saint Laurent",
        type: "perfume",
        season: "fall",
        vibe: "gourmand",
        occasion: "night-out",
        startingPrice: 37,
        avoidTag: "avoid-dark",
        sizes: "0.3, 1.0, 1.6, or 3.0 oz",
        pricing: "$37, $99, $140, or $174",
        top: "Pear, Pink Pepper, and Orange Blossom",
        middle: "Coffee, Jasmine, Bitter Almond, and Licorice",
        base: "Vanilla, Patchouli, Cashmere Wood, Cedar",
        description: "Black Opium by YSL is a bold fragrance with roasted espresso and sweet pear that is balanced with jasmine and warm vanilla.",
        link: "https://www.ulta.com/p/black-opium-eau-de-parfum-with-coffee-white-flowers-xlsImpprod12951153?sku=2292759"
    },

    {
        name: "Blue De Chanel by Chanel",
        type: "cologne",
        season: "winter",
        vibe: "crisp-woody",
        occasion: "everyday",
        startingPrice: 125,
        avoidTag: "avoid-sharp",
        sizes: "1.7, 3.4, or 5.0 oz",
        pricing:"$135, $173, or $211",
        top: "Grapefruit, Lemon, Mint, Bergamot, Pink Pepper, Aldehydes, and Coriander", 
        middle: "Ginger, Jasmine, Nutmeg, and Melon",
        base: "Incense, Amber, Cedar, Sandalwood, Amberwood, Patchouli, and Labdanum",
        description: "Blue De Chanel features a crisp grapefruit with fresh mint layered over warm incense, sandalwood, and cedar.",
        link: "https://www.ulta.com/p/bleu-de-chanel-eau-de-parfum-spray-pimprod2015836?sku=2561654"
    },

    {
        name: "Tobacco Vanille by Tom Ford",
        type: "cologne",
        season: "winter",
        vibe: "warm-sweet",
        occasion: "night-out",
        startingPrice: 202,
        avoidTag: "avoid-dark",
        sizes: "1.0, 1.7, or 3.4 oz",
        pricing: "$202, $300, or $460",
        top: "Tobacco Leaf and Spcies",
        middle: "Vanilla, Cacao, Tonka Bean, and Tobacco Blossom",
        base: "Dried Fruits and Wood",
        description: "Tobacco Vanille by Tom Ford is a cozy cologne, with rich pipe tobacco leaf and warm spices, sweetened with creamy vanilla, cacao, and dried fruit.",
        link: "https://www.sephora.com/product/P393151?skuId=1449297"
    },

    {
        name: "Le Male Elixir by Jean Paul Gaultier",
        type: "cologne",
        season: "winter",
        vibe: "warm-sweet",
        occasion: "everyday",
        startingPrice: 141,
        avoidTag:"avoid-dark",
        sizes: "2.5, 4.2, or 6.7 oz",
        pricing: "$141, $178, or $231",
        top: "Lavender and Mint",
        middle: "Vanilla and Benzoin",
        base: "Honey. Tonka Bean, and Tobacco",
        description: "Le Male Elixir by Jean Paul Gaultier is an aromatic fragrance, with notes of lavender and fresh mint melted into golden honey, benzoin, and warm vanilla.",
        link: "https://www.sephora.com/product/jean-paul-gaultier-le-male-elixir-P510806?skuId=2949592&icid2=products%20grid:p510806:product"
    },

    {
        name: "Versace Eros by Versace",
        type: "cologne",
        season: "winter",
        vibe: "crisp-woody", 
        occasion: "night-out",
        startingPrice: 105,
        avoidTag: "avoid-sharp",
        sizes: "1.7, 3.4, or 6.7 oz",
        pricing: "$105, $129, or $169",
        top: "Mint, Green Apple, and Lemon", 
        middle: "Tonka Bean, Ambroxan, and Geranium",
        base: "Madagascar Vanilla, Virginian Cedar,  Atlas Cedar, Vetiver, and Oakmoss",
        description: "Versace Eros is a cool cologne, with icy mint, crsip green apple, and is layered with smooth tonka bean, cedarwood, and vanilla",
        link: "https://www.sephora.com/product/versace-eros-pour-homme-eau-de-parfum-P464315?skuId=2371581&icid2=products%20grid:p464315:product"
    },

    {
        name: "Paradigme by Prada",
        type: "cologne",
        season: "fall",
        vibe: "spicy-woody",
        occasion: "everyday",
        startingPrice: 100,
        avoidTag: "avoid-dark",
        sizes: "1.0, 1.6, or 3.3 oz",
        pricing: "$100, $136, or $173",
        top: "Calabrain Bergamit and Musk",
        middle: "Bourbon Geranium and Rose Geranium",
        base: "Benzoin, Peru Balsam, and Guaiac Wood",
        description: "Paradigme by Prada blends clean bergamont and rose geranium with warm benzoin and smoky guaiac wood.",
        link: "https://www.ulta.com/p/paradigme-eau-de-parfum-with-bergamot-pimprod2053438?sku=2643490"
    },

    {
        name: "Sauvage Elixir by Dior",
        type: "cologne",
        season: "fall",
        vibe: "spicy-woody",
        occasion: "night-out",
        startingPrice: 199,
        avoidTag: "avoid-dark",
        sizes: "2.0, 3.4, or 5.0 oz",
        pricing: "$199, $265, or $330",
        top: "Nutmeg, Cinnamon, Cardamom, and Grapefruit",
        middle: "Lavender",
        base: "Licorice, Sandalwood, Amber, Patchouli, and Haitian Vetiver",
        description: "Sauvage Elixir by Dior is a bold fragrance, with cinnamon, nutmeg, and caradom spice, covered in rich lavender, sweet licorce, and sandalwood.",
        link: "https://www.ulta.com/p/sauvage-elixir-pimprod2027461?sku=2600700"
    },

    {
        name: "Guilty Essence by Gucci",
        type: "cologne",
        season: "spring",
        vibe: "clean",
        occasion: "everyday",
        startingPrice: 116,
        avoidTag: "avoid-floral",
        sizes: "1.6, 3.0, or 6.7 oz",
        pricing: "$116, $140, or $195",
        top:"Lavender and Coriander",
        middle: "Orange Blossom and Neroli",
        base: "Patchouli and Cedar",
        description: "Guilty Essence by Gucci is a crisp cologne, with notes of lavendar and corainder that are lifted by the fresh orange blossom and earthy patchouli notes.",
        link: "https://www.ulta.com/p/guilty-essence-eau-de-toilette-pimprod2046423?sku=2628117"
    },

    {
        name: "Polo Black by Ralph Lauren",
        type: "cologne",
        season : "summer",
        vibe: "fresh",
        occasion: "everyday",
        startingPrice: 116,
        avoidTag: "avoid-sharp",
        sizes: "4.2 oz", 
        pricing: "$116",
        top: "Mango and Sandalwood",
        middle: "Tangerine, Patchouli, and Tonka Bean",
        base: "Sage, Lemon, and Wormwood", 
        description: "Polo Black by Ralph Lauren is a fruity fragrance, with notes of juicy, tropical mango and tangerine, cooled by sage and smooth sandalwood.",
        link: "https://www.ulta.com/p/polo-black-eau-de-toilette-VP10904?sku=2120661",  
    },
    {
        name: "MYSLF by Yves Saint Laurent",
        type: "cologne",
        season: "spring",
        vibe: "floral",
        occasion: "night-out",
        startingPrice: 115,
        avoidTag: "avoid-floral",
        sizes: "1.35, 2.0, 3.3, or 5.0 oz",
        pricing: "$115, $170, $198, or $248",
        top: "Black Pepper",
        middle: "Orange Blossom",
        base: "Bourbon Vanilla, Amber, Woody Notes, and Patchouli",
        description: "MYSLF by YSL features zesty black pepper and bright orange blossom grounded by warm bourbon vanilla surrounded by the woods.",
        link: "https://www.ulta.com/p/myslf-le-parfum-pimprod2045993?sku=2628344"
    },

    {
        name: "1 Million Black by Rabanne",
        type: "cologne",
        season: "summer",
        vibe: "sweet",
        occasion: "night-out",
        startingPrice: 78,
        avoidTag: "avoid-sweet",
        sizes: "1.0, 1.7, or 3.4 oz",
        pricing: "$78, $110, or $140",
        top: "Pineapple, Blood Orange, Cardamom, and Roasted Pineapple",
        middle: "Vanilla, Madagascar Vanilla, Bourbon Vanilla, Coconut, and Clary Sage",
        base: "Tonka Bean, Ebony Wood, and Patchouli",
        description: "1 Million Black by Rabanne is a delectable fragrance, with notes of roasted pineapple and blood orange, " +
            "layered over rich bourbon vanilla and coconut, and enchanted by dark woods to perfect your signature scent.",
        link: "https://www.sephora.com/product/1-million-black-eau-de-parfum-P525900?skuId=3003415&icid2=products%20grid:p525900:product"
    }
];

function renderQuestion(stepNumber, promptText, options, onSelect) {
    progressText.textContent = `Question ${stepNumber} of 6`;
    questionText.textContent = promptText;
    answerButtons.innerHTML = "";

    options.forEach((option) => {
        const btn = document.createElement("button");
        btn.textContent = option.text;
        btn.addEventListener("click", () => onSelect(option.tag));
        answerButtons.appendChild(btn);
    });
}

// Question 1 : Perfume vs. Cologne.

function showQuestion1() {
    renderQuestion(
        1,
        "Are you shopping for a perfume or a cologne?",
        [
            { text: "Perfume: Softer, sweeter, floral; or bright, fruity scents", tag: "perfume" },
            { text: "Cologne: Crisper, woodier, spicier, or deep aromatic scents", tag: "cologne"}
        ],
        (chosenTag) => {
            userAnswers.type = chosenTag
            showQuestion2();
        }
    );
}

// Question 2: The 4 Seasons
function showQuestion2() {
    renderQuestion(
        2,
        "If you had to pick a season to smell like, which one feels most like you?",
        [
            { text: "Summer: A hot summer spent at an amusement park, licking a vanilla ice cream cone.", tag: "summer" },
            { text: "Spring: Walking through a sunlit botanical garden as the sun rises, shortly after a light morning drizzle.", tag: "spring" },
            { text: "Fall: Sitting in a cozy coffee shop, wearing an oversized sweater while crisp leaves fall outside across a dark grey sky.", tag: "fall"},
            { text: "Winter: Stepping out for a late-night dinner, wearing a warm cheetah-print fur coat while the fireplace blows smoke into the air.", tag: "winter"}
        ],
        (chosenSeason) => {
            userAnswers.season = chosenSeason
            showQuestion3(chosenSeason);
        }
    );
}

// Question 3: Follow-up Question:
function showQuestion3(season) {
    let prompt = "";
    let options = [];

    if (season === "summer") {
        prompt = "What part of that summer day do you want to stand out most?";
        options = [
            { text:"Sweet, melted ice cream with a hint of caramel, while tropical fruit lurks across the park.", tag: "sweet" },
            { text: "Ice-cold lemonade served with fresh mint and a side of crisp ocean air.", tag: "fresh"}
        ];
    } else if (season === "spring"){
        prompt = "What spring aesthetic fits your style the best?";
        options = [
            { text: "Soft, romantic flower petals with a touch of creamy sweetness.", tag: "floral" },
            { text: "Clean, freshly cut herbs and crisp, white laundry.", tag: "clean" }
        ];
    } else if (season === "fall") {
        prompt = "Which cozy, autumn scent makes you feel the most confident?";
        options = [
            { text: "Rich espresso and warm vanilla, with a hint of sweet bakery spices.", tag: "gourmand" },
            { text: "Smooth cedarwood, warm amber, and bold cinnamon spice.", tag: "spicy-woody" }
        ];
    } else if (season === "winter") {
        prompt = "What kind of winter evening would you rather dress up for?";
        options = [
            { text: "Cozy and sweet, with warm cocoa, honey, and vanilla bean.", tag: "warm-sweet" },
            { text: "Crisp and magnetic, with cool mint, clean woods, and green apple.", tag: "crisp-woody" }
        ];
    }

    renderQuestion(3, prompt, options, (chosenVibe) => {
        userAnswers.vibe = chosenVibe;
        showQuestion4();
    });
}

// Question 4: Occasion
function showQuestion4(){
    renderQuestion(
        4,
        "When are you most likely to reach for this bottle?",
        [
            { text: "Every single day: wearing it to run errands, go to classes, or casual hangouts.", tag: "everyday" },
            { text: "Date nights, parties, or special events where I want to stand out.", tag: "night-out" }
        ],
        (chosenOccasion) => {
            userAnswers.occasion = chosenOccasion;
            showQuestion5();
        }
    );
}

// Question 5: Budget
function showQuestion5() {
    renderQuestion(
        5,
        "What is your ideal price range?",
        [
            { text: "Under $40: Great for on-the-go and trying out new scents", tag: 40} ,
            { text: "$50 - $120: Standard, designer sizes.", tag: 120 },
            { text: "$120 and up: Luxury and full-size designer bottles", tag: 999 }
        ],
        (chosenMaxPrice) => {
            userAnswers.maxPrice = chosenMaxPrice
            showQuestion6();
        }
    );
}

// Question 6: Scents to Avoid
function showQuestion6() {
    renderQuestion(
    6,
    "Are there any scents you want to avoid or you know you don't like?",
    [
        { text: "Overly sweet and sugary: Thick frosting, melted caramel, or heavy vanilla that feels too syrupy.", tag: "avoid-sweet" },
        { text: "Smoky, coffee, or heavy spices: Dark roasted espresso, pipe tobacco, or intense cinnamon and pepper.", tag: "avoid-dark" },
        { text: "Citrusy or zesty mint: Super-tart lemons, sour green apple, or icy, refreshing mint.", tag: "avoid-sharp" },
        { text: "Powdery or heavy florals: Strong perfume combinations of rose, peony, or white flowers.", tag: "avoid-floral" },
        { text: "I'm open to anything!", tag: "none"}
    ],
    (chosenAvoid) => {
        userAnswers.avoid = chosenAvoid
        calculateAndShowResult();
    }
    );
}

// Calculate Score and Show Result

function calculateAndShowResult() {
    let bestMatch = fragrances[0];
    let highestScore = -999;

    fragrances.forEach((item) => {
        let score = 0;

        // Match points
        if (item.type === userAnswers.type) score += 10;
        if (item.season === userAnswers.season) score += 5;
        if (item.vibe === userAnswers.vibe) score += 5;
        if (item.occasion === userAnswers.occasion) score += 2;
        if (item.startingPrice <= userAnswers.maxPrice) score += 3;
        if (userAnswers.avoid !== "none" && item.avoidTag === userAnswers.avoid) {
            score -= 8;
        }
        if (score > highestScore) {
            highestScore = score;
            bestMatch = item;
        }
    });

    // Result Screen

    document.getElementById("result-name").textContent = bestMatch.name;
    document.getElementById("result-description").textContent = bestMatch.description;
    document.getElementById("result-top").textContent = bestMatch.top;
    document.getElementById("result-middle").textContent = bestMatch.middle;
    document.getElementById("result-base").textContent = bestMatch.base;
    document.getElementById("result-pricing").textContent = `${bestMatch.sizes} - ${bestMatch.pricing}`;

    const resultLink = document.getElementById("result-link");
    resultLink.href = bestMatch.link;
    
    quizScreen.hidden = true;
    resultScreen.hidden = false;
}

// Restart Quiz and Return to Welcome Screen    

document.getElementById("restart-btn").addEventListener("click", () => {
    userAnswers = {};
    resultScreen.hidden = true;
    welcomeScreen.hidden = false;
});
