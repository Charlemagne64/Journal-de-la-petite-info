const express = require('express');
const bodyParser = require('body-parser');
const nodemail = require('nodemailer');
const app = express();

app.use(bodyParser.unrlencoded({ extended: true }));

//Configuration de Nodemailer
const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: 'raphael.teilary@gmail.com',
        pass: 'Charlemagne&2014'
    }
})

//Route pour recevoir les données du formulaire
app .post('/submit', (req, res) => {
    const { name, email, message } = req.body;

    const mailOptions = {
        from: 'raphael.teilary@gmail.com',
        to: 'raphael.teilary@gmail.com',
        subject: `Nouveau message du site du journal de la petite info de ${name}`,
        text: `Nom: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            res.status(500).send('Erreur lors de l\'envoi de l\'email.');
        } else {
            console.log('Email envoyé: ' + info.response);
            res.status(200).send('Message envoyé avec succès!');
        }
    });
});

//Démarrer le serveur
app.listen(3000, () => {
    console.log('Serveur en écoute sur http://localhost:3000');
});
