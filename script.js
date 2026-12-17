/* =========================================
   AI FASHION STUDIO
   ========================================= */


/* -----------------------------------------
   FASHION CATALOG
   ----------------------------------------- */

const designs = [

    {
        id: 1,
        name: "Blue Bodycon",
        category: "modern",
        type: "Bodycon",
        occasion: "Party",
        color: "Blue",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
        source: "https://unsplash.com/photos/woman-wearing-blue-bodycon-dress-n72uKPiZ2-M"
    },

    {
        id: 2,
        name: "White Off Shoulder",
        category: "modern",
        type: "Off-Shoulder",
        occasion: "Casual",
        color: "White",
        image: "https://images.pexels.com/photos/8084020/pexels-photo-8084020.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/a-woman-wearing-an-off-shoulder-dress-8084020/"
    },

    {
        id: 3,
        name: "Green Off Shoulder",
        category: "modern",
        type: "Off-Shoulder",
        occasion: "Party",
        color: "Green",
        image: "https://images.pexels.com/photos/7466285/pexels-photo-7466285.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/a-woman-wearing-an-off-shoulder-dress-7466285/"
    },

    {
        id: 4,
        name: "Black Cocktail Dress",
        category: "party",
        type: "Cocktail",
        occasion: "Party",
        color: "Black",
        image: "https://images.pexels.com/photos/12498322/pexels-photo-12498322.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/photo-of-a-woman-wearing-cocktail-dress-12498322/"
    },

    {
        id: 5,
        name: "Blue Party Dress",
        category: "party",
        type: "Cocktail",
        occasion: "Party",
        color: "Blue",
        image: "https://images.pexels.com/photos/15797146/pexels-photo-15797146.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/smiling-woman-in-a-cocktail-dress-15797146/"
    },

    {
        id: 6,
        name: "Golden Mini Dress",
        category: "modern",
        type: "Mini",
        occasion: "Party",
        color: "Gold",
        image: "https://images.pexels.com/photos/22686592/pexels-photo-22686592.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/studio-shot-of-a-young-woman-posing-in-a-mini-dress-22686592/"
    },


    /* TRADITIONAL */

    {
        id: 7,
        name: "Red Saree",
        category: "traditional",
        type: "Saree",
        occasion: "Traditional",
        color: "Red",
        image: "https://images.pexels.com/photos/9496725/pexels-photo-9496725.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/woman-wearing-traditional-dress-9496725/"
    },

    {
        id: 8,
        name: "Traditional Indian Look",
        category: "traditional",
        type: "Indian Dress",
        occasion: "Traditional",
        color: "Pink",
        image: "https://images.pexels.com/photos/5595710/pexels-photo-5595710.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/woman-in-traditional-indian-dress-5595710/"
    },

    {
        id: 9,
        name: "Indian Runway Lehenga",
        category: "traditional",
        type: "Lehenga",
        occasion: "Wedding",
        color: "Red",
        image: "https://images.pexels.com/photos/13197696/pexels-photo-13197696.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/woman-in-traditional-dress-13197696/"
    },

    {
        id: 10,
        name: "Embroidered Lehenga",
        category: "wedding",
        type: "Lehenga",
        occasion: "Wedding",
        color: "Gold",
        image: "https://images.pexels.com/photos/38876958/pexels-photo-38876958.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/elegant-indian-woman-in-traditional-lehenga-dress-38876958/"
    },

    {
        id: 11,
        name: "Red Bridal Lehenga",
        category: "wedding",
        type: "Lehenga",
        occasion: "Wedding",
        color: "Red",
        image: "https://images.pexels.com/photos/34767007/pexels-photo-34767007.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/indian-woman-in-traditional-red-lehenga-outfit-34767007/"
    },

    {
        id: 12,
        name: "Traditional Saree",
        category: "traditional",
        type: "Saree",
        occasion: "Wedding",
        color: "Multicolor",
        image: "https://images.pexels.com/photos/38246578/pexels-photo-38246578.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/elegant-woman-in-traditional-indian-saree-38246578/"
    },

    {
        id: 13,
        name: "Royal Saree",
        category: "wedding",
        type: "Saree",
        occasion: "Wedding",
        color: "Red",
        image: "https://images.pexels.com/photos/38796569/pexels-photo-38796569.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/elegant-woman-in-traditional-indian-saree-38796569/"
    },

    {
        id: 14,
        name: "Traditional Ethnic Look",
        category: "traditional",
        type: "Ethnic Wear",
        occasion: "Traditional",
        color: "Blue",
        image: "https://images.pexels.com/photos/13057794/pexels-photo-13057794.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/a-model-in-a-dress-13057768/"
    },


    /* GOWNS */

    {
        id: 15,
        name: "Black Evening Gown",
        category: "party",
        type: "Evening Gown",
        occasion: "Party",
        color: "Black",
        image: "https://images.pexels.com/photos/9509656/pexels-photo-9509656.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/woman-wearing-her-black-gown-during-the-fashion-show-9509656/"
    },

    {
        id: 16,
        name: "Elegant White Gown",
        category: "wedding",
        type: "Gown",
        occasion: "Wedding",
        color: "White",
        image: "https://images.pexels.com/photos/17244455/pexels-photo-17244455.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/young-woman-in-an-elegant-white-dress-at-the-fashion-show-17244455/"
    },

    {
        id: 17,
        name: "Silver Evening Gown",
        category: "party",
        type: "Gown",
        occasion: "Party",
        color: "Silver",
        image: "https://images.pexels.com/photos/14604107/pexels-photo-14604107.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/model-wearing-a-dress-at-a-fashion-show-14604107/"
    },

    {
        id: 18,
        name: "Blue Designer Gown",
        category: "party",
        type: "Gown",
        occasion: "Evening",
        color: "Blue",
        image: "https://images.pexels.com/photos/13057794/pexels-photo-13057794.jpeg?auto=compress&cs=tinysrgb&w=900",
        source: "https://www.pexels.com/photo/a-model-in-a-dress-13057768/"
    }

];


