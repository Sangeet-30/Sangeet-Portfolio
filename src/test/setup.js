import '@testing-library/jest-dom/vitest';

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

export function createMatchMediaMock(preferredScheme = 'dark') {
  return (query) => ({
    matches: query.includes(preferredScheme),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

if (typeof window !== 'undefined') {
  window.IntersectionObserver = MockIntersectionObserver;
  window.scrollTo = () => {};
  window.matchMedia = createMatchMediaMock('dark');
}
