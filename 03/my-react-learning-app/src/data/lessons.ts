export interface Lesson {
  slug: string;
  title: string;
  level: string;
  category: string;
  summary: string;
  objectives: string[];
  explanation: string;
  code: string;
  takeaway: string;
}

export const lessons: Lesson[] = [
  {
    slug: "components-props",
    title: "Components, JSX và Props",
    level: "Cơ bản",
    category: "React fundamentals",
    summary: "Chia UI thành component nhỏ, truyền dữ liệu một chiều và tái sử dụng giao diện.",
    objectives: ["Function component", "JSX expressions", "Props và composition"],
    explanation: "Component là đơn vị giao diện có thể kết hợp. Props là dữ liệu đầu vào chỉ đọc; component cha quyết định dữ liệu và component con mô tả cách hiển thị.",
    code: `type GreetingProps = { name: string };\n\nfunction Greeting({ name }: GreetingProps) {\n  return <h2>Xin chào, {name}!</h2>;\n}\n\nfunction App() {\n  return <Greeting name="Linh" />;\n}`,
    takeaway: "Ưu tiên component thuần, props tường minh và composition thay vì component khổng lồ.",
  },
  {
    slug: "state-events",
    title: "State, events và render",
    level: "Cơ bản",
    category: "React fundamentals",
    summary: "Cập nhật state bất biến và hiểu vì sao React render lại.",
    objectives: ["useState", "Event handlers", "Functional state updates"],
    explanation: "State là dữ liệu có thể thay đổi theo thời gian của UI. Gọi setter yêu cầu React render lại; không sửa trực tiếp object hoặc array đang nằm trong state.",
    code: `const [count, setCount] = useState(0);\n\nfunction increment() {\n  setCount((current) => current + 1);\n}\n\nreturn <button onClick={increment}>Đã bấm {count} lần</button>;`,
    takeaway: "Dùng functional update khi state mới phụ thuộc state cũ; không cập nhật state trực tiếp.",
  },
  {
    slug: "lists-forms",
    title: "Lists, conditional UI và forms",
    level: "Cơ bản",
    category: "React fundamentals",
    summary: "Render danh sách ổn định, kiểm soát form và biểu diễn trạng thái giao diện.",
    objectives: ["key ổn định", "Controlled input", "Loading / empty / error states"],
    explanation: "Mỗi phần tử trong list cần key ổn định từ dữ liệu. Controlled input lấy giá trị từ state, giúp validate và submit nhất quán. Giao diện nên phân biệt loading, lỗi, rỗng và thành công.",
    code: `const [name, setName] = useState("");\n\n<form onSubmit={handleSubmit}>\n  <label htmlFor="name">Tên</label>\n  <input id="name" value={name}\n    onChange={(event) => setName(event.target.value)} />\n  <button disabled={!name.trim()}>Lưu</button>\n</form>`,
    takeaway: "Trạng thái UI rõ ràng và key có ý nghĩa giúp giảm lỗi khi dữ liệu thay đổi.",
  },
  {
    slug: "hooks-core",
    title: "Hooks cốt lõi",
    level: "Trung cấp",
    category: "Hooks",
    summary: "Khi nào dùng useState, useEffect, useRef và quy tắc gọi Hooks.",
    objectives: ["Rules of Hooks", "Effect cleanup", "Ref không gây render"],
    explanation: "Hooks chỉ được gọi ở top-level của function component/custom hook. Effect đồng bộ React với hệ thống bên ngoài như timer hoặc subscription; luôn cleanup tài nguyên. Ref lưu giá trị mutable không cần trigger render.",
    code: `const [seconds, setSeconds] = useState(0);\n\nuseEffect(() => {\n  const id = window.setInterval(() => {\n    setSeconds((value) => value + 1);\n  }, 1000);\n  return () => window.clearInterval(id);\n}, []);\n\nconst inputRef = useRef<HTMLInputElement>(null);`,
    takeaway: "Không dùng effect để tính toán giá trị có thể suy ra trong render; effect dành cho đồng bộ ngoại vi.",
  },
  {
    slug: "custom-hooks",
    title: "Custom Hooks và hiệu năng",
    level: "Trung cấp",
    category: "Hooks",
    summary: "Đóng gói logic tái sử dụng, memoize có chủ đích và tránh tối ưu sớm.",
    objectives: ["Custom hook", "useMemo / useCallback", "Profiler mindset"],
    explanation: "Custom hook tái sử dụng logic stateful mà không chia sẻ state ngầm. useMemo/useCallback chỉ nên thêm khi có chi phí đo được hoặc cần giữ identity cho consumer.",
    code: `function useToggle(initialValue = false) {\n  const [value, setValue] = useState(initialValue);\n  const toggle = useCallback(() => {\n    setValue((current) => !current);\n  }, []);\n  return [value, toggle] as const;\n}`,
    takeaway: "Tối ưu dựa trên profiling; custom hook đặt tên theo hành vi, không theo lifecycle.",
  },
  {
    slug: "redux-mental-model",
    title: "Redux: state, action và reducer",
    level: "Nâng cao",
    category: "Redux",
    summary: "Hiểu luồng một chiều và tiêu chí chọn global state.",
    objectives: ["Store", "Action", "Reducer", "Selector"],
    explanation: "Redux hữu ích khi nhiều vùng giao diện cần chia sẻ state có quy tắc cập nhật rõ. Component dispatch action; reducer tính state mới; selector đọc phần state cần thiết. Không đưa mọi state local vào Redux.",
    code: `// UI dispatch action có ngữ nghĩa\n dispatch(cartActions.addItem(product));\n\n// Selector đọc dữ liệu đã chuẩn hóa\nconst count = useAppSelector(selectCartCount);`,
    takeaway: "Giữ state gần nơi sử dụng; chỉ globalize state dùng chung hoặc cần luồng cập nhật có kiểm soát.",
  },
  {
    slug: "redux-toolkit",
    title: "Redux Toolkit và typed hooks",
    level: "Nâng cao",
    category: "Redux",
    summary: "Tạo slice, immutable updates bằng Immer, selectors và store có type.",
    objectives: ["createSlice", "configureStore", "Typed hooks", "Selectors"],
    explanation: "Redux Toolkit là cách khuyến nghị để viết Redux. createSlice tạo action/reducer đồng bộ; configureStore thiết lập middleware mặc định; typed hooks giữ type xuyên suốt component.",
    code: `const cartSlice = createSlice({\n  name: "cart",\n  initialState: { items: [] as CartItem[] },\n  reducers: {\n    addItem(state, action: PayloadAction<Product>) {\n      state.items.push({ ...action.payload, quantity: 1 });\n    },\n  },\n});`,
    takeaway: "Redux Toolkit cho phép viết cú pháp mutation an toàn qua Immer; reducer vẫn phải thuần và xác định.",
  },
  {
    slug: "rtk-query",
    title: "RTK Query: server state",
    level: "Nâng cao",
    category: "Redux",
    summary: "Cache, loading/error states và invalidation cho dữ liệu từ server.",
    objectives: ["createApi", "Query hooks", "Cache lifecycle", "Refetch"],
    explanation: "RTK Query giải quyết server state: request lifecycle, cache theo endpoint/argument, deduplication và invalidation. Không cần tự tạo loading/error reducer cho mỗi request thông thường.",
    code: `const api = createApi({\n  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),\n  endpoints: (build) => ({\n    getProducts: build.query<Product[], void>({\n      query: () => "/products",\n    }),\n  }),\n});\n\nconst { data, isLoading, isError } = useGetProductsQuery();`,
    takeaway: "Trong lab này catalog dùng queryFn cục bộ để chạy không cần backend; thay bằng fetchBaseQuery khi nối API thật.",
  },
  {
    slug: "application-architecture",
    title: "Kiến trúc ứng dụng đi làm",
    level: "Thực tế dự án",
    category: "Application architecture",
    summary: "Tổ chức theo feature, route, shared UI và ranh giới giữa server/client state.",
    objectives: ["Feature boundaries", "Routing", "Error/loading UX", "Dependency direction"],
    explanation: "Tổ chức theo feature giúp logic cùng miền thay đổi nằm cạnh nhau. App layer cấu hình store/router; feature giữ UI và business logic; shared chỉ chứa phần thực sự dùng chung.",
    code: `src/\n  app/       # router, store, providers\n  features/  # catalog, cart\n  hooks/     # reusable React hooks\n  pages/     # route-level screens\n  components/# shared layout/UI\n  data/      # lesson content`,
    takeaway: "Chọn ranh giới theo khả năng thay đổi và ownership, không tạo tầng trừu tượng nếu chưa có nhu cầu.",
  },
  {
    slug: "testing-quality",
    title: "Testing, accessibility và quality gates",
    level: "Thực tế dự án",
    category: "Engineering practices",
    summary: "Kiểm thử hành vi, giữ UI accessible và tự động hóa kiểm tra trước deploy.",
    objectives: ["Reducer unit tests", "User-centric component tests", "Lint/typecheck/build"],
    explanation: "Test reducer kiểm tra quy tắc nghiệp vụ độc lập. Component test nên tương tác như người dùng qua role/label. CI cần lint, typecheck, test và build để chặn lỗi trước khi merge.",
    code: `it("tăng số lượng sản phẩm đã có", () => {\n  const state = cartReducer(initialState, addItem(product));\n  const next = cartReducer(state, addItem(product));\n  expect(next.items[0].quantity).toBe(2);\n});`,
    takeaway: "Ưu tiên test hợp đồng và hành vi quan trọng; không khóa test vào chi tiết triển khai.",
  },
];
