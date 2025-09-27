import { RouterProvider } from "react-router-dom";
import { routers } from "./routers";
import QueryProvider from "@utils/QueryProvider";

function App() {
  return (
    <QueryProvider>
      <RouterProvider router={routers} />
    </QueryProvider>
  );
}

export default App;
