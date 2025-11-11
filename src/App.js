import ToDoList from "./components/Main/Main";
import Login from "./components/Login/Login";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "./components/MainLayout/MainLayout";
import Main from "./components/Main/Main";
import { Provider } from "react-redux";
import store from "./store/index";

const Router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Main />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <RouterProvider router={Router} />
      </div>
    </Provider>
  );
}
export default App;
