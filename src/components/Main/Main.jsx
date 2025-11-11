import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks } from "../../store/actions/task";
function Main() {
  const list = useSelector((state) => state.list);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTasks());
  }, []);

  function removeItem(id) {
    console.log("Удалить");
    //'эта функция должна удалить элемент с id
    const newArray = list.filter((item) => item.id !== id);
    dispatch({ type: "DELITE_ITEM_TASK", payload: newArray });
  }

  const addItem = () => {
    //тут мы добавили объект
    const newArray = [
      ...list,
      {
        id: Math.random(),
        title: prompt("Введите название задачи"),
        completed: false,
      },
    ];
    dispatch({ type: "ADD_ITEM_TASK", payload: newArray });
  };
  function editItem(item) {
    const newTask = prompt(`Редактировать задачу с [${item.id}]`, item.title);
    const newArray = list.map((task) =>
      task.id === item.id ? { ...task, title: newTask } : task
    );
    dispatch({ type: "ADDIT_ITEM_TASK", payload: newArray });
  }
  const delitList = () => dispatch({ type: "DELETE_TASK" });

  return (
    <>
      <button onClick={delitList}>Удалить весь список</button>
      <button onClick={addItem}>Добавить задачу</button>
      {list?.map((item) => {
        return (
          <div key={item.id}>
            {item.title}
            {/* {тут мы сделали что бы функция не вызвалась сразу, 
                добавили анонимную функцию} */}
            <button onClick={() => removeItem(item.id)}>Удалить</button>
            <button onClick={() => editItem(item)}>Редактировать</button>
          </div>
        );
      })}
    </>
  );
}
export default Main;

//дз удалить все элементы
