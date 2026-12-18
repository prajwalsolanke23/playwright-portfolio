import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test.describe('Posts API (JSONPlaceholder)', () => {
  test('lists 100 posts', async ({ request }) => {
    const res = await request.get(`${API}/posts`);
    expect(res.status()).toBe(200);

    const body: unknown[] = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body).toHaveLength(100);
  });

  test('creates a post', async ({ request }) => {
    const res = await request.post(`${API}/posts`, {
      data: { title: 'qa', body: 'portfolio', userId: 1 }
    });
    expect(res.status()).toBe(201);

    const body = await res.json();
    expect(body).toMatchObject({ title: 'qa', body: 'portfolio', userId: 1 });
    expect(body.id).toBeTruthy();
  });

  test('single post has the expected shape', async ({ request }) => {
    const res = await request.get(`${API}/posts/1`);
    expect(res.ok()).toBeTruthy();

    const body = await res.json();
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String)
    });
  });
});
