const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

const assets = [
    { name: "Grande Taille Nero", ref: "Ref. 30064.2 OR | 18k Rose Gold", value: "$45,000.00", status: "Available" },
    { name: "Bellissimo Vitré", ref: "Ref. 30064.1 OR | 18k Rose Gold", value: "$42,500.00", status: "Available" },
    { name: "Grande Taille Bianco", ref: "Ref. 31041.1 OR | 18k Rose Gold", value: "$45,000.00", status: "Available" }
];

app.get('/', (req, res) => {
    let assetList = assets.map(a => `
        <div style="border: 1px solid #1a1a1a; margin: 20px 0; padding: 30px; background: #000; border-radius: 2px;">
            <p style="font-size: 10px; letter-spacing: 2px; color: #555; margin-bottom: 8px; text-transform: uppercase;">${a.ref}</p>
            <h2 style="color: #fff; margin: 0; font-weight: 300; letter-spacing: 2px; font-family: serif;">${a.name}</h2>
            <div style="font-size: 28px; color: #d4af37; margin: 15px 0; font-family: sans-serif; font-weight: bold;">${a.value}</div>
            <span style="font-size: 9px; padding: 5px 15px; border: 1px solid #d4af37; color: #d4af37; letter-spacing: 2px;">${a.status.toUpperCase()}</span>
        </div>
    `).join('');

    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Chronos & Kairos | Private Registry</title><meta name="viewport" content="width=device-width, initial-scale=1"></head>
        <body style="background: #050505; color: #d4af37; font-family: 'Georgia', serif; text-align: center; padding: 40px 15px; margin: 0;">
            <div style="max-width: 650px; margin: auto; border: 1px solid #d4af37; padding: 60px 20px; background: #000;">
                <h1 style="letter-spacing: 10px; font-weight: 100; margin: 0; font-size: 24px;">CHRONOS & KAIROS</h1>
                <p style="font-size: 10px; color: #666; letter-spacing: 4px; margin-top: 15px; text-transform: uppercase;">Private Asset Registry | Milano</p>
                <div style="width: 40px; height: 1px; background: #d4af37; margin: 40px auto;"></div>
                ${assetList}
                <div style="margin-top: 60px; font-size: 11px; color: #333; font-style: italic; letter-spacing: 1px;">
                    Secure verification required for asset transfer.
                </div>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => console.log('Registry Online.'));
