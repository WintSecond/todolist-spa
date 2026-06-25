let nextId = 4

export const initialTodos = [
  {
    id: 1,
    title: 'Сделать лабу 1 — API',
    description: 'Symfony + REST CRUD',
    completed: true,
    createdAt: '2026-06-20T09:00:00.000Z',
  },
  {
    id: 2,
    title: 'Сделать лабу 2 — SPA',
    description: 'React, локальный стейт, без backend',
    completed: false,
    createdAt: '2026-06-23T10:30:00.000Z',
  },
  {
    id: 3,
    title: 'Сделать лабу 3 — Integration',
    description: 'Подключить SPA к Symfony API',
    completed: false,
    createdAt: '2026-06-24T14:15:00.000Z',
  },
]

export function generateId() {
  return nextId++
}
