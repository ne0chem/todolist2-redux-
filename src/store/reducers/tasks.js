import { resolveTypeReferenceDirective } from "typescript";

//начальное состояние
const initialState = {
  list: [], //тут будет массив с задачами
};

//сами редюсеры
export default function tasksReducer(state = initialState, action) {
  console.log("REDUCER", action);
  switch (action.type) {
    case "SET_TASKS":
      return {
        ...state,
        list: action.payload,
      };
    case "DELETE_TASK":
      return {
        ...state,
        list: [],
      };
    case "DELITE_ITEM_TASK":
      return {
        ...state,
        list: action.payload,
      };
    case "ADD_ITEM_TASK":
      return {
        ...state,
        list: action.payload,
      };
    case "ADDIT_ITEM_TASK":
      return {
        ...state,
        list: action.payload,
      };

    default:
      return { ...state };
  }
}