/* -----------------------------------------
   VARIABLES
   ----------------------------------------- */

let selectedDesign = null;
let selectedColor = "Original";


/* -----------------------------------------
   LOAD CATALOG
   ----------------------------------------- */

function displayCatalog(category = "all", designsToDisplay = designs) {

    const grid = document.getElementById("catalogGrid");

    grid.innerHTML = "";

    let filtered = designsToDisplay;

    if (category !== "all") {

        filtered = designsToDisplay.filter(
            design => design.category === category
        );

    }


    if (filtered.length === 0) {

        grid.innerHTML = `
            <p style="grid-column:1/-1;text-align:center;color:#777;">
                No matching designs found.
            </p>
        `;

        return;

    }


    filtered.forEach(design => {

        const card = document.createElement("div");

        card.className = "design-card";

        card.innerHTML = `
            <div class="design-image">
                <img
                    src="${design.image}"
                    alt="${design.name}"
                    loading="lazy"
                >
            </div>

            <div class="design-info">

                <h3>${design.name}</h3>

                <p>
                    ${design.type} • ${design.occasion}
                </p>

                <span class="design-tag">
                    ${design.color}
                </span>

                <span class="customize-label">
                    Customize →
                </span>

            </div>
        `;


        card.addEventListener("click", function () {

            selectDesign(design.id);

        });


        grid.appendChild(card);

    });

}


/* -----------------------------------------
   SELECT DESIGN
   ----------------------------------------- */

function selectDesign(id) {

    selectedDesign = designs.find(
        design => design.id === id
    );


    if (!selectedDesign) return;


    const image =
        document.getElementById("selectedImage");

    const message =
        document.getElementById("imageMessage");


    image.src = selectedDesign.image;

    image.style.display = "block";

    message.style.display = "none";


    document.getElementById("selectedTitle").textContent =
        selectedDesign.name;


    document.getElementById("selectedDescription").textContent =
        `${selectedDesign.type} • ${selectedDesign.occasion} • ${selectedDesign.color}`;


    selectedColor = "Original";


    document.getElementById("colorValue").textContent =
        "Color: Original";


    document.getElementById("neckline").value =
        "Original";

    document.getElementById("sleeves").value =
        "Original";

    document.getElementById("length").value =
        "Original";

    document.getElementById("embroidery").value =
        "Original";

    document.getElementById("border").value =
        "Original";


    document.getElementById("customizationResult").innerHTML =
        "";


    document.getElementById("customizer").scrollIntoView({
        behavior: "smooth"
    });

}


