import React, { useReducer } from "react";

const initialState = { name: "", age: "", password: "", submitted: false };

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "SUBMIT":
      return { ...state, submitted: true };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

export default function Question1() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) => {
    dispatch({ type: "SET_FIELD", field: e.target.name, value: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT" });
  };

  return (
    <div>
      <h2>Question 1 - User Information Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={state.name} onChange={handleChange} />
        <br /><br />
        <input name="age" type="number" placeholder="Age" value={state.age} onChange={handleChange} />
        <br /><br />
        <input name="password" type="password" placeholder="Password" value={state.password} onChange={handleChange} />
        <br /><br />
        <button type="submit">Submit</button>{" "}
        <button type="button" onClick={() => dispatch({ type: "CLEAR" })}>Clear</button>
      </form>

      {state.submitted && (
        <div>
          <h3>Collected Information</h3>
          <p>Name: {state.name}</p>
          <p>Age: {state.age}</p>
          <p>Password: {state.password}</p>
        </div>
      )}
    </div>
  );
}
