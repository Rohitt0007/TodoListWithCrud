import React, { useState } from "react";

const Form = () => {
  const [values, setValues] = useState("");
  const [title, setTitle] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleSubmit = (data) => {
    if (data.trim() === "") {
      return;
    }

    if (editId == null) {
      setTitle([...title, data]);
    } else {
      const updatedTitle = title.map((item, index) => {
        if (index === editId) {
          return data;
        }
        return item;
      });

      setTitle(updatedTitle);
      setEditId(null);
    }

    setValues("");
  };

  const deleteHandle = (id) => {
    setTitle(title.filter((_, inx) => inx !== id));
  };

  const editHandle = (id) => {
    console.log(id);
    setValues(title[id]);
    setEditId(id);
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Add Your Task"
          value={values}
          onChange={(e) => setValues(e.target.value)}
        />

        <button onClick={() => handleSubmit(values)}>
          {editId === null ? "Add" : "Update"}
        </button>
      </div>

      <ul className="todo-list">
        {title.length === 0 ? (
          <p className="empty">No Tasks Added 😊</p>
        ) : (
          title.map((item, id) => (
            <li key={id} className="todo-item">
              <span className="todo-text">{item}</span>

              <div className="actions">
                <button className="edit-btn" onClick={() => editHandle(id)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={() => deleteHandle(id)}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Form;
