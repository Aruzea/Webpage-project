import { fetchAPI } from "../src/fetchAPI";
import { jest } from '@jest/globals'

test('canary test', () =>{
  expect(true).toBe(true);
})

test('fetchAPI test success', async () => {
  const test_word = 'test';
  expectedURL = 'https://api.dictionaryapi.dev/api/v2/entries/en/test'
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({ok: true, json: () => Promise.resolve({word: test_word})});

  expect((await fetchAPI(test_word)).word).toBe(test_word);
  await expect(fetch).toHaveBeenCalledWith(expectedURL)
})

test('fetchAPI test fail', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({ok: false});
  await expect(fetchAPI()).rejects.toThrow(new Error('Bad API response'));
})