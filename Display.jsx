function Display(props) {
  return (
    <div className="display">
      <div className="expression">{props.expression || " "}</div>
      <div className="result">{props.result}</div>
    </div>
  );
}

export default Display;
