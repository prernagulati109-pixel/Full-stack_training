import React from "react";

function DisplayMessage({ component }) {
  return (
    <div>
      <h2>Message Component:</h2>
      {component}
    </div>
  );
}

export default DisplayMessage;
