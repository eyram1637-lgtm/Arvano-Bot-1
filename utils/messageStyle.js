import fs from "fs"
import stylizedChar from "./fancy.js"

export default function stylizedCardMessage(text) {
  return {
    text: stylizedChar(text),
    contextInfo: {
      externalAdReply: {
        title: "Arvano Bot",
        body: "饟啯 饾悆饾悽饾悹饾悽饾惌饾悮饾惀 饾悅饾惈饾悶饾惏 饾煇饾煉饾煈 饟啰",
        thumbnail: fs.readFileSync("./database/DigiX.jpg"),
        sourceUrl: "https://whatsapp.com",
        mediaType: 1,
        renderLargerThumbnail: false
      }
    }
  }
}