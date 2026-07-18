import '@testing-library/jest-dom/vitest'

// jsdom 沒有實作 IntersectionObserver，但 framer-motion 的 whileInView 需要它。
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// @ts-expect-error jsdom 測試環境用的最小 stub
globalThis.IntersectionObserver = MockIntersectionObserver
