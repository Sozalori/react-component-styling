function Alert(props) {
    return (
      <div className={props.alertStyle}>
        <span className="alert-icon">{props.alertIcon}</span>
        <span className="alert-text">{props.alertText}</span>
      </div>
    );
  }
  
  export default Alert;