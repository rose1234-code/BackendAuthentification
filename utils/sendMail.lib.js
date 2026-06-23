require('dotenv').config()
const nodemailer = require("nodemailer");
const userMail= process.env.USER_MAIL;
const appPassword= process.env.APP_PASSWORD;
const appName=process.env.APP_NAME


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: userMail,
    pass: appPassword,
  },
});

// how to write js docs: to comment our function or anythings

/**
 * send mail with one or many receives in copy
 * @params {string}  receivers contain on mail or list or mail seperate with comma (,)
 * @params {string}  subject of your message
 * @params {content}   content  your message
 * @returns {none}
 */

async function send(receivers, subject, content) {
  try {
      const info = await transporter.sendMail({
        // <mybackend@seven.com>' utilise pour specifier l'email de l'emmeteur
        from: ' " ' + appName + '<mybackend@seven.com>',
        to: receivers,
        // bcc:receivers if many email without the for boucle,
        subject: subject,
        text: content,
      });

      console.log("Message sent: %s", info.messageId);
      console.log(receivers);
      console.log("Accepts :", info.accepted);
      console.log("Refuses :", info.rejected);
      // pour verifier que le mail est rellement recu
      console.log(info.envelope);
    
  } catch (err) {
    console.error("Error while sending mail");
    // to display the really error
    // console.error(err);
  }
}

/**
 * send mail with one or many receives in copy
 * @params {string}  receivers contain on mail or list or mail seperate with comma (,)
 * @params {string}  subject of your message
 * @params {content}   content  your message
 * @returns {Promise}
 */

async function sendMany(receivers,subject,content){
    const sendStatus =[] ;
    let success =0;
    let failed=0;
    for (const receiver of receivers){
        const status= await send (receiver,subject,content);
        sendStatus.push({email:receiver , status:status});
        if(status){
            success+=1;
        }else{
            failed+=1
        }
    }

    return{infos:sendStatus, success,failed}
}

module.exports = { send , sendMany};
