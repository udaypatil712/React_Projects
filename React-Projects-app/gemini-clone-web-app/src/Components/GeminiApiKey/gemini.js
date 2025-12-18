import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCOPpUeeGe3nr4UBFL-TpAFFHGq8gHtjF0");

async function main(promt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const result = await model.generateContent(promt);

  console.log(result.response.text());
  return result.response.text(); 
}

export default main;
