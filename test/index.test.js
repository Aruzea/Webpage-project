import { fetchAPI } from "../src/fetchAPI";
import { jest } from '@jest/globals'

test('canary test', () =>{
  expect(true).toBe(true);
})

test('fetchAPI test success', async () => {
  const test_word = 'test';
  jest.spyOn(global, "fetch").mockResolvedValue({word: test_word})
  expect((await fetchAPI(test_word)).word).toBe(test_word);
})
