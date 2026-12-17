const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Home/test route
app.get("/", (req, res) => {
    res.json({
        message: "AI Dress Customization Backend is running!"
    });
});

// Customization route
app.post("/customize", (req, res) => {
    const {
        image,
        color,
        style,
        sleeves,
        neckline,
        length,
        embroidery,
        instruction
    } = req.body;

    if (!image) {
        return res.status(400).json({
            success: false,
            message: "No dress image was provided."
        });
    }

    const customization = {
        color: color || "Original color",
        style: style || "Original style",
        sleeves: sleeves || "Original sleeves",
        neckline: neckline || "Original neckline",
        length: length || "Original length",
        embroidery: embroidery || "No embroidery change",
        instruction: instruction || ""
    };

    // This is the prompt we will eventually send
    // to the actual AI image-editing model.
    const aiPrompt = `
Edit the provided fashion dress image.

Keep the person's identity, pose, body position,
background and overall composition as close to the
original as possible.

Apply these dress changes:

Color: ${customization.color}
Style: ${customization.style}
Sleeves: ${customization.sleeves}
Neckline: ${customization.neckline}
Length: ${customization.length}
Embroidery: ${customization.embroidery}

Additional instruction:
${customization.instruction}

The result should look like a realistic fashion photograph.
Only modify the clothing where possible.
`;

    res.json({
        success: true,
        message: "Customization received successfully.",
        customization: customization,
        aiPrompt: aiPrompt.trim()
    });
});

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});