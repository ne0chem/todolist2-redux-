import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import takskReducer from "./reducers/tasks";

const store = createStore(takskReducer, applyMiddleware(thunk));
export default store;
