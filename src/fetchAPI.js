export async function fetchAPI(word){
  const url =  'https://api.dictionaryapi.dev/api/v2/entries/en/${word}';
  const result = await fetch(url);
  return result;
}

