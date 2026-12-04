import React from "react";
// Components
import Icon from "./Icon.jsx";

const Profiles = (props) => {
  const { className, heading } = props;
  return (
    <div className={`profiles ${className ?? ""}`}>
      <h4>{props.heading ? props.heading : "Find me on:"}</h4>
      <div className="icons reveal-child-b inline">
        <Icon href="https://www.linkedin.com/in/joerhoney/" name="LinkedIn" />
        <Icon href="https://github.com/joerhoney" name="GitHub" />
        <Icon
          href="https://stackoverflow.com/users/1383937/joe-rhoney"
          name="Stack Overflow"
          className="tracking-tight"
        />
        <Icon href="https://codepen.io/joerhoney" name="CodePen" />
        {/* <Icon href="https://calendly.com/joerhoney" name="Calendly" /> */}
        <Icon href="https://gravatar.com/joerhoney" name="Gravatar" />
      </div>
    </div>
  );
};

export default Profiles;
