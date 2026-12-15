import { RouterProvider } from "react-router-dom";
import "./App.css";
import Providers from "./providers";
import { routes } from "./routes";
function App() {
  return (
    <Providers>
      <RouterProvider router={routes} />
    </Providers>
  );
}

export default App;
