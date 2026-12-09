import Button from "./Button";

function Keypad(props) {
  const buttons = [
    { value: "C", className: "clear" },
    { value: "DEL", className: "delete" },
    { value: "/", className: "operator" },
    { value: "7" },
    { value: "8" },
    { value: "9" },
    { value: "*", className: "operator" },
    { value: "4" },
    { value: "5" },
    { value: "6" },
    { value: "-", className: "operator" },
    { value: "1" },
    { value: "2" },
    { value: "3" },
    { value: "+", className: "operator" },
    { value: "0", className: "zero" },
    { value: "." },
    { value: "=", className: "equal" }
  ];

  return (
    <div className="keypad">
      {buttons.map((button) => (
        <Button
          key={button.value}
          value={button.value}
          className={button.className}
          onClick={props.onClick}
        />
      ))}
    </div>
  );
}

export default Keypad;
