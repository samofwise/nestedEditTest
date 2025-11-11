import { create } from 'zustand';
import { produce } from 'immer';
import { Page } from '../models/Page';
import { BaseModel } from '../models/BaseModel';

interface FormStore {
  page: Page;
  setPage: (page: Page) => void;
  updateById: (id: string, updates: Partial<Record<string, any>>) => void;
  getElementById: (id: string) => BaseModel | null;
}

export const useFormStore = create<FormStore>((set, get) => ({
  page: {} as Page,

  setPage: (page: Page) => {
    set({ page });
  },

  updateById: (id: string, updates: Partial<Record<string, any>>) => {
    set(
      produce((state: FormStore) => {
        const element = findById(state.page, id);
        if (element) {
          Object.assign(element, updates);
        }
      })
    );
  },

  getElementById: (id: string) => {
    return findById(get().page, id);
  },
}));

/**
 * Recursively finds an element by ID within a page's children
 */
function findById(page: Page, id: string): BaseModel | null {
  // Check if it's the page itself
  if (page.id === id) return page;

  // Search through page children
  for (const child of page.children) {
    if (child.id === id) return child;

    // If child is a Section, search through its columns recursively
    if (child.type === 'section' && 'columns' in child) {
      const found = findInSection(child as any, id);
      if (found) return found;
    }
  }

  return null;
}

/**
 * Recursively searches through a section's columns
 */
function findInSection(section: any, id: string): BaseModel | null {
  for (const column of section.columns) {
    for (const element of column) {
      if (element.id === id) return element;

      // Recursively search nested sections
      if (element.type === 'section' && 'columns' in element) {
        const found = findInSection(element, id);
        if (found) return found;
      }
    }
  }
  return null;
}

