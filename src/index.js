import { fetchAPI } from "./fetchAPI";

export async function setupDictionary() {
  const input = document.getElementById("input");
  const infoText = document.getElementById("info-text");
  const meaningContainer = document.getElementById("meaning-container");
  const title = document.getElementById("title");
  const meaning = document.getElementById("meaning");
  const audio = document.getElementById("audio");
  const wordInfoJson = undefined;

  if(wordInfoJson.title){ //title is used only if word is not found

  }
  else{
    infoText.style.display = 'none';
    meaning.style.display = 'block';

    title.innerText = wordInfoJson[0].word;
    meaning.innerText = wordInfoJson[0].meanings[0].definitions[0].definition;
    

    if(wordInfoJson[0].phonetics[0].audio == ""){
      console.log('Audio not found');
      audio.style.display = 'none';
    }
      
    else
      audio.src = wordInfoJson[0].phonetics[0].audio;
  }
}

