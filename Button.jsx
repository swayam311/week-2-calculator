function Button(props) {
  return (
    <button
      className={"calc-button " + (props.className || "")}
      onClick={() => props.onClick(props.value)}
    >
      {props.value}
    </button>
  );
}

export default Button;
