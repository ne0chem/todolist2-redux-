export const fetchTasks = () => async (dispatch) => {
  console.log("fetchTasks action");
  const data = await fetch("http://localhost:5000/tasks").then((response) =>
    response.json()
  );
  //мы закинули сюда потому что так надо
  dispatch({ type: "SET_TASKS", payload: data });
};
