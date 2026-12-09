import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listExpenses, getExpense, createExpense, updateExpense, deleteExpense } from '../controllers/expenses.controller.js';
export const expensesRouter = Router();
expensesRouter.get('/', listExpenses);
expensesRouter.get('/:id', getExpense);
expensesRouter.post('/', requireAuth, createExpense);
expensesRouter.patch('/:id', requireAuth, updateExpense);
expensesRouter.delete('/:id', requireAuth, deleteExpense);
