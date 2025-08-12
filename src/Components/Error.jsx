// In terms of error,react router dom gives us an access to an important hook. ie {useRouterError} whichis given to us by react router dom.
//  {useRouterError} gives us more information about the error. instead just displying oopssomething ent wrng, we should be able to give more details or better message about the error and show specific details t the users.
import { useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  console.log(err);
  return (
    <div>
      <h1>Oops!!! </h1>
      <h2>Something went wronggggg</h2>
      <h3>
        {err.status}: {err.statusText}
      </h3>
    </div>
  );
};

export default Error;