/* -----------------------------------------
   COLOR
   ----------------------------------------- */

function selectColor(color) {

    selectedColor = color;

    document.getElementById("colorValue").textContent =
        `Color: ${color}`;

}


/* -----------------------------------------
   SAVE DESIGN
   ----------------------------------------- */

function saveDesign() {

    if (!selectedDesign) {

        alert("Please select a design first.");

        return;

    }


    const customization = {

        designId: selectedDesign.id,

        designName: selectedDesign.name,

        /* NEW:
           Save the actual catalog image */
        image: selectedDesign.image,

        color: selectedColor,

        neckline:
            document.getElementById("neckline").value,

        sleeves:
            document.getElementById("sleeves").value,

        length:
            document.getElementById("length").value,

        embroidery:
            document.getElementById("embroidery").value,

        border:
            document.getElementById("border").value

    };


    let saved =
        JSON.parse(
            localStorage.getItem("fashionDesigns")
        ) || [];


    saved.push(customization);


    localStorage.setItem(
        "fashionDesigns",
        JSON.stringify(saved)
    );


    showCustomizationSummary(customization);

    displaySavedDesigns();

}


/* -----------------------------------------
   CUSTOMIZATION SUMMARY
   ----------------------------------------- */

function showCustomizationSummary(data) {

    document.getElementById(
        "customizationResult"
    ).innerHTML = `

        <div class="customization-summary">

            <strong>✨ Your Design</strong>

            <br>

            Dress:
            ${data.designName}

            <br>

            Color:
            ${data.color}

            <br>

            Neckline:
            ${data.neckline}

            <br>

            Sleeves:
            ${data.sleeves}

            <br>

            Length:
            ${data.length}

            <br>

            Detail:
            ${data.embroidery}

            <br>

            Border:
            ${data.border}

        </div>

    `;

}


/* -----------------------------------------
   RESET
   ----------------------------------------- */

function resetCustomizer() {

    selectedDesign = null;

    selectedColor = "Original";


    document.getElementById(
        "selectedImage"
    ).style.display = "none";


    document.getElementById(
        "imageMessage"
    ).style.display = "flex";


    document.getElementById(
        "selectedTitle"
    ).textContent = "No design selected";


    document.getElementById(
        "selectedDescription"
    ).textContent =
        "Select a fashion design to begin.";


    document.getElementById(
        "colorValue"
    ).textContent =
        "Color: Original";


    document.getElementById("neckline").value =
        "Original";

    document.getElementById("sleeves").value =
        "Original";

    document.getElementById("length").value =
        "Original";

    document.getElementById("embroidery").value =
        "Original";

    document.getElementById("border").value =
        "Original";


    document.getElementById(
        "customizationResult"
    ).innerHTML = "";

}


/* -----------------------------------------
   AI PROMPT
   ----------------------------------------- */

function usePrompt(text) {

    document.getElementById(
        "aiPrompt"
    ).value = text;

}


