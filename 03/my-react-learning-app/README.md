# React Learning Lab

Ứng dụng học React theo lộ trình từ component cơ bản đến kiến trúc ứng dụng, Hooks,
Redux Toolkit, RTK Query và thực hành testing. Dự án dùng TypeScript strict mode,
React 19, Vite, React Router và Vitest.

## Chạy ứng dụng

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Lộ trình

- **React fundamentals:** JSX, component, props, state, events, lists và forms.
- **Hooks:** state/effect/ref, rules of hooks, custom hooks và hiệu năng.
- **Redux:** mental model, Redux Toolkit slices, typed hooks, selectors và RTK Query.
- **Đi làm:** feature-based architecture, state ownership, accessibility và quality gates.

Các bài học truy cập qua `/lessons`; ví dụ tương tác ở `/hooks-lab` và `/redux-lab`.

## Cấu trúc source

```text
src/
  app/          # Redux store, typed hooks và router
  components/   # Shared layout
  data/         # Nội dung curriculum
  features/     # Cart và catalog: state, API và UI
  hooks/        # Custom hooks dùng lại
  pages/        # Route-level screens
  styles/       # Global responsive styles
  test/         # Test setup
```

Redux Toolkit quản lý client state dùng chung (cart); RTK Query minh họa server
state/cache. Catalog hiện dùng `queryFn` cục bộ để app chạy độc lập, không cần
backend. Khi kết nối dịch vụ thật, thay query function bằng `fetchBaseQuery` và
đặt base URL qua biến môi trường.
