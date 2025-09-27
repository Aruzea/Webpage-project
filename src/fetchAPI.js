export async function fetchAPI(word){
    const url =  `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    const result = await fetch(url);

    if(!result.ok)
      throw new Error('Bad API response');
    return result.json();
}

