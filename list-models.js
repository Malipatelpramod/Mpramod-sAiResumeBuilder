const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error('No API KEY found');
        return;
    }

    console.log('Using API Key:', apiKey.substring(0, 10) + '...');

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.models) {
            console.log('Available Models:');
            data.models.forEach(m => {
                if (m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${m.name}`);
                }
            });
        } else {
            console.log('Error/No models:', data);
        }
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

listModels();
