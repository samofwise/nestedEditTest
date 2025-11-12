import { create } from 'zustand';
import { produce } from 'immer';
import { Page } from '../models/Page';
import { BaseModel } from '../models/BaseModel';

interface FormStore {
  page: Page;
  setPage: (page: Page) => void;
  updateById: (id: string, updates: Partial<Record<string, any>>) => void;
  getElementById: <T extends BaseModel>(id: string) => T | null;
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

  getElementById: <T extends BaseModel>(id: string) => {
    return findById(get().page, id) as T | null;
  },
}));

/**
 * Creates a selector that extracts an element by ID from the store
 * This allows Zustand to track which part of the state each component depends on
 */
export const selectElementById = <T extends BaseModel>(id: string) => {
  return (state: FormStore): T | null => {
    return findById(state.page, id) as T | null;
  };
};

/**
 * Selector for page children array (for PageEditor)
 * Only rerenders when children array reference changes, not when child content changes
 */
export const selectPageChildren = (state: FormStore) => {
  return state.page.children || [];
};

/**
 * Selector for page children IDs and types only (for PageEditor)
 * Returns a stable string representation that only changes when structure changes
 * This prevents rerenders when child content changes - only rerenders when children are added/removed/reordered
 */
export const selectPageChildrenMetadataString = (state: FormStore) => {
  const children = state.page.children || [];
  return JSON.stringify(children.map((child) => ({ id: child.id, type: child.type })));
};

/**
 * Selector for section columns structure (for SectionComponent)
 * Returns a stable string representation that only changes when column structure changes
 * This prevents rerenders when child content changes - only rerenders when children are added/removed/reordered between columns
 */
export const selectSectionColumnsMetadataString = (sectionId: string) => {
  return (state: FormStore): string => {
    const section = findById(state.page, sectionId) as any;
    if (!section || !section.columns) return '[]';
    // Create metadata: array of columns, each column is array of {id, type}
    const metadata = section.columns.map((column: any[]) =>
      column.map((child: any) => ({ id: child.id, type: child.type }))
    );
    return JSON.stringify(metadata);
  };
};

/**
 * Selector for section styling properties only (for SectionComponent)
 * Returns a stable string representation that only changes when style properties change
 * This prevents rerenders when child content changes
 */
export const selectSectionStyleString = (sectionId: string) => {
  return (state: FormStore): string => {
    const section = findById(state.page, sectionId) as any;
    if (!section) return JSON.stringify({ className: undefined, backgroundColor: undefined, columnCount: 0 });
    return JSON.stringify({
      className: section.className,
      backgroundColor: section.backgroundColor,
      columnCount: section.columns?.length || 0,
    });
  };
};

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