function runAI() {

    const prompt =
        document.getElementById("aiPrompt").value
            .toLowerCase()
            .trim();


    if (!prompt) {

        alert(
            "Please describe the dress you want."
        );

        return;

    }


    let matches = [];


    /* STYLE */

    if (
        prompt.includes("bodycon") ||
        prompt.includes("body con")
    ) {

        matches = designs.filter(
            design =>
                design.type
                    .toLowerCase()
                    .includes("bodycon")
        );

    }


    else if (
        prompt.includes("lehenga") ||
        prompt.includes("wedding")
    ) {

        matches = designs.filter(
            design =>
                design.type
                    .toLowerCase()
                    .includes("lehenga") ||
                design.category === "wedding"
        );

    }


    else if (
        prompt.includes("saree") ||
        prompt.includes("sari")
    ) {

        matches = designs.filter(
            design =>
                design.type
                    .toLowerCase()
                    .includes("saree")
        );

    }


    else if (
        prompt.includes("gown") ||
        prompt.includes("evening")
    ) {

        matches = designs.filter(
            design =>
                design.type
                    .toLowerCase()
                    .includes("gown")
        );

    }


    else if (
        prompt.includes("off shoulder") ||
        prompt.includes("off-shoulder")
    ) {

        matches = designs.filter(
            design =>
                design.type
                    .toLowerCase()
                    .includes("off")
        );

    }


    else {

        matches = designs.filter(design => {

            const searchableText =
                `${design.name}
                 ${design.type}
                 ${design.category}
                 ${design.occasion}
                 ${design.color}`.toLowerCase();


            return prompt
                .split(/\s+/)
                .some(word =>
                    word.length > 2 &&
                    searchableText.includes(word)
                );

        });

    }


    /* COLOR FILTER */

    const colors = [
        "black",
        "red",
        "blue",
        "pink",
        "gold",
        "white"
    ];


    const requestedColor =
        colors.find(color =>
            prompt.includes(color)
        );


    if (requestedColor) {

        const colorMatches =
            matches.filter(design =>
                design.color
                    .toLowerCase()
                    .includes(requestedColor)
            );


        if (colorMatches.length > 0) {

            matches = colorMatches;

        }

    }


    if (matches.length === 0) {

        matches = designs.slice(0, 6);

    }


    document.getElementById(
        "aiResult"
    ).innerHTML = `

        <div class="ai-result-box">

            <strong>
                ✨ AI Fashion Assistant
            </strong>

            <p style="margin-top:10px;">

                I found ${matches.length}
                matching design(s) for:

                <b>"${prompt}"</b>

            </p>

        </div>

    `;


    displayCatalog(
        "all",
        matches
    );


    document.getElementById(
        "catalog"
    ).scrollIntoView({
        behavior: "smooth"
    });

}


/* -----------------------------------------
   SAVED DESIGNS
   ----------------------------------------- */

function displaySavedDesigns() {

    const container =
        document.getElementById("savedDesigns");


    const saved =
        JSON.parse(
            localStorage.getItem("fashionDesigns")
        ) || [];


    if (saved.length === 0) {

        container.innerHTML = `

            <p style="
                text-align:center;
                color:#777;
            ">

                No saved designs yet.

            </p>

        `;

        return;

    }


    container.innerHTML = "";


    saved.forEach((design, index) => {

        const card =
            document.createElement("div");


        card.className =
            "saved-card";


        /*
           IMPORTANT:
           New saved designs have design.image.

           Old saved designs may not have image,
           so we find the image from designId.
        */

        const catalogDesign =
            designs.find(
                item =>
                    item.id === design.designId
            );


        const image =
            design.image ||
            (catalogDesign
                ? catalogDesign.image
                : "");


        const imageHTML = image
            ? `
                <div style="
                    width:100%;
                    max-width:320px;
                    margin:0 auto 20px;
                    overflow:hidden;
                    border-radius:18px;
                    background:#f5f5f5;
                ">

                    <img
                        src="${image}"
                        alt="${design.designName}"
                        style="
                            width:100%;
                            height:360px;
                            object-fit:cover;
                            display:block;
                        "
                    >

                </div>
            `
            : `
                <div style="
                    width:100%;
                    max-width:320px;
                    height:360px;
                    margin:0 auto 20px;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    background:#f5f5f5;
                    border-radius:18px;
                    color:#777;
                ">

                    Dress image unavailable

                </div>
            `;


        card.innerHTML = `

            ${imageHTML}

            <h3>

                ${index + 1}.
                ${design.designName}

            </h3>


            <p>

                Color:
                ${design.color}

                <br>

                Neckline:
                ${design.neckline}

                <br>

                Sleeves:
                ${design.sleeves}

                <br>

                Length:
                ${design.length}

                <br>

                Detail:
                ${design.embroidery}

                <br>

                Border:
                ${design.border}

            </p>

        `;


        container.appendChild(card);

    });

}


/* -----------------------------------------
   SCROLL
   ----------------------------------------- */

function scrollToCatalog() {

    document.getElementById(
        "catalog"
    ).scrollIntoView({
        behavior: "smooth"
    });

}


/* -----------------------------------------
   CATEGORY FILTER
   ----------------------------------------- */

document
    .querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                document
                    .querySelectorAll(".category-btn")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );


                this.classList.add("active");


                const category =
                    this.dataset.category;


                displayCatalog(category);

            }
        );

    });


/* -----------------------------------------
   START
   ----------------------------------------- */

displayCatalog();

displaySavedDesigns();