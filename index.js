import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
app.use(bodyParser.json());

// ⚙️ Configurações do WhatsApp Cloud API
const token = "SEU_TOKEN_META";
const phoneNumberId = "SEU_PHONE_NUMBER_ID";

// Endpoint para receber mensagens do cliente
app.post("/webhook", async (req, res) => {
    try {
        const message = req.body.entry[0].changes[0].value.messages[0];
        const from = message.from; // número do cliente
        const text = message.text?.body;

        let reply;

        if (text === "1") {
            reply = "🍧 Você escolheu Açaí 300ml (R$ 12,00). Deseja adicionar extras?";
        } else if (text === "2") {
            reply = "🍧 Você escolheu Açaí 500ml (R$ 16,00). Deseja adicionar extras?";
        } else if (text === "3") {
            reply = "🍧 Você escolheu Açaí 700ml (R$ 20,00). Deseja adicionar extras?";
        } else {
            reply = "Olá 👋 Bem-vindo à Açaiteria X!\n\nEscolha seu pedido:\n1️⃣ Açaí 300ml (R$ 12,00)\n2️⃣ Açaí 500ml (R$ 16,00)\n3️⃣ Açaí 700ml (R$ 20,00)";
        }

        // Enviar resposta para o WhatsApp
        await axios.post(
            `https://graph.facebook.com/v17.0/${phoneNumberId}/messages`,
            {
                messaging_product: "whatsapp",
                to: from,
                text: { body: reply },
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        res.sendStatus(200);
    } catch (err) {
        console.error(err.response?.data || err.message);
        res.sendStatus(500);
    }
});

// Verificação do webhook
app.get("/webhook", (req, res) => {
    if (req.query["hub.verify_token"] === "meu_token") {
        res.send(req.query["hub.challenge"]);
    } else {
        res.sendStatus(403);
    }
});

app.listen(3000, () => console.log("🚀 Bot rodando na porta 3000"));
""