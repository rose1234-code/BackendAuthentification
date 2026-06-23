const nodemailler = require("nodemailer");

const transporter = nodemailler.createTransport({
  service: "gmail",
  auth: {
    user: "stephanie48rose@gmail.com",
    pass: "jsww irrm oiih xmik",
  },
});

async function send(receivers, subject, content) {
  try {
    for (let receiver of receivers) {
      const info = await transporter.sendMail({
        // <mybackend@seven.com>' utilise pour specifier l'email de l'emmeteur
        from: '"Rose Backend"<mybackend@seven.com>',
        to: receiver,
        // bcc:receivers if many email without the for boucle,
        subject: subject,
        text: content,
      });

      console.log("Message sent: %s", info.messageId);
      console.log(receivers);
      console.log("Accepts :", info.accepted);
      console.log("Refuse :", info.rejected);
      // pour verifier que le mail est rellement recu
      console.log(info.envelope);
    }
  } catch (err) {
    console.error("Error while sending mail");
    // to display the really error
    console.error(err);
  }
}

// test
send(
  ["lalarose589@gmail.com", "rosekengni40@gmail.com", "butell488@gmail.com"],
  "just test mail with node ",
  "please concentrate your on your objective",
);
