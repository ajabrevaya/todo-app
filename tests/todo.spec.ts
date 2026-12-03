import type { Page } from '@playwright/test';
import { test, expect } from './coverage/fixtures';

test.describe('Todo App', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app FIRST
    await page.goto('http://127.0.0.1:8080');
    // Wait for the app to load
    await page.waitForLoadState('networkidle');
    // Clear localStorage after navigation to ensure clean state
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test.describe('Initial Load', () => {
    // Test 1: Empty list on initial load
    test('should display an empty todo list on initial load', async ({ page }) => {
      const todoList = page.locator('#todo-list');
      const todoItems = todoList.locator('li');
      
      // Assert that the list exists in the DOM
      await expect(todoList).toBeAttached();
      
      // Assert that there are no todo items
      await expect(todoItems).toHaveCount(0);
    });

    // Test 2: Form is visible and ready
    test('should display the form with input field and submit button', async ({ page }) => {
      const form = page.locator('#todo-form');
      const input = page.locator('#todo-input');
      const submitButton = form.locator('button[type="submit"]');
      
      // Assert form is visible
      await expect(form).toBeVisible();
      
      // Assert input field is visible with correct placeholder
      await expect(input).toBeVisible();
      await expect(input).toHaveAttribute('placeholder', 'Add a new GREAT task');
      
      // Assert submit button is visible
      await expect(submitButton).toBeVisible();
      await expect(submitButton).toContainText('Add');
    });
  });

  test.describe('Adding Todos', () => {
    // Test 3: Add a single todo
    test('should add a single todo to the list', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Type a todo item
      await input.fill('Buy groceries');
      
      // Submit the form
      await submitButton.click();
      
      // Assert the todo appears in the list
      const todoItems = todoList.locator('li');
      await expect(todoItems).toHaveCount(1);
      await expect(todoItems.first()).toContainText('Buy groceries');
    });

    // Test 4: Input field clears after adding
    test('should clear the input field after adding a todo', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      
      // Type and submit
      await input.fill('Learn Playwright');
      await submitButton.click();
      
      // Assert input is cleared
      await expect(input).toHaveValue('');
    });

    // Test 5: Add multiple todos
    test('should add multiple todos to the list', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const todos = ['Task 1', 'Task 2', 'Task 3'];
      
      // Add multiple todos
      for (const todo of todos) {
        await input.fill(todo);
        await submitButton.click();
      }
      
      // Assert all todos are in the list
      const todoItems = todoList.locator('li');
      await expect(todoItems).toHaveCount(3);
      
      // Verify each todo is present
      for (let i = 0; i < todos.length; i++) {
        await expect(todoItems.nth(i)).toContainText(todos[i]);
      }
    });

    // Test 6: Each todo has a delete button
    test('should have a delete button for each todo', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      
      // Add a todo
      await input.fill('Test todo');
      await submitButton.click();
      
      // Assert delete button exists
      const deleteButton = page.locator('#todo-list li button');
      await expect(deleteButton).toBeVisible();
      await expect(deleteButton).toContainText('Delete');
    });

    // Test 7: Trim whitespace from input
    test('should trim whitespace from the input before adding', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Type with leading and trailing whitespace
      await input.fill('   Trimmed task   ');
      await submitButton.click();
      
      // Assert the todo is trimmed
      const todoItems = todoList.locator('li');
      await expect(todoItems.first()).toContainText('Trimmed task');
    });

    // Test 8: Empty input validation (should not add empty todos)
    test('should not add an empty todo', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Try to submit with empty input
      await submitButton.click();
      
      // Assert no todo was added
      const todoItems = todoList.locator('li');
      await expect(todoItems).toHaveCount(0);
    });

    // Test 9: Whitespace-only input validation (should not add whitespace-only todos)
    test('should not add a todo with only whitespace', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Try to submit with only whitespace
      await input.fill('   ');
      await submitButton.click();
      
      // Assert no todo was added
      const todoItems = todoList.locator('li');
      await expect(todoItems).toHaveCount(0);
      
      // Note: The input is NOT cleared when validation fails (only cleared on successful submission)
      // This is the actual app behavior - input remains unchanged
      await expect(input).toHaveValue('   ');
    });

    // Test 10: Form submission via Enter key
    test('should add a todo when pressing Enter key', async ({ page }) => {
      const input = page.locator('#todo-input');
      const todoList = page.locator('#todo-list');
      
      // Type and press Enter
      await input.fill('Enter key todo');
      await input.press('Enter');
      
      // Assert the todo was added
      const todoItems = todoList.locator('li');
      await expect(todoItems).toHaveCount(1);
      await expect(todoItems.first()).toContainText('Enter key todo');
    });
  });

  test.describe('Deleting Todos', () => {
    // Test 11: Delete a todo
    test('should delete a todo when clicking the delete button', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Add a todo
      await input.fill('Task to delete');
      await submitButton.click();
      
      // Verify it was added
      await expect(todoList.locator('li')).toHaveCount(1);
      
      // Click delete button
      const deleteButton = todoList.locator('li button').first();
      await deleteButton.click();
      
      // Assert todo was removed
      await expect(todoList.locator('li')).toHaveCount(0);
    });

    // Test 12: Delete specific todo from multiple todos
    test('should delete only the selected todo when multiple todos exist', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const todos = ['First', 'Second', 'Third'];
      
      // Add multiple todos
      for (const todo of todos) {
        await input.fill(todo);
        await submitButton.click();
      }
      
      // Verify all were added
      await expect(todoList.locator('li')).toHaveCount(3);
      
      // Delete the second todo
      const deleteButtons = todoList.locator('button');
      await deleteButtons.nth(1).click();
      
      // Assert we have 2 todos left
      await expect(todoList.locator('li')).toHaveCount(2);
      
      // Verify the correct todo was deleted
      const remainingTodos = todoList.locator('li');
      await expect(remainingTodos.nth(0)).toContainText('First');
      await expect(remainingTodos.nth(1)).toContainText('Third');
    });

    // Test 13: Delete all todos one by one
    test('should handle deleting all todos sequentially', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Add 3 todos
      for (let i = 1; i <= 3; i++) {
        await input.fill(`Task ${i}`);
        await submitButton.click();
      }
      
      // Delete all todos
      for (let i = 0; i < 3; i++) {
        const deleteButton = todoList.locator('button').first();
        await deleteButton.click();
      }
      
      // Assert list is empty
      await expect(todoList.locator('li')).toHaveCount(0);
    });
  });

  test.describe('LocalStorage Persistence', () => {
    // Test 14: Todos persist after page reload
    test('should persist todos in localStorage and restore them on page reload', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const todos = ['Persist 1', 'Persist 2', 'Persist 3'];
      
      // Add todos
      for (const todo of todos) {
        await input.fill(todo);
        await submitButton.click();
      }
      
      // Verify todos are added
      await expect(todoList.locator('li')).toHaveCount(3);
      
      // Reload the page
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Assert todos are still there
      const reloadedTodos = page.locator('#todo-list li');
      await expect(reloadedTodos).toHaveCount(3);
      
      for (let i = 0; i < todos.length; i++) {
        await expect(reloadedTodos.nth(i)).toContainText(todos[i]);
      }
    });

    // Test 15: Deleted todos remain deleted after page reload
    test('should persist deletions in localStorage', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Add 3 todos
      for (let i = 1; i <= 3; i++) {
        await input.fill(`Task ${i}`);
        await submitButton.click();
      }
      
      // Delete the second todo
      await todoList.locator('button').nth(1).click();
      
      // Reload the page
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Assert only 2 todos remain
      const reloadedTodos = page.locator('#todo-list li');
      await expect(reloadedTodos).toHaveCount(2);
      await expect(reloadedTodos.nth(0)).toContainText('Task 1');
      await expect(reloadedTodos.nth(1)).toContainText('Task 3');
    });

    // Test 16: Empty localStorage on initial load
    test('should display empty list when localStorage is empty', async ({ page }) => {
      // Verify localStorage is empty
      const storedValue = await page.evaluate(() => {
        return localStorage.getItem('todo-app-items');
      });
      
      expect(storedValue).toBeNull();
      
      // Verify list is empty
      const todoItems = page.locator('#todo-list li');
      await expect(todoItems).toHaveCount(0);
    });

    // Test 17: Verify localStorage format
    test('should store todos as JSON array in localStorage', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      
      // Add a todo
      await input.fill('Storage test');
      await submitButton.click();
      
      // Check localStorage content
      const storedValue = await page.evaluate(() => {
        return localStorage.getItem('todo-app-items');
      });
      
      expect(storedValue).toBeTruthy();
      const parsedValue = JSON.parse(storedValue as string);
      expect(Array.isArray(parsedValue)).toBe(true);
      expect(parsedValue).toContainEqual({ text: 'Storage test', done: false });
    });
  });

  test.describe('UI Rendering and Structure', () => {
    // Test 18: Verify todo item structure
    test('should render todo items with correct structure (span + button)', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      
      // Add a todo
      await input.fill('Structured todo');
      await submitButton.click();
      
      // Check the structure
      const todoItem = page.locator('#todo-list li').first();
      const span = todoItem.locator('span');
      const button = todoItem.locator('button');
      
      await expect(span).toContainText('Structured todo');
      await expect(button).toContainText('Delete');
    });

    // Test 19: Verify list has correct CSS class
    test('should have correct CSS classes for styling', async ({ page }) => {
      const todoList = page.locator('#todo-list');
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      
      // Add a todo to check item class
      await input.fill('Styled item');
      await submitButton.click();
      
      await expect(todoList).toHaveClass(/todo-list/);
      const todoItem = todoList.locator('li');
      await expect(todoItem).toHaveClass(/todo-item/);
    });

    // Test 20: Verify form has correct CSS class
    test('should have correct form class for styling', async ({ page }) => {
      const form = page.locator('#todo-form');
      await expect(form).toHaveClass(/todo-form/);
    });
  });

  test.describe('Edge Cases and Error Handling', () => {
    // Test 21: Add very long text
    test('should handle very long todo text', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const longText = 'A'.repeat(500);
      await input.fill(longText);
      await submitButton.click();
      
      await expect(todoList.locator('li')).toHaveCount(1);
      await expect(todoList.locator('span')).toContainText(longText);
    });

    // Test 22: Add todo with special characters
    test('should handle special characters in todo text', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const specialText = '!@#$%^&*()_+-=[]{}|;:",.<>?/~`';
      await input.fill(specialText);
      await submitButton.click();
      
      await expect(todoList.locator('li')).toHaveCount(1);
      await expect(todoList.locator('span')).toContainText(specialText);
    });

    // Test 23: Add todo with emoji
    test('should handle emoji in todo text', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const emojiText = '🎉 Celebrate with emoji 🚀';
      await input.fill(emojiText);
      await submitButton.click();
      
      await expect(todoList.locator('li')).toHaveCount(1);
      await expect(todoList.locator('span')).toContainText(emojiText);
    });

    // Test 24: Rapidly add multiple todos
    test('should handle rapid sequential additions', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      // Rapidly add 10 todos
      for (let i = 1; i <= 10; i++) {
        await input.fill(`Rapid task ${i}`);
        await submitButton.click();
      }
      
      await expect(todoList.locator('li')).toHaveCount(10);
    });

    // Test 25: Unicode characters
    test('should handle unicode characters', async ({ page }) => {
      const input = page.locator('#todo-input');
      const submitButton = page.locator('#todo-form button[type="submit"]');
      const todoList = page.locator('#todo-list');
      
      const unicodeText = '日本語テキスト 中文文字 العربية';
      await input.fill(unicodeText);
      await submitButton.click();
      
      await expect(todoList.locator('li')).toHaveCount(1);
      await expect(todoList.locator('span')).toContainText(unicodeText);
    });
  });

  test.describe('Storage Failures', () => {
    // Makes every localStorage.setItem call throw, the way a full quota or
    // blocked site data does, for this page and any reload of it.
    async function breakStorageWrites(page: Page, name = 'QuotaExceededError') {
      await page.addInitScript((errorName) => {
        Storage.prototype.setItem = function () {
          throw new DOMException('Storage write failed', errorName);
        };
      }, name);
      await page.reload();
      await page.waitForLoadState('networkidle');
    }

    // Test 26: Adding still works when storage is full
    test('should keep adding todos when localStorage is full', async ({ page }) => {
      const pageErrors: Error[] = [];
      page.on('pageerror', (error) => pageErrors.push(error));
      await breakStorageWrites(page);

      const input = page.locator('#todo-input');
      await input.fill('Works offline');
      await input.press('Enter');
      await input.fill('Still works');
      await input.press('Enter');

      const todoItems = page.locator('#todo-list li');
      await expect(todoItems).toHaveCount(2);
      await expect(input).toHaveValue('');
      expect(pageErrors).toEqual([]);
    });

    // Test 27: The user is told when saving fails
    test('should show a save warning when localStorage is blocked', async ({ page }) => {
      await breakStorageWrites(page, 'SecurityError');
      const status = page.locator('#save-status');
      await expect(status).toBeHidden();

      await page.locator('#todo-input').fill('Unsaved task');
      await page.locator('#todo-input').press('Enter');

      await expect(status).toBeVisible();
      await expect(status).toContainText("Couldn't save");
    });

    // Test 28: Toggling and deleting still work when storage is full
    test('should toggle and delete todos when localStorage is full', async ({ page }) => {
      await page.evaluate(() => {
        localStorage.setItem('todo-app-items', JSON.stringify([
          { text: 'Keep', done: false },
          { text: 'Remove', done: false },
        ]));
      });
      await breakStorageWrites(page);

      const todoItems = page.locator('#todo-list li');
      await expect(todoItems).toHaveCount(2);

      await todoItems.nth(0).locator('input[type="checkbox"]').check();
      await expect(todoItems.nth(0)).toHaveClass(/done/);

      await todoItems.nth(1).locator('button').click();
      await expect(todoItems).toHaveCount(1);
      await expect(todoItems.first()).toContainText('Keep');
    });

    // Test 29: Warning clears once a save succeeds again
    test('should hide the save warning after a later save succeeds', async ({ page }) => {
      await page.addInitScript(() => {
        const realSetItem = Storage.prototype.setItem;
        Storage.prototype.setItem = function (...args: [string, string]) {
          if ((window as any).__failSaves) {
            throw new DOMException('full', 'QuotaExceededError');
          }
          return realSetItem.apply(this, args);
        };
      });
      await page.reload();
      await page.waitForLoadState('networkidle');

      const input = page.locator('#todo-input');
      const status = page.locator('#save-status');

      await page.evaluate(() => { (window as any).__failSaves = true; });
      await input.fill('First');
      await input.press('Enter');
      await expect(status).toBeVisible();

      await page.evaluate(() => { (window as any).__failSaves = false; });
      await input.fill('Second');
      await input.press('Enter');
      await expect(status).toBeHidden();

      const stored = await page.evaluate(() => localStorage.getItem('todo-app-items'));
      expect(JSON.parse(stored as string)).toEqual([
        { text: 'First', done: false },
        { text: 'Second', done: false },
      ]);
    });
  });

  test.describe('Legacy Data Conversion', () => {
    async function loadWithStoredValue(page: Page, raw: string) {
      await page.evaluate((value) => {
        localStorage.setItem('todo-app-items', value);
      }, raw);
      await page.reload();
      await page.waitForLoadState('networkidle');
    }

    // Test 30: Legacy string entries become todos
    test('should convert legacy string todos into todo objects', async ({ page }) => {
      await loadWithStoredValue(page, JSON.stringify(['Old task', { text: 'New task', done: true }]));

      const todoItems = page.locator('#todo-list li');
      await expect(todoItems).toHaveCount(2);
      await expect(todoItems.nth(0)).toContainText('Old task');
      await expect(todoItems.nth(0).locator('input[type="checkbox"]')).not.toBeChecked();
      await expect(todoItems.nth(1)).toContainText('New task');
      await expect(todoItems.nth(1).locator('input[type="checkbox"]')).toBeChecked();
    });

    // Test 31: Null and invalid entries are dropped instead of crashing
    test('should skip null and invalid entries in stored data', async ({ page }) => {
      const pageErrors: Error[] = [];
      page.on('pageerror', (error) => pageErrors.push(error));

      await loadWithStoredValue(page, JSON.stringify([
        null,
        'Valid string',
        42,
        true,
        [],
        {},
        { text: 123 },
        { text: '   ' },
        '',
        { done: true },
        { text: 'Valid object', done: 'yes' },
      ]));

      const todoItems = page.locator('#todo-list li');
      await expect(todoItems).toHaveCount(2);
      await expect(todoItems.nth(0)).toContainText('Valid string');
      await expect(todoItems.nth(1)).toContainText('Valid object');
      // Only a real boolean true counts as done
      await expect(todoItems.nth(1).locator('input[type="checkbox"]')).not.toBeChecked();
      expect(pageErrors).toEqual([]);
    });

    // Test 32: Stored data that isn't an array loads as an empty list
    for (const raw of ['{"text":"not a list"}', '"just a string"', '42', 'null']) {
      test(`should load an empty list when stored data is ${raw}`, async ({ page }) => {
        const pageErrors: Error[] = [];
        page.on('pageerror', (error) => pageErrors.push(error));
        await loadWithStoredValue(page, raw);

        await expect(page.locator('#todo-list li')).toHaveCount(0);
        await page.locator('#todo-input').fill('Fresh start');
        await page.locator('#todo-input').press('Enter');
        await expect(page.locator('#todo-list li')).toHaveCount(1);
        expect(pageErrors).toEqual([]);
      });
    }

    // Test 33: Cleaned data is written back on the next save
    test('should save only valid todos after loading invalid data', async ({ page }) => {
      await loadWithStoredValue(page, JSON.stringify([null, 'Legacy', { bad: true }]));

      await page.locator('#todo-input').fill('Added');
      await page.locator('#todo-input').press('Enter');

      const stored = await page.evaluate(() => localStorage.getItem('todo-app-items'));
      expect(JSON.parse(stored as string)).toEqual([
        { text: 'Legacy', done: false },
        { text: 'Added', done: false },
      ]);
    });
  });
});
