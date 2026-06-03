<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "$_POST['nom']";
    $email = "$_POST['email']";
    $message = "$_POST['message']";

    $to = "raphael.teilary@gmail.com";
    $subject = "Nouveau message du journal de la petite info de $email";
    $body = "Nom: $nom\nemail: $email\nMessage:\n$message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        echo "Email envoyé avec succès.";
    } else {
        echo "Erreur lors de l'envoi de l'email.";
    }
}
?>